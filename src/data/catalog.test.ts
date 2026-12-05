import { describe, expect, it } from "vitest";
import { getStudyContent } from "./catalog";

describe("Specialty content", () => {
  it("keeps logistics practice available", () => {
    const content = getStudyContent("logistica-tp");
    expect(content.areas).toHaveLength(4);
    expect(content.questions).toHaveLength(6);
  });
  it.each(["administracion-tp", "matematica-media", "lenguaje-basica"])(
    "does not present logistics content as %s",
    (id) => {
      const content = getStudyContent(id);
      expect(content.specialty?.id).toBe(id);
      expect(content.areas).toEqual([]);
      expect(content.questions).toEqual([]);
    },
  );
  it("does not fall back to logistics for an unknown specialty", () => {
    expect(getStudyContent("desconocida").specialty).toBeUndefined();
    expect(getStudyContent("desconocida").questions).toEqual([]);
  });
});
