import { world } from "@minecraft/server";

export {};
export {};
export {};
export {};
export {};

world.afterEvents.worldLoad.subscribe(() => {
  console.log("[Oxide Bedrock] Script entry loaded.");
});
