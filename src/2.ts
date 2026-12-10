function solution(input: string): { part1: number; part2: number } {
  let result1 = 0;
  let result2 = 0;

  // red (r), orange (o), yellow (y), green (g), blue (b), and violet (v)

  const track = "roygbv".split("");
  const order: Record<string, number> = {
    r: 0,
    v: 1,
    b: 2,
    g: 3,
    y: 4,
    o: 5,
  };
  const instruction = input.trim().split("");
  let Pt = 0;
  let Pi = 0;
  let count = 0;

  instruction.forEach((item) => {
    while (true) {
      Pt++;
      count++;
      if (Pt >= track.length) {
        Pt = 0;
      }
      if (track[Pt] === item) {
        result1 += count;
        count = 0;
        break;
      }
    }
  });

  const sorted = instruction.sort((a, b) => {
    return order[a] - order[b];
  });

  Pt = 0;
  count = 0;
  sorted.forEach((item) => {
    while (true) {
      Pt++;
      count++;
      if (Pt >= track.length) {
        Pt = 0;
      }
      if (track[Pt] === item) {
        result2 += count;
        count = 0;
        break;
      }
    }
  });

  return {
    part1: result1,
    part2: result2,
  };
}

export default solution;
