package cc.onlymodels.piagent;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import net.minecraft.client.Minecraft;

import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * Full quest book, from the pack's own data (shipped in the jar) merged with live progress read
 * from FTB Quests through reflection. No compile dependency on FTB, and no server install.
 */
public final class Quests {
    private final Minecraft mc;
    private final KnowledgeBase knowledge;
    private final Map<String, QuestState> live = new HashMap<>();
    private long probedAt;
    private String liveStatus = "not_probed";
    private int liveQuests;

    public Quests(Minecraft mc, KnowledgeBase knowledge) {
        this.mc = mc;
        this.knowledge = knowledge;
    }

    public void tick() {
        long now = System.currentTimeMillis();
        if (now - probedAt < 2000) {
            return;
        }
        probedAt = now;
        try {
            probe();
        } catch (Throwable t) {
            liveStatus = "unavailable: " + t.getMessage();
        }
    }

    public void reset() {
        live.clear();
        probedAt = 0;
        liveStatus = "not_probed";
    }

    /** Reads live completion/progress. All reflective: works with any FTB Quests 1.20.x build. */
    private void probe() {
        if (mc.level == null || mc.player == null) {
            return;
        }
        Class<?> fileClass;
        try {
            fileClass = Class.forName("dev.ftb.mods.ftbquests.client.ClientQuestFile");
        } catch (ClassNotFoundException e) {
            liveStatus = "FTB Quests not installed";
            return;
        }
        Object file = field(null, fileClass, "INSTANCE");
        if (file == null) {
            liveStatus = "quest file not loaded yet";
            return;
        }
        Object teamData = field(file, fileClass, "selfTeamData");
        if (teamData == null) {
            liveStatus = "team data not loaded yet";
            return;
        }

        Collection<?> chapters = collection(invokeAny(file, "getAllChapters", "getChapters"));
        if (chapters == null) {
            chapters = collection(field(file, fileClass, "chapters"));
        }
        if (chapters == null) {
            liveStatus = "could not read chapters";
            return;
        }
        Map<String, QuestState> found = new HashMap<>();
        for (Object chapter : chapters) {
            Collection<?> quests = collection(invokeAny(chapter, "getQuests"));
            if (quests == null) {
                quests = collection(field(chapter, chapter.getClass(), "quests"));
            }
            if (quests == null) {
                continue;
            }
            for (Object quest : quests) {
                String id = questId(quest);
                if (id == null) {
                    continue;
                }
                QuestState state = new QuestState();
                state.title = title(quest);
                state.chapter = title(chapter);
                state.completed = Boolean.TRUE.equals(asBoolean(invokeWithAny(teamData, quest, "isCompleted")));
                state.available = asBoolean(invokeWithAny(teamData, quest, "canStartTasks"));
                state.visible = !Boolean.FALSE.equals(asBoolean(invokeWithAny(quest, teamData, "isVisible")));
                state.started = state.completed;
                Collection<?> tasks = collection(invokeAny(quest, "getTasks"));
                if (tasks != null) {
                    for (Object task : tasks) {
                        JsonObject progress = new JsonObject();
                        Integer current = asInt(invokeWithAny(teamData, task, "getProgress"));
                        Integer max = asInt(invokeAny(task, "getMaxProgress"));
                        if (current != null && current > 0) {
                            state.started = true;
                        }
                        progress.addProperty("task", title(task));
                        if (max != null) {
                            progress.addProperty("max", max);
                        }
                        if (current != null) {
                            progress.addProperty("current", current);
                        }
                        if (progress.size() > 0) {
                            state.tasks.add(progress);
                        }
                    }
                }
                found.put(id, state);
            }
        }
        live.clear();
        live.putAll(found);
        liveQuests = found.size();
        liveStatus = found.isEmpty() ? "file loaded, no quests" : "ok";
    }

    private static String questId(Object quest) {
        Object id = invokeAny(quest, "getCodeString");
        return id == null ? null : id.toString().toUpperCase(Locale.ROOT);
    }

    private static String title(Object object) {
        Object title = invokeAny(object, "getTitle");
        return title instanceof net.minecraft.network.chat.Component c ? c.getString() : "";
    }

    public JsonObject summary(int nextLimit) {
        JsonObject book = knowledge.questBook();
        JsonArray chapters = book.has("chapters") ? book.getAsJsonArray("chapters") : new JsonArray();
        JsonObject out = new JsonObject();
        out.addProperty("chapters", chapters.size());
        out.addProperty("quests", book.has("count") ? book.get("count").getAsInt() : 0);
        out.addProperty("done", doneCount(chapters));
        out.addProperty("live", liveStatus);
        out.addProperty("live_quests", liveQuests);
        JsonArray chapterStats = new JsonArray();
        JsonArray next = new JsonArray();
        JsonArray started = new JsonArray();
        for (JsonElement chapterElement : chapters) {
            JsonObject chapter = chapterElement.getAsJsonObject();
            String chapterTitle = str(chapter, "title");
            int total = 0;
            int done = 0;
            if (chapter.has("quests")) {
                for (JsonElement questElement : chapter.getAsJsonArray("quests")) {
                    JsonObject quest = questElement.getAsJsonObject();
                    String id = str(quest, "id");
                    QuestState state = live.get(id);
                    if (!live.isEmpty() && state == null) {
                        continue; // removed from this version of the pack
                    }
                    boolean complete = state != null && state.completed;
                    if (complete) {
                        total++;
                        done++;
                        continue;
                    }
                    total++;
                    if (state != null && state.started) {
                        JsonObject s = new JsonObject();
                        s.addProperty("id", id);
                        s.addProperty("title", str(quest, "title"));
                        s.addProperty("chapter", chapterTitle);
                        s.add("progress", taskProgress(state));
                        started.add(s);
                    }
                    if (available(quest, state) && next.size() < nextLimit) {
                        JsonObject n = new JsonObject();
                        n.addProperty("id", id);
                        n.addProperty("title", str(quest, "title"));
                        n.addProperty("chapter", chapterTitle);
                        if (quest.has("tasks")) {
                            n.add("tasks", quest.get("tasks"));
                        }
                        next.add(n);
                    }
                }
            }
            JsonObject cs = new JsonObject();
            cs.addProperty("title", chapterTitle);
            cs.addProperty("total", total);
            cs.addProperty("done", done);
            chapterStats.add(cs);
        }
        out.add("chapter_stats", chapterStats);
        out.add("in_progress", started);
        out.add("next", next);
        return out;
    }

    private JsonArray taskProgress(QuestState state) {
        JsonArray a = new JsonArray();
        state.tasks.forEach(a::add);
        return a;
    }

    private boolean available(JsonObject quest, QuestState state) {
        if (state != null && state.available != null) {
            return state.available && state.visible;
        }
        if (state != null && state.started) {
            return true;
        }
        JsonArray deps = quest.has("deps") ? quest.getAsJsonArray("deps") : new JsonArray();
        for (JsonElement dep : deps) {
            QuestState depState = live.get(dep.getAsString());
            if (depState != null && depState.completed) {
                continue;
            }
            if (live.isEmpty()) {
                continue;
            }
            return false;
        }
        return true;
    }

    private int doneCount(JsonArray chapters) {
        int done = 0;
        for (JsonElement chapterElement : chapters) {
            JsonObject chapter = chapterElement.getAsJsonObject();
            if (!chapter.has("quests")) {
                continue;
            }
            for (JsonElement quest : chapter.getAsJsonArray("quests")) {
                QuestState state = live.get(str(quest.getAsJsonObject(), "id"));
                if (state != null && state.completed) {
                    done++;
                }
            }
        }
        return done;
    }

    public JsonObject all(String query, String status, int limit) {
        String q = query == null ? "" : query.toLowerCase(Locale.ROOT);
        JsonArray chapters = knowledge.questBook().has("chapters")
                ? knowledge.questBook().getAsJsonArray("chapters").deepCopy() : new JsonArray();
        JsonObject out = new JsonObject();
        int emitted = 0;
        JsonArray result = new JsonArray();
        for (JsonElement chapterElement : chapters) {
            JsonObject chapter = chapterElement.getAsJsonObject();
            JsonArray quests = chapter.has("quests") ? chapter.getAsJsonArray("quests") : new JsonArray();
            JsonArray kept = new JsonArray();
            for (JsonElement questElement : quests) {
                JsonObject quest = questElement.getAsJsonObject();
                String id = str(quest, "id");
                QuestState state = live.get(id);
                quest.addProperty("completed", state != null && state.completed);
                quest.addProperty("started", state != null && state.started);
                if (state != null) {
                    quest.add("progress", taskProgress(state));
                }
                quest.addProperty("chapter", str(chapter, "title"));
                boolean matchQ = q.isBlank() || quest.toString().toLowerCase(Locale.ROOT).contains(q);
                boolean matchS = switch (status == null ? "all" : status) {
                    case "done", "completed" -> state != null && state.completed;
                    case "active", "started" -> state != null && state.started && !state.completed;
                    case "next", "available" -> !(state != null && state.completed) && available(quest, state);
                    case "todo" -> !(state != null && state.completed);
                    default -> true;
                };
                if (matchQ && matchS && emitted < limit) {
                    kept.add(quest);
                    emitted++;
                }
            }
            if (!kept.isEmpty()) {
                JsonObject copy = new JsonObject();
                copy.addProperty("id", str(chapter, "id"));
                copy.addProperty("title", str(chapter, "title"));
                copy.add("quests", kept);
                result.add(copy);
            }
        }
        out.addProperty("count", emitted);
        out.add("chapters", result);
        return out;
    }

    public JsonObject one(String id) {
        for (JsonElement chapterElement : knowledge.questBook().getAsJsonArray("chapters")) {
            JsonObject chapter = chapterElement.getAsJsonObject();
            if (!chapter.has("quests")) {
                continue;
            }
            for (JsonElement questElement : chapter.getAsJsonArray("quests")) {
                JsonObject quest = questElement.getAsJsonObject();
                if (str(quest, "id").equalsIgnoreCase(id)) {
                    JsonObject copy = quest.deepCopy();
                    QuestState state = live.get(str(quest, "id"));
                    copy.addProperty("completed", state != null && state.completed);
                    if (state != null) {
                        copy.add("progress", taskProgress(state));
                    }
                    copy.addProperty("chapter", str(chapter, "title"));
                    return copy;
                }
            }
        }
        return null;
    }

    // ------------------------------------------------------------- reflection

    private static Object invokeAny(Object target, String... names) {
        if (target == null) {
            return null;
        }
        for (String name : names) {
            try {
                Method method = findMethod(target.getClass(), name);
                if (method.getParameterCount() == 0) {
                    return method.invoke(target);
                }
            } catch (Throwable ignored) {
            }
        }
        return null;
    }

    private static Object invokeWithAny(Object target, Object arg, String... names) {
        if (target == null || arg == null) {
            return null;
        }
        for (String name : names) {
            try {
                for (Method method : target.getClass().getMethods()) {
                    if (method.getName().equals(name) && method.getParameterCount() == 1
                            && method.getParameterTypes()[0].isInstance(arg)) {
                        method.setAccessible(true);
                        return method.invoke(target, arg);
                    }
                }
            } catch (Throwable ignored) {
            }
        }
        return null;
    }

    private static Method findMethod(Class<?> type, String name) {
        for (Method method : type.getMethods()) {
            if (method.getName().equals(name)) {
                method.setAccessible(true);
                return method;
            }
        }
        try {
            return type.getMethod(name);
        } catch (NoSuchMethodException e) {
            throw new IllegalStateException("no method " + name + " on " + type.getName(), e);
        }
    }

    private static Object field(Object target, Class<?> type, String name) {
        try {
            Field field = type.getField(name);
            field.setAccessible(true);
            return field.get(target);
        } catch (Throwable ignored) {
            return null;
        }
    }

    private static Collection<?> collection(Object value) {
        return value instanceof Collection<?> c ? c : null;
    }

    private static Boolean asBoolean(Object value) {
        return value instanceof Boolean b ? b : null;
    }

    private static Integer asInt(Object value) {
        return value instanceof Number n ? n.intValue() : null;
    }

    private static String str(JsonObject o, String key) {
        return o.has(key) ? o.get(key).getAsString() : "";
    }

    private static final class QuestState {
        boolean completed;
        boolean started;
        boolean visible = true;
        Boolean available;
        String title = "";
        String chapter = "";
        final List<JsonObject> tasks = new ArrayList<>();
    }
}
