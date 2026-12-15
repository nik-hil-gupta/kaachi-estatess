import manifest from "./image-manifest.json";

export type ImageAsset = { src: string; w: number; h: number };

const m = manifest as Record<string, ImageAsset>;

/** Look up an approved design asset by its Claude Design asset id. */
export function img(id: string): ImageAsset {
  const a = m[id];
  if (!a) throw new Error(`Unknown image asset: ${id}`);
  return a;
}

/** Named references to the approved assets used across the site. */
export const IMG = {
  logoLight: "53d8ebb96c296c0fa7ae45e10e3de3a6",
  logoDark: "5b5baf98896656289891790a0bd25661",
  babesaV1: "619bbc6199c597db8cb7c88658c21d88",
  babesaV2: "59654d9533b7fbaf963a60a432752a09",
  babesaV3: "77f282d66057f7bcbd83a9f2f5c23154",
  babesaV4: "ef12cc93bb7eb87033380d9656f99ea4",
  babesaEvening: "fd6325ff0354cab8194f576041b33519",
  interiorLiving: "e4306ce5ee91a1bc7edaeedb1f97c79f",
  interiorKitchen: "3f94624f8a58e846ff6764c028ce3770",
  interiorMaster: "6636bb47c6083d419288e94fd49631d1",
  interiorStudy: "339c79237a572640ee5b8a26a05e8872",
  interiorBath: "170066854edf35892d150242b0999c85",
  interiorStair: "b81b7697f8bd0691f4aff111a8897d89",
  mountainHome: "6528eac4eb4323db75818123b35584b7",
  rabsel: "515f626adbd4777b92c91f95dda331db",
  prayerFlags: "9a39cfc1e1b36c77772e2a60c31b8968",
  paroValley: "6d6871cde38efbd0fc1d122e2c29d41b",
  founderDesk: "a693ce57beb44fe6ee4e57c9dae3f1d8",
  founderOffice: "cfb3693d4b3c9d918a32bf1c74311b89",
  aumKaachi: "2509461ae4afe4dec9585f52bfc25f8d",
  thimphuHills: "488c073cba42229605f29593f5f60a35",
  thimphuClouds: "5589e55cd8f684e4b7094f6c2860c1fb",
  paroFields: "b074f4edc9854a47959c802d4a30e961",
  traditionalHome: "d8946c0db3499aa651afe39b3c9aca46",
  rebar: "a82f04781116f3908b2ee946edb88e18",
  masonry: "ab61bf2e251985201b0720d6872f277a",
  signing: "a7f10648353d39f4da1d919b2ef0b0a1",
  keys: "81c9d056715ee18e1c32b8b20ccde1cf",
} as const;

/** Resolve an ImageRef `src` (asset id or absolute URL) to a URL. */
export function resolveSrc(src: string): string {
  return src.startsWith("/") || src.startsWith("http") ? src : img(src).src;
}
