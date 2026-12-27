package cc.onlymodels.piagent;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.screens.DeathScreen;
import net.minecraft.client.gui.screens.PauseScreen;
import net.minecraft.core.BlockPos;
import net.minecraft.core.Direction;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.world.InteractionHand;
import net.minecraft.world.entity.Entity;
import net.minecraft.world.entity.item.ItemEntity;
import net.minecraft.world.entity.player.Inventory;
import net.minecraft.world.inventory.AbstractContainerMenu;
import net.minecraft.world.inventory.ClickType;
import net.minecraft.world.inventory.CraftingMenu;
import net.minecraft.world.inventory.Slot;
import net.minecraft.world.item.BlockItem;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.crafting.CraftingRecipe;
import net.minecraft.world.level.block.LiquidBlock;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.phys.AABB;
import net.minecraft.world.phys.BlockHitResult;
import net.minecraft.world.phys.Vec3;
import net.minecraftforge.registries.ForgeRegistries;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Deque;
import java.util.List;

/**
 * A tiny task engine: one action at a time, ticked on the client thread. Actions are deliberately
 * vanilla: keys, right/left clicks and container slot clicks.
 */
public final class Tasks {
    private final Minecraft mc;
    private final Actions actions;
    private final UiInspector ui;
    private final RecipeBook recipes;
    private final WorldView world;
    private final EventLog events;
    private final java.util.function.Function<JsonObject, JsonObject> query;
    private static final java.util.Set<String> SCREEN_TASKS = java.util.Set.of(
            "ui_click", "ui_key", "ui_type", "close", "click_slot", "respawn", "screenshot", "chat");
    private static final java.util.Set<String> PRIORITY_TASKS = java.util.Set.of("query", "screenshot", "chat");

    /** Read by MinecraftMixin: true while a block is being broken by the agent. */
    public static volatile boolean mining;

    private final Deque<Task> queue = new ArrayDeque<>();
    private final java.util.Map<Long, JsonObject> finished = new java.util.LinkedHashMap<>();
    private Task active;
    private long nextId = 1;
    private final Reflexes reflexes;

    public Tasks(Minecraft mc, Actions actions, UiInspector ui, RecipeBook recipes, WorldView world, EventLog events,
                 Reflexes reflexes, java.util.function.Function<JsonObject, JsonObject> query) {
        this.mc = mc;
        this.actions = actions;
        this.ui = ui;
        this.recipes = recipes;
        this.world = world;
        this.events = events;
        this.query = query;
        this.reflexes = reflexes;
    }

    public JsonObject submit(JsonObject action) {
        String type = action.has("type") ? action.get("type").getAsString() : "";
        Task task = create(type, action);
        if (task == null) {
            throw new BridgeException("unknown action type '" + type + "'");
        }
        task.id = nextId++;
        task.startedAt = System.currentTimeMillis();
        task.timeoutTicks = action.has("timeout_ticks") ? action.get("timeout_ticks").getAsInt() : task.defaultTimeout();
        if (PRIORITY_TASKS.contains(type) || action.has("priority") && action.get("priority").getAsBoolean()) {
            queue.addFirst(task);
        } else {
            queue.addLast(task);
        }
        JsonObject o = new JsonObject();
        o.addProperty("task", task.id);
        o.addProperty("type", task.type);
        o.addProperty("queued", active != null);
        return o;
    }

    public JsonObject cancel(long id) {
        boolean found = false;
        if (active != null && active.id == id) {
            end(active, "cancelled", "cancelled by agent");
            found = true;
        }
        for (Task task : List.copyOf(queue)) {
            if (task.id == id) {
                queue.remove(task);
                task.finish("cancelled", "cancelled by agent");
                report(task);
                found = true;
            }
        }
        JsonObject o = JsonUtil.ok();
        o.addProperty("cancelled", found);
        return o;
    }

    public void clear() {
        clear("cancelled by agent");
    }

    public void clear(String why) {
        if (active != null) {
            end(active, "cancelled", why);
        }
        while (!queue.isEmpty()) {
            Task task = queue.poll();
            task.finish("cancelled", why);
            report(task);
        }
        actions.releaseAll();
    }

    private void end(Task task, String status, String reason) {
        task.finish(status, reason);
        if (active == task) {
            active = null;
        }
        mining = false;
        if (!PRIORITY_TASKS.contains(task.type) && !"press".equals(task.type)) {
            actions.releaseAll();
        }
        report(task);
    }

    public void tick() {
        if (reflexes.tick(active != null)) {
            mining = false;
            return;
        }
        if (active == null && !queue.isEmpty()) {
            Task next = queue.poll();
            active = next;
            try {
                if (!ready(next)) {
                    return;
                }
                next.start();
                events.add("task_started", next.brief());
            } catch (Throwable t) {
                end(next, "failed", message(t));
            }
        }
        Task task = active;
        if (task == null) {
            return;
        }
        try {
            if (!ready(task)) {
                return;
            }
            if (++task.ticks > task.timeoutTicks) {
                end(task, "failed", "timeout after " + task.timeoutTicks / 20 + " s");
                return;
            }
            Task.Status status = task.tick();
            if (status == Task.Status.DONE) {
                end(task, "done", null);
            } else if (status == Task.Status.FAILED) {
                end(task, "failed", task.reason == null ? "failed" : task.reason);
            }
        } catch (Throwable t) {
            end(task, "failed", message(t));
        }
    }

    /** Checks the player and the open screen. Ends the task itself when it cannot run. */
    private boolean ready(Task task) {
        if (mc.player == null || mc.level == null || mc.gameMode == null) {
            if (SCREEN_TASKS.contains(task.type) || "query".equals(task.type)) {
                return true; // menus and queries work without a world
            }
            end(task, "failed", "not in a world");
            return false;
        }
        if (mc.screen instanceof DeathScreen && !"respawn".equals(task.type) && !PRIORITY_TASKS.contains(task.type)) {
            if (AgentConfig.AUTO_RESPAWN.get()) {
                mc.player.respawn();
            }
            clear("the player died");
            return false;
        }
        if (mc.screen instanceof PauseScreen && !SCREEN_TASKS.contains(task.type) && !"query".equals(task.type)) {
            if (mc.isWindowActive()) {
                clear("stopped by the player (Esc menu)");
                reflexes.release();
                return false;
            }
            mc.setScreen(null);
            return true;
        }
        if (mc.screen != null && !task.usesScreen()) {
            mc.player.closeContainer();
        }
        return true;
    }

    private static String message(Throwable t) {
        return t instanceof BridgeException ? t.getMessage() : t.getClass().getSimpleName() + ": " + t.getMessage();
    }

    private void report(Task task) {
        JsonObject data = task.brief();
        data.addProperty("status", task.status);
        if (task.reason != null) {
            data.addProperty("reason", task.reason);
        }
        if (task.result != null) {
            data.add("result", task.result);
        }
        events.add("task_finished", data);
        finished.put(task.id, data);
        while (finished.size() > 200) {
            finished.remove(finished.keySet().iterator().next());
        }
        if (AgentConfig.CHAT_NOTIFY.get() && mc.player != null && "failed".equals(task.status)) {
            mc.player.displayClientMessage(net.minecraft.network.chat.Component.literal(
                    "[agent] " + task.type + " failed: " + task.reason), false);
        }
    }

    public JsonObject snapshot() {
        JsonObject o = new JsonObject();
        o.addProperty("active", active == null ? "" : active.type);
        if (active != null) {
            o.add("current", active.brief());
        }
        o.addProperty("queued", queue.size());
        JsonArray q = new JsonArray();
        for (Task t : queue) {
            q.add(t.brief());
        }
        o.add("queue", q);
        return o;
    }

    public JsonObject status(long id) {
        if (active != null && active.id == id) {
            JsonObject o = active.brief();
            o.addProperty("status", "running");
            return o;
        }
        for (Task queued : queue) {
            if (queued.id == id) {
                JsonObject o = queued.brief();
                o.addProperty("status", "queued");
                return o;
            }
        }
        JsonObject done = finished.get(id);
        if (done != null) {
            return done.deepCopy();
        }
        throw new BridgeException("task " + id + " not found");
    }

    public Task activeTask() {
        return active;
    }

    private Task create(String type, JsonObject a) {
        BlockPos pos = readPos(a);
        return switch (type) {
            case "move_to", "moveTo", "goto" -> new MoveTask(pos, a.has("range") ? a.get("range").getAsDouble() : 1.5,
                    !a.has("sprint") || a.get("sprint").getAsBoolean());
            case "look" -> new LookTask(a);
            case "mine" -> new MineTask(pos, ultimine(a, true));
            case "place" -> {
                JsonArray one = new JsonArray();
                if (pos != null) {
                    one.add(a);
                }
                yield new PlaceTask("place", one, item(a));
            }
            case "place_many", "build" -> new PlaceTask("place_many",
                    a.has("blocks") ? a.getAsJsonArray("blocks") : new JsonArray(), item(a));
            case "use" -> new UseItemTask(a);
            case "use_on" -> new UseBlockTask("use_on", a, false);
            case "open" -> new UseBlockTask("open", a, true);
            case "use_entity" -> new UseEntityTask(a);
            case "attack" -> new AttackTask(a);
            case "chat" -> new SimpleTask("chat", () -> actions.chat(a.get("message").getAsString()));
            case "select", "equip" -> new SimpleTask("select", () -> {
                if (!a.has("item")) {
                    return actions.selectSlot(a.get("slot").getAsInt());
                }
                int slot = actions.findItem(item(a));
                if (slot < 0) {
                    throw new BridgeException("no '" + item(a) + "' in the inventory");
                }
                return actions.equip(slot);
            });
            case "drop" -> new SimpleTask("drop", () -> actions.drop(a.has("all") && a.get("all").getAsBoolean()));
            case "wait" -> new WaitTask(a.has("ticks") ? a.get("ticks").getAsInt() : 20);
            case "craft" -> new CraftTask(a);
            case "click_slot" -> new SimpleTask("click_slot", () -> ui.clickSlot(a.get("slot").getAsInt(),
                    a.has("button") ? a.get("button").getAsInt() : 0,
                    a.has("mode") ? a.get("mode").getAsString() : "left"));
            case "ui_click" -> new SimpleTask("ui_click", () -> a.has("widget")
                    ? ui.clickWidget(a.get("widget").getAsInt())
                    : ui.clickAt(a.get("x").getAsDouble(), a.get("y").getAsDouble(),
                    a.has("button") ? a.get("button").getAsInt() : 0));
            case "ui_key" -> new SimpleTask("ui_key", () -> ui.key(a.get("key").getAsInt(),
                    a.has("scan") ? a.get("scan").getAsInt() : 0,
                    a.has("mods") ? a.get("mods").getAsInt() : 0));
            case "ui_type" -> new SimpleTask("ui_type", () -> ui.type(a.get("text").getAsString()));
            case "close" -> new SimpleTask("close", ui::close);
            case "open_inventory" -> new SimpleTask("open_inventory", ui::openInventory);
            case "screenshot" -> new SimpleTask("screenshot", () -> actions.screenshot(
                    a.has("name") ? a.get("name").getAsString() : null));
            case "press" -> new SimpleTask("press", () -> actions.pressKey(a.get("key").getAsString(),
                    !a.has("down") || a.get("down").getAsBoolean()));
            case "release" -> new SimpleTask("release", () -> {
                actions.releaseAll();
                return JsonUtil.ok();
            });
            case "query" -> new QueryTask(a);
            case "build_platform" -> new PlaceTask("build_platform", platform(a).getAsJsonArray("blocks"), item(a));
            case "dig" -> new DigTask(a);
            case "collect" -> new CollectTask(a);
            case "unstuck" -> new UnstuckTask(a.has("ticks") ? a.get("ticks").getAsInt() : 20);
            case "respawn" -> new SimpleTask("respawn", () -> {
                if (mc.player == null) {
                    throw new BridgeException("no player");
                }
                mc.player.respawn();
                JsonObject o = JsonUtil.ok();
                o.addProperty("respawned", true);
                return o;
            });
            default -> null;
        };
    }

    private static String item(JsonObject a) {
        return a.has("item") && !a.get("item").isJsonNull() ? a.get("item").getAsString() : null;
    }

    private Ultimine ultimine(JsonObject a, boolean breaking) {
        return a.has("ultimine") && !a.get("ultimine").isJsonNull()
                ? new Ultimine(actions, a.get("ultimine").getAsString(), breaking) : null;
    }

    private static BlockPos readPos(JsonObject a) {
        if (!a.has("x") || !a.has("y") || !a.has("z")) {
            return null;
        }
        return new BlockPos(a.get("x").getAsInt(), a.get("y").getAsInt(), a.get("z").getAsInt());
    }

    /** Expands build_platform {x,y,z,width,depth,hollow} into a blocks array for PlaceManyTask. */
    private static JsonObject platform(JsonObject a) {
        int x = a.has("x") ? a.get("x").getAsInt() : 0;
        int y = a.has("y") ? a.get("y").getAsInt() : 64;
        int z = a.has("z") ? a.get("z").getAsInt() : 0;
        int width = a.has("width") ? a.get("width").getAsInt() : 9;
        int depth = a.has("depth") ? a.get("depth").getAsInt() : 9;
        boolean hollow = a.has("hollow") && a.get("hollow").getAsBoolean();
        if (width < 1 || depth < 1 || (long) width * depth > 1024) {
            throw new BridgeException("platform size must be 1..1024 blocks (width*depth)");
        }
        JsonObject out = new JsonObject();
        com.google.gson.JsonArray blocks = new com.google.gson.JsonArray();
        for (int dx = 0; dx < width; dx++) {
            for (int dz = 0; dz < depth; dz++) {
                boolean border = dx == 0 || dz == 0 || dx == width - 1 || dz == depth - 1;
                if (hollow && !border) {
                    continue;
                }
                JsonObject pos = new JsonObject();
                pos.addProperty("x", x + dx);
                pos.addProperty("y", y);
                pos.addProperty("z", z + dz);
                blocks.add(pos);
            }
        }
        out.add("blocks", blocks);
        return out;
    }

    // ------------------------------------------------------------------ tasks

    abstract static class Task {
        enum Status { RUNNING, DONE, FAILED }

        long id;
        long startedAt;
        long ticks;
        int timeoutTicks;
        String status = "running";
        String reason;
        JsonObject result;
        final String type;

        Task(String type) {
            this.type = type;
        }

        void start() {
        }

        abstract Status tick();

        /** Extra fields shown while the task runs. */
        void progress(JsonObject o) {
        }

        /** Tasks that work inside a GUI; the others close it first. */
        boolean usesScreen() {
            return false;
        }

        int defaultTimeout() {
            return 1200;
        }

        Status fail(String reason) {
            this.reason = reason;
            return Status.FAILED;
        }

        JsonObject brief() {
            JsonObject o = new JsonObject();
            o.addProperty("id", id);
            o.addProperty("type", type);
            o.addProperty("age", JsonUtil.round((System.currentTimeMillis() - startedAt) / 1000.0));
            progress(o);
            return o;
        }

        void finish(String status, String reason) {
            this.status = status;
            this.reason = reason;
        }

        void done(JsonObject result) {
            this.result = result;
        }
    }

    /** Immediately completed action. */
    final class SimpleTask extends Task {
        interface Call {
            JsonObject run();
        }

        private final Call call;

        SimpleTask(String type, Call call) {
            super(type);
            this.call = call;
        }

        @Override
        boolean usesScreen() {
            return SCREEN_TASKS.contains(type);
        }

        @Override
        Status tick() {
            done(call.run());
            return Status.DONE;
        }
    }

    /** Read-only query executed like an action, so the relay can expose the full API. */
    final class QueryTask extends Task {
        private final JsonObject a;

        QueryTask(JsonObject a) {
            super("query");
            this.a = a;
        }

        @Override
        boolean usesScreen() {
            return true;
        }

        @Override
        Status tick() {
            done(query.apply(a));
            return Status.DONE;
        }
    }

    final class LookTask extends Task {
        private final JsonObject a;

        LookTask(JsonObject a) {
            super("look");
            this.a = a;
        }

        @Override
        Status tick() {
            if (a.has("x")) {
                done(actions.lookAt(new Vec3(a.get("x").getAsDouble(), a.get("y").getAsDouble(),
                        a.get("z").getAsDouble())));
            } else {
                done(actions.look(a.get("yaw").getAsFloat(), a.get("pitch").getAsFloat()));
            }
            return Status.DONE;
        }
    }

    final class MoveTask extends Task {
        private final BlockPos goal;
        private final PathFollower follower = new PathFollower(actions);
        private final double range;
        private final boolean sprint;

        MoveTask(BlockPos goal, double range, boolean sprint) {
            super("move_to");
            if (goal == null) {
                throw new BridgeException("move_to needs x, y, z");
            }
            this.goal = goal;
            this.range = range;
            this.sprint = sprint;
        }

        @Override
        int defaultTimeout() {
            return mc.player == null ? 1200
                    : (int) Math.min(12000, 600 + Math.sqrt(mc.player.blockPosition().distSqr(goal)) * 20);
        }

        @Override
        void start() {
            follower.start(goal, range, sprint);
        }

        @Override
        void progress(JsonObject o) {
            if (mc.player != null) {
                o.addProperty("distance", JsonUtil.round(Math.sqrt(mc.player.distanceToSqr(Vec3.atCenterOf(goal)))));
            }
        }

        @Override
        Status tick() {
            if (follower.tick(mc)) {
                done(JsonUtil.obj("pos", JsonUtil.vec(mc.player.position())));
                return Status.DONE;
            }
            return follower.failure() == null ? Status.RUNNING : fail(follower.failure());
        }
    }

    /** Shared by the tasks that must stand close enough to a block before touching it. */
    abstract class ReachTask extends Task {
        private final PathFollower approach = new PathFollower(actions);

        ReachTask(String type) {
            super(type);
        }

        /** @return true once the block is in reach; sets {@link #reason} when it never will be. */
        boolean inReach(BlockPos pos, boolean leaveBlock) {
            boolean inside = leaveBlock && mc.player.getBoundingBox().intersects(new AABB(pos));
            if (!inside && actions.eyeDistance(pos) <= PathFollower.REACH) {
                if (approach.goal() != null) {
                    approach.stop();
                }
                return mc.player.onGround() || mc.player.isInWater() || mc.player.onClimbable()
                        || mc.player.getAbilities().flying;
            }
            if (!pos.equals(approach.goal())) {
                approach.startReach(pos, true);
            }
            if (approach.tick(mc) && (inside || actions.eyeDistance(pos) > PathFollower.REACH)) {
                reason = "could not get in reach of " + pos.toShortString();
            }
            if (approach.failure() != null) {
                reason = approach.failure();
            }
            return false;
        }

        void resetApproach() {
            approach.stop();
        }
    }

    final class MineTask extends ReachTask {
        private final BlockPos pos;
        private final Ultimine ultimine;
        private boolean started;
        private int breaking;
        private BlockState original;

        MineTask(BlockPos pos, Ultimine ultimine) {
            super("mine");
            if (pos == null) {
                throw new BridgeException("mine needs x, y, z");
            }
            this.pos = pos;
            this.ultimine = ultimine;
        }

        @Override
        void start() {
            original = mc.level.getBlockState(pos);
            if (!original.isAir() && original.getDestroySpeed(mc.level, pos) < 0
                    && !mc.player.getAbilities().instabuild) {
                throw new BridgeException(JsonUtil.blockId(original) + " is unbreakable");
            }
        }

        @Override
        Status tick() {
            BlockState now = mc.level.getBlockState(pos);
            if (original.isAir()) {
                done(JsonUtil.obj("already_air", true));
                return Status.DONE;
            }
            if (now.getBlock() != original.getBlock()) {
                JsonObject o = new JsonObject();
                o.addProperty("broke", JsonUtil.blockId(original));
                o.addProperty("now", JsonUtil.blockId(now));
                o.add("pos", JsonUtil.pos(pos));
                if (ultimine != null) {
                    o.addProperty("ultimine_blocks", ultimine.blocks());
                }
                done(o);
                return Status.DONE;
            }
            if (!inReach(pos, false)) {
                mining = false;
                return reason == null ? Status.RUNNING : Status.FAILED;
            }
            if (pos.equals(mc.player.blockPosition().below()) && Pathfinder.deepDrop(mc.level, pos.below())) {
                return fail("refusing to dig the block under the player: there is a deep drop or lava below");
            }
            if (!started) {
                actions.equipBestTool(original, pos);
            }
            Direction side = actions.faceToward(pos);
            actions.lookAt(actions.faceCenter(pos, side));
            if (ultimine != null && !started) {
                if (!ultimine.ready(pos)) {
                    return Status.RUNNING;
                }
                BlockPos floor = mc.player.blockPosition().below();
                if (ultimine.selects(floor) && Pathfinder.deepDrop(mc.level, floor.below())) {
                    return fail("refusing ultimine: it would dig the block under the player, above a deep drop or lava");
                }
            }
            mining = true;
            if (!started) {
                mc.gameMode.startDestroyBlock(pos, side);
                started = true;
            } else {
                mc.gameMode.continueDestroyBlock(pos, side);
            }
            mc.player.swing(InteractionHand.MAIN_HAND);
            if (++breaking > 600) {
                return fail("block did not break in 30 s (wrong tool or protected area)");
            }
            return Status.RUNNING;
        }
    }

    /** Places a list of blocks, walking to each one. A single "place" is a list of one. */
    final class PlaceTask extends ReachTask {
        private final java.util.ArrayDeque<JsonObject> todo = new java.util.ArrayDeque<>();
        private final String item;
        private final int total;
        private int placed;
        private int skipped;
        private int postponed;
        private int sneakTicks;
        private int waiting;

        PlaceTask(String type, JsonArray blocks, String item) {
            super(type);
            this.item = item;
            for (JsonElement e : blocks) {
                todo.add(e.getAsJsonObject());
            }
            total = todo.size();
            if (total == 0) {
                throw new BridgeException("place needs x, y, z or blocks:[{x,y,z}, ...]");
            }
        }

        @Override
        int defaultTimeout() {
            return Math.min(24000, 600 + total * 100);
        }

        @Override
        void progress(JsonObject o) {
            o.addProperty("placed", placed);
            o.addProperty("total", total);
        }

        @Override
        Status tick() {
            JsonObject entry = todo.peek();
            if (entry == null) {
                JsonObject o = new JsonObject();
                o.addProperty("placed", placed);
                o.addProperty("already_there", skipped);
                done(o);
                return Status.DONE;
            }
            BlockPos pos = readPos(entry);
            if (!mc.level.getBlockState(pos).canBeReplaced()) {
                // Leave the server a few ticks to refuse a predicted placement.
                if (waiting > 0 && waiting++ < 4) {
                    return Status.RUNNING;
                }
                if (waiting > 0) {
                    placed++;
                } else {
                    skipped++;
                }
                next();
                return Status.RUNNING;
            }
            if (waiting > 0) {
                return ++waiting > 12 ? fail("could not place at " + pos.toShortString() + " (" + placed + "/"
                        + total + " placed; protected area or something in the way)") : Status.RUNNING;
            }
            Direction face = entry.has("face") ? Direction.byName(entry.get("face").getAsString()) : support(pos);
            if (face == null) {
                if (++postponed > todo.size()) {
                    return fail("no block to place against at " + pos.toShortString() + " (" + placed + "/" + total
                            + " placed)");
                }
                todo.add(todo.poll());
                return Status.RUNNING;
            }
            if (!inReach(pos, true)) {
                sneakTicks = 0;
                mc.options.keyShift.setDown(false);
                return reason == null ? Status.RUNNING : Status.FAILED;
            }
            if (sneakTicks == 0) {
                if (item != null) {
                    int slot = actions.findItem(item);
                    if (slot < 0) {
                        return fail("out of " + item + " (" + placed + "/" + total + " placed)");
                    }
                    actions.equip(slot);
                }
                if (!(mc.player.getMainHandItem().getItem() instanceof BlockItem)) {
                    return fail("the held item is not a block; pass item");
                }
            }
            BlockPos against = pos.relative(face.getOpposite());
            actions.lookAt(actions.faceCenter(against, face));
            mc.options.keyShift.setDown(true); // sneaking places against chests instead of opening them
            if (++sneakTicks < 3) {
                return Status.RUNNING;
            }
            mc.gameMode.useItemOn(mc.player, InteractionHand.MAIN_HAND,
                    new BlockHitResult(actions.faceCenter(against, face), face, against, false));
            mc.player.swing(InteractionHand.MAIN_HAND);
            waiting = 1;
            return Status.RUNNING;
        }

        private void next() {
            todo.poll();
            postponed = 0;
            sneakTicks = 0;
            waiting = 0;
            resetApproach();
            mc.options.keyShift.setDown(false);
        }

        /** The face of a solid neighbour that touches this position. */
        private Direction support(BlockPos pos) {
            for (Direction d : new Direction[]{Direction.DOWN, Direction.NORTH, Direction.SOUTH, Direction.WEST,
                    Direction.EAST, Direction.UP}) {
                if (!mc.level.getBlockState(pos.relative(d)).canBeReplaced()) {
                    return d.getOpposite();
                }
            }
            return null;
        }
    }

    /** Digs a whole box from the top down, one block at a time, skipping air. */
    final class DigTask extends Task {
        private final BlockPos min;
        private final BlockPos max;
        private final int limit;
        private final java.util.ArrayDeque<BlockPos> targets = new java.util.ArrayDeque<>();
        private final JsonArray failures = new JsonArray();
        private int mined;
        private MineTask current;

        DigTask(JsonObject a) {
            super("dig");
            if (!a.has("from") || !a.has("to")) {
                throw new BridgeException("dig needs from and to (\"x,y,z\" each)");
            }
            limit = a.has("max_blocks") ? a.get("max_blocks").getAsInt() : 256;
            BlockPos from = parse(a.get("from").getAsString());
            BlockPos to = parse(a.get("to").getAsString());
            min = new BlockPos(Math.min(from.getX(), to.getX()), Math.min(from.getY(), to.getY()),
                    Math.min(from.getZ(), to.getZ()));
            max = new BlockPos(Math.max(from.getX(), to.getX()), Math.max(from.getY(), to.getY()),
                    Math.max(from.getZ(), to.getZ()));
            if ((long) (max.getX() - min.getX() + 1) * (max.getY() - min.getY() + 1)
                    * (max.getZ() - min.getZ() + 1) > 20000) {
                throw new BridgeException("dig volume too large (max 20000 blocks)");
            }
        }

        private static BlockPos parse(String text) {
            String[] p = text.split(",");
            if (p.length != 3) {
                throw new BridgeException("expected \"x,y,z\", got \"" + text + "\"");
            }
            return new BlockPos(Integer.parseInt(p[0].trim()), Integer.parseInt(p[1].trim()),
                    Integer.parseInt(p[2].trim()));
        }

        @Override
        int defaultTimeout() {
            return 24000;
        }

        @Override
        void progress(JsonObject o) {
            o.addProperty("mined", mined);
            o.addProperty("remaining", targets.size() + (current == null ? 0 : 1));
        }

        @Override
        void start() {
            BlockPos center = mc.player.blockPosition();
            List<BlockPos> list = new ArrayList<>();
            for (BlockPos p : BlockPos.betweenClosed(min, max)) {
                BlockState state = mc.level.getBlockState(p);
                if (!state.isAir() && !(state.getBlock() instanceof LiquidBlock)) {
                    list.add(p.immutable());
                }
            }
            list.sort(Comparator.<BlockPos>comparingInt(p -> -p.getY()).thenComparingDouble(center::distSqr));
            targets.addAll(list.subList(0, Math.min(limit, list.size())));
        }

        @Override
        Status tick() {
            if (current == null) {
                BlockPos pos = targets.poll();
                if (pos == null) {
                    JsonObject o = new JsonObject();
                    o.addProperty("mined", mined);
                    o.add("failed", failures);
                    done(o);
                    return Status.DONE;
                }
                current = new MineTask(pos, null);
                try {
                    current.start();
                } catch (BridgeException e) {
                    return skip(e.getMessage());
                }
                return Status.RUNNING;
            }
            Status status = current.tick();
            if (status == Status.FAILED) {
                return skip(current.reason);
            }
            if (status == Status.DONE) {
                mined++;
                endStep();
            }
            return Status.RUNNING;
        }

        private Status skip(String why) {
            failures.add(current.pos.toShortString() + ": " + why);
            endStep();
            return failures.size() > 8 ? fail("too many blocks could not be broken, last: " + why) : Status.RUNNING;
        }

        private void endStep() {
            mining = false;
            current.resetApproach();
            current = null;
        }
    }

    /** Jump + strafe for a few ticks: gets out of a hole or off a block. */
    final class UnstuckTask extends Task {
        private final int duration;

        UnstuckTask(int duration) {
            super("unstuck");
            this.duration = Math.max(4, Math.min(80, duration));
        }

        @Override
        Status tick() {
            if (Pathfinder.nearDrop(mc.level, mc.player.blockPosition())) {
                return fail("refusing to strafe blindly next to a deep drop");
            }
            boolean left = ticks / 8 % 2 == 0;
            mc.options.keyJump.setDown(true);
            mc.options.keyUp.setDown(true);
            mc.options.keyLeft.setDown(left);
            mc.options.keyRight.setDown(!left);
            return ticks >= duration ? Status.DONE : Status.RUNNING;
        }
    }

    /** Walks over dropped items so they get picked up. */
    final class CollectTask extends Task {
        private final double radius;
        private final int limit;
        private final PathFollower follower = new PathFollower(actions);
        private final java.util.Set<Integer> tried = new java.util.HashSet<>();
        private ItemEntity target;
        private int near;
        private int picked;
        private int unreachable;

        CollectTask(JsonObject a) {
            super("collect");
            radius = a.has("radius") ? Math.min(48, a.get("radius").getAsDouble()) : 12.0;
            limit = a.has("limit") ? a.get("limit").getAsInt() : 64;
        }

        @Override
        int defaultTimeout() {
            return 2400;
        }

        @Override
        void progress(JsonObject o) {
            o.addProperty("picked", picked);
        }

        @Override
        Status tick() {
            if (target != null && !target.isAlive()) {
                picked++;
                target = null;
                follower.stop();
            }
            if (target == null) {
                target = picked >= limit ? null : nearest();
                if (target == null) {
                    JsonObject o = new JsonObject();
                    o.addProperty("picked", picked);
                    o.addProperty("unreachable", unreachable);
                    done(o);
                    return Status.DONE;
                }
                tried.add(target.getId());
                near = 0;
                follower.start(target.blockPosition(), 0.6, true);
            }
            if (follower.goal() != null && follower.goal().distManhattan(target.blockPosition()) > 1) {
                follower.start(target.blockPosition(), 0.6, true); // it was still moving
            }
            // Fresh drops cannot be picked up for a moment, so wait next to them.
            if (follower.failure() != null || follower.tick(mc) && ++near > 45) {
                unreachable++;
                target = null;
                follower.stop();
            }
            return Status.RUNNING;
        }

        private ItemEntity nearest() {
            return mc.level.getEntitiesOfClass(ItemEntity.class, mc.player.getBoundingBox().inflate(radius, 8, radius),
                            e -> e.isAlive() && !tried.contains(e.getId())).stream()
                    .min(Comparator.comparingDouble(mc.player::distanceToSqr)).orElse(null);
        }
    }

    /** Shared by the tasks that walk to an entity: by id, by type, or the nearest hostile. */
    abstract class EntityTask extends Task {
        private final int entityId;
        private final String entityType;
        private final double radius;
        private final PathFollower follower = new PathFollower(actions);
        Entity target;
        String targetType;

        EntityTask(String type, JsonObject a) {
            super(type);
            entityId = a.has("entity") ? a.get("entity").getAsInt() : -1;
            entityType = a.has("entity_type") ? a.get("entity_type").getAsString() : null;
            radius = a.has("radius") ? a.get("radius").getAsDouble() : 16.0;
        }

        @Override
        void start() {
            target = entityId >= 0 ? mc.level.getEntity(entityId) : nearest();
            if (target == null || target == mc.player) {
                throw new BridgeException("no matching entity nearby");
            }
            targetType = JsonUtil.name(ForgeRegistries.ENTITY_TYPES.getKey(target.getType()));
        }

        /** Walks to the target and looks at it. @return true in reach; sets {@link #reason} when it never will be. */
        boolean inReach() {
            if (mc.player.distanceTo(target) > 3.0 || !mc.player.hasLineOfSight(target)) {
                BlockPos at = target.blockPosition();
                if (follower.goal() == null || follower.goal().distManhattan(at) > 2) {
                    follower.start(at, 2.0, true);
                }
                follower.tick(mc);
                reason = follower.failure();
                return false;
            }
            if (follower.goal() != null) {
                follower.stop();
            }
            actions.lookAt(target.getBoundingBox().getCenter());
            return true;
        }

        private Entity nearest() {
            Entity best = null;
            double bestDist = radius * radius;
            for (Entity entity : mc.level.entitiesForRendering()) {
                String id = JsonUtil.name(ForgeRegistries.ENTITY_TYPES.getKey(entity.getType()));
                boolean match = entityType == null ? entity instanceof net.minecraft.world.entity.monster.Enemy
                        : id.equals(entityType) || id.endsWith(":" + entityType);
                double d = mc.player.distanceToSqr(entity);
                if (match && entity != mc.player && entity.isAlive() && d < bestDist) {
                    bestDist = d;
                    best = entity;
                }
            }
            return best;
        }
    }

    /** Walks to an entity and hits it with full-strength attacks until it dies. */
    final class AttackTask extends EntityTask {
        private final boolean once;
        private int hits;

        AttackTask(JsonObject a) {
            super("attack", a);
            once = a.has("once") && a.get("once").getAsBoolean();
        }

        @Override
        Status tick() {
            if (!target.isAlive() || once && hits > 0) {
                JsonObject o = new JsonObject();
                o.addProperty("type", targetType);
                o.addProperty("hits", hits);
                o.addProperty("dead", !target.isAlive());
                done(o);
                return Status.DONE;
            }
            if (!inReach()) {
                return reason == null ? Status.RUNNING : Status.FAILED;
            }
            if (mc.player.getAttackStrengthScale(0.5f) >= 0.95f) {
                reflexes.strike(target);
                hits++;
            }
            return Status.RUNNING;
        }
    }

    /** Walks to an entity and right-clicks it once: milking, shearing, feeding, trading, capturing. */
    final class UseEntityTask extends EntityTask {
        private final String item;
        private int waiting;

        UseEntityTask(JsonObject a) {
            super("use_entity", a);
            if (!a.has("entity") && !a.has("entity_type")) {
                throw new BridgeException("use_entity needs entity (id) or entity_type");
            }
            item = item(a);
        }

        @Override
        boolean usesScreen() {
            return waiting > 0;
        }

        @Override
        Status tick() {
            if (waiting == 0) {
                if (!target.isAlive()) {
                    return fail("the entity is gone");
                }
                if (!inReach()) {
                    return reason == null ? Status.RUNNING : Status.FAILED;
                }
                if (item != null) {
                    int slot = actions.findItem(item);
                    if (slot < 0) {
                        return fail("no '" + item + "' in the inventory");
                    }
                    actions.equip(slot);
                }
                actions.interactEntity(target.getId());
            }
            if (++waiting < 6) {
                return Status.RUNNING; // let the server answer (new item in hand, trade screen)
            }
            JsonObject o = new JsonObject();
            o.addProperty("type", targetType);
            o.add("main_hand", JsonUtil.stack(mc.player.getMainHandItem()));
            if (mc.screen != null) {
                o.add("screen", ui.snapshot());
            }
            done(o);
            return Status.DONE;
        }
    }

    /** Right-clicks a block. With "open", waits for the GUI it should show. */
    final class UseBlockTask extends ReachTask {
        private final BlockPos pos;
        private final Direction face;
        private final String item;
        private final boolean expectScreen;
        private final Ultimine ultimine;
        private int waiting;

        UseBlockTask(String type, JsonObject a, boolean expectScreen) {
            super(type);
            this.pos = readPos(a);
            if (pos == null) {
                throw new BridgeException(type + " needs x, y, z");
            }
            this.face = a.has("face") ? Direction.byName(a.get("face").getAsString()) : null;
            this.item = a.has("item") ? a.get("item").getAsString() : null;
            this.expectScreen = expectScreen;
            this.ultimine = ultimine(a, false);
        }

        @Override
        boolean usesScreen() {
            return waiting > 0;
        }

        @Override
        Status tick() {
            if (waiting == 0) {
                if (!inReach(pos, false)) {
                    return reason == null ? Status.RUNNING : Status.FAILED;
                }
                if (item != null) {
                    int slot = actions.findItem(item);
                    if (slot < 0) {
                        return fail("no '" + item + "' in the inventory");
                    }
                    actions.equip(slot);
                }
                Direction side = face == null ? actions.faceToward(pos) : face;
                Vec3 hit = actions.faceCenter(pos, side);
                actions.lookAt(hit);
                if (ultimine != null && !ultimine.ready(pos)) {
                    return Status.RUNNING;
                }
                mc.gameMode.useItemOn(mc.player, InteractionHand.MAIN_HAND, new BlockHitResult(hit, side, pos, false));
                mc.player.swing(InteractionHand.MAIN_HAND);
                waiting = 1;
                return Status.RUNNING;
            }
            waiting++;
            if (expectScreen && mc.screen == null) {
                return waiting > 60 ? fail("no screen opened (is this block interactive?)") : Status.RUNNING;
            }
            if (waiting < 4) {
                return Status.RUNNING; // let the container contents arrive
            }
            JsonObject o = new JsonObject();
            if (mc.screen != null) {
                o.add("screen", ui.snapshot());
            }
            o.addProperty("block", JsonUtil.blockId(mc.level.getBlockState(pos)));
            if (ultimine != null) {
                o.addProperty("ultimine_blocks", ultimine.blocks());
            }
            done(o);
            return Status.DONE;
        }
    }

    /** Right-clicks with an item, holding the button for bows, food, buckets and so on. */
    final class UseItemTask extends Task {
        private final String item;
        private final int hold;

        UseItemTask(JsonObject a) {
            super("use");
            item = a.has("item") ? a.get("item").getAsString() : null;
            hold = a.has("hold_ticks") ? Math.min(200, a.get("hold_ticks").getAsInt()) : 0;
        }

        @Override
        void start() {
            if (item != null) {
                int slot = actions.findItem(item);
                if (slot < 0) {
                    throw new BridgeException("no '" + item + "' in the inventory");
                }
                actions.equip(slot);
            }
            mc.gameMode.useItem(mc.player, InteractionHand.MAIN_HAND);
        }

        @Override
        Status tick() {
            if (ticks < hold && mc.player.isUsingItem()) {
                mc.options.keyUse.setDown(true);
                return Status.RUNNING;
            }
            mc.options.keyUse.setDown(false);
            JsonObject o = JsonUtil.ok();
            o.add("main_hand", JsonUtil.stack(mc.player.getMainHandItem()));
            done(o);
            return Status.DONE;
        }
    }

    final class WaitTask extends Task {
        private final int duration;

        WaitTask(int duration) {
            super("wait");
            this.duration = Math.max(1, Math.min(duration, 2400));
        }

        @Override
        boolean usesScreen() {
            return true;
        }

        @Override
        int defaultTimeout() {
            return 2500;
        }

        @Override
        Status tick() {
            return ticks >= duration ? Status.DONE : Status.RUNNING;
        }
    }

    /** Crafts a recipe in the 2x2 inventory grid or at a crafting table, several sets at a time. */
    final class CraftTask extends Task {
        private enum Phase { OPEN, FILL, RESULT, TAKEN }

        private final JsonObject a;
        private RecipeBook.Entry entry;
        private UseBlockTask opening;
        private AbstractContainerMenu menu;
        private Phase phase = Phase.OPEN;
        private int times;
        private int crafted;
        private int sets;
        private int cols;
        private int waiting;
        private String[] cells = new String[0];
        private int cell;
        private int filled;

        CraftTask(JsonObject a) {
            super("craft");
            this.a = a;
        }

        @Override
        boolean usesScreen() {
            return true;
        }

        @Override
        int defaultTimeout() {
            return 4000;
        }

        @Override
        void progress(JsonObject o) {
            o.addProperty("crafted", crafted);
            o.addProperty("times", times);
        }

        @Override
        void start() {
            if (!a.has("recipe")) {
                throw new BridgeException("craft needs a recipe id (see pi_recipes)");
            }
            String id = a.get("recipe").getAsString();
            entry = recipes.entry(id);
            if (entry == null) {
                throw new BridgeException("unknown recipe '" + id + "'");
            }
            if (!(entry.recipe instanceof CraftingRecipe)) {
                throw new BridgeException("'" + id + "' is a " + entry.type
                        + " recipe: open its machine with pi_open and move the items with pi_click");
            }
            times = Math.max(1, Math.min(a.has("times") ? a.get("times").getAsInt() : 1, 1024));
            long count = entry.ingredients.stream().filter(i -> !i.isEmpty()).count();
            boolean small = entry.width > 0 ? entry.width <= 2 && entry.height <= 2 : count <= 4;
            if (count == 0) {
                throw new BridgeException("'" + id + "' is a special recipe without a fixed ingredient list");
            }
            BlockPos table = a.has("table") && a.get("table").isJsonObject() ? readPos(a.getAsJsonObject("table"))
                    : null;
            boolean needTable = !small || table != null || a.has("use_table") && a.get("use_table").getAsBoolean();
            if (needTable && mc.player.containerMenu instanceof CraftingMenu open) {
                begin(open, 3);
                return;
            }
            if (mc.screen != null) {
                mc.player.closeContainer();
            }
            if (!needTable) {
                begin(mc.player.inventoryMenu, 2);
                return;
            }
            if (table == null) {
                JsonArray found = world.find("minecraft:crafting_table", 32, 1);
                if (found.isEmpty()) {
                    throw new BridgeException("this recipe needs a crafting table and none is within 32 blocks");
                }
                table = readPos(found.get(0).getAsJsonObject().getAsJsonObject("pos"));
            }
            opening = new UseBlockTask("open", JsonUtil.pos(table), true);
        }

        private void begin(AbstractContainerMenu menu, int cols) {
            this.menu = menu;
            this.cols = cols;
            phase = Phase.FILL;
            prepare();
        }

        /** Chooses the items of the next batch and lays them out in the grid. */
        private void prepare() {
            java.util.Map<String, Integer> have = recipes.inventoryCounts();
            cells = new String[cols * cols];
            int next = 0;
            java.util.Map<String, Integer> perSet = new java.util.HashMap<>();
            for (int i = 0; i < entry.ingredients.size(); i++) {
                List<String> options = entry.ingredients.get(i);
                if (options.isEmpty()) {
                    continue;
                }
                int slot = entry.width > 0 ? i / entry.width * cols + i % entry.width : next++;
                String choice = options.get(0);
                int most = 0;
                for (String option : options) {
                    int left = have.getOrDefault(option, 0) - perSet.getOrDefault(option, 0);
                    if (left > most) {
                        most = left;
                        choice = option;
                    }
                }
                cells[slot] = choice;
                perSet.merge(choice, 1, Integer::sum);
            }
            sets = Math.min(times - crafted, 64);
            List<String> missing = new ArrayList<>();
            for (var need : perSet.entrySet()) {
                int owned = have.getOrDefault(need.getKey(), 0);
                if (owned < need.getValue()) {
                    missing.add(need.getKey() + " " + owned + "/" + need.getValue());
                }
                sets = Math.min(sets, owned / need.getValue());
                Item item = ForgeRegistries.ITEMS.getValue(new ResourceLocation(need.getKey()));
                sets = Math.min(sets, item == null ? 1 : item.getMaxStackSize());
            }
            if (!missing.isEmpty()) {
                throw new BridgeException("missing ingredients: " + String.join(", ", missing)
                        + (crafted > 0 ? " (crafted " + crafted + "/" + times + ")" : ""));
            }
            cell = 0;
            filled = 0;
        }

        @Override
        Status tick() {
            if (phase == Phase.OPEN) {
                Status status = opening.tick();
                if (status == Status.FAILED) {
                    return fail(opening.reason);
                }
                if (status == Status.DONE) {
                    if (!(mc.player.containerMenu instanceof CraftingMenu table)) {
                        return fail("this block did not open a crafting grid");
                    }
                    begin(table, 3);
                }
                return Status.RUNNING;
            }
            if (mc.player.containerMenu != menu) {
                return fail("the crafting grid was closed");
            }
            return switch (phase) {
                case FILL -> fill();
                case RESULT -> result();
                default -> taken();
            };
        }

        /** Fills one grid cell per tick. */
        private Status fill() {
            while (cell < cells.length && cells[cell] == null) {
                cell++;
            }
            if (cell >= cells.length) {
                phase = Phase.RESULT;
                waiting = 0;
                return Status.RUNNING;
            }
            int source = source(cells[cell]);
            if (source < 0) {
                return abort("ran out of " + cells[cell]);
            }
            click(source, 0, ClickType.PICKUP);
            while (filled < sets && !menu.getCarried().isEmpty()) {
                click(1 + cell, 1, ClickType.PICKUP);
                filled++;
            }
            if (!menu.getCarried().isEmpty()) {
                click(source, 0, ClickType.PICKUP);
            }
            if (filled >= sets) {
                cell++;
                filled = 0;
            }
            return Status.RUNNING;
        }

        private Status result() {
            ItemStack result = menu.slots.get(0).getItem();
            if (!result.isEmpty() && JsonUtil.itemId(result).equals(entry.outputId)) {
                click(0, 0, ClickType.QUICK_MOVE);
                phase = Phase.TAKEN;
                waiting = 0;
                return Status.RUNNING;
            }
            return ++waiting > 40 ? abort(result.isEmpty() ? "the server did not accept this recipe"
                    : "the grid makes " + JsonUtil.itemId(result) + " instead") : Status.RUNNING;
        }

        private Status taken() {
            if (++waiting < 6) {
                return Status.RUNNING;
            }
            int left = 0;
            for (int i = 0; i < cells.length; i++) {
                if (cells[i] != null && JsonUtil.itemId(menu.slots.get(1 + i).getItem()).equals(cells[i])) {
                    left = Math.max(left, menu.slots.get(1 + i).getItem().getCount());
                }
            }
            crafted += sets - left;
            clearGrid();
            if (left > 0) {
                return abort("no room left in the inventory");
            }
            if (crafted < times) {
                phase = Phase.FILL;
                prepare();
                return Status.RUNNING;
            }
            JsonObject o = new JsonObject();
            o.addProperty("recipe", entry.id);
            o.addProperty("crafted", crafted);
            o.addProperty("output", entry.outputId);
            o.addProperty("now_have", recipes.inventoryCounts().getOrDefault(entry.outputId, 0));
            done(o);
            close();
            return Status.DONE;
        }

        private Status abort(String why) {
            clearGrid();
            close();
            return fail(why + " (crafted " + crafted + "/" + times + ")");
        }

        private void clearGrid() {
            for (int i = 1; i <= cells.length; i++) {
                if (!menu.slots.get(i).getItem().isEmpty()) {
                    click(i, 0, ClickType.QUICK_MOVE);
                }
            }
        }

        private void close() {
            if (menu != mc.player.inventoryMenu) {
                mc.player.closeContainer();
            }
        }

        private void click(int slot, int button, ClickType click) {
            mc.gameMode.handleInventoryMouseClick(menu.containerId, slot, button, click, mc.player);
        }

        private int source(String item) {
            for (int i = 1 + cells.length; i < menu.slots.size(); i++) {
                Slot slot = menu.slots.get(i);
                if (slot.container instanceof Inventory && slot.isActive()
                        && JsonUtil.itemId(slot.getItem()).equals(item)) {
                    return i;
                }
            }
            return -1;
        }
    }
}
