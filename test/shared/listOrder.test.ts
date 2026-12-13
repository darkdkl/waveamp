import { describe, expect, it } from "vitest";
import { insertionIndex, moveItem } from "../../src/shared/listOrder";

describe("moveItem", () => {
  const items = ["a", "b", "c", "d"];

  it("moves forward to an insertion position", () => {
    expect(moveItem(items, 0, 3)).toEqual(["b", "c", "a", "d"]);
    expect(moveItem(items, 0, 4)).toEqual(["b", "c", "d", "a"]);
  });

  it("moves backward", () => {
    expect(moveItem(items, 3, 0)).toEqual(["d", "a", "b", "c"]);
    expect(moveItem(items, 2, 1)).toEqual(["a", "c", "b", "d"]);
  });

  it("leaves the order alone when the item stays in place", () => {
    expect(moveItem(items, 1, 1)).toEqual(items);
    expect(moveItem(items, 1, 2)).toEqual(items);
  });

  it("ignores out-of-range positions and does not mutate the input", () => {
    expect(moveItem(items, -1, 2)).toEqual(items);
    expect(moveItem(items, 4, 0)).toEqual(items);
    expect(moveItem(items, 0, 5)).toEqual(items);
    expect(moveItem(items, 0, -1)).toEqual(items);
    expect(items).toEqual(["a", "b", "c", "d"]);
  });

  it("handles a single item and an empty list", () => {
    expect(moveItem(["a"], 0, 1)).toEqual(["a"]);
    expect(moveItem([], 0, 0)).toEqual([]);
  });
});

describe("insertionIndex", () => {
  const bounds = [
    { top: 0, height: 20 },
    { top: 22, height: 20 },
    { top: 44, height: 20 },
  ];

  it("picks the gap above the row whose midpoint is below the pointer", () => {
    expect(insertionIndex(bounds, 5)).toBe(0);
    expect(insertionIndex(bounds, 15)).toBe(1);
    expect(insertionIndex(bounds, 30)).toBe(1);
    expect(insertionIndex(bounds, 35)).toBe(2);
    expect(insertionIndex(bounds, 60)).toBe(3);
  });

  it("returns the end for an empty list", () => {
    expect(insertionIndex([], 10)).toBe(0);
  });
});