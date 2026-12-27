package cc.onlymodels.piagent;

import net.minecraft.client.Minecraft;
import net.minecraft.core.BlockPos;
import net.minecraft.core.Direction;
import net.minecraft.world.InteractionHand;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.level.block.state.properties.BlockStateProperties;
import net.minecraft.world.phys.BlockHitResult;
import net.minecraft.world.phys.Vec3;

import java.util.List;
import java.util.function.Predicate;

/** Follows a path with the normal movement keys, re-plans when stuck and gives up with a reason. */
public final class PathFollower {
    public static final double REACH = 4.3;
    private static final int MAX_NODES = 12000;
    private static final int MAX_REPLANS = 6;

    private final Actions actions;
    private List<BlockPos> path;
    private boolean complete;
    private int index;
    private BlockPos goal;
    private Predicate<BlockPos> accept;
    private boolean reach;
    private boolean sprint = true;
    private int replans;
    private int jumpTicks;
    private int checkTicks;
    private int doorCooldown;
    private int stuck;
    private Vec3 lastPos;
    private double bestDistance;
    private String failure;

    public PathFollower(Actions actions) {
        this.actions = actions;
    }

    /** Walk until the feet are within {@code range} blocks (horizontally) of the goal. */
    public void start(BlockPos goal, double range, boolean sprint) {
        double r = Math.max(0.5, range);
        init(goal, sprint, false, p -> {
            double dx = p.getX() - goal.getX();
            double dz = p.getZ() - goal.getZ();
            return Math.sqrt(dx * dx + dz * dz) <= r && Math.abs(p.getY() - goal.getY()) <= 1;
        });
    }

    /** Walk until the block can be reached by hand, without ending up inside it. */
    public void startReach(BlockPos goal, boolean sprint) {
        init(goal, sprint, true, p -> !p.equals(goal) && !p.above().equals(goal)
                && Math.sqrt(p.distToCenterSqr(goal.getX() + 0.5, goal.getY() + 0.5 - 1.12, goal.getZ() + 0.5))
                <= REACH - 0.4);
    }

    private void init(BlockPos goal, boolean sprint, boolean reach, Predicate<BlockPos> accept) {
        this.goal = goal;
        this.sprint = sprint;
        this.reach = reach;
        this.accept = accept;
        path = null;
        failure = null;
        index = 0;
        replans = 0;
        stuck = 0;
        checkTicks = 0;
        jumpTicks = 0;
        lastPos = null;
        bestDistance = Double.MAX_VALUE;
    }

    /** @return true once arrived. Check {@link #failure()} when false. */
    public boolean tick(Minecraft mc) {
        if (mc.player == null || mc.level == null || goal == null || failure != null) {
            return false;
        }
        if (doorCooldown > 0) {
            doorCooldown--;
        }
        if (path == null && !plan(mc)) {
            return false;
        }
        Vec3 player = mc.player.position();
        while (index < path.size() && passed(mc, player, path.get(index), index == path.size() - 1)) {
            index++;
        }
        if (index >= path.size()) {
            actions.releaseMovement();
            if (complete) {
                return true;
            }
            path = null; // partial path: more of the world may be loaded now
            return false;
        }
        walk(mc, player, path.get(index));
        checkProgress(mc, player);
        return false;
    }

    private boolean passed(Minecraft mc, Vec3 player, BlockPos node, boolean last) {
        double dx = player.x - (node.getX() + 0.5);
        double dz = player.z - (node.getZ() + 0.5);
        double horizontal = Math.sqrt(dx * dx + dz * dz);
        double dy = player.y - node.getY();
        boolean careful = last || Pathfinder.nearDrop(mc.level, node);
        boolean settled = mc.player.onGround() || mc.player.isInWater() || mc.player.onClimbable();
        return horizontal < (careful ? 0.3 : 0.5) && dy > -0.3 && dy < 1.0 && (settled || !careful);
    }

    private void walk(Minecraft mc, Vec3 player, BlockPos node) {
        double dx = node.getX() + 0.5 - player.x;
        double dz = node.getZ() + 0.5 - player.z;
        double horizontal = Math.sqrt(dx * dx + dz * dz);
        boolean vertical = horizontal < 0.3;
        if (!vertical) {
            actions.setRotation((float) (Math.toDegrees(Math.atan2(dz, dx)) - 90.0), 15f);
        }
        openDoor(mc, node);
        boolean climb = node.getY() > player.y + 0.6;
        boolean fluid = mc.player.isInWater() || mc.player.onClimbable();
        boolean jump = climb && (fluid || mc.player.onGround() && horizontal < 1.4);
        if (mc.player.isInWater() && player.y < node.getY() + 0.3) {
            jump = true;
        }
        if (jumpTicks > 0) {
            jumpTicks--;
            jump = true;
        }
        mc.options.keyUp.setDown(!vertical);
        mc.options.keyJump.setDown(jump);
        mc.options.keySprint.setDown(sprint && straightAhead(mc));
        if (!straightAhead(mc)) {
            mc.player.setSprinting(false);
        }
    }

    /** Sprinting overshoots, so it is only used on straight, level ground away from edges. */
    private boolean straightAhead(Minecraft mc) {
        if (index + 3 >= path.size() || mc.player.getFoodData().getFoodLevel() <= 6) {
            return false;
        }
        BlockPos a = path.get(index);
        BlockPos step = path.get(index + 1).subtract(a);
        for (int i = 0; i <= 3; i++) {
            BlockPos p = path.get(index + i);
            if (p.getY() != a.getY() || i > 0 && !p.subtract(path.get(index + i - 1)).equals(step)
                    || Pathfinder.nearDrop(mc.level, p)) {
                return false;
            }
        }
        return true;
    }

    private void openDoor(Minecraft mc, BlockPos node) {
        if (doorCooldown > 0 || mc.gameMode == null) {
            return;
        }
        BlockPos here = mc.player.blockPosition();
        for (BlockPos pos : new BlockPos[]{node, node.above(), here}) {
            BlockState state = mc.level.getBlockState(pos);
            if (Pathfinder.door(state) && state.hasProperty(BlockStateProperties.OPEN)
                    && !state.getValue(BlockStateProperties.OPEN)
                    && mc.player.getEyePosition().distanceTo(Vec3.atCenterOf(pos)) < 3.0) {
                Direction face = actions.faceToward(pos);
                mc.gameMode.useItemOn(mc.player, InteractionHand.MAIN_HAND,
                        new BlockHitResult(actions.faceCenter(pos, face), face, pos, false));
                mc.player.swing(InteractionHand.MAIN_HAND);
                doorCooldown = 10;
                return;
            }
        }
    }

    private void checkProgress(Minecraft mc, Vec3 player) {
        if (++checkTicks < 20) {
            return;
        }
        checkTicks = 0;
        if (lastPos != null && lastPos.distanceTo(player) < 0.4) {
            stuck++;
            if (stuck == 1) {
                jumpTicks = 4;
            } else {
                stuck = 0;
                path = null;
            }
        } else {
            stuck = 0;
        }
        lastPos = player;
    }

    private boolean plan(Minecraft mc) {
        double distance = Math.sqrt(mc.player.distanceToSqr(Vec3.atCenterOf(goal)));
        if (distance < bestDistance - 4.0) {
            replans = 0; // real progress on a long trip
            bestDistance = distance;
        }
        if (replans++ >= MAX_REPLANS) {
            return fail("stuck " + JsonUtil.round(distance) + " blocks from the goal");
        }
        if (!mc.player.onGround() && !mc.player.isInWater() && !mc.player.onClimbable()) {
            replans--;
            actions.releaseMovement();
            return false; // wait to land before planning
        }
        BlockPos start = startNode(mc);
        Pathfinder.Result result = Pathfinder.find(mc.level, start, goal, accept, MAX_NODES);
        if (result.path().isEmpty()) {
            return fail("no walkable path to " + goal.toShortString()
                    + " (a gap, a wall or a cliff is in the way; bridge or dig)");
        }
        path = result.path();
        complete = result.complete();
        index = 0;
        return true;
    }

    /** At a block edge the player's own block can be air: use the neighbour that really holds them. */
    private static BlockPos startNode(Minecraft mc) {
        BlockPos here = BlockPos.containing(mc.player.getX(), mc.player.getY() + 0.2, mc.player.getZ());
        if (Pathfinder.standable(mc.level, here)) {
            return here;
        }
        BlockPos best = here;
        double bestDist = 1.2;
        for (int dx = -1; dx <= 1; dx++) {
            for (int dz = -1; dz <= 1; dz++) {
                BlockPos p = here.offset(dx, 0, dz);
                double ox = p.getX() + 0.5 - mc.player.getX();
                double oz = p.getZ() + 0.5 - mc.player.getZ();
                double d = Math.sqrt(ox * ox + oz * oz);
                if (d < bestDist && Pathfinder.standable(mc.level, p)) {
                    bestDist = d;
                    best = p;
                }
            }
        }
        return best;
    }

    private boolean fail(String reason) {
        failure = reason;
        path = null;
        actions.releaseMovement();
        return false;
    }

    public void stop() {
        actions.releaseMovement();
        path = null;
        goal = null;
        failure = null;
    }

    public BlockPos goal() {
        return goal;
    }

    public String failure() {
        return failure;
    }
}
