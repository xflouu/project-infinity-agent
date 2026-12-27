package cc.onlymodels.piagent;

import net.minecraft.client.Minecraft;
import net.minecraft.network.chat.Component;
import net.minecraftforge.client.event.RegisterClientCommandsEvent;
import net.minecraftforge.client.event.RenderGuiEvent;
import net.minecraftforge.common.MinecraftForge;
import net.minecraftforge.event.TickEvent;
import net.minecraftforge.event.entity.living.LivingDeathEvent;
import net.minecraftforge.client.event.ClientChatReceivedEvent;
import net.minecraftforge.client.event.ClientPlayerNetworkEvent;
import net.minecraftforge.fml.ModLoadingContext;
import net.minecraftforge.fml.ModList;
import net.minecraftforge.fml.common.Mod;
import net.minecraftforge.fml.config.ModConfig;
import net.minecraftforge.fml.event.lifecycle.FMLClientSetupEvent;
import net.minecraftforge.fml.javafmlmod.FMLJavaModLoadingContext;
import net.minecraftforge.api.distmarker.Dist;
import net.minecraftforge.fml.loading.FMLEnvironment;
import net.minecraftforge.eventbus.api.SubscribeEvent;

/**
 * Project Infinity Agent — client-side only bridge for an AI agent.
 *
 * <p>No server install, no OP: the mod observes what a normal client sees and acts with normal
 * client packets (keys, clicks, container clicks).</p>
 */
@Mod(PiAgent.MODID)
public final class PiAgent {
    public static final String MODID = "piagent";
    public static volatile AgentRuntime runtime;
    private static long lastError;

    public PiAgent() {
        if (!FMLEnvironment.dist.isClient()) {
            return;
        }
        ModLoadingContext.get().registerConfig(ModConfig.Type.CLIENT, AgentConfig.SPEC);
        FMLJavaModLoadingContext.get().getModEventBus().addListener(this::clientSetup);
        MinecraftForge.EVENT_BUS.register(this);
    }

    public static String version() {
        return ModList.get().getModContainerById(MODID)
                .map(container -> container.getModInfo().getVersion().toString())
                .orElse("dev");
    }

    private void clientSetup(FMLClientSetupEvent event) {
        event.enqueueWork(() -> {
            if (!FMLEnvironment.dist.isClient()) {
                return;
            }
            runtime = new AgentRuntime(Minecraft.getInstance());
            runtime.init();
        });
    }

    /** A bug of the agent must never close the game of the player: log it, at most every 10 seconds. */
    private static void guard(Runnable action) {
        try {
            action.run();
        } catch (RuntimeException | LinkageError e) {
            long now = System.currentTimeMillis();
            if (now - lastError > 10000) {
                lastError = now;
                com.mojang.logging.LogUtils.getLogger().error("PI Agent error (the game goes on)", e);
            }
        }
    }

    @SubscribeEvent
    public void onRegisterCommands(RegisterClientCommandsEvent event) {
        ClientCommands.register(event);
    }

    @SubscribeEvent
    public void onTick(TickEvent.ClientTickEvent event) {
        if (event.phase == TickEvent.Phase.END && runtime != null) {
            guard(() -> runtime.tick());
        }
    }

    @SubscribeEvent
    public void onJoin(ClientPlayerNetworkEvent.LoggingIn event) {
        if (runtime != null) {
            guard(() -> runtime.onJoin());
        }
    }

    @SubscribeEvent
    public void onLeave(ClientPlayerNetworkEvent.LoggingOut event) {
        if (runtime != null) {
            guard(() -> runtime.onLeave());
        }
    }

    @SubscribeEvent
    public void onChat(ClientChatReceivedEvent event) {
        if (runtime != null) {
            Component message = event.getMessage();
            guard(() -> runtime.chat(message.getString()));
        }
    }

    @SubscribeEvent
    public void onDeath(LivingDeathEvent event) {
        if (runtime != null && runtime.mc.player != null && event.getEntity() == runtime.mc.player) {
            guard(() -> runtime.death("player died"));
        }
    }

    @SubscribeEvent
    public void onRender(RenderGuiEvent.Post event) {
        if (runtime != null) {
            guard(() -> runtime.hud.render(event.getGuiGraphics()));
        }
    }

    @SubscribeEvent
    public void onUseBlock(net.minecraftforge.event.entity.player.PlayerInteractEvent.RightClickBlock event) {
        if (runtime != null && event.getEntity() == runtime.mc.player) {
            guard(() -> runtime.memory.clicked(event.getPos()));
        }
    }

    @SubscribeEvent
    public void onRecipes(net.minecraftforge.client.event.RecipesUpdatedEvent event) {
        if (runtime != null) {
            guard(() -> runtime.recipes.invalidate());
        }
    }

    @SuppressWarnings("unused")
    private static Dist dist() {
        return FMLEnvironment.dist;
    }
}
