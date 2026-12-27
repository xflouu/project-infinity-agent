package cc.onlymodels.piagent;

import net.minecraft.core.BlockPos;
import net.minecraft.core.Direction;
import net.minecraft.tags.BlockTags;
import net.minecraft.tags.FluidTags;
import net.minecraft.world.level.BlockGetter;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.level.block.FenceGateBlock;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.phys.shapes.VoxelShape;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.PriorityQueue;
import java.util.function.Predicate;

/**
 * Small A* over walkable blocks: walks, steps up one block, drops up to three, climbs ladders, swims
 * and goes through wooden doors and gates. It never breaks or places blocks and avoids harmful ones.
 */
public final class Pathfinder {
    private static final int[][] DIRS = {
            {1, 0}, {-1, 0}, {0, 1}, {0, -1}, {1, 1}, {1, -1}, {-1, 1}, {-1, -1}
    };
    private static final int MAX_FALL = 3;

    /** @param complete false when the goal was not reached and the path only gets closer to it. */
    public record Result(List<BlockPos> path, boolean complete) {
    }

    private Pathfinder() {
    }

    public static Result find(BlockGetter level, BlockPos start, BlockPos target, Predicate<BlockPos> goal,
                              int maxNodes) {
        Map<BlockPos, Double> gScore = new HashMap<>();
        Map<BlockPos, BlockPos> parent = new HashMap<>();
        PriorityQueue<Node> open = new PriorityQueue<>(Comparator.comparingDouble(Node::f));
        gScore.put(start, 0.0);
        double startH = heuristic(start, target);
        open.add(new Node(start, 0.0, startH));
        BlockPos closest = start;
        double closestH = startH;
        int expanded = 0;
        while (!open.isEmpty() && expanded < maxNodes) {
            Node node = open.poll();
            if (goal.test(node.pos)) {
                return new Result(reconstruct(parent, node.pos), true);
            }
            if (node.g > gScore.getOrDefault(node.pos, Double.MAX_VALUE)) {
                continue;
            }
            expanded++;
            double h = heuristic(node.pos, target);
            if (h < closestH) {
                closestH = h;
                closest = node.pos;
            }
            for (Step step : neighbors(level, node.pos)) {
                double g = node.g + step.cost;
                if (g >= gScore.getOrDefault(step.pos, Double.MAX_VALUE)) {
                    continue;
                }
                gScore.put(step.pos, g);
                parent.put(step.pos, node.pos);
                open.add(new Node(step.pos, g, g + heuristic(step.pos, target)));
            }
        }
        if (startH - closestH < 1.5) {
            return new Result(List.of(), false);
        }
        return new Result(reconstruct(parent, closest), false);
    }

    private static List<BlockPos> reconstruct(Map<BlockPos, BlockPos> parent, BlockPos end) {
        List<BlockPos> path = new ArrayList<>();
        for (BlockPos cur = end; cur != null; cur = parent.get(cur)) {
            path.add(cur);
        }
        java.util.Collections.reverse(path);
        if (path.size() > 1) {
            path.remove(0);
        }
        return path;
    }

    private static List<Step> neighbors(BlockGetter level, BlockPos feet) {
        List<Step> out = new ArrayList<>(10);
        boolean headroom = clear(level, feet.above(2));
        for (int[] dir : DIRS) {
            BlockPos side = feet.offset(dir[0], 0, dir[1]);
            if (!isLoaded(level, side)) {
                continue;
            }
            if (dir[0] != 0 && dir[1] != 0) {
                BlockPos a = feet.offset(dir[0], 0, 0);
                BlockPos b = feet.offset(0, 0, dir[1]);
                // Only cut a corner when both sides are open and at least one of them has a floor.
                if (standable(level, side) && open(level, a) && open(level, b)
                        && (standable(level, a) || standable(level, b))) {
                    out.add(new Step(side, 1.4142 + penalty(level, side)));
                }
                continue;
            }
            if (standable(level, side)) {
                out.add(new Step(side, 1.0 + penalty(level, side)));
                continue;
            }
            BlockPos up = side.above();
            if (headroom && standable(level, up)) {
                out.add(new Step(up, 2.0 + penalty(level, up)));
                continue;
            }
            if (open(level, side)) {
                for (int drop = 1; drop <= MAX_FALL; drop++) {
                    BlockPos down = side.below(drop);
                    if (!clear(level, down)) {
                        break;
                    }
                    if (standable(level, down)) {
                        out.add(new Step(down, 1.0 + drop * 0.8 + penalty(level, down)));
                        break;
                    }
                }
            }
        }
        if (climbable(level, feet) || water(level, feet)) {
            BlockPos up = feet.above();
            if (clear(level, up) && headroom) {
                out.add(new Step(up, 1.5));
            }
        }
        BlockPos down = feet.below();
        if ((climbable(level, down) || water(level, down)) && clear(level, down)) {
            out.add(new Step(down, 1.5));
        }
        return out;
    }

    private static double penalty(BlockGetter level, BlockPos pos) {
        double cost = water(level, pos) ? 3.0 : 0.0;
        if (door(level.getBlockState(pos))) {
            cost += 1.5;
        }
        return cost + (nearDrop(level, pos) ? 0.6 : 0.0);
    }

    private static double heuristic(BlockPos from, BlockPos to) {
        double dx = from.getX() - to.getX();
        double dy = from.getY() - to.getY();
        double dz = from.getZ() - to.getZ();
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    }

    /** The player can stay with its feet in this block. */
    public static boolean standable(BlockGetter level, BlockPos feet) {
        if (!open(level, feet)) {
            return false;
        }
        if (water(level, feet) || climbable(level, feet)) {
            return true;
        }
        BlockPos under = feet.below();
        BlockState below = level.getBlockState(under);
        if (below.is(Blocks.MAGMA_BLOCK) || below.is(BlockTags.CAMPFIRES) || below.is(Blocks.CACTUS)) {
            return false;
        }
        if (!level.getBlockState(feet).getCollisionShape(level, feet).isEmpty() && !door(level.getBlockState(feet))) {
            return true; // slab, carpet, snow layer: the floor is inside the feet block itself
        }
        VoxelShape floor = below.getCollisionShape(level, under);
        return !floor.isEmpty() && floor.max(Direction.Axis.Y) <= 1.0 && floor.max(Direction.Axis.Y) > 0.5;
    }

    /** Feet and head both fit here, whether or not there is a floor. */
    private static boolean open(BlockGetter level, BlockPos feet) {
        return clear(level, feet.above()) && (clear(level, feet) || lowFloor(level, feet));
    }

    private static boolean lowFloor(BlockGetter level, BlockPos pos) {
        BlockState state = level.getBlockState(pos);
        if (harmful(state)) {
            return false;
        }
        VoxelShape shape = state.getCollisionShape(level, pos);
        return !shape.isEmpty() && shape.max(Direction.Axis.Y) <= 0.5;
    }

    private static boolean clear(BlockGetter level, BlockPos pos) {
        BlockState state = level.getBlockState(pos);
        if (harmful(state)) {
            return false;
        }
        return door(state) || state.is(BlockTags.CLIMBABLE) || state.getCollisionShape(level, pos).isEmpty();
    }

    private static boolean harmful(BlockState state) {
        return state.getFluidState().is(FluidTags.LAVA) || state.is(BlockTags.FIRE)
                || state.is(Blocks.SWEET_BERRY_BUSH) || state.is(Blocks.WITHER_ROSE) || state.is(Blocks.COBWEB)
                || state.is(Blocks.POWDER_SNOW) || state.is(Blocks.NETHER_PORTAL) || state.is(Blocks.END_PORTAL)
                || state.is(Blocks.CACTUS);
    }

    public static boolean door(BlockState state) {
        return state.is(BlockTags.WOODEN_DOORS) || state.getBlock() instanceof FenceGateBlock;
    }

    public static boolean climbable(BlockGetter level, BlockPos pos) {
        return level.getBlockState(pos).is(BlockTags.CLIMBABLE);
    }

    private static boolean water(BlockGetter level, BlockPos pos) {
        return level.getBlockState(pos).getFluidState().is(FluidTags.WATER);
    }

    /** True when stepping off this block would be a dangerous fall (typical on skyblock islands). */
    public static boolean nearDrop(BlockGetter level, BlockPos feet) {
        for (Direction d : Direction.Plane.HORIZONTAL) {
            if (deepDrop(level, feet.relative(d))) {
                return true;
            }
        }
        return false;
    }

    public static boolean deepDrop(BlockGetter level, BlockPos feet) {
        for (int i = 0; i <= MAX_FALL + 1; i++) {
            BlockState state = level.getBlockState(feet.below(i));
            if (state.getFluidState().is(FluidTags.LAVA)) {
                return true;
            }
            if (!state.getCollisionShape(level, feet.below(i)).isEmpty() || !state.getFluidState().isEmpty()) {
                return false;
            }
        }
        return true;
    }

    private static boolean isLoaded(BlockGetter level, BlockPos pos) {
        return !(level instanceof Level real) || real.getChunkSource().hasChunk(pos.getX() >> 4, pos.getZ() >> 4);
    }

    private record Node(BlockPos pos, double g, double f) {
    }

    private record Step(BlockPos pos, double cost) {
    }
}
