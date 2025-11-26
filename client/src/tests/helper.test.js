import { describe, it, expect } from "vitest";
import { getImages } from "../utility/helper";

describe("helper functions", () => {
  it("passing test", async () => {
    const result = await getImages();
    expect(result.url).toBeTruthy();
  });
});
