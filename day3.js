// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require("fs");

const SAMPLE = [
    ".#.#....###..#.#..............#",
    "#......#####..##.##.#.......#.#",
    ".###.....#..#.#..#..#.#......#.",
    ".........##.#.....#.#..........",
    "........##....#.......#.#..#..#",
    "#.#..####...#.....#.#.#...#....",
    "#....#...#.........#.....#..#.#",
    ".#..........#..#.............#.",
    "...##..##..#...####.#.#.#.#....",
    ".#...####............##....#...",
];

 // process.argv[2] is the input file path.
const inputFile = process.argv[2];

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const lines  = inputFile ? fs.readFileSync(inputFile, "utf8").trim().split("\n") : SAMPLE;
const source = inputFile ? inputFile : "sample data";

function countTrees(grid, right, down) {
    const cols = grid[0].length;
    let col   = 0;
    let trees = 0;

    // Walk the grid at a given slope and count trees hit.
    for (let row = 0; row < grid.length; row += down) {
        // Remainder operator (%) wraps the column into the repeating pattern.
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String#character_access
        if (grid[row][col % cols] === "#") trees++;
            col += right;
    }
    return trees;
}

function solve() {
    // Part 1
    const p1 = countTrees(lines, 3, 1);

    // Part 2
    // Multiply the tree counts for all five slopes.

    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment
    const slopes = [[1, 1], [3, 1], [5, 1], [7, 1], [1, 2]];
    const p2 = slopes.reduce((prod, [r, d]) => prod * countTrees(lines, r, d), 1);

    console.log(`Day 3 (${source}):`);
    console.log(`  Part 1: ${p1}`);
    console.log(`  Part 2: ${p2}`);
}

solve();
