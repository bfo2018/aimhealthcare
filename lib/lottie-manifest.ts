import { readdir } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";

/**
 * Names of the Lottie files that actually exist in /public/lottie. Read once
 * at build time so the client never requests a file that isn't there (which
 * would log a 404 in the console and count against Lighthouse best-practices).
 */
export async function getAvailableLottieFiles(): Promise<string[]> {
  "use cache";
  cacheLife("max");
  try {
    const files = await readdir(path.join(process.cwd(), "public", "lottie"));
    return files
      .filter((file) => file.endsWith(".json"))
      .map((file) => `/lottie/${file}`);
  } catch {
    return [];
  }
}
