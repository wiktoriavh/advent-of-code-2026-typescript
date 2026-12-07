import { promises as fs } from "fs";
import path from "path";

const YEAR = 2026;
const USER_AGENT =
  "advent-of-code-2026-typescript newDay script (https://github.com/wiktoria/advent-of-code-2026-typescript)";

const fetchInput = async (day: number): Promise<string> => {
  const session = process.env.AOC_SESSION_ID;
  if (!session) {
    throw new Error(
      "AOC_SESSION_ID is not set. Put your adventofcode.com session cookie in a .env file in the repo root (see README)."
    );
  }

  const response = await fetch(
    `https://adventofcode.com/${YEAR}/day/${day}/input`,
    {
      headers: {
        Cookie: `session=${session}`,
        "User-Agent": USER_AGENT,
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `Advent of Code returned HTTP ${response.status} ${response.statusText} for day ${day}`
    );
  }

  return response.text();
};

const createNewDay = async (day: number) => {
  const dayString = day.toString();
  const inputPath = `./inputs/${dayString}.txt`;
  const solutionPath = `./src/${dayString}.ts`;
  const testPath = `./test/${dayString}.test.ts`;

  await fs.mkdir("./inputs", { recursive: true });

  const templateDayPath = path.resolve(__dirname, "./template/day.txt");
  const templateDayContent = await fs.readFile(templateDayPath, "utf-8");
  await fs.writeFile(solutionPath, templateDayContent);

  const templateTestPath = path.resolve(__dirname, "./template/test.txt");
  const templateTestContent = await fs.readFile(templateTestPath, "utf-8");
  const updatedTestContent = templateTestContent.replace(/{{day}}/g, dayString);
  await fs.writeFile(testPath, updatedTestContent);

  let inputContent = "";
  try {
    inputContent = await fetchInput(day);
    console.log(`Fetched puzzle input for day ${day} from adventofcode.com.`);
  } catch (error) {
    console.warn(
      `Could not fetch puzzle input for day ${day}: ${
        error instanceof Error ? error.message : error
      }`
    );
    console.warn("Writing an empty input file instead.");
  }
  await fs.writeFile(inputPath, inputContent);
};

const dayArg = process.argv[2];
if (!dayArg) {
  console.error("Please provide a day number as an argument.");
  process.exit(1);
}

const day = parseInt(dayArg, 10);
if (isNaN(day) || day < 1 || day > 25) {
  console.error("Please provide a valid day number between 1 and 25.");
  process.exit(1);
}

await createNewDay(day);
