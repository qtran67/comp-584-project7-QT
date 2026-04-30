// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require("fs");

const SAMPLE = [
    "we",
    "euw",
    "we",
    "",
    "czaxvodqbsjeytwhurpg",
    "gclajqykpmxfbohvtedzwrus",
    "",
    "dxoznjqhwuvblprgekyfcm",
    "ghbozdkxqjevwfrypcnul",
    "rxpjtgwvuoeqfhlkncdbyz",
];

// process.argv[2] is the input file path.
const inputFile = process.argv[2];

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const lines  = inputFile ? fs.readFileSync(inputFile, "utf8").trim().split("\n") : SAMPLE;
const source = inputFile ? inputFile : "sample data";

//Split lines into groups of per-person answer strings.
function parseGroups(inputLines) {
    const groups = [];
    let current  = [];

    for (const line of inputLines) {
        if (line === "") {
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push
            groups.push(current);
            current = [];
        } else {
            current.push(line);
        }
    }
    groups.push(current);
    return groups;
}

function solve() {
    const groups = parseGroups(lines);

    let p1 = 0;
    let p2 = 0;

    for (const group of groups) {
        // Part 1: Union
        // Join all answers into one string, split into chars, deduplicate with Set.
        
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Set
        const union = new Set(group.join("").split(""));
        p1 += union.size;

        // Part 2: Intersection
        // Start with the first person's answers as a Set, then remove any
        // letter not found in the other person's answers.

        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
          const intersection = group.reduce((acc, person) => {
          const personSet = new Set(person.split(""));
          for (const ch of acc) {
              // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has
              // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/delete
              if (!personSet.has(ch)) acc.delete(ch);
          }
          return acc;
        }, new Set(group[0].split("")));

        p2 += intersection.size;
    }

    console.log(`Day 6 (${source}):`);
    console.log(`  Part 1: ${p1}`);
    console.log(`  Part 2: ${p2}`);
}

solve();
