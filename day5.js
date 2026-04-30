// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require("fs");

const SAMPLE = [
    "FBBBFBBLRR",
    "BFFFBBFLRR",
    "BFBFBBFLLR",
    "BBFFFFBLLR",
];

// process.argv[2] is the input file path.
const inputFile = process.argv[2];

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const lines  = inputFile ? fs.readFileSync(inputFile, "utf8").trim().split("\n") : SAMPLE;
const source = inputFile ? inputFile : "sample data";

// Decode a boarding pass string into a numeric seat ID
function seatId(bp) {
    // Map the letters to binary digits
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll
    const binary = bp
        .replaceAll("F", "0")
        .replaceAll("B", "1")
        .replaceAll("L", "0")
        .replaceAll("R", "1");

    // Parse as base-2
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt
    return parseInt(binary, 2);
}

function solve() {
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
    // Numeric comparator (a, b) => a - b ensures ascending integer order
    const ids = lines.map(seatId).sort((a, b) => a - b);

    // Part 1
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax
    const p1 = Math.max(...ids);

    // Part 2
    // Find the spot where two consecutive IDs are 2 apart
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find
    const gapAfter = ids.find((id, i) => i > 0 && ids[i - 1] === id - 2);
    const p2 = gapAfter !== undefined ? gapAfter - 1 : "N/A";

    console.log(`Day 5 (${source}):`);
    console.log(`  Part 1: ${p1}`);
    console.log(`  Part 2: ${p2}`);
}

solve();
