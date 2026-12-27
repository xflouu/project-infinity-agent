package cc.onlymodels.piagent;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.mojang.blaze3d.platform.NativeImage;
import com.mojang.blaze3d.platform.GlStateManager;
import net.minecraft.client.KeyMapping;
import net.minecraft.client.Minecraft;
import net.minecraft.client.Screenshot;
import net.minecraft.core.BlockPos;
import net.minecraft.core.Direction;
import net.minecraft.world.InteractionHand;
import net.minecraft.world.entity.Entity;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.phys.EntityHitResult;
import net.minecraft.world.phys.Vec3;

import java.nio.file.Files;
import java.nio.file.Path;

/** Low level, single-shot client actions. Every call must run on the client thread. */
public final class Actions {
    private final Minecraft mc;
    private final EventLog events;

    public Actions(Minecraft mc, EventLog events) {
        this.mc = mc;
        this.events = events;
    }

    public JsonObject lookAt(Vec3 target) {
        if (mc.player == null) {
            throw new BridgeException("no player");
        }
        Vec3 eye = mc.player.getEyePosition();
        double dx = target.x - eye.x;
        double dy = target.y - eye.y;
        double dz = target.z - eye.z;
        double horizontal = Math.sqrt(dx * dx + dz * dz);
        float yaw = (float) (Math.toDegrees(Math.atan2(dz, dx)) - 90.0);
        float pitch = (float) (-Math.toDegrees(Math.atan2(dy, horizontal)));
        setRotation(yaw, pitch);
        JsonObject o = JsonUtil.ok();
        o.addProperty("yaw", JsonUtil.round(yaw));
        o.addProperty("pitch", JsonUtil.round(pitch));
        return o;
    }

    public JsonObject look(float yaw, float pitch) {
        if (mc.player == null) {
            throw new BridgeException("no player");
        }
        setRotation(yaw, Math.max(-90f, Math.min(90f, pitch)));
        JsonObject o = JsonUtil.ok();
        o.addProperty("yaw", yaw);
        o.addProperty("pitch", pitch);
        return o;
    }

    public void setRotation(float yaw, float pitch) {
        if (mc.player == null) {
            return;
        }
        mc.player.setYRot(yaw);
        mc.player.setXRot(pitch);
        mc.player.setYHeadRot(yaw);
        mc.player.yBodyRot = yaw;
    }

    public JsonObject lookAt(BlockPos pos, Direction face) {
        Vec3 center = Vec3.atCenterOf(pos);
        if (face != null) {
            center = center.add(face.getStepX() * 0.5, face.getStepY() * 0.5, face.getStepZ() * 0.5);
        }
        return lookAt(center);
    }

    public JsonObject chat(String message) {
        if (mc.player == null || mc.player.connection == null) {
            throw new BridgeException("not connected to a world");
        }
        if (message.startsWith("/")) {
            if (!AgentConfig.ALLOW_COMMANDS.get()) {
                throw new BridgeException("commands are disabled (allow_commands in config/piagent-client.toml)");
            }
            mc.player.connection.sendCommand(message.substring(1));
        } else {
            mc.player.connection.sendChat(message);
        }
        JsonObject o = JsonUtil.ok();
        o.addProperty("sent", message);
        return o;
    }

    public JsonObject selectSlot(int slot) {
        if (mc.player == null) {
            throw new BridgeException("no player");
        }
        if (slot < 0 || slot > 8) {
            throw new BridgeException("hotbar slot must be 0..8");
        }
        mc.player.getInventory().selected = slot;
        if (mc.player.connection != null) {
            mc.player.connection.send(new net.minecraft.network.protocol.game.ServerboundSetCarriedItemPacket(slot));
        }
        JsonObject o = JsonUtil.ok();
        o.addProperty("selected", slot);
        return o;
    }

    /** Inventory index (0..35, hotbar first) of an item, or -1. */
    public int findItem(String id) {
        String norm = id.contains(":") ? id : "minecraft:" + id;
        for (int i = 0; i < 36; i++) {
            if (JsonUtil.itemId(mc.player.getInventory().getItem(i)).equals(norm)) {
                return i;
            }
        }
        return -1;
    }

    /** Holds the item of an inventory index, swapping it into the hotbar when needed. */
    public JsonObject equip(int index) {
        if (index < 9) {
            return selectSlot(index);
        }
        if (mc.gameMode == null || mc.player.containerMenu != mc.player.inventoryMenu) {
            throw new BridgeException("close the open container first");
        }
        int selected = mc.player.getInventory().selected;
        int slot = selected == 8 ? 7 : 8;
        for (int i = 0; i < 9; i++) {
            if (mc.player.getInventory().getItem(i).isEmpty()) {
                slot = i;
                break;
            }
        }
        mc.gameMode.handleInventoryMouseClick(mc.player.inventoryMenu.containerId, index, slot,
                net.minecraft.world.inventory.ClickType.SWAP, mc.player);
        return selectSlot(slot);
    }

    /** Fastest tool of the whole inventory that really harvests the block. */
    public void equipBestTool(BlockState state, BlockPos pos) {
        int best = -1;
        float bestSpeed = 1.0f;
        boolean needsTool = state.requiresCorrectToolForDrops();
        for (int i = 0; i < 36; i++) {
            ItemStack stack = mc.player.getInventory().getItem(i);
            if (stack.isEmpty() || stack.isDamageableItem() && stack.getMaxDamage() - stack.getDamageValue() < 3
                    || needsTool && !stack.isCorrectToolForDrops(state)) {
                continue;
            }
            float speed = stack.getDestroySpeed(state) + (i < 9 ? 0.01f : 0f);
            if (speed > bestSpeed + 0.01f || best < 0 && needsTool) {
                best = i;
                bestSpeed = speed;
            }
        }
        if (best >= 0 && best != mc.player.getInventory().selected) {
            equip(best);
        }
    }

    public double eyeDistance(BlockPos pos) {
        return mc.player.getEyePosition().distanceTo(Vec3.atCenterOf(pos));
    }

    /** The face of the block that looks at the player. */
    public Direction faceToward(BlockPos pos) {
        Vec3 d = mc.player.getEyePosition().subtract(Vec3.atCenterOf(pos));
        return Direction.getNearest(d.x, d.y, d.z);
    }

    public Vec3 faceCenter(BlockPos pos, Direction face) {
        return Vec3.atCenterOf(pos).add(face.getStepX() * 0.5, face.getStepY() * 0.5, face.getStepZ() * 0.5);
    }

    public JsonObject interactEntity(int entityId) {
        if (mc.player == null || mc.gameMode == null || mc.level == null) {
            throw new BridgeException("no player");
        }
        Entity entity = mc.level.getEntity(entityId);
        if (entity == null) {
            throw new BridgeException("entity " + entityId + " not loaded");
        }
        // Same order as a vanilla right click: the exact spot, the entity, then the item itself.
        InteractionHand hand = InteractionHand.MAIN_HAND;
        EntityHitResult hit = new EntityHitResult(entity, entity.getBoundingBox().getCenter());
        if (!mc.gameMode.interactAt(mc.player, entity, hit, hand).consumesAction()
                && !mc.gameMode.interact(mc.player, entity, hand).consumesAction()
                && !mc.player.getMainHandItem().isEmpty()) {
            mc.gameMode.useItem(mc.player, hand);
        }
        mc.player.swing(hand);
        JsonObject o = JsonUtil.ok();
        o.addProperty("entity", entityId);
        return o;
    }

    public JsonObject drop(boolean all) {
        if (mc.player == null || mc.gameMode == null) {
            throw new BridgeException("no player");
        }
        if (mc.player.drop(all)) {
            mc.player.swing(InteractionHand.MAIN_HAND);
        }
        return JsonUtil.ok();
    }

    public JsonObject swapOffhand() {
        if (mc.player == null) {
            throw new BridgeException("no player");
        }
        press(mc.options.keySwapOffhand, true);
        press(mc.options.keySwapOffhand, false);
        return JsonUtil.ok();
    }

    public JsonObject pressKey(String name, boolean down) {
        KeyMapping key = key(name);
        press(key, down);
        JsonObject o = JsonUtil.ok();
        o.addProperty("key", name);
        o.addProperty("down", down);
        return o;
    }

    private void press(KeyMapping key, boolean down) {
        key.setDown(down);
    }

    private KeyMapping key(String name) {
        return switch (name) {
            case "forward", "up" -> mc.options.keyUp;
            case "back", "down" -> mc.options.keyDown;
            case "left" -> mc.options.keyLeft;
            case "right" -> mc.options.keyRight;
            case "jump" -> mc.options.keyJump;
            case "sneak", "shift" -> mc.options.keyShift;
            case "sprint" -> mc.options.keySprint;
            case "attack" -> mc.options.keyAttack;
            case "use" -> mc.options.keyUse;
            case "inventory" -> mc.options.keyInventory;
            case "pick" -> mc.options.keyPickItem;
            case "drop" -> mc.options.keyDrop;
            case "ultimine" -> {
                for (KeyMapping mapping : mc.options.keyMappings) {
                    if (mapping.getName().equals("key.ftbultimine")) {
                        yield mapping;
                    }
                }
                throw new BridgeException("FTB Ultimine is not installed");
            }
            default -> throw new BridgeException("unknown key " + name);
        };
    }

    public void releaseMovement() {
        for (KeyMapping key : new KeyMapping[]{mc.options.keyUp, mc.options.keyDown, mc.options.keyLeft,
                mc.options.keyRight, mc.options.keyJump, mc.options.keySprint}) {
            key.setDown(false);
        }
    }

    public void releaseAll() {
        releaseMovement();
        mc.options.keyShift.setDown(false);
        mc.options.keyUse.setDown(false);
        mc.options.keyAttack.setDown(false);
        for (KeyMapping mapping : mc.options.keyMappings) {
            if (mapping.getName().equals("key.ftbultimine")) {
                mapping.setDown(false);
            }
        }
    }

    public JsonObject screenshot(String name) {
        if (name != null) {
            name = name.replaceAll("[^A-Za-z0-9_-]", "_");
        }
        JsonObject o = JsonUtil.ok();
        try {
            int width = mc.getWindow().getWidth();
            int height = mc.getWindow().getHeight();
            NativeImage image = new NativeImage(width, height, false);
            GlStateManager._bindTexture(mc.getMainRenderTarget().getColorTextureId());
            image.downloadTexture(0, false);
            image.flipY();
            if (width > 1280) { // big enough to read, small enough to send to a model
                NativeImage small = new NativeImage(1280, Math.max(1, height * 1280 / width), false);
                image.resizeSubRectTo(0, 0, width, height, small);
                image.close();
                image = small;
            }
            Path dir = mc.gameDirectory.toPath().resolve("screenshots");
            Files.createDirectories(dir);
            String file = (name == null || name.isBlank() ? "piagent-" + System.currentTimeMillis() : name) + ".png";
            Path path = dir.resolve(file);
            image.writeToFile(path);
            image.close();
            o.addProperty("file", path.toAbsolutePath().normalize().toString());
        } catch (Throwable t) {
            try {
                String file = (name == null || name.isBlank() ? "piagent-" + System.currentTimeMillis() : name);
                Screenshot.grab(mc.gameDirectory, file, mc.getMainRenderTarget(), c -> {
                });
                o.addProperty("file", mc.gameDirectory.toPath().resolve("screenshots").resolve(file + ".png").toAbsolutePath().normalize().toString());
                o.addProperty("fallback", true);
            } catch (Throwable t2) {
                throw new BridgeException("screenshot failed: " + t2.getMessage(), t2);
            }
        }
        events.add("screenshot", o.deepCopy());
        return o;
    }

    public JsonArray keys() {
        JsonArray a = new JsonArray();
        for (String name : new String[]{"forward", "back", "left", "right", "jump", "sneak", "sprint", "attack", "use"}) {
            JsonObject o = new JsonObject();
            o.addProperty("name", name);
            o.addProperty("down", key(name).isDown());
            a.add(o);
        }
        return a;
    }
}
