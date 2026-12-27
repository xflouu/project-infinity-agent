package cc.onlymodels.piagent;

import net.minecraft.client.Minecraft;
import net.minecraft.core.BlockPos;
import net.minecraft.world.InteractionHand;
import net.minecraft.world.entity.Entity;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.entity.LivingEntity;
import net.minecraft.world.entity.NeutralMob;
import net.minecraft.world.entity.ai.attributes.AttributeModifier;
import net.minecraft.world.entity.ai.attributes.Attributes;
import net.minecraft.world.entity.monster.Creeper;
import net.minecraft.world.entity.monster.Enemy;
import net.minecraft.world.food.FoodProperties;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.phys.Vec3;

/**
 * Keeps the player alive between two decisions of a slow agent: eats, fights back and swims up.
 * Only runs for a while after an agent request, so it never takes over from a human player.
 */
public final class Reflexes {
    private final Minecraft mc;
    private final Actions actions;
    private final EventLog events;
    private volatile long lastRequest;
    private boolean eating;
    private int eatTicks;
    private int eatCooldown;
    private int restoreSlot = -1;
    private boolean swimming;
    private boolean retreating;

    public Reflexes(Minecraft mc, Actions actions, EventLog events) {
        this.mc = mc;
        this.actions = actions;
        this.events = events;
    }

    /** Called for every request of the agent. */
    public void touch() {
        lastRequest = System.currentTimeMillis();
    }

    public void release() {
        lastRequest = 0;
        reset();
    }

    public boolean engaged() {
        return System.currentTimeMillis() - lastRequest < AgentConfig.REFLEX_SECONDS.get() * 1000L;
    }

    /** @return true when a reflex used this tick, so the current task must wait. */
    public boolean tick(boolean taskRunning) {
        if (!AgentConfig.REFLEXES.get() || mc.player == null || mc.level == null || mc.gameMode == null
                || !engaged() && !taskRunning || !mc.player.isAlive() || mc.screen != null) {
            reset();
            return false;
        }
        if (eatCooldown > 0) {
            eatCooldown--;
        }
        swim();
        if (fight()) {
            return true;
        }
        return eat();
    }

    private void swim() {
        if (mc.player.isUnderWater() && mc.player.getAirSupply() < 100) {
            mc.options.keyJump.setDown(true);
            swimming = true;
        } else if (swimming) {
            mc.options.keyJump.setDown(false);
            swimming = false;
        }
    }

    private boolean fight() {
        LivingEntity target = null;
        double best = 3.4 * 3.4;
        for (Entity entity : mc.level.entitiesForRendering()) {
            if (!(entity instanceof LivingEntity living) || !(entity instanceof Enemy) || !living.isAlive()
                    || entity instanceof NeutralMob && mc.player.getLastHurtByMob() != entity) {
                continue;
            }
            double d = mc.player.distanceToSqr(entity);
            if (d < best && mc.player.hasLineOfSight(entity)) {
                best = d;
                target = living;
            }
        }
        if (target instanceof Creeper creeper && creeper.getSwellDir() > 0 && safeBehind(creeper)) {
            stopEating();
            actions.lookAt(creeper.getEyePosition());
            mc.options.keyUp.setDown(false);
            mc.options.keyDown.setDown(true);
            retreating = true;
            return true;
        }
        if (retreating) {
            mc.options.keyDown.setDown(false);
            retreating = false;
        }
        if (target == null || mc.player.getAttackStrengthScale(0.5f) < 0.95f) {
            return false;
        }
        stopEating();
        strike(target);
        return true;
    }

    /** One full-strength hit with the best weapon of the hotbar, then back to the previous item. */
    public void strike(Entity target) {
        int before = mc.player.getInventory().selected;
        int weapon = bestWeapon();
        if (weapon != before) {
            actions.selectSlot(weapon);
        }
        actions.lookAt(target.getBoundingBox().getCenter());
        mc.gameMode.attack(mc.player, target);
        mc.player.swing(InteractionHand.MAIN_HAND);
    }

    private int bestWeapon() {
        int best = mc.player.getInventory().selected;
        double bestDamage = damage(mc.player.getInventory().getItem(best));
        for (int i = 0; i < 9; i++) {
            double d = damage(mc.player.getInventory().getItem(i));
            if (d > bestDamage) {
                bestDamage = d;
                best = i;
            }
        }
        return best;
    }

    private static double damage(ItemStack stack) {
        double total = 0;
        for (AttributeModifier m : stack.getAttributeModifiers(EquipmentSlot.MAINHAND).get(Attributes.ATTACK_DAMAGE)) {
            if (m.getOperation() == AttributeModifier.Operation.ADDITION) {
                total += m.getAmount();
            }
        }
        return total;
    }

    private boolean safeBehind(Entity from) {
        Vec3 away = mc.player.position().subtract(from.position());
        Vec3 flat = new Vec3(away.x, 0, away.z);
        if (flat.lengthSqr() < 0.01) {
            return false;
        }
        flat = flat.normalize();
        for (int i = 1; i <= 2; i++) {
            Vec3 p = mc.player.position().add(flat.scale(i));
            if (Pathfinder.deepDrop(mc.level, BlockPos.containing(p))) {
                return false;
            }
        }
        return true;
    }

    private boolean eat() {
        if (eating) {
            if (mc.player.isUsingItem() && ++eatTicks < 100) {
                mc.options.keyUse.setDown(true);
                return true;
            }
            stopEating();
            eatCooldown = 10;
            return false;
        }
        int food = mc.player.getFoodData().getFoodLevel();
        boolean hurt = mc.player.getHealth() < mc.player.getMaxHealth() * 0.6f;
        if (eatCooldown > 0 || food > (hurt ? 17 : 14) || mc.player.isUsingItem()) {
            return false;
        }
        int slot = findFood();
        if (slot < 0) {
            eatCooldown = 200;
            events.simple("hungry", "food level " + food + " and nothing safe to eat");
            return false;
        }
        restoreSlot = mc.player.getInventory().selected;
        actions.equip(slot);
        actions.releaseMovement();
        mc.gameMode.useItem(mc.player, InteractionHand.MAIN_HAND);
        if (!mc.player.isUsingItem()) {
            actions.selectSlot(restoreSlot);
            restoreSlot = -1;
            eatCooldown = 40;
            return false;
        }
        mc.options.keyUse.setDown(true);
        eating = true;
        eatTicks = 0;
        events.simple("eating", JsonUtil.itemId(mc.player.getMainHandItem()));
        return true;
    }

    private int findFood() {
        int best = -1;
        float bestScore = 0;
        for (int i = 0; i < 36; i++) {
            ItemStack stack = mc.player.getInventory().getItem(i);
            FoodProperties food = stack.isEmpty() ? null : stack.getFoodProperties(mc.player);
            if (food == null || !food.getEffects().isEmpty()) {
                continue; // skip anything with an effect: poison, or a golden apple worth keeping
            }
            float score = food.getNutrition() + (i < 9 ? 0.5f : 0f);
            if (score > bestScore) {
                bestScore = score;
                best = i;
            }
        }
        return best;
    }

    private void stopEating() {
        if (!eating) {
            return;
        }
        eating = false;
        mc.options.keyUse.setDown(false);
        if (restoreSlot >= 0 && mc.player != null) {
            actions.selectSlot(restoreSlot);
        }
        restoreSlot = -1;
    }

    private void reset() {
        stopEating();
        if (retreating) {
            mc.options.keyDown.setDown(false);
            retreating = false;
        }
        if (swimming) {
            mc.options.keyJump.setDown(false);
            swimming = false;
        }
    }
}
