// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require("fs");

const SAMPLE = [
    "byr:1971",
    "ecl:hzl pid:112040163",
    "eyr:2023 iyr:2019",
    "hcl:#b6652a hgt:167cm",
    "",
    "pid:108667812 eyr:2023 hcl:#623a2f hgt:171cm iyr:2018 ecl:amb byr:1993",
    "",
    "hcl:#cfa07d iyr:2014 ecl:blu eyr:2023 cid:304 hgt:70in byr:1961",
    "",
    "byr:1977",
];

 // process.argv[2] is the input file path.
const inputFile = process.argv[2];

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const lines  = inputFile ? fs.readFileSync(inputFile, "utf8").trim().split("\n") : SAMPLE;
const source = inputFile ? inputFile : "sample data";

// The 7 required fields (cid is optional)
const REQUIRED = ["byr", "iyr", "eyr", "hgt", "hcl", "ecl", "pid"];

//Split blank-line-delimited blocks into an array of passport objects.
function parsePassports(inputLines) {
    const passports = [];
    let current = {};

      for (const line of inputLines) {
          if (line === "") {
              passports.push(current);
              current = {};
          } else {
                // Each non-blank line contains space-separated "key:value" pairs
                // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
                for (const pair of line.split(" ")) {
                    const [k, v] = pair.split(":");
                    current[k] = v;
                }
          }
      }
      // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push
      passports.push(current); // flush the final record
      return passports;
}

// Part 1 
// check all required keys are present.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/in
function hasAllFields(p) {
  return REQUIRED.every((field) => field in p);
}

// Part 2
// check field presence AND validate each value.
function isFullyValid(p) {
    if (!hasAllFields(p)) return false;

    const byr = Number(p.byr);
    const iyr = Number(p.iyr);
    const eyr = Number(p.eyr);

    // Birth year: 4 digits, 1920–2002
    if (byr < 1920 || byr > 2002) return false;

    // Issue year: 4 digits, 2010–2020
    if (iyr < 2010 || iyr > 2020) return false;

    // Expiration year: 4 digits, 2020–2030
    if (eyr < 2020 || eyr > 2030) return false;

    // Height is a number followed by "cm" or "in"
    const hgt = p.hgt;
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/endsWith
    if (hgt.endsWith("cm")) {
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice
        const h = Number(hgt.slice(0, -2));
        if (h < 150 || h > 193) return false;
    } else if (hgt.endsWith("in")) {
        const h = Number(hgt.slice(0, -2));
        if (h < 59 || h > 76) return false;
    } else {
        return false;
    }

    // Hair color: '#' followed by six lowercase hex digits
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test
    if (!/^#[0-9a-f]{6}$/.test(p.hcl)) return false;

    // Eye color: one of the 7 valid values
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes
    if (!["amb", "blu", "brn", "gry", "grn", "hzl", "oth"].includes(p.ecl))
        return false;

    // Passport ID: 9 digits
    if (!/^\d{9}$/.test(p.pid)) return false;

    return true;
}

function solve() {
    const passports = parsePassports(lines);

    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
    const p1 = passports.filter(hasAllFields).length;
    const p2 = passports.filter(isFullyValid).length;

    console.log(`Day 4 (${source}):`);
    console.log(`  Part 1: ${p1}`);
    console.log(`  Part 2: ${p2}`);
}

solve();
