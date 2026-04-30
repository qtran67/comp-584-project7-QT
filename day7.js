// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require("fs");

const SAMPLE = [
    "light chartreuse bags contain 1 mirrored yellow bag, 2 vibrant violet bags.",
    "dotted silver bags contain 2 dotted orange bags, 3 bright fuchsia bags, 5 bright tomato bags, 3 faded turquoise bags.",
    "plaid indigo bags contain 1 pale violet bag, 4 mirrored violet bags.",
    "faded turquoise bags contain 5 faded lavender bags.",
    "striped yellow bags contain 5 vibrant black bags, 1 mirrored gold bag.",
    "dull tan bags contain 1 vibrant aqua bag.",
    "striped brown bags contain 1 vibrant orange bag, 1 posh bronze bag, 4 dim purple bags.",
    "bright teal bags contain 3 muted cyan bags, 2 drab white bags, 1 drab gray bag.",
    "wavy tan bags contain 4 wavy tomato bags, 1 dim tan bag.",
    "light lavender bags contain 1 dotted black bag, 1 wavy maroon bag, 5 pale white bags, 1 clear tan bag.",
    "dim salmon bags contain 5 mirrored lime bags, 1 vibrant plum bag, 5 mirrored fuchsia bags, 1 shiny gold bag.",
  ];

// process.argv[2] is the input file path.
const inputFile = process.argv[2];

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const lines  = inputFile ? fs.readFileSync(inputFile, "utf8").trim().split("\n") : SAMPLE;
const source = inputFile ? inputFile : "sample data";


// Parse every into two Map structures:
function parseBags(inputLines) {
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/Map
    const containedBy = new Map(); // reverse graph
    const contains    = new Map(); // forward graph

    for (const line of inputLines) {
        // Split on " bags contain " to separate the outer color from inner list
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
        const [outerPart, innerPart] = line.split(" bags contain ");
        const outer = outerPart.trim();

        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/set
        if (!contains.has(outer)) contains.set(outer, []);

        // "no other bags." means the bag holds nothing
        if (innerPart === "no other bags.") continue;

        // Match every "N color color bag(s)" segment
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/exec#using_exec_with_the_global_flag
        const pattern = /(\d+) (.+?) bags?/g;
        let match;

        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/exec
        while ((match = pattern.exec(innerPart)) !== null) {
          const count = Number(match[1]);
          const inner = match[2];

          // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/get
          contains.get(outer).push({ count, color: inner });

          // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/has
          // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add
          if (!containedBy.has(inner)) containedBy.set(inner, new Set());
          containedBy.get(inner).add(outer);
      }
    }

    return { containedBy, contains };
}

//Part 1 — BFS upward from "shiny gold".
// Counts every color that can eventually hold a shiny gold bag.
function countOuterColours(containedBy) {
    const visited = new Set();
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/from
    const queue   = Array.from(containedBy.get("shiny gold") ?? []);

    while (queue.length > 0) {
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/shift
        const color = queue.shift(); // dequeue from front (BFS)
        if (!visited.has(color)) {
            visited.add(color);
            if (containedBy.has(color)) {
                queue.push(...containedBy.get(color));
            }
        }
    }

    return visited.size;
}

// Part 2 — Recursion.
// Returns the number of bags that must exist inside `color`.

//For each child we need count copies of that child bag, plus count everything inside that child
function totalBagsInside(color, contains, memo = new Map()) {
    if (memo.has(color)) return memo.get(color);

    const children = contains.get(color) ?? [];

    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
    const total = children.reduce((sum, { count, color: inner }) => {
        return sum + count + count * totalBagsInside(inner, contains, memo);
    }, 0);

    memo.set(color, total);
    return total;
}

function solve() {
    const { containedBy, contains } = parseBags(lines);

    const p1 = countOuterColours(containedBy);
    const p2 = totalBagsInside("shiny gold", contains);

    console.log(`Day 7 (${source}):`);
    console.log(`  Part 1: ${p1}`);
    console.log(`  Part 2: ${p2}`);
}

solve();
