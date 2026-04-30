// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require("fs");

const SAMPLE = ["1945", "2004", "1520", "1753", "1463", "1976"];

// process.argv[2] is the input file path.
const inputFile = process.argv[2];

// Read lines from the given file, or fall back to sample data.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const lines  = inputFile ? fs.readFileSync(inputFile, "utf8").trim().split("\n") : SAMPLE;
const source = inputFile ? inputFile : "sample data";

function solve() {
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number
    const nums = lines.map(Number);

    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Set
    const set = new Set(nums);

    // Part 1
    // Find two numbers that sum to 2020, return their product.

    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has
    const a = nums.find((n) => set.has(2020 - n) && 2020 - n !== n);
    const p1 = a * (2020 - a);

    // Part 2
    // Find three numbers that sum to 2020, return their product.

    let p2 = null;
    outer: for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
        const c = 2020 - nums[i] - nums[j];
        if (set.has(c)) {
            p2 = nums[i] * nums[j] * c;
            // break exits both loops at once when a triple is found.
            break outer;
        }
        }
    }

    console.log(`Day 1 (${source}):`);
    console.log(`  Part 1: ${p1}`);
    console.log(`  Part 2: ${p2}`);
}

solve();
