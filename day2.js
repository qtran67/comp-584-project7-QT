// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require("fs");

const SAMPLE = [
    "4-7 z: zzzfzlzzz",
    "3-4 l: blllk",
    "8-11 j: jjjjjjjgjjjj",
];

// process.argv[2] is the input file path.
const inputFile = process.argv[2];

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const lines  = inputFile ? fs.readFileSync(inputFile, "utf8").trim().split("\n") : SAMPLE;
const source = inputFile ? inputFile : "sample data";

function solve() {
    let valid1 = 0;
    let valid2 = 0;

    for (const line of lines) {
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/exec
        // Destructuring skips index 0 (full match) with a leading comma.
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment
        const [, lo, hi, ch, pwd] = /^(\d+)-(\d+) ([a-z]): (.+)$/.exec(line);

        const low  = Number(lo);
        const high = Number(hi);

        // Part 1
        // Count how many times ch appears; valid if within [low, high].
        //
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
        const count = pwd.split("").filter((c) => c === ch).length;
        if (count >= low && count <= high) valid1++;

        // Part 2
        // Exactly one of the two 1-indexed positions must equal ch.
        
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_inequality
        const atLo = pwd[low  - 1] === ch;
        const atHi = pwd[high - 1] === ch;
        // Using !== as a boolean XOR operator.
        if (atLo !== atHi) valid2++;
    }

    console.log(`Day 2 (${source}):`);
    console.log(`  Part 1: ${valid1}`);
    console.log(`  Part 2: ${valid2}`);
}

solve();
