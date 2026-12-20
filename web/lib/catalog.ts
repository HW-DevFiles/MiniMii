export const characters = [
  { id: "cyrus", name: "Cyrus", asset: "cyrus", tint: "sage", defaultOutfit: "original", description: "The original. Quietly curious, always nearby." },
  { id: "firstmate", name: "Firstmate", asset: "firstmate", tint: "sky", defaultOutfit: "navy", description: "Ribbed Navy. Anchor beanie. Steady company." },
  { id: "mags", name: "Mags", asset: "mags", tint: "lilac", defaultOutfit: "varsity", description: "Varsity Knit, plum glasses, and a little spark." },
] as const;
export type CharacterId = typeof characters[number]["id"];
export const outfits = [
  { id: "original", name: "Original smock", asset: "cyrus" },
  { id: "flight", name: "Flight Crew", asset: "flight" },
  { id: "fourth", name: "Fourth Quarter", asset: "fourth" },
  { id: "navy", name: "Ribbed Navy", asset: "navy" },
  { id: "varsity", name: "Varsity Knit", asset: "varsity" },
  { id: "lilac", name: "Lilac / Sand", asset: "lilac" },
] as const;
export type OutfitId = typeof outfits[number]["id"];

// Only these eight authentic images were supplied by the Figma masters.
// Never replace Firstmate or Mags with a Cyrus outfit render.
export function previewAsset(character: CharacterId, outfit: OutfitId) {
  const person = characters.find(item => item.id === character)!;
  const look = outfits.find(item => item.id === outfit)!;
  const exact = character === "cyrus" || outfit === person.defaultOutfit;
  return { asset: character === "cyrus" ? look.asset : person.asset, exact };
}

export const plugins = [
  { id: "openclaw", category: "Conversation", name: "OpenClaw Talk", description: "An optional connection for conversations with your companion.", detail: "Talk with your companion through an optional local OpenClaw connection." },
  { id: "focus", category: "Focus", name: "Focus companion", description: "A proposed quiet timer to keep you company while you work.", detail: "A concept for quiet focus sessions alongside your companion. Setup and permissions are not yet defined." },
  { id: "shortcuts", category: "Automation", name: "Shortcuts", description: "A proposed way to bring small, useful actions closer.", detail: "A concept for small actions on your Mac. Setup and permissions are not yet defined." },
] as const;
export function filterPlugins(search: string, category: string) {
  const query = search.trim().toLowerCase();
  return plugins.filter(plugin => (category === "All" || plugin.category === category) && `${plugin.name} ${plugin.description}`.toLowerCase().includes(query));
}
