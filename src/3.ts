import { to2D } from "../utils/to2d";

function solution(input: string): { part1: string; part2: string } {
  let result1 = 0;
  let result2 = 0;

  const tree = "#";

  const lines: string[][] = to2D(input.trim());
  const totalRows = lines.length;

  for (let y = 0; y < lines.length; y++) {
    const row = lines[y]!;
    for (let x = 0; x < row.length; x++) {
      const cell = row[x];
      if (cell === tree) {
        for (let next = x + 1; next < row.length; next++) {
          const nextCell = row[next];
          if (nextCell === tree) {
            const diff = next - x;
            const bottomRow = y + diff;
            if (bottomRow >= totalRows) {
              break;
            } else {
              const blCell = lines[bottomRow]![x];
              const brCell = lines[bottomRow]![next];
              if (blCell === tree && brCell === tree) {
                result1++;
              }
            }
          }
        }
      }
    }
  }

  return {
    part1: result1.toString(),
    part2: result2.toString(),
  };
}

export default solution;
