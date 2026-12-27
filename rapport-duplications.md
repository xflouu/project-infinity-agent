# Failles de duplication : Project Infinity 0.1

Forge 1.20.1, 373 fichiers de mods, contrôle du 26 décembre 2026. **Rien n'a été reproduit en jeu** : chaque point s'appuie sur un ticket public et, quand c'est indiqué, sur la lecture du code installé.

- **13 failles** retenues comme encore présentes
- **11 pistes** à tester, non prouvées pour les versions installées
- **5 failles** bloquées par la configuration du pack, à ne pas rouvrir

## 1. Failles encore présentes

Preuve : **Code** = défaut retrouvé dans le code du fichier installé. **Signalé** = ticket ouvert sur la même version du mod principal. **Probable** = signalé sur une autre version, code installé compatible.

| Mod | Version | Faille | Preuve | Parade proposée (non testée) | Lien |
|---|---|---|---|---|---|
| **Mekanism** | 10.4.16.80 | Casser un Logistical Transporter pendant que des objets y circulent duplique la pile, données comprises. Ticket ouvert, déclaré reproductible à 100 % sur cette version exacte. | Signalé | Pas de réglage connu. | [Mekanism 8683](https://github.com/mekanism/Mekanism/issues/8683) |
| **Construction Wand + Powah** | 2.11 + 5.0.11 | La baguette pose un réacteur Powah pour 1 bloc au lieu de 36 ; le casser en rend 36. | Code | À tester : ajouter `powah` à `TEList` dans `defaultconfigs/constructionwand-server.toml` (la liste ne contient que `chiselsandbits`). | [ConstructionWand 96](https://github.com/Theta-Dev/ConstructionWand/issues/96), [Powah 275](https://github.com/Technici4n/Powah/issues/275) |
| **PneumaticCraft: Repressurized** | 6.0.23 | Ascenseurs empilés : retirer celui du haut à la clé garde ses améliorations dans l'objet, et les copie aussi dans l'ascenseur du dessous. | Code | Pas de réglage connu. | [pnc-repressurized 1284](https://github.com/TeamPneumatic/pnc-repressurized/issues/1284) |
| **FTB Quests** | 2001.4.22 | Le serveur ne vérifie pas les droits d'édition pour trois messages : copier une quête, déplacer un élément, ajouter une image. Un joueur au client modifié peut donc copier une quête, récompenses comprises. Concerne surtout les serveurs. Corrigé en 1.21.1 le 9 juillet 2026, mais pas dans la branche 1.20.1. | Code | Demander à FTB de reporter ce correctif en 1.20.1. | [correctif officiel](https://github.com/FTBTeam/FTB-Quests/commit/fdece4bd0b334a999001611bc19097b6ae7d498c), [ticket 1150, ouvert, sujet proche](https://github.com/FTBTeam/FTB-Mods-Issues/issues/1150), [ticket 2110, fermé comme doublon](https://github.com/FTBTeam/FTB-Mods-Issues/issues/2110) |
| **Building Gadgets 2** | 1.0.8 | Poser un bloc contenant de l'eau (waterlogged) consomme l'eau mais pas le bloc. | Code | Pas de réglage connu. | [BuildingGadgets2 202](https://github.com/Direwolf20-MC/BuildingGadgets2/issues/202) |
| **Building Gadgets 2 + Mekanism** | 1.0.8 + 10.4.16.80 | Un gadget lié au Digital Miner pose des blocs sans les retirer de la machine. | Code | Pas de réglage connu. | [BuildingGadgets2 190](https://github.com/Direwolf20-MC/BuildingGadgets2/issues/190) |
| **Cyclic** | 1.13.7 | Workbench : duplication si le bloc est détruit pendant que son interface est ouverte, ou à deux joueurs. Un joueur l'a confirmé en 1.20.1. | Code | Retirer la recette du Workbench de Cyclic. | [Cyclic 2253](https://github.com/Lothrazar/Cyclic/issues/2253) |
| **Extended Crafting: Expanded** | 6.2.0 (fork) | Table à deux joueurs : le second récupère un résultat dont les ingrédients ont déjà été retirés. Ticket du mod d'origine, fermé pour inactivité. Lu sur la table de base seulement. | Code | Pas de réglage connu. | [ExtendedCrafting 213](https://github.com/BlakeBr0/ExtendedCrafting/issues/213) |
| **Modular Routers** | 12.1.1 | Jeter un module dont l'interface est ouverte, puis en sortir les augments : ils restent aussi dans le module. | Code | Pas de réglage connu. | [ModularRouters 288](https://github.com/desht/ModularRouters/issues/288) |
| **Chipped** | 3.0.7 | Les établis ne revérifient pas l'objet choisi au moment de fabriquer : un autre objet mis à sa place peut être converti. | Code | Pas de réglage connu. | [Chipped 400](https://github.com/terrarium-earth/Chipped/issues/400) |
| **Applied Energistics 2 + Mekanism** | 15.4.12 + 10.4.16.80 | Emballer un Crafting Storage dans une boîte en carton pendant une fabrication duplique les ingrédients. Ticket ouvert, reproduit en 1.21.1 ; le code installé suit le même ordre (données sauvées, puis fabrication annulée). | Probable | Ajouter les blocs de fabrication AE2 au tag `mekanism:cardboard_blacklist`, ou `ae2` à `cardboardModBlacklist` dans `config/Mekanism/general.toml`. | [Applied-Energistics-2 8775](https://github.com/AppliedEnergistics/Applied-Energistics-2/issues/8775), [Mekanism 8538](https://github.com/mekanism/Mekanism/issues/8538) |
| **Simple Inventory Sorter + Sophisticated Storage** | 23.1.9 + 1.5.29 | Trier avec des objets dans la case de l'amélioration de compactage les duplique. Même version du trieur, mais Sophisticated Storage était en 1.3.55. | Signalé | Ajouter ce conteneur à `containerBlacklist` dans `defaultconfigs/inventorysorter-server.toml` (identifiant à relever en jeu). | [inventorysorter 4](https://github.com/qyurila/inventorysorter/issues/4) |
| **FTB Ultimine + CBMultipart** | 2001.1.8 + 3.3.0.159 | Miner en veine plusieurs pièces multiparties en rend plus que posé. Même version d'Ultimine. Les micro-blocs semblent infabricables dans le pack, mais des pièces ProjectRed peuvent être concernées. | Signalé | Exclure ces blocs d'Ultimine. | [FTB-Mods-Issues 2092](https://github.com/FTBTeam/FTB-Mods-Issues/issues/2092), [ProjectRed 1837](https://github.com/MrTJP/ProjectRed/issues/1837) |

## 2. À tester avant de conclure

| Mod | Piste | Lien |
|---|---|---|
| **Industrial Foregoing 3.5.28 + Powah 5.0.11** | Item Transporter vers l'Energizing Orb. Signalé en 1.21, reconfirmé en juin 2026. | [ticket 1600](https://github.com/InnovativeOnlineIndustries/Industrial-Foregoing/issues/1600) |
| **Industrial Foregoing 3.5.28** | Convoyeur qui prend des objets au joueur ; signalé en 3.5.19, toujours ouvert. | [ticket 1545](https://github.com/InnovativeOnlineIndustries/Industrial-Foregoing/issues/1545) |
| **Industrial Foregoing 3.5.28** | Réservoir rempli depuis l'interface avec une pile de conteneurs. Il faut un conteneur empilable une fois plein ; je n'en ai pas identifié dans le pack. | [ticket 1571](https://github.com/InnovativeOnlineIndustries/Industrial-Foregoing/issues/1571) |
| **Ender IO 6.2.18-beta** | Même défaut sur le réservoir. Le contrôle manque bien dans le code, et l'auteur n'annonce pas de correctif en 1.20.1. Même condition. | [ticket 1043](https://github.com/Team-EnderIO/EnderIO/issues/1043) |
| **ProjectE PE1.0.1 + Powah 5.0.11** | Red Morningstar sur un Player Transmitter ; déclaré reproductible, version non précisée. | [ticket 2441](https://github.com/sinkillerj/ProjectE/issues/2441) |
| **Chipped 3.0.7 + Thermal** | Établi tourné avec la clé de Thermal ; signalé en 1.20.1, fermé sans correction. | [ticket 294](https://github.com/terrarium-earth/Chipped/issues/294) |
| **FTB Quests 2001.4.22** | Récompense d'équipe automatique donnée plusieurs fois sur une quête répétable ; signalé en 2001.4.17. | [ticket 1929](https://github.com/FTBTeam/FTB-Mods-Issues/issues/1929) |
| **Just Dire Things 1.2.1** | Fluid Collector avec plusieurs piles de conteneurs ; signalé en 1.21.1. | [ticket 407](https://github.com/Direwolf20-MC/JustDireThings/issues/407) |
| **XNet 6.1.10 + Draconic Evolution** | Insertion limitée vers la fabrication par fusion ; signalé dans ATM 9. | [ticket 1950](https://github.com/AllTheMods/ATM-9/issues/1950) |
| **Blood Magic 3.3.8-50** | Autel et changement de dimension ; rien d'évident dans le code lu. | [ticket 2184](https://github.com/WayofTime/BloodMagic/issues/2184) |
| **AE2 15.4.12** | ME Chest et bus d'export ; signalé en 26.1, peut-être propre aux versions récentes. | [ticket 8906](https://github.com/AppliedEnergistics/Applied-Energistics-2/issues/8906) |

## 3. Bloquées par le pack : réglages à conserver

| Mod | Protection | Lien |
|---|---|---|
| **CBMultipart 3.3.0.159** | 3 « nooks » en redonnent 4 : le défaut est bien dans le code. Il faut une scie, et le pack retire `cb_microblock:stone_rod`. **Ne pas remettre cette recette.** | [ticket 191](https://github.com/TheCBProject/CBMultipart/issues/191) |
| **Twilight Forest 4.3.2508 + Re-Avaritia 1.4.5** | La table de décraft pourrait changer un lingot ordinaire en lingot d'infinité. **Garder `disableUncrafting` et `disableUncraftingTable` à `true`.** | [ticket 447](https://github.com/Nova-Committee/Re-Avaritia/issues/447) |
| **Functional Storage 1.2.14 + Industrial Foregoing Extra Upgrades** | Retrait d'améliorations avec un tiroir trop plein. **Garder le mod `ifuefunctionaldupefix`.** | [ticket 375](https://github.com/Buuz135/FunctionalStorage/issues/375) |
| **Modular Routers 12.1.1** | Module aspirateur avec régulateur. **Garder `clampVacuumRegulator = true`** (Collections of Optimizations). | - |
| **Sophisticated Storage 1.5.29** | Demande `dropPacked = true`. **Garder `false`.** | [ticket 969](https://github.com/P3pp3rF1y/SophisticatedStorage/issues/969) |

## 4. Méthode et limites

- Recherche par mots-clés (duplication, exploit, infini) dans 272 dépôts GitHub, puis comparaison avec les versions installées. Une faille décrite autrement, ou seulement sur Discord, peut manquer.
- **104 fichiers sur 373 n'ont pas de dépôt public repéré** : ils sont listés ci-dessous mais n'ont pas été vraiment contrôlés. L'absence de faille ici n'est pas une garantie.
- **CheatUtils 3.1.2** est dans le dossier, ajouté deux jours après les autres mods contrôlés. C'est un mod de triche : à retirer s'il ne doit pas être distribué.

## 5. Liste complète des mods

Section : 1 = faille présente, 2 = à tester, 3 = bloquée par le pack.

| Mod | Version | Fichier | Dépôt trouvé | Section |
|---|---|---|---|---|
| Actually Subtractions | 1.2.14.20+mc1.20.1 | `ActuallySubtractions-1.20.1-1.2.14.20+mc1.20.1.jar` | non |  |
| Advanced AE | 1.3.6-1.20.1 | `AdvancedAE-1.3.6-1.20.1.jar` | oui |  |
| Advanced Netherite | 2.1.3 | `advancednetherite-forge-2.1.3-1.20.1.jar` | oui |  |
| Advanced Peripherals | 0.7.48r | `AdvancedPeripherals-1.20.1-0.7.48r.jar` | oui |  |
| AdvancedCoreInfo | 1.6.0 | `AdvancedCoreInfo-forge-1.20.1-1.6.0.jar` | oui |  |
| AdvancedLootInfo | 2.6.0 | `AdvancedLootInfo-forge-1.20.1-2.6.0.jar` | oui |  |
| AE All Pattern | 0.2.8-beta.1 | `aeallpattern-1.20.1-forge-0.2.8-beta.1.jar` | oui |  |
| AE Omni Cells | 1.1.6 | `ae2omnicells-1.20.1-forge-1.1.6.jar` | oui |  |
| AE2 Crafting Time | 1.3.3 | `ae2-crafting-time-1.3.3-forge-1.20.1.jar` | non |  |
| AE2 Insert Export Card | 1.20.1-1.3.0 | `ae2insertexportcard-1.20.1-1.3.0.jar` | oui |  |
| AE2 WCWT | 1.20.1.12 | `wcwt-1.20.1.12.jar` | non |  |
| ae2CraftingTree | 1.20.1-1.1.1 | `ae2ct-1.20.1-1.1.1.jar` | oui |  |
| AE2NetworkAnalyzer | 1.20-1.0.6-forge | `AE2NetworkAnalyzer-1.20-1.0.6-forge.jar` | oui |  |
| AE2WTLib | 15.3.3-forge | `ae2wtlib-15.3.3-forge.jar` | oui |  |
| AEInfinityBooster | 2.1.2 | `aeinfinitybooster-forge-2.1.2-mc1.20.1.jar` | oui |  |
| Aether Dragon | 1.4.3 | `aether_dragon-1.4.3.jar` | non |  |
| AI-Improvements | 0.5.2 | `AI-Improvements-1.20-0.5.2.jar` | oui |  |
| All The Leaks | 1.1.6+1.20.1-forge | `alltheleaks-1.1.6-1.20.1-forge.jar` | oui |  |
| Allthemodium | 2.5.8 | `allthemodium-1.20.1-47.1.25-2.5.8.jar` | oui |  |
| AllTheOres | 2.2.4 | `alltheores-1.20.1-47.1.3-2.2.4.jar` | oui |  |
| AlmostUnified | 1.20.1-0.11.0 | `almostunified-forge-1.20.1-0.11.0.jar` | oui |  |
| Angel Block Renewed | 1.3 | `angelblockrenewed-forge-1.3-1.20.jar` | oui |  |
| Apotheosis | 7.4.8 | `Apotheosis-1.20.1-7.4.8.jar` | non |  |
| Apothic Attributes | 1.3.7 | `ApothicAttributes-1.20.1-1.3.7.jar` | non |  |
| AppleSkin | 2.5.1+mc1.20.1 | `appleskin-forge-mc1.20.1-2.5.1.jar` | oui |  |
| Applied Botanics | 1.5.2 | `applied-botanics-forge-1.5.2.jar` | oui |  |
| Applied Energistics 2 | 15.4.12 | `appliedenergistics2-forge-15.4.12.jar` | oui | 1, 2 |
| Applied Enhancements | 1.2.1-forge | `appliedenhancements-1.2.1-forge.jar` | oui |  |
| Applied Mekanistics | 1.4.3 | `Applied-Mekanistics-1.4.3.jar` | oui |  |
| Applied Pneumatics | 1.0.9 | `appliedpneumatics-1.20.1-forge-1.0.9.jar` | oui |  |
| AppliedE | 0.14.3-fix2 | `appliede-0.14.3-fix2.jar` | oui |  |
| AppliedFlux | 1.20-1.4.1-forge | `AppliedFlux-1.20-1.4.1-forge.jar` | oui |  |
| Architectury | 9.2.14 | `architectury-9.2.14-forge.jar` | oui |  |
| ArmorPlus | 1.20.1-20.2.3 | `armorplus-1.20.1-20.2.3.jar` | oui |  |
| Athena | 3.1.2 | `athena-forge-1.20.1-3.1.2.jar` | oui |  |
| AttributeFix | 21.0.5 | `AttributeFix-Forge-1.20.1-21.0.5.jar` | oui |  |
| Avaritia:Expand | 0.0.9+Re-1.3.9.8+1.20.1 | `avaritia_expand-0.0.9+Re-1.3.9.8+1.20.1.jar` | non |  |
| Bad Wither No Cookie Reloaded | 3.17.2 | `bwncr-forge-1.20.1-3.17.2.jar` | non |  |
| BaguetteLib | 2.0.7 | `baguettelib-1.20.1-Forge-2.0.7.jar` | non |  |
| Balm | 7.3.44 | `balm-forge-1.20.1-7.3.44.jar` | oui |  |
| Baubley Heart Canisters | 1.20.1-1.2.0 | `baubley-heart-canisters-1.20.1-1.2.0.jar` | oui |  |
| BdLib | 1.27.0.8 | `bdlib-1.27.0.8-mc1.20.1.jar` | oui |  |
| Better Angel Ring | 1.20.1-1.0.2 | `better_angel_ring-1.20.1-1.0.2.jar` | non |  |
| Better Fusion Reactor for Mekanism | 1.4.5 | `BetterFusionReactor-1.20.1-1.4.15.jar` | oui |  |
| Better P2P | 1.6.0 | `betterp2p-1.6.0-forge.jar` | oui |  |
| BetterBlockZ | 0.2.10-1.20.1-forge | `betterblockz-0.2.10-1.20.1-forge.jar` | oui |  |
| BetterF3 | 7.0.2 | `BetterF3-7.0.2-Forge-1.20.1.jar` | oui |  |
| Block Booster | 1.0.15 | `BlockBooster-1.20.1-1.0.15.jar` | non |  |
| Blood Magic | 3.3.8-50 | `BloodMagic-1.18-1.20.1-3.3.8-50.jar` | oui | 2 |
| Blood Magic: Woot Addon | 20.1.1.2 | `bloodmagicwootaddon-20.1.1.2.jar` | oui |  |
| BloodMagic Additions | 1.0.4 | `bmaddon-1.0.4.jar` | oui |  |
| Blueprint | 7.1.5 | `blueprint-1.20.1-7.1.5.jar` | oui |  |
| Bookshelf | 20.2.15 | `Bookshelf-Forge-1.20.1-20.2.15.jar` | oui |  |
| Bosses of Mass Destruction | 1.1.2 | `BOMD-Forge-1.20.1-1.1.2.jar` | oui |  |
| Botania | 1.20.1-456-FORGE | `Botania-1.20.1-456-FORGE.jar` | oui |  |
| Botania: Woot Addon | 20.1.1.2 | `botaniawootaddon-20.1.1.2.jar` | oui |  |
| Botanical Extra Machinery Reforged | 1.3.0.7 | `botanicalextramachinery-1.3.0.7.jar` | non |  |
| Botanical Machinery | 1.20.1-3.0.10 | `BotanicalMachinery-1.20.1-3.0.10.jar` | oui |  |
| BotanyPots | 13.0.0 | `BotanyPots-Forge-1.20.1-13.0.0.jar` | oui |  |
| BotanyPotsTiers | 6.0.1 | `BotanyPotsTiers-Forge-1.20.1-6.0.2.jar` | oui |  |
| Brandon's Core | 3.2.1.302 | `BrandonsCore-1.20.1-3.2.1.302-universal.jar` | non |  |
| Bridging Mod | 2.5.1+1.20.1 | `BridgingMod-2.5.1+1.20.1.forge-release.jar` | oui |  |
| Building Gadgets 2 | 1.0.8 | `buildinggadgets2-1.0.8.jar` | oui | 1 |
| Bygone Nether | 1.4.0 | `bygonenether-1.4.0-1.20.1-forge.jar` | oui |  |
| Cable Facades | 2.1.3 | `cable_facades-1.20.1-Forge-2.1.3.jar` | non |  |
| cataclysm | 3.31 | `L_Enders_Cataclysm-3.31.jar` | non |  |
| CBMultipart (+2 inclus) | 3.3.0.159 | `CBMultipart-1.20.1-3.3.0.159-universal.jar` | oui | 1, 3 |
| CC: Tweaked | 1.122.0 | `cc-tweaked-1.20.1-forge-1.122.0.jar` | oui |  |
| Cerbons API | 1.1.0 | `CerbonsAPI-Forge-1.20.1-1.1.0.jar` | oui |  |
| CheatUtils | 3.1.2 | `cheatutils-3.1.2-forge-1.20.1.jar` | oui |  |
| Chipped | 3.0.7 | `chipped-forge-1.20.1-3.0.7.jar` | oui | 1, 2 |
| Chisel | 1.1.4-1.20.1 | `chisel_chipped_integration-v1.1.6-1.20.1.jar` | non |  |
| Cloth Config v10 API | 11.1.136 | `cloth-config-11.1.136-forge.jar` | oui |  |
| Clumps | 12.0.0.4 | `Clumps-forge-1.20.1-12.0.0.4.jar` | oui |  |
| Cobble For Days | 1.8.0 | `CobbleForDays-1.8.0.jar` | non |  |
| CodeChicken Lib | 4.4.0.528 | `CodeChickenLib-1.20.1-4.4.0.528-universal.jar` | oui |  |
| CoFH Core | 11.0.2 | `cofh_core-1.20.1-11.0.2.56.jar` | oui |  |
| Collections Of Optimizations | 6.0.19 | `collections_of_optimizations-6.0.19-all.jar` | non |  |
| Colorful Hearts | 4.3.16 | `colorfulhearts-forge-1.20.1-4.3.16.jar` | oui |  |
| Common Ore Library | 2.0.0-1.20.1 | `common_ore_library_v2.0.1-1.20.1.jar` | non |  |
| CommonCapabilities | 2.9.11 | `CommonCapabilities-1.20.1-2.9.11.jar` | oui |  |
| Compact Machines | 6.0.3 | `compactmachines-forge-6.0.3.jar` | oui |  |
| Compact Mekanism Machines | 0.1.9 | `compactmekanismmachines-0.1.9.jar` | oui |  |
| Compacter | 1.11.0.4 | `compacter-1.11.0.4-mc1.20.1.jar` | oui |  |
| CompactExpansionConfigurable | 1.3.6 | `compactexpansion-configurable-1.20.1_1.3.6.jar` | non |  |
| Compressium | 3.0.2-build.12+mc1.20 | `Compressium-3.0.2-build.12+mc1.20.jar` | oui |  |
| Configured | 2.2.3 | `configured-forge-1.20.1-2.2.3.jar` | oui |  |
| Connectivity Mod | 1.20.1-7.7 | `connectivity-1.20.1-7.7.jar` | oui |  |
| Construction Wand | 1.20.1-2.11 | `constructionwand-1.20.1-2.11.jar` | oui | 1 |
| Controlling | 12.0.2 | `Controlling-forge-1.20.1-12.0.2.jar` | oui |  |
| CraftingTweaks | 18.2.9 | `craftingtweaks-forge-1.20.1-18.2.9.jar` | oui |  |
| Crazy AE2 Addons | 3.2.5 | `crazyae2addons-3.2.5-all.jar` | non |  |
| Cucumber Library | 7.0.16 | `Cucumber-1.20.1-7.0.16.jar` | oui |  |
| Cupboard utilities | 1.20.1-4.2 | `cupboard-1.20.1-4.2.jar` | oui |  |
| Curios API | 5.14.1+1.20.1 | `curios-forge-5.14.1+1.20.1.jar` | oui |  |
| Curvy Pipes | 1.15.8 | `curvy_pipes-1.20.1-1.15.8.jar` | non |  |
| Cyclic | 1.13.7 | `Cyclic-1.20.1-1.13.7.jar` | oui | 1 |
| Cyclops Core | 1.22.5 | `CyclopsCore-1.20.1-1.22.5.jar` | oui |  |
| Dank Storage | 16 | `dankstorage-forge-1.20.1-16.jar` | oui |  |
| DarkModeEverywhere | 1.20.1-1.2.5 | `DarkModeEverywhere-1.20.1-1.2.5.jar` | oui |  |
| DarkUtilities | 17.0.6 | `DarkUtilities-Forge-1.20.1-17.0.6.jar` | oui |  |
| Default World Type | 1.20.1-4.0.5 | `DefaultWorldType-1.20.1-4.0.5.jar` | oui |  |
| DimStorage | 8.0.1 | `DimStorage-1.20.1-8.0.1.jar` | oui |  |
| Draconic Additions | 2.4.1.5 | `Draconic-Additions-1.20.1-2.4.1.5-universal.jar` | non |  |
| Draconic Evolution | 3.1.2.621 | `Draconic-Evolution-1.20.1-3.1.2.621-universal.jar` | non | 2 |
| Draconic Evolution Fixes | 1.20.1-1.3.0 | `draconicfixes-1.20.1-1.3.0.jar` | non |  |
| Durability Tooltip | 1.2.0 | `durabilitytooltip-1.2.0-forge-mc1.20.jar` | oui |  |
| Eccentric Tome | 1.20.1-1.10.4 | `eccentrictome-1.20.1-1.10.4.jar` | oui |  |
| EdivadLib | 2.0.1 | `EdivadLib-1.20.1-2.0.1.jar` | oui |  |
| Elevator Mod | 1.20.1-1.9.2-forge | `elevatorid-1.20.1-1.9.2-forge.jar` | oui |  |
| Enchanting Infuser | 8.0.3 | `EnchantingInfuser-v8.0.3-1.20.1-Forge.jar` | oui |  |
| Enchantment Limiter | 3.1.1 | `enchantlimiter-3.1.1.jar` | oui |  |
| Ender Dragon Loot 1.20.1 | 1.0.0 | `ender_dragon_loot-1.20.1.jar` | non |  |
| Ender Dragon Plus | 0.3.2 | `enderdragonplus-1.20.1-forge-0.3.2.jar` | non |  |
| Ender IO | 6.2.18-beta | `EnderIO-1.20.1-6.2.18-beta-all.jar` | oui | 2 |
| EnderIO Custom Capacitors | 1.0.0 | `custom_capacitors-1.0.0.jar` | non |  |
| EndlessBiomes | 1.6.0 | `EndlessBiomes 1.6.1 - 1.20.1.jar` | non |  |
| Entangled | 1.3.21+a | `entangled-1.3.21a-forge-mc1.20.4.jar` | oui |  |
| EntityCulling | 1.12.3 | `entityculling-forge-1.12.3-mc1.20.1.jar` | oui |  |
| Environmental Materials | 2.2.1 | `enviromats-neoforge-1.20.1-2.2.1.jar` | non |  |
| EverlastingAbilities | 2.3.1 | `EverlastingAbilities-1.20.1-2.3.1.jar` | oui |  |
| Evolved Mekanism APT Only | 1.2.4.1 | `Evolved Mekanism APT Only-1.20.1-1.2.4.1.jar` | non |  |
| Ex Deorum | 1.53 | `exdeorum-1.53.jar` | non |  |
| Explorer's Compass Enhance | 1.20.1-forge-2.0.1 | `Explorer-s-Compass-Enhance-1.20.1-forge-2.0.1.jar` | oui |  |
| Extended Crafting: Expanded (+1 inclus) | 6.2.0 | `ExtendedCrafting-1.20.1-6.2.0.jar` | oui | 1 |
| ExtendedAE | 1.20-1.4.22-forge | `ExtendedAE-1.20-1.4.22-forge.jar` | oui |  |
| ExtendedAE Plus | 1.6.4 | `extendedae_plus-1.6.4.jar` | oui |  |
| Extra Hostile Neural Networks | 1.2.2 | `extrahnn-1.20.1-1.2.2.jar` | non |  |
| Extreme Sound Muffler | 3.51 | `ExtremeSoundMuffler-3.51-forge-1.20.1.jar` | oui |  |
| FancyMenu | 3.11.1 | `fancymenu_forge_3.11.1_MC_1.20.1.jar` | non |  |
| Fast Leaf Decay | 32 | `FastLeafDecay-32.jar` | oui |  |
| Fast Suite | 5.1.2 | `FastSuite-1.20.1-5.1.2.jar` | non |  |
| Fast Workbench | 8.0.4 | `FastWorkbench-1.20.1-8.0.4.jar` | non |  |
| FastBoot | 1.2 | `fastboot-1.20.x-1.2.jar` | non |  |
| FastChunkGen | 0.50 | `fastchunkgen-0.50-all.jar` | oui |  |
| FastFurnace | 8.0.2 | `FastFurnace-1.20.1-8.0.2.jar` | non |  |
| Fastvancements | 1.4 | `fastvancements-1.4.jar` | non |  |
| Ferrite Core | 6.0.1 | `ferritecore-6.0.1-forge.jar` | non |  |
| flib | 0.0.16 | `flib-1.20.1-0.0.16.jar` | oui |  |
| Flowline | 0.3.38+1.20.1 | `flowline-0.3.38-1.20.1.jar` | non |  |
| Flux Networks | 7.2.1.15 | `FluxNetworks-1.20.1-7.2.1.15.jar` | oui |  |
| Forgiving Void | 10.0.3 | `forgivingvoid-forge-1.20.1-10.0.3.jar` | oui |  |
| Formations | 1.0.4 | `formations-1.0.4-forge-mc1.20.2.jar` | oui |  |
| Formations Nether | 1.0.5 | `formationsnether-1.0.5.jar` | oui |  |
| FramedBlocks | 9.4.3 | `FramedBlocks-9.4.3.jar` | oui |  |
| FTB Backups 2 | 1.0.23 | `ftbbackups2-forge-1.20-1.0.23.jar` | non |  |
| FTB Chunks | 2001.3.8 | `ftb-chunks-forge-2001.3.8.jar` | non |  |
| FTB Essentials | 2001.2.4 | `ftb-essentials-forge-2001.2.4.jar` | non |  |
| FTB Library | 2001.2.13 | `ftb-library-forge-2001.2.13.jar` | non |  |
| FTB Quests | 2001.4.22 | `ftb-quests-forge-2001.4.22.jar` | oui | 1, 2 |
| FTB Teams | 2001.3.2 | `ftb-teams-forge-2001.3.2.jar` | non |  |
| FTB Ultimine | 2001.1.8 | `ftb-ultimine-forge-2001.1.8.jar` | non | 1 |
| FTB XMod Compat | 2.1.3 | `ftb-xmod-compat-forge-2.1.3.jar` | non |  |
| Fuel Goes Here | 1.20.0-1.0.1 | `fuelgoeshere-1.20.0-1.0.1.jar` | oui |  |
| Functional Storage | 1.20.1-1.2.14 | `functionalstorage-1.20.1-1.2.14.jar` | oui | 3 |
| Functional Storage: Creative Limiter | 1.20.1-1.1.0 | `fscreativelimiter-1.20.1-1.1.0.jar` | oui |  |
| Fusion | 1.3.17 | `fusion-1.3.17-forge-mc1.20.1.jar` | oui |  |
| Fzzy Config | 0.7.7+1.20.1+forge | `fzzy_config-0.7.7+1.20.1+forge.jar` | oui |  |
| Gardens of the Dead | 4.0.4 | `gardens-of-the-dead-forge-4.0.4.jar` | oui |  |
| Gateways To Eternity | 4.2.6 | `GatewaysToEternity-1.20.1-4.2.6.jar` | non |  |
| Gateways To Eternity More Gateways | 1.1.1 | `gatewaysmg1.20.1-1.1.1.jar` | oui |  |
| GeckoLib 4 | 4.8.6 | `geckolib-forge-1.20.1-4.8.6.jar` | oui |  |
| Get It Together, Drops! | 1.3 | `getittogetherdrops-forge-1.20-1.3.jar` | oui |  |
| Glodium | 1.20-1.5-forge | `Glodium-1.20-1.5-forge.jar` | oui |  |
| GuideME | 20.1.15 | `guideme-20.1.15.jar` | oui |  |
| HammerLib | 20.1.50 | `HammerLib-1.20.1-20.1.50.jar` | oui |  |
| Hostile Neural Networks | 5.3.3 | `HostileNeuralNetworks-1.20.1-5.3.3.jar` | non |  |
| HPSlib | 1.6.0 | `hpslib-1.20.1-forge-1.6.0.jar` | non |  |
| Hunting Dimension Reforged | 1.0.0 | `hunting_dimension_reforged-1.0.0-forge-1.20.1-woods.jar` | non |  |
| IFSoulsDisks | 1.0-SNAPSHOT | `ifsoulsdisks-1.0-SNAPSHOT.jar` | oui |  |
| IFUE x Functional Storage Dupe Fix | 1.0.0 | `ifuefunctionaldupefix-1.0.0.jar` | oui |  |
| Iglee's Library | 1.2.7 | `Iglee's Library-1.20.1-1.2.7.jar` | oui |  |
| ImmediatelyFast | 1.5.5+1.20.4 | `ImmediatelyFast-Forge-1.5.5+1.20.4.jar` | oui |  |
| Industrial Foregoing | 3.5.28 | `industrial-foregoing-1.20.1-3.5.28.jar` | oui | 2 |
| Industrial Foregoing Souls | 1.0.4 | `soulplied_energistics_backport_forge_1.20.1-1.20.1-1.0.4.jar` | oui |  |
| Industrial Foregoing: Extra Upgrades | 1.20.1-2.5.000 | `ifeu-1.20.1-2.5.000.jar` | non |  |
| Industrial Foregoing: Woot Addon | 20.1.1.2 | `ifwootaddon-20.1.1.2.jar` | oui |  |
| Insane AE2 Addons | 3.2.5 | `insaneae2addons-3.2.5.jar` | non |  |
| IntegratedCrafting | 1.4.11 | `IntegratedCrafting-1.20.1-1.4.11.jar` | oui |  |
| IntegratedDynamics (+1 inclus) | 1.31.5 | `IntegratedDynamics-1.20.1-1.31.5.jar` | oui |  |
| IntegratedMekanism | 1.1.0 | `IntegratedMekanism-1.20.1-1.1.0.jar` | oui |  |
| IntegratedScripting | 1.0.20 | `IntegratedScripting-1.20.1-1.0.20.jar` | oui |  |
| IntegratedTerminals (+1 inclus) | 1.7.2 | `IntegratedTerminals-1.20.1-1.7.2.jar` | oui |  |
| IntegratedTunnels (+1 inclus) | 1.10.1 | `IntegratedTunnels-1.20.1-1.10.1.jar` | oui |  |
| Inventory Essentials | 8.2.19 | `inventoryessentials-forge-1.20.1-8.2.19.jar` | oui |  |
| Iron Furnaces | 4.1.8 | `ironfurnaces-1.20.1-4.1.8.jar` | non |  |
| Iron Jetpacks | 7.0.10 | `IronJetpacks-1.20.1-7.0.10.jar` | oui |  |
| Item Collectors | 1.1.12 | `itemcollectors-1.1.12-forge-mc1.20.2.jar` | oui |  |
| Item Filters | 2001.1.0-build.59 | `item-filters-forge-2001.1.0-build.59.jar` | oui |  |
| Jade | 11.13.3+forge | `Jade-1.20.1-Forge-11.13.3.jar` | non |  |
| Jade Addons | 5.5.1+forge | `JadeAddons-1.20.1-Forge-5.5.1.jar` | non |  |
| JamLib | 1.3.6+1.20.1-patch.1 | `jamlib-forge-1.3.6+1.20.1-patch.1.jar` | oui |  |
| Journeymap | 1.20.1-6.0.9 | `journeymap-forge-1.20.1-6.0.9.jar` | oui |  |
| JourneyMap Integration | 1.20.1-0.15-74 | `jmi-forge-1.20.1-0.15-74.jar` | oui |  |
| Just Another Mining Dimension | 3.4.2 | `jamd-forge-3.4.2+mc1.20.1.jar` | non |  |
| Just Another Void Dimension | 5.0.1+mc1.20.1 | `JAVD-Forge-5.0.1+mc1.20.1.jar` | non |  |
| Just Dire Things | 1.2.1 | `Forge-justdirethings-1.2.1.jar` | oui | 2 |
| Just Enough Botania | 0.2.1 | `Just-Enough-Botania-1.20.1-v0.2.1.jar` | oui |  |
| Just Enough Items | 15.75.0.244 | `jei-1.20.1-forge-15.75.0.244.jar` | oui |  |
| Konkrete | 1.8.0 | `konkrete_forge_1.8.0_MC_1.20-1.20.1.jar` | oui |  |
| kotlinforforge-4.12.0-all | voir le nom du fichier | `kotlinforforge-4.12.0-all.jar` | non |  |
| KubeJS | 2001.6.5-build.26 | `kubejs-forge-2001.6.5-build.26.jar` | non |  |
| KubeJS Thermal | 2001.1.10-build.5 | `kubejs-thermal-2001.1.10-build.5.jar` | non |  |
| KubeJS-EnderIO | 1.20.1-0.6.1 | `kubejs_enderio-forge-1.20.1-0.6.1.jar` | oui |  |
| LaserIO UEL | 1.5.1 | `laserio-uel-1.5.1.jar` | oui |  |
| Lattice | 1.0.0 | `ae2lattice-1.20.1-1.0.0.jar` | oui |  |
| LibX | 1.20.1-5.0.14 | `LibX-1.20.1-5.0.14.jar` | oui |  |
| LionfishAPI | 3.0 | `lionfishapi-3.0.jar` | non |  |
| LogFilter | 1.1.2 | `logfilter-forge-1.20.1-1.1.2.jar` | non |  |
| LogisticsNetworks | 1.4.0 | `logisticsnetworks-1.20.1-1.4.0.jar` | non |  |
| LongNbtKiller | 1.0.0 | `LongNbtKiller-Forge-1.20.1-1.0.0.jar` | non |  |
| Lootintegrations mod | 1.20.1-4.9 | `lootintegrations-1.20.1-4.9.jar` | oui |  |
| lootintegrations_yungs mod | 1 | `lootintegrations_yungs-1.6.jar` | oui |  |
| LootJS | 1.20.1-2.13.1 | `lootjs-forge-1.20.1-2.13.1.jar` | oui |  |
| Lootr | 0.7.35.94 | `lootr-forge-1.20-0.7.35.94.jar` | oui |  |
| LostCities | 1.20-7.5.10 | `lostcities-1.20-7.5.10.jar` | oui |  |
| LowDragLib | 1.0.52.a | `ldlib-forge-1.20.1-1.0.52.a.jar` | non |  |
| mangomultiblock | 1.3.0 | `mangomultiblock-1.20.1-1.3.0.jar` | oui |  |
| Masterful Machinery | 3-1.20.1-0.1.36.9 | `MasterfulMachinery-3-1.20.1-0.1.36.9.jar` | oui |  |
| McJtyLib | 1.20-8.0.12 | `mcjtylib-1.20-8.0.12.jar` | oui |  |
| ME Requester | 1.20.1-1.2.1 | `merequester-forge-1.20.1-1.2.1.jar` | oui |  |
| Measurements | 2.0.1 | `Measurements-forge-1.20.1-2.0.1.jar` | oui |  |
| MEGA Cells | 2.4.6-1.20.1 | `megacells-forge-2.4.6-1.20.1.jar` | oui |  |
| Mekanism | 10.4.16 | `Mekanism-1.20.1-10.4.16.80.jar` | oui | 1 |
| Mekanism Upgrades: Reborn | 1.20.1-5.0.0 | `mekanismupgradesreborn-1.20.1-5.0.0.jar` | non |  |
| Mekanism: Generators | 10.4.16 | `MekanismGenerators-1.20.1-10.4.16.80.jar` | oui |  |
| Mekanism: Tools | 10.4.16 | `MekanismTools-1.20.1-10.4.16.80.jar` | oui |  |
| MekanismExtras | 1.5.0 | `mekanism_extras-1.20.1-1.5.0.jar` | oui |  |
| Melody | 1.0.2 | `melody_forge_1.0.3_MC_1.20.1-1.20.4.jar` | non |  |
| MezzConfig | 0.7.3 | `mezz_config-1.20.1-forge-0.7.3.jar` | oui |  |
| Mob Grinding Utils | 1.20.1-1.1.0 | `mob_grinding_utils-1.20.1-1.1.0.jar` | non |  |
| Modern AE2 Additions | 2.1.0 | `mae2-2.1.0.jar` | oui |  |
| ModernFix | 5.28.9+mc1.20.1 | `modernfix-forge-5.28.9-mc1.20.1.jar` | oui |  |
| Modular Routers | 12.1.1+mc1.20.1 | `modular-routers-12.1.1+mc1.20.1.jar` | oui | 1, 3 |
| Moog's Structure Lib | 4.1.1 | `MoogsStructureLib-forge-1.20-4.1.1.jar` | oui |  |
| MoogsEndStructures | 2.2.0 | `MoogsEndStructures-universal-1.20-2.2.0.jar` | non |  |
| MoogsNetherStructures | 3.2.0 | `MoogsNetherStructures-universal-1.20-3.2.0.jar` | non |  |
| More Mob Variants | 1.3.0.1 | `moremobvariants-forge+1.20.1-1.3.0.1.jar` | oui |  |
| More Overlays Updated | 1.24.1 | `moreoverlays-1.24.1-mc1.20.1-forge.jar` | oui |  |
| More Thermal Evaporation | 3.1.1 | `morethermalevaporation-3.1.1.jar` | oui |  |
| MoreJS | 0.10.1 | `morejs-forge-1.20.1-0.10.1.jar` | oui |  |
| Mouse Tweaks | 2.25.1 | `MouseTweaks-forge-mc1.20.1-2.25.1.jar` | oui |  |
| Multibuilder Tool | 1.0.34 | `MultiBuilderTool-1.20.1-1.0.34.jar` | non |  |
| Mutant Monsters | 8.0.8 | `MutantMonsters-v8.0.8-1.20.1-Forge.jar` | oui |  |
| Mystical Adaptations | 1.20.1-1.0.1 | `MysticalAdaptations-1.20.1-1.0.1.jar` | oui |  |
| Mystical Agradditions | 7.0.12 | `MysticalAgradditions-1.20.1-7.0.12.jar` | oui |  |
| Mystical Agriculture | 7.0.24 | `MysticalAgriculture-1.20.1-7.0.24.jar` | oui |  |
| Mystical Agriculture Tiered Crystals | 1.6.0 | `matc-1.6.0.jar` | oui |  |
| Mystical Customization | 5.0.3 | `MysticalCustomization-1.20.1-5.0.3.jar` | oui |  |
| Mystical Expansion | 1.0.0 | `MysticalExpansion-1.20.1-1.0.0.jar` | non |  |
| MythicBotany | 1.20.1-4.0.4 | `MythicBotany-1.20.1-4.0.4.jar` | oui |  |
| Nature's Compass | 1.20.1-1.12.0-forge | `NaturesCompass-1.20.1-1.12.0-forge.jar` | oui |  |
| Neat | 1.20.1-41-FORGE | `Neat-1.20.1-41-FORGE.jar` | oui |  |
| Necronomicon | 1.6.0 | `Necronomicon-Forge-1.6.0+1.20.1.jar` | non |  |
| Neko's Enchanted Books | 2.0.3 | `NekosEnchantedBooks-1.19.3-2.0.3.jar` | non |  |
| Neo ECO AE Extension | 20.5.10 | `neoecoae-20.5.10.jar` | non |  |
| Night Config Fixes | 8.0.0 | `NightConfigFixes-v8.0.0-1.20.1-Forge.jar` | oui |  |
| No Trample | 1.20.1-1.0.1 | `notrample-1.20.1-1.0.1.jar` | oui |  |
| Nolijium | 0.5.6 | `nolijium-0.5.6.jar` | oui |  |
| Not Enough Recipe Book | 0.4.1 | `Not Enough Recipe Book-FORGE-0.4.1+1.20.1.jar` | oui |  |
| Nuclearcraft Neoteric | 1.2.40 | `NuclearCraft-1.20.1-1.2.40.jar` | oui |  |
| Observable | 4.4.1 | `observable-4.4.1.jar` | oui |  |
| OctoLib | 0.5.0.2 | `OctoLib-FORGE-0.5.0.2-1.20.1.jar` | oui |  |
| Ok Zoomer | 5.4.0-beta.9 | `ok_zoomer-forge-5.4.0-beta.9.jar` | oui |  |
| OmniSequence: Transfinite | 2.1.2-forge | `omnisequence-transfinite-2.1.2-forge.jar` | non |  |
| OpenBlocks Trophies | 1.20.1-5.1.5 | `OpenBlocksTrophies-1.20.1-5.1.5.jar` | oui |  |
| Packaged Exact Inputs | 1.2.2 | `PackagedExactInputs-1.20.1-1.2.2.jar` | non |  |
| PackagedAuto | 3.4.15.47 | `PackagedAuto-1.20.1-3.4.15.47.jar` | oui |  |
| PackagedAvaritia:Re | 2.2.2.13 | `PackagedAvaritia-Re-1.20.1-2.2.2.13.jar` | oui |  |
| PackagedDraconic | 3.1.2.9 | `PackagedDraconic-1.20.1-3.1.2.9.jar` | oui |  |
| PackagedExCrafting | 3.4.0.22 | `PackagedExCrafting-1.20.1-3.4.0.22.jar` | oui |  |
| PackagedExExCrafting | 1.0.0.6 | `PackagedExExCrafting-1.20.1-1.0.0.6.jar` | oui |  |
| PackagedExExExCrafting | 1.0.0.0 | `PackagedExExExCrafting-1.20.1-1.0.0.0.jar` | oui |  |
| Patchouli | 1.20.1-85-FORGE | `Patchouli-1.20.1-85-FORGE.jar` | oui |  |
| PigPen | 15.0.3 | `PigPen-Forge-1.20.1-15.0.3.jar` | oui |  |
| Placebo | 8.6.3 | `Placebo-1.20.1-8.6.3.jar` | non |  |
| PneumaticCraft: Repressurized | 6.0.23+mc1.20.1 | `pneumaticcraft-repressurized-6.0.23+mc1.20.1.jar` | oui | 1 |
| Polycore | 0.6.0 | `polycore-forge-1.20-1.20.1-0.6.0.jar` | non |  |
| PolyLib | 2000.0.3-build.143 | `polylib-forge-2000.0.3-build.143.jar` | oui |  |
| Polymorph | 0.49.11+1.20.1 | `polymorph-forge-0.49.11+1.20.1.jar` | oui |  |
| Polymorphic Energistics | 0.1.1-1.20.1 | `polyeng-forge-0.1.1-1.20.1.jar` | oui |  |
| Powah | 5.0.11 | `Powah-5.0.11.jar` | oui | 1, 2 |
| Project Expansion | 1.20.1-1.1.3 | `projectexpansion-1.20.1-1.1.3.jar` | oui |  |
| Project Infinity Agent | 1.5.1 | `piagent-1.5.1.jar` | oui |  |
| ProjectCell Reforked | 1.0.6 | `projectcell-1.0.6.jar` | non |  |
| ProjectE | 1.0.1 | `ProjectE-1.20.1-PE1.0.1.jar` | oui | 2 |
| ProjectE Teams Sync | 1.1.0 | `teamesync-1.20.1-1.1.0.jar` | non |  |
| ProjectExtended | 1.5.0 | `ProjectExtended-1.20.1-1.5.0.jar` | oui |  |
| ProjectRed Core | 4.21.0 | `ProjectRed-1.20.1-4.21.0-core.jar` | oui |  |
| ProjectRed Integration | 4.21.0 | `ProjectRed-1.20.1-4.21.0-integration.jar` | oui |  |
| ProjectRed Transmission | 4.21.0 | `ProjectRed-1.20.1-4.21.0-transmission.jar` | oui |  |
| Puzzles Lib | 8.1.36 | `PuzzlesLib-v8.1.36-1.20.1-Forge.jar` | oui |  |
| Quests Additions | 1.4.7 | `questsadditions-1.4.7.jar` | non |  |
| Radium Re-Reforged | 0.15.0+git.626588c | `radium-re-reforged-mc1.20.1-0.15.0-git.626588c.jar` | oui |  |
| Re-Avaritia | 1.4.5 | `Re-Avaritia-forge-1.20.1-1.4.5.jar` | oui | 3 |
| Rechiseled | 1.2.6 | `rechiseled-1.2.6-forge-mc1.20.1.jar` | oui |  |
| Rechiseled: Chipped | 1.2 | `rechiseled_chipped-2.0-1.20.1.jar` | oui |  |
| Redstone Arsenal | 8.0.1 | `redstone_arsenal-1.20.1-8.0.1.24.jar` | oui |  |
| Reliable Replacer | 1.9.1+1.20.1 | `reliable_replacer-1.9.1-1.20.1-forge.jar` | oui |  |
| Resourceful Lib | 2.1.29 | `resourcefullib-forge-1.20.1-2.1.29.jar` | oui |  |
| RFToolsBase | 1.20-5.0.9 | `rftoolsbase-1.20-5.0.9.jar` | oui |  |
| RFToolsBuilder | 1.20-6.0.14 | `rftoolsbuilder-1.20-6.0.14.jar` | oui |  |
| RFToolsUtility | 1.20-6.0.11 | `rftoolsutility-1.20-6.0.11.jar` | oui |  |
| Rhino | 2001.2.3-build.10 | `rhino-forge-2001.2.3-build.10.jar` | oui |  |
| Right Click Harvest | 4.7.2+1.20.1 | `rightclickharvest-forge-4.7.2-1.20.1.jar` | oui |  |
| Runelic | 18.0.4 | `Runelic-Forge-1.20.1-18.0.4.jar` | oui |  |
| Sanguine Neural Networks | 2.0.1 | `sanguine_networks-1.20.1-2.0.1.jar` | oui |  |
| ScalableCatsForce-3.3.1-build-0-with-library | voir le nom du fichier | `ScalableCatsForce-3.3.1-build-0-with-library.jar` | non |  |
| Searchables | 1.0.3 | `Searchables-forge-1.20.1-1.0.3.jar` | oui |  |
| ServerWarashi | 2.1.1.3 | `serverwarashi-1.20.1-2.1.1.3-all.jar` | oui |  |
| Shrink | 1.4.5 | `Shrink-1.20.1-1.4.5.jar` | non |  |
| Silent Lib | 8.0.0 | `silent-lib-1.20.1-8.0.0.jar` | oui |  |
| Silent's Gems: Base | 4.7.0 | `silents-gems-1.20.1-4.7.0.jar` | oui |  |
| Simple Inventory Sorter (Configurable) | 23.1.9 | `inventorysorter-1.20.1-23.1.9.jar` | oui | 1 |
| Simple Magnets | 1.1.12 | `simplemagnets-1.1.12-forge-mc1.20.1.jar` | oui |  |
| Simple Tombstone | 1.20.1-1.3.0 | `simpletomb-1.20.1-1.3.0.jar` | oui |  |
| Sky GUIs | 1.20.1-3.0.16 | `SkyGUIs-1.20.1-3.0.16.jar` | oui |  |
| Sky Logistics | 1.3.3 | `skylogistics-1.3.3+1.20.1.jar` | oui |  |
| Skyblock Builder | 1.20.1-5.1.34 | `SkyblockBuilder-1.20.1-5.1.34.jar` | oui |  |
| Snad | 20.1.0 | `Snad-20.1.0.jar` | oui |  |
| Solar Flux Reborn | 20.1.11 | `SolarFluxReborn-1.20.1-20.1.11.jar` | oui |  |
| Sophisticated Backpacks | 3.26.27.2293 | `sophisticatedbackpacks-1.20.1-3.26.27.2293.jar` | oui |  |
| Sophisticated Core | 1.5.47.2523 | `sophisticatedcore-1.20.1-1.5.47.2523.jar` | oui |  |
| Sophisticated Storage | 1.5.29.2277 | `sophisticatedstorage-1.20.1-1.5.29.2277.jar` | oui | 1, 3 |
| spark | 1.10.53 | `spark-1.10.53-forge.jar` | non |  |
| Squat Grow | 5.3.0+mc1.20.1 | `squatgrow-forge-5.3.0+mc1.20.1.jar` | non |  |
| Structure Essentials mod | 1.20.1-5.2 | `structureessentials-1.20.1-5.2.jar` | oui |  |
| Super Factory Manager (SFM) | 4.34.0 | `Super Factory Manager (SFM)-MC1.20.1-4.34.0.jar` | oui |  |
| SuperMartijn642's Config Library | 1.1.8 | `supermartijn642configlib-1.1.8-forge-mc1.20.jar` | oui |  |
| SuperMartijn642's Core Lib | 1.1.27 | `supermartijn642corelib-1.1.27-forge-mc1.20.1.jar` | oui |  |
| Team ProjectE | 1.1.6 | `teamprojecte-1.20.1-1.1.6.jar` | oui |  |
| TelePastries | 0.8.4 | `TelePastries-1.20.1-0.8.4.jar` | oui |  |
| The Outer End | 1.0.0 | `TheOuterEnd-1.0.13.jar` | oui |  |
| The Twilight Forest | 4.3.2508 | `twilightforest-1.20.1-4.3.2508-universal.jar` | oui | 3 |
| TheDragonLib | 1.20.1-1.0.0 | `thedragonlib-1.20.1-1.0.0.jar` | oui |  |
| Thermal Dynamics | 11.0.1 | `thermal_dynamics-1.20.1-11.0.1.23.jar` | oui |  |
| Thermal Endergy | 1.20.1-1.0.0 | `thermalendergy-1.20.1-1.0.0.jar` | non |  |
| Thermal Expansion | 11.0.1 | `thermal_expansion-1.20.1-11.0.1.29.jar` | oui |  |
| Thermal Extra | 3.3.3-1.20.1 | `ThermalExtra-3.3.3-1.20.1.jar` | oui |  |
| Thermal Foundation | 11.0.6 | `thermal_foundation-1.20.1-11.0.6.70.jar` | oui |  |
| Thermal Innovation | 11.0.1 | `thermal_innovation-1.20.1-11.0.1.23.jar` | oui |  |
| Thermal Integration | 11.0.1 | `thermal_integration-1.20.1-11.0.1.27.jar` | oui |  |
| Thermal Processing | 2.0.4-1.20.1 | `thermal_processing_v2.0.4-1.20.1.jar` | non |  |
| Thermaloot | 3.3.1 | `thermaloot-1.20.1-3.3.1.jar` | oui |  |
| Thunder Relics | 1.5 | `1.20.1-forge-Thunder-Relics-1.5.jar` | non |  |
| Time In A Bottle | 4.1.1-mc1.20.1 | `time-in-a-bottle-4.1.1-mc1.20.1.jar` | non |  |
| Time in a bottle Curio Support | 1.20.1-2.0.2 | `curiotiab-1.20.1-2.0.2.jar` | oui |  |
| Titanium | 3.8.37 | `titanium-1.20.1-3.8.37.jar` | oui |  |
| Toast Control | 8.0.3 | `ToastControl-1.20.1-8.0.3.jar` | non |  |
| Too Fast | 0.4.3.5 | `toofast-1.20-0.4.3.5.jar` | oui |  |
| Tool Belt | 1.20.03 | `ToolBelt-1.20.1-1.20.03.jar` | oui |  |
| Torchmaster | 20.1.9 | `torchmaster-20.1.9.jar` | oui |  |
| Trash Cans | 1.1.2 | `trashcans-1.1.2-forge-mc1.20.4.jar` | oui |  |
| Trenzalore | 3.3.10 | `trenzalore-forge-3.3.10+mc1.20.1-all.jar` | non |  |
| Twilight Boss Plus | 1.3.3 | `twilightbossplus-1.20.1-forge-1.3.3.jar` | non |  |
| Twilight Forest: Reviving Ancient Buildings | 5.0 | `twilight-forest-reviving-ancient-buildings-1.20.1-forge-5.0.jar` | non |  |
| Universal Bulk Cell | 1.1.1 | `universalbulkcell-1.1.1-1.20.1.jar` | non |  |
| Universal Enchants | 8.0.0 | `UniversalEnchants-v8.0.0-1.20.1-Forge.jar` | oui |  |
| ValkyrieLib | 3.2.1 | `valkyrielib-neoforge-1.20.1-3.2.1.jar` | non |  |
| Void Lords | 1.1.3 | `void_lords-1.1.3.jar` | non |  |
| Void Miners | 1.20.1-1.9.26.3 | `voidminers-1.20.1-1.9.26.3.jar` | oui |  |
| Warden Plus | 0.4.0 | `wardenplus-1.20.1-forge-0.4.0.jar` | non |  |
| Waystones | 14.1.21 | `waystones-forge-1.20.1-14.1.21.jar` | oui |  |
| Wither Plus | 0.2.3 | `witherplus-1.20.1-forge-0.2.3.jar` | non |  |
| Wither Skeleton Tweaks | 9.1.0 | `WitherSkeletonTweaks-1.20.1-9.1.0.jar` | non |  |
| Woot Revived | 20.1.1.11 | `woot-revived-20.1.1.11.jar` | oui |  |
| Xenon (+2 inclus) | 0.3.31 | `xenon-0.3.31+mc1.20.1.jar` | non |  |
| XNet | 1.20-6.1.10 | `xnet-1.20-6.1.10.jar` | oui | 2 |
| XNet Gases | 5.1.4 | `xnetgases-1.20.1-5.1.4.jar` | oui |  |
| YetAnotherConfigLib | 3.6.6+1.20.1-forge | `yet_another_config_lib_v3-3.6.6+1.20.1-forge.jar` | non |  |
| YUNG's API | 1.20-Forge-4.0.6 | `YungsApi-1.20-Forge-4.0.6.jar` | oui |  |
| YUNG's Better End Island | 1.20-Forge-2.0.6 | `YungsBetterEndIsland-1.20-Forge-2.0.6.jar` | oui |  |
| YUNG's Better Nether Fortresses | 1.20-Forge-2.0.6 | `YungsBetterNetherFortresses-1.20-Forge-2.0.6.jar` | oui |  |
