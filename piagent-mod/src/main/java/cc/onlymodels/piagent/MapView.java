package cc.onlymodels.piagent;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import net.minecraft.client.Minecraft;
import net.minecraft.core.BlockPos;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.level.levelgen.Heightmap;

import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Set;

/** Compact text maps: one character per block and a legend, instead of one JSON object per block. */
public final class MapView {
    private static final String MACHINES = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    private static final String BLOCKS = "abcdefghijklmnopqrstuvwxyz#%&*+=~$!^:;<>/|(){}[]";

    private final Minecraft mc;

    public MapView(Minecraft mc) {
        this.mc = mc;
    }

    /** Horizontal slices from {@code minY} to {@code maxY}. Equal consecutive slices are merged. */
    public JsonObject layers(BlockPos center, int radius, int minY, int maxY) {
        minY = Math.max(minY, mc.level.getMinBuildHeight());
        maxY = Math.min(maxY, mc.level.getMaxBuildHeight() - 1);
        if (maxY < minY || maxY - minY > 63) {
            throw new BridgeException("the map covers 1 to 64 layers inside the world height");
        }
        Legend legend = new Legend();
        JsonArray layers = new JsonArray();
        JsonArray empty = new JsonArray();
        String previous = null;
        BlockPos player = mc.player.blockPosition();
        BlockPos.MutableBlockPos pos = new BlockPos.MutableBlockPos();
        for (int y = minY; y <= maxY; y++) {
            JsonArray rows = new JsonArray();
            boolean any = false;
            for (int z = center.getZ() - radius; z <= center.getZ() + radius; z++) {
                StringBuilder row = new StringBuilder(radius * 2 + 1);
                for (int x = center.getX() - radius; x <= center.getX() + radius; x++) {
                    pos.set(x, y, z);
                    char c = legend.symbol(pos);
                    any |= c != '.';
                    row.append(pos.equals(player) ? '@' : c);
                }
                rows.add(row.toString());
            }
            String text = rows.toString();
            if (!any && !text.contains("@")) {
                empty.add(y);
                previous = null;
            } else if (text.equals(previous)) {
                layers.get(layers.size() - 1).getAsJsonObject().addProperty("to_y", y);
            } else {
                JsonObject layer = new JsonObject();
                layer.addProperty("y", y);
                layer.add("rows", rows);
                layers.add(layer);
                previous = text;
            }
        }
        JsonObject o = header(center, radius, legend);
        o.add("empty_y", empty);
        o.add("layers", layers);
        return o;
    }

    /** Seen from above: the top block of each column and its height relative to the player. */
    public JsonObject surface(BlockPos center, int radius) {
        Legend legend = new Legend();
        JsonArray rows = new JsonArray();
        JsonArray heights = new JsonArray();
        BlockPos player = mc.player.blockPosition();
        for (int z = center.getZ() - radius; z <= center.getZ() + radius; z++) {
            StringBuilder row = new StringBuilder();
            StringBuilder height = new StringBuilder();
            for (int x = center.getX() - radius; x <= center.getX() + radius; x++) {
                int y = mc.level.getHeight(Heightmap.Types.WORLD_SURFACE, x, z) - 1;
                boolean ground = y >= mc.level.getMinBuildHeight();
                char c = ground ? legend.symbol(new BlockPos(x, y, z))
                        : mc.level.getChunkSource().hasChunk(x >> 4, z >> 4) ? '.' : '?';
                row.append(x == player.getX() && z == player.getZ() ? '@' : c);
                height.append(height.length() == 0 ? "" : " ").append(ground ? y + 1 - player.getY() : "_");
            }
            rows.add(row.toString());
            heights.add(height.toString());
        }
        JsonObject o = header(center, radius, legend);
        o.addProperty("player_y", player.getY());
        o.add("rows", rows);
        o.add("standing_height_vs_player", heights);
        return o;
    }

    private static JsonObject header(BlockPos center, int radius, Legend legend) {
        JsonObject o = new JsonObject();
        o.addProperty("x_from", center.getX() - radius);
        o.addProperty("z_from", center.getZ() - radius);
        o.addProperty("size", radius * 2 + 1);
        o.addProperty("reading", "rows[i][j] is the block at x = x_from + j, z = z_from + i. "
                + ". = air, ? = not loaded, @ = player, capitals and digits = blocks with a content (chests, machines)");
        o.add("legend", legend.json());
        return o;
    }

    private final class Legend {
        private final Map<Block, Character> symbols = new LinkedHashMap<>();
        private final Set<Character> used = new HashSet<>();
        private final Map<Block, Integer> counts = new HashMap<>();

        char symbol(BlockPos pos) {
            if (!mc.level.getChunkSource().hasChunk(pos.getX() >> 4, pos.getZ() >> 4)) {
                return '?';
            }
            BlockState state = mc.level.getBlockState(pos);
            if (state.isAir()) {
                return '.';
            }
            counts.merge(state.getBlock(), 1, Integer::sum);
            return symbols.computeIfAbsent(state.getBlock(), b -> pick(state));
        }

        /** The initial of the block when it is free, so that maps stay readable. */
        private char pick(BlockState state) {
            String alphabet = state.hasBlockEntity() ? MACHINES : BLOCKS;
            String id = JsonUtil.blockId(state);
            String name = id.substring(id.indexOf(':') + 1);
            for (char c : (state.hasBlockEntity() ? name.toUpperCase(java.util.Locale.ROOT) : name).toCharArray()) {
                if (alphabet.indexOf(c) >= 0 && used.add(c)) {
                    return c;
                }
            }
            for (char c : alphabet.toCharArray()) {
                if (used.add(c)) {
                    return c;
                }
            }
            // Out of ASCII: continue with Greek and Cyrillic letters rather than reuse a symbol.
            for (char c = '\u03b1'; c < '\u0500'; c++) {
                if (Character.isLetter(c) && used.add(c)) {
                    return c;
                }
            }
            return '\u25a1';
        }

        JsonObject json() {
            JsonObject o = new JsonObject();
            symbols.forEach((block, c) -> o.addProperty(String.valueOf(c),
                    JsonUtil.blockId(block.defaultBlockState()) + " x" + counts.get(block)));
            return o;
        }
    }
}
