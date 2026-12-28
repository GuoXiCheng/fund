import { readFile } from "node:fs/promises";

interface Guide {
  url: string;
  cover: string;
  title: string;
  summary: string;
}

function parseGuides(value: unknown): Guide[] {
  if (!Array.isArray(value)) {
    throw new Error("UserGuide.json must contain an array.");
  }

  const entries: unknown[] = value;
  return entries.map((entry, index) => {
    if (
      typeof entry !== "object" ||
      entry === null ||
      !("url" in entry) ||
      typeof entry.url !== "string" ||
      !("cover" in entry) ||
      typeof entry.cover !== "string" ||
      !("title" in entry) ||
      typeof entry.title !== "string" ||
      !("summary" in entry) ||
      typeof entry.summary !== "string"
    ) {
      throw new Error(`UserGuide.json entry at index ${index} is invalid.`);
    }

    return {
      url: entry.url,
      cover: entry.cover,
      title: entry.title,
      summary: entry.summary,
    };
  });
}

export default {
  watch: "./public/UserGuide.json",
  async load(watchedFiles: string[]) {
    if (watchedFiles.length !== 1) {
      throw new Error("Expected to find docs/public/UserGuide.json.");
    }

    const file = await readFile(watchedFiles[0], "utf8");
    const data: unknown = JSON.parse(file);
    return parseGuides(data);
  },
};
