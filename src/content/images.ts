/**
 * Photo slots. All photos are free-licence stock (credits: assets-src/photos/CREDITS.md),
 * graded to one look by `npm run images`, which also writes image-manifest.json.
 * Alt text describes what is in the frame only. It never implies the place, team or
 * stock is Vervana's (the footer says "Some imagery is illustrative.").
 * To use your own photo: replace the file in assets-src/photos/ (same name), run `npm run images`.
 */
import manifest from "./image-manifest.json";

export type Shot = { src?: string; alt: string; width: number; height: number; blurDataURL?: string };

type Key = keyof typeof manifest;

function shot(key: Key, alt: string): Shot {
  const m = manifest[key];
  return m ? { ...m, alt } : { alt, width: 800, height: 600 };
}

export const SHOTS = {
  nightDock: shot("night-dock-16x9", "A lorry and a car on a highway at night, tail lights glowing"),
  mandiCrates: shot("mandi-crates-3x2", "Stacks of colourful plastic produce crates at a wholesale market"),
  farmGate: shot("farm-gate-3x2", "Wooden crates of red apples between orchard rows, a tractor behind"),
  gradingTable: shot("grading-table-4x5", "Gloved hands holding fresh leafy greens"),
  packLine: shot("pack-line-4x5", "A hand carrying a wooden crate of fresh lettuce outdoors"),
  heroProduce: shot("hero-produce-4x3", "A single red apple with water droplets on a pale background"),
  catApples: shot("cat-apples-4x3", "A pile of red and yellow apples"),
  catGuava: shot("cat-guava-4x3", "Green guavas with leaves"),
  catCitrus: shot("cat-citrus-4x3", "Oranges heaped with their leaves"),
  catExotics: shot("cat-exotics-4x3", "Pink dragon fruit stacked together"),
  catVegetables: shot("cat-vegetables-4x3", "Red, orange and yellow bell peppers"),
  catSeasonal: shot("cat-seasonal-4x3", "Pomegranates, some cut open to show the seeds"),
} satisfies Record<string, Shot>;
