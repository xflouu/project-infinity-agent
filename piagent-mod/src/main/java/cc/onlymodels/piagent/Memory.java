package cc.onlymodels.piagent;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.mojang.logging.LogUtils;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.screens.inventory.AbstractContainerScreen;
import net.minecraft.core.BlockPos;
import net.minecraft.world.entity.player.Inventory;
import net.minecraft.world.inventory.Slot;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.level.block.ChestBlock;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.level.block.state.properties.ChestType;
import net.minecraft.world.level.storage.LevelResource;
import net.minecraftforge.fml.loading.FMLPaths;
import org.slf4j.Logger;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * What must survive the end of a conversation: notes written by the agent (places, projects) and the
 * content of every container that was opened, by the agent or by the player. One file per world.
 */
public final class Memory {
    private static final Logger LOG = LogUtils.getLogger();
    private static final int MAX_NOTES = 300;
    private static final int MAX_TEXT = 2000;

    private final Minecraft mc;
    private Path file;
    private JsonObject notes = new JsonObject();
    private JsonObject containers = new JsonObject();
    private boolean dirty;
    private int ticks;
    private BlockPos clicked;
    private long clickedAt;
    private BlockPos open;
    private Object openMenu;

    public Memory(Minecraft mc) {
        this.mc = mc;
    }

    /** Every right click on a block goes through here, whoever makes it. */
    public void clicked(BlockPos pos) {
        clicked = pos.immutable();
        clickedAt = System.currentTimeMillis();
    }

    public void tick() {
        if (file == null) {
            load();
        }
        if (mc.screen instanceof AbstractContainerScreen<?> screen) {
            if (openMenu != screen.getMenu()) {
                openMenu = screen.getMenu();
                // Id 0 is the inventory of the player, never the block that was clicked.
                boolean recent = clicked != null && screen.getMenu().containerId != 0 && System.currentTimeMillis() - clickedAt < 3000;
                open = recent && mc.level.getBlockState(clicked).hasBlockEntity() ? main(clicked) : null;
                clicked = null;
                ticks = 0;
            }
            if (open != null && ++ticks % 5 == 0) {
                record(screen);
            }
        } else {
            openMenu = null;
            open = null;
        }
        if (dirty && mc.level.getGameTime() % 100 == 0) {
            save();
        }
    }

    public void leave() {
        if (dirty) {
            save();
        }
        file = null;
        notes = new JsonObject();
        containers = new JsonObject();
        open = null;
        openMenu = null;
        clicked = null;
    }

    /** Both halves of a double chest share one entry. */
    private BlockPos main(BlockPos pos) {
        BlockState state = mc.level.getBlockState(pos);
        if (state.getBlock() instanceof ChestBlock && state.getValue(ChestBlock.TYPE) != ChestType.SINGLE) {
            BlockPos other = pos.relative(ChestBlock.getConnectedDirection(state));
            return other.compareTo(pos) < 0 ? other : pos;
        }
        return pos;
    }

    private void record(AbstractContainerScreen<?> screen) {
        JsonObject items = new JsonObject();
        int slots = 0;
        int free = 0;
        for (Slot slot : screen.getMenu().slots) {
            if (slot.container instanceof Inventory) {
                continue;
            }
            slots++;
            ItemStack stack = slot.getItem();
            if (stack.isEmpty()) {
                free++;
                continue;
            }
            String id = JsonUtil.itemId(stack);
            items.addProperty(id, stack.getCount() + (items.has(id) ? items.get(id).getAsInt() : 0));
        }
        JsonObject entry = new JsonObject();
        entry.addProperty("block", JsonUtil.blockId(mc.level.getBlockState(open)));
        entry.addProperty("dimension", dimension());
        entry.add("pos", JsonUtil.pos(open));
        entry.addProperty("slots", slots);
        entry.addProperty("free", free);
        entry.add("items", items);
        String key = dimension() + " " + open.toShortString();
        JsonObject old = containers.getAsJsonObject(key);
        boolean same = old != null && old.get("items").equals(items) && old.get("block").equals(entry.get("block"));
        entry.addProperty("seen", System.currentTimeMillis());
        containers.add(key, entry);
        dirty |= !same;
    }

    // ------------------------------------------------------------------ notes

    public JsonObject note(String name, String text, BlockPos pos) {
        requireWorld();
        if (name == null || name.isBlank() || name.length() > 80) {
            throw new BridgeException("a note needs a name of 1 to 80 characters");
        }
        if (text == null || text.isBlank() || text.length() > MAX_TEXT) {
            throw new BridgeException("a note needs a text of 1 to " + MAX_TEXT + " characters");
        }
        if (!notes.has(name) && notes.size() >= MAX_NOTES) {
            throw new BridgeException("too many notes (" + MAX_NOTES + "): merge or delete some");
        }
        JsonObject note = new JsonObject();
        note.addProperty("text", text);
        if (pos != null) {
            note.add("pos", JsonUtil.pos(pos));
            note.addProperty("dimension", dimension());
        }
        note.addProperty("updated", System.currentTimeMillis());
        notes.add(name, note);
        save();
        return JsonUtil.obj("saved", name);
    }

    public JsonObject delete(String name) {
        requireWorld();
        if (name == null || notes.remove(name) == null) {
            throw new BridgeException("no note named '" + name + "'");
        }
        save();
        return JsonUtil.obj("deleted", name);
    }

    public JsonObject overview() {
        requireWorld();
        prune();
        JsonObject o = new JsonObject();
        JsonObject list = new JsonObject();
        for (Map.Entry<String, JsonElement> e : notes.entrySet()) {
            JsonObject note = e.getValue().getAsJsonObject().deepCopy();
            note.addProperty("age", age(note.remove("updated").getAsLong()));
            distance(note);
            list.add(e.getKey(), note);
        }
        o.add("notes", list);
        o.addProperty("known_containers", containers.size());
        return o;
    }

    /** Known containers holding an item (id or part of it), or all of them, nearest first. */
    public JsonObject find(String item, int limit) {
        requireWorld();
        prune();
        String wanted = item == null ? "" : item.toLowerCase(Locale.ROOT).trim().replace(' ', '_');
        List<JsonObject> found = new ArrayList<>();
        long total = 0;
        for (Map.Entry<String, JsonElement> e : containers.entrySet()) {
            JsonObject entry = e.getValue().getAsJsonObject().deepCopy();
            JsonObject match = new JsonObject();
            for (Map.Entry<String, JsonElement> i : entry.getAsJsonObject("items").entrySet()) {
                if (i.getKey().contains(wanted)) {
                    match.add(i.getKey(), i.getValue());
                    total += i.getValue().getAsInt();
                }
            }
            if (match.size() == 0 && !wanted.isEmpty()) {
                continue;
            }
            entry.add("items", match);
            entry.addProperty("seen", age(entry.get("seen").getAsLong()));
            distance(entry);
            found.add(entry);
        }
        found.sort(Comparator.comparingDouble(o -> o.has("distance") ? o.get("distance").getAsDouble() : 1e9));
        JsonArray list = new JsonArray();
        found.stream().limit(limit).forEach(list::add);
        JsonObject o = new JsonObject();
        o.addProperty("containers", found.size());
        if (!wanted.isEmpty()) {
            o.addProperty("total_items", total);
        }
        o.add("found", list);
        o.addProperty("note", "content as last seen when opened; open the container to be sure");
        return o;
    }

    /** Short text for the context given at the start of a session. */
    public String markdown() {
        if (file == null || notes.size() == 0 && containers.size() == 0) {
            return "";
        }
        StringBuilder md = new StringBuilder("\n## Memory of this world (notes of earlier sessions)\n");
        List<Map.Entry<String, JsonElement>> list = new ArrayList<>(notes.entrySet());
        list.sort(Comparator.comparingLong(e -> -e.getValue().getAsJsonObject().get("updated").getAsLong()));
        for (int i = 0; i < Math.min(15, list.size()); i++) {
            JsonObject note = list.get(i).getValue().getAsJsonObject();
            md.append("- ").append(list.get(i).getKey());
            if (note.has("pos")) {
                JsonObject p = note.getAsJsonObject("pos");
                md.append(" @ ").append(p.get("x").getAsInt()).append(' ').append(p.get("y").getAsInt())
                        .append(' ').append(p.get("z").getAsInt());
            }
            String text = note.get("text").getAsString().replace('\n', ' ');
            md.append(" : ").append(text.length() > 160 ? text.substring(0, 160) + "..." : text).append('\n');
        }
        if (list.size() > 15) {
            md.append("- ").append(list.size() - 15).append(" more notes in pi_memory\n");
        }
        return md.append("- ").append(containers.size())
                .append(" known containers: pi_memory op=find item=...\n").toString();
    }

    private void distance(JsonObject o) {
        if (o.has("pos") && o.get("dimension").getAsString().equals(dimension())) {
            JsonObject p = o.getAsJsonObject("pos");
            o.addProperty("distance", JsonUtil.round(Math.sqrt(mc.player.blockPosition().distSqr(
                    new BlockPos(p.get("x").getAsInt(), p.get("y").getAsInt(), p.get("z").getAsInt())))));
        }
    }

    /** Forgets the containers that are gone, as far as the loaded chunks can tell. */
    private void prune() {
        int before = containers.size();
        containers.entrySet().removeIf(e -> {
            JsonObject entry = e.getValue().getAsJsonObject();
            JsonObject p = entry.getAsJsonObject("pos");
            BlockPos pos = new BlockPos(p.get("x").getAsInt(), p.get("y").getAsInt(), p.get("z").getAsInt());
            return entry.get("dimension").getAsString().equals(dimension())
                    && mc.level.getChunkSource().hasChunk(pos.getX() >> 4, pos.getZ() >> 4)
                    && !mc.level.getBlockState(pos).hasBlockEntity();
        });
        dirty |= containers.size() != before;
    }

    private static String age(long time) {
        long minutes = Math.max(0, System.currentTimeMillis() - time) / 60000;
        return minutes < 60 ? minutes + " min ago" : minutes < 2880 ? minutes / 60 + " h ago"
                : minutes / 1440 + " days ago";
    }

    private String dimension() {
        return mc.level.dimension().location().toString();
    }

    private void requireWorld() {
        if (mc.level == null || mc.player == null) {
            throw new BridgeException("not in a world");
        }
        if (file == null) {
            load();
        }
    }

    // ------------------------------------------------------------------- file

    private void load() {
        String world;
        if (mc.getSingleplayerServer() != null) {
            world = "solo_" + mc.getSingleplayerServer().getWorldPath(LevelResource.ROOT).toAbsolutePath().normalize()
                    .getFileName();
        } else if (mc.getCurrentServer() != null) {
            world = "server_" + mc.getCurrentServer().ip;
        } else {
            world = "unknown";
        }
        // The hash keeps two names apart when they only differ by replaced characters.
        file = FMLPaths.CONFIGDIR.get().resolve("piagent").resolve("memory").resolve(
                world.replaceAll("[^A-Za-z0-9._-]", "_") + "_" + Integer.toHexString(world.hashCode()) + ".json");
        notes = new JsonObject();
        containers = new JsonObject();
        dirty = false;
        if (!Files.exists(file)) {
            return;
        }
        try {
            JsonObject saved = JsonParser.parseString(Files.readString(file, StandardCharsets.UTF_8)).getAsJsonObject();
            notes = saved.getAsJsonObject("notes");
            containers = saved.getAsJsonObject("containers");
        } catch (Exception e) {
            LOG.warn("PI Agent memory {} is unreadable, keeping it as .bad", file, e);
            notes = new JsonObject();
            containers = new JsonObject();
            try {
                Files.move(file, file.resolveSibling(file.getFileName() + ".bad"), StandardCopyOption.REPLACE_EXISTING);
            } catch (IOException ignored) {
            }
        }
    }

    /** Written next to the file and moved over it, so that a crash cannot leave half a file. */
    private void save() {
        JsonObject o = new JsonObject();
        o.add("notes", notes);
        o.add("containers", containers);
        try {
            Files.createDirectories(file.getParent());
            Path temp = file.resolveSibling(file.getFileName() + ".tmp");
            Files.writeString(temp, JsonUtil.PRETTY.toJson(o), StandardCharsets.UTF_8);
            Files.move(temp, file, StandardCopyOption.REPLACE_EXISTING);
            dirty = false;
        } catch (IOException e) {
            LOG.warn("PI Agent memory could not be saved", e);
        }
    }
}
