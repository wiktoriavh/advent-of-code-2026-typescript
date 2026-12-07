import { describe, expect, test } from "bun:test";
import solution from "../src/1";

const EXAMPLE_1 = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;
const RESULT_1 = "186276";

const EXAMPLE_2 = EXAMPLE_1;
const RESULT_2 = "31";

describe("Day 1", () => {
  test("Part 1", () => {
    const result = solution(EXAMPLE_1);
    expect(result.part1).toBe(RESULT_1);
  });

  test.skip("Part 2", () => {
    const result = solution(EXAMPLE_2);
    expect(result.part2).toBe(RESULT_2);
  });
});
