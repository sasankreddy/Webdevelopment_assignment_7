
function halfNumber(num) {
  const result = num / 2;
  console.log(`Half of ${num} is ${result}.`);
  return result;
}

function squareNumber(num) {
  const result = num * num;
  console.log(`The result of squaring the number ${num} is ${result}.`);
  return result;
}

function percentOf(part, whole) {
  const pct = (part / whole) * 100;
  console.log(`${part} is ${pct}% of ${whole}.`);
  return pct;
}

function findModulus(a, b) {
  const mod = a % b;
  console.log(`${mod} is the modulus of ${b} and ${a}.`);
  return mod;
}

function sumAll() {
  let total = 0;
  for (let i = 0; i < arguments.length; i++) {
    const val = Number(arguments[i]);
    if (!Number.isNaN(val)) total += val;
  }
  return total;
}

function collectAndSumFromPrompt() {
  const input = prompt("Enter numbers separated by commas (e.g., 10, 20, 30):");
  if (input === null) {
    console.log("No input provided.");
    return;
  }
  const parts = input
    .split(",")
    .map(s => s.trim())
    .filter(s => s.length > 0);
  const sum = sumAll.apply(null, parts);
  console.log(`The sum of [${parts.join(", ")}] is ${sum}.`);
}

console.clear();
console.log("=== Part 1: Practice with Functions ===");
halfNumber(5);          
squareNumber(3);        
percentOf(2, 4);        
findModulus(10, 4);     
collectAndSumFromPrompt();
