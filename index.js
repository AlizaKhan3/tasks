// import readline from "readline";
// import { Parser } from "xml2js";

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout
// });

// function xmlToJson(xml) {
//   return new Parser({ explicitArray: false }).parseStringPromise(xml);
// }

// //HOF, coz ye callback means fn leraha

// rl.question('Enter your XML data: ', (xmlData) => {
//   if (xmlData.trim()) {
//     xmlToJson(xmlData)
//       .then(json => {
//         console.log("\n JSON Output:");
//         console.log(JSON.stringify(json, null, 2));
//         rl.close();
//       })
//       .catch(err => {
//         console.error('Error converting XML to JSON:', err);
//         rl.close();
//       });
//   } else {
//     console.log(" No XML entered!");
//     rl.close();
//   }
// });




// -------------------------------AST----------------------------------------

// import fs from "fs/promises";
// import { parse } from "acorn";
// function createParser(options = {}) {
//   return async function parseCode(sourceCode) {
//     return new Promise((resolve, reject) => {
//       try {
//         const ast = parse(sourceCode, options);
//         resolve(ast);
//       } catch (err) {
//         reject(err);
//       }
//     });
//   };
// }

// (async function main() {
//   try {
//     const options = { ecmaVersion: "latest", sourceType: "module", locations: true };
//     const parser = createParser(options);

//     const [, , filePath] = process.argv;
//     let sourceCode = "";

//     if (filePath) {
//       sourceCode = await fs.readFile(filePath, "utf8");
//     } else {
//       if (process.stdin.isTTY) {
//         console.log("Paste your JavaScript code, then press Ctrl+D (Linux/mac) or Ctrl+Z then Enter (Windows):");
//       }
//       sourceCode = await new Promise((resolve, reject) => {
//         let data = "";
//         process.stdin.setEncoding("utf8");
//         process.stdin.on("data", chunk => data += chunk);
//         process.stdin.on("end", () => resolve(data));
//         process.stdin.on("error", reject);
//       });
//     }

//     if (!sourceCode.trim()) {
//       console.error("No source code provided!");
//       process.exit(1);
//     }

//     try {
//       const ast = await parser(sourceCode);
//       console.log("\n AST Output:");
//       console.log(JSON.stringify(ast, null, 2));
//     } catch (parseError) {
//       console.error("Parse error:", parseError.message);
//     }
//   } catch (err) {
//     console.error("Error:", err.message);
//     process.exit(1);
//   }
// })();






// --------------------------------------List Sort ------------------------------
import readline from "readline"

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => rl.question(prompt, resolve));
}

let itemsArray = [];

async function mainMenu() {
  console.log("Welcome — build an array, reverse it, and search (using find).");

  while (true) {
    console.log("\n--- list of mmenu ---");
    console.log("1) Add single item");
    console.log("2) Reverse array");
    console.log("3) Search item (uses find)");
    console.log("4) View array");
    console.log("5) Exit");

    const choice = (await question("Choose an option (1-6): ")).trim();

    if (choice === "1") {
      const val = (await question("Enter item to add: ")).trim();
      if (val) {
        itemsArray.push(val);
        console.log("Added. Current array:", itemsArray);
      } else {
        console.log("Nothing added (empty input).");
      }

    } else if (choice === "2") {
      // reverse modifies in place
      itemsArray.reverse();
      console.log("Array reversed:", itemsArray);

    } else if (choice === "3") {
      const q = (await question("Enter search term: ")).trim();
      if (!q) {
        console.log("Empty search term.");
      } else {
        const qLower = q.toLowerCase();
        // first try exact match, otherwise find partial match (both using .find)
        let found = itemsArray.find(item => item.toLowerCase() === qLower);
        if (!found) {
          found = itemsArray.find(item => item.toLowerCase().includes(qLower));
        }
        console.log(found ? `Found: ${found}` : "Not found");
      }

    } else if (choice === "4") {
      console.log("Current array:", itemsArray);

    } else if (choice === "5" || choice.toLowerCase() === "exit") {
      console.log("Exiting...");
      break;

    } else {
      console.log("Invalid choice — enter a number 1 to 6.");
    }
  }

  rl.close();
}

mainMenu().catch(err => {
  console.error("Unexpected error:", err);
  rl.close();
});