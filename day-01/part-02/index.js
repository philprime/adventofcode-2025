import events from "node:events";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

async function main() {
  // Read the input file
  const inputFilePath = path.join(import.meta.dirname, "input.txt");
  console.log(`Reading input file from path: ${inputFilePath}`);

  // Create a line-by-line input stream reader
  const stream = fs.createReadStream(inputFilePath);
  const reader = readline.createInterface({
    input: stream,
    // Set crlfDelay to Infinity to read `\r\n` as single newlines
    crlfDelay: Infinity,
  });

  // Define starting point
  let position = 50
  let positionAtZeroCounter = 0

  // Process each line
  reader.on("line", (line) => {
    const direction = line.charAt(0)
    const distance = parseInt(line.slice(1))

    // Apply the rotation distance
    switch (direction) {
      case "L":
        for (let i = 0; i < distance; i++) {
          position -= 1;
          position = (position + 100) % 100;

          if (position === 0) {
            positionAtZeroCounter += 1
            console.warn(`Dial is at position 0, counter increased to ${positionAtZeroCounter}`)
          }
        }
        break;
      case "R":
        for (let i = 0; i < distance; i++) {
          position += 1;
          position = position % 100;

          if (position === 0) {
            positionAtZeroCounter += 1
            console.warn(`Dial is at position 0, counter increased to ${positionAtZeroCounter}`)
          }
        }
        break;
      default:
        throw new Error(`Invalid Direction: ${direction}`)
    }
    console.log(`Dial moved ${distance} in direction ${direction}, new position is: ${position}`)
  });

  // Wait for all lines to be processed
  await events.once(reader, "close");

  // Print the final result
  console.log(`Password: ${positionAtZeroCounter}`)
}

await main();
