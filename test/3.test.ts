import { describe, expect, test } from "bun:test";
import solution from "../src/3";

const RESULTS_1: [string, number][] = [
  [
    `#...#
.....
.....
.....
#...#`,
    1,
  ],
  [
    `.#..#
.....
.....
.#..#
.....`,
    1,
  ],
  [
    `.....
.....
.##..
.##..
.....
`,
    1,
  ],
  [
    `#.###
.##.#
##.##
.#.#.
.##.#
`,
    1,
  ],
  [
    `#..#
.##.
.##.
#..#
`,
    2,
  ],
  [
    `#...#
.....
..#.#
.....
#.#.#
`,
    2,
  ],
  [
    `#...#..
.......
..#...#
.......
#...#..
.......
..#...#
`,
    2,
  ],
  [
    `.##..
.##.#
.....
#.##.
..##.

`,
    2,
  ],
  [
    `#.#.#
.....
#.#.#
.....
#.#.#
`,
    5,
  ],
  [
    `#####
#####
#####
#####
#####
`,
    30,
  ],
];

const RESULT_2 = "31";

describe("Day 3", () => {
  test.each(RESULTS_1)("Part 1", (instruction: string, result: number) => {
    const output = solution(instruction);
    expect(output.part1).toBe(String(result));
  });

  test.todo("Part 2", () => {
    const result = solution(EXAMPLE_2);
    expect(result.part2).toBe(RESULT_2);
  });
});
