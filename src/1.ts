function solution(input: string): { part1: string; part2: string } {
  let result1: number | string = 0;
  let result2 = 0;

  const initial = {} as Record<string, number>;
  const top3 = {} as Record<string, number>;

  const lines = input
    .split("\n")
    .sort()
    .forEach((item) => {
      let value = initial[item];
      if (value) {
        value++;
        initial[item] = value;

        const topKeys = Object.entries(top3).sort((a, b) => a[1] - b[1]);

        if (topKeys.length === 3) {
          let indexToDelete: null | string = null;
          topKeys.forEach(([topKey, topValue]) => {
            if (indexToDelete !== null) {
              return;
            }
            if (topValue < value) {
              indexToDelete = topKey;
            }
          });

          if (indexToDelete) {
            delete top3[indexToDelete];
            top3[item] = value;
          }
        } else {
          top3[item] = value;
        }
      } else {
        initial[item] = 1;
      }
    });

  result1 = Object.keys(top3).reduce((a, b) => String(Number(a) * Number(b)));

  return {
    part1: result1.toString(),
    part2: result2.toString(),
  };
}

export default solution;
