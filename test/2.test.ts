import { describe, expect, test } from "bun:test";
import solution from "../src/2";

const RESULTS_1: [string, number][] = [
  ["obbvb", 16],
  ["roygbv", 11],
  ["vbgyor", 30],
  ["vvvvvv", 35],
];

const RESULTS_2: [string, number][] = [
  ["rybryb", 32],
  ["vrvbvg", 33],
  ["groovyyoyo", 55],
  ["roygbvroygbvroygbv", 103],
];

describe("Day 2", () => {
  test.each(RESULTS_1)("Part 1", (instruction: string, result: number) => {
    const output = solution(instruction);
    expect(output.part1).toBe(result);
  });

  test.each(RESULTS_2)("Part 2", (instruction: string, result: number) => {
    const output = solution(instruction);
    expect(output.part2).toBe(result);
  });
});
