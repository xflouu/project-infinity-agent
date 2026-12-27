package cc.onlymodels.piagent;

import net.minecraft.core.BlockPos;

import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.List;

/**
 * Holds the FTB Ultimine key and waits until the server has selected the wanted block with the wanted shape.
 * Goes through reflection because FTB Ultimine is optional and has no client API.
 */
final class Ultimine {
    private static final String PKG = "dev.ftb.mods.ftbultimine.";

    private final Actions actions;
    private final String shape;
    private final boolean breaking;
    private List<BlockPos> selected = List.of();
    private int blocks;
    private int ticks;
    private int cycledFrom = -1;

    /** @param breaking true for mining, which also needs a valid tool, food and no cooldown. */
    Ultimine(Actions actions, String shape, boolean breaking) {
        this.actions = actions;
        this.shape = shape;
        this.breaking = breaking;
        List<String> names = new ArrayList<>();
        try {
            int count = (int) Class.forName(PKG + "shape.ShapeRegistry").getMethod("shapeCount").invoke(null);
            for (int i = 0; i < count; i++) {
                names.add(shapeName(i));
            }
        } catch (ReflectiveOperationException e) {
            throw unavailable(e);
        }
        if (!names.contains(shape)) {
            throw new BridgeException("unknown ultimine shape '" + shape + "', use one of " + names);
        }
    }

    /** Call every tick while looking at the block. @return true once a click acts on the whole selection. */
    boolean ready(BlockPos pos) {
        actions.pressKey("ultimine", true);
        if (++ticks > 100) {
            throw new BridgeException("ultimine did not select this block: it must be visible, and the player needs "
                    + "food and a tool (or the cooldown is not over)");
        }
        if (ticks < 4) {
            return false; // the key and the new view angle must reach the server first
        }
        try {
            Object mod = Class.forName(PKG + "FTBUltimine").getField("instance").get(null);
            Object client = mod.getClass().getField("proxy").get(mod);
            int index = (int) read(client, "shapeIdx");
            selected = positions(read(client, "shapeBlocks"));
            blocks = (int) read(client, "actualBlocks");
            if (index == cycledFrom || !selected.contains(pos)) {
                return false;
            }
            if (!shapeName(index).equals(shape)) {
                cycledFrom = index;
                Object packet = Class.forName(PKG + "net.ModeChangedPacket").getConstructor(boolean.class)
                        .newInstance(true);
                packet.getClass().getMethod("sendToServer").invoke(packet);
                return false;
            }
            return !breaking || (boolean) read(client, "canUltimine");
        } catch (ReflectiveOperationException e) {
            throw unavailable(e);
        }
    }

    /** shortcut: FTB Ultimine only lists the nearest 256 blocks here (render_outline), blocks() is the real count. */
    boolean selects(BlockPos pos) {
        return selected.contains(pos);
    }

    int blocks() {
        return blocks;
    }

    @SuppressWarnings("unchecked")
    private static List<BlockPos> positions(Object list) {
        return (List<BlockPos>) list;
    }

    private static Object read(Object client, String name) throws ReflectiveOperationException {
        Field field = client.getClass().getDeclaredField(name);
        field.setAccessible(true);
        return field.get(client);
    }

    private static String shapeName(int index) throws ReflectiveOperationException {
        Object shape = Class.forName(PKG + "shape.ShapeRegistry").getMethod("getShape", int.class).invoke(null, index);
        return (String) Class.forName(PKG + "shape.Shape").getMethod("getName").invoke(shape);
    }

    private static BridgeException unavailable(ReflectiveOperationException e) {
        return new BridgeException("FTB Ultimine is missing or not compatible: " + e, e);
    }
}
