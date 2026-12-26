import { world } from "@minecraft/server";

world.afterEvents.worldLoad.subscribe(() => {
  console.log("[Oxide Bedrock] Script entry loaded.");
});
