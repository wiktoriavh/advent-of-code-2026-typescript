function solution(input: string): { part1: string; part2: string } {
  let result1: number | string = 0;
  let result2: number | string = 0;

  const initial = {} as Record<string, number>;

  input
    .split("\n")
    .sort()
    .forEach((item) => {
      let value = initial[item];
      if (value) {
        value++;
        initial[item] = value;
      } else {
        initial[item] = 1;
      }
    });

  const sorted = Object.entries(initial).sort((a, b) => a[1] - b[1]);

  result1 = sorted.slice(-3).reduce((a, b) => Number(a) * Number(b[0]), 1);
  result2 = sorted.slice(0, 3).reduce((a, b) => Number(a) * Number(b[0]), 1);

  console.log(result1);
  console.log(result2);

  return {
    part1: result1.toString(),
    part2: result2.toString(),
  };
}

export default solution;
