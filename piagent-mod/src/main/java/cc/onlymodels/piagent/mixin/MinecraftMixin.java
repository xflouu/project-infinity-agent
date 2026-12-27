package cc.onlymodels.piagent.mixin;

import cc.onlymodels.piagent.Tasks;
import net.minecraft.client.Minecraft;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

/**
 * Vanilla calls continueAttack(false) every tick while the attack button is up, and that resets the
 * block breaking progress. While the agent is mining, that reset has to be skipped.
 * Both names are listed so the same class works in production (SRG) and in the dev client.
 */
@Mixin(Minecraft.class)
public abstract class MinecraftMixin {
    @Inject(method = {"m_91386_(Z)V", "continueAttack(Z)V"}, at = @At("HEAD"), cancellable = true,
            remap = false, require = 1)
    private void piagent$keepMining(boolean leftClick, CallbackInfo ci) {
        if (Tasks.mining) {
            ci.cancel();
        }
    }
}
