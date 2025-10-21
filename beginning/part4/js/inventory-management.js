

console.clear();
console.log("=== Part 4: Product Inventory Management System ===");

const inventory = [
  [4824, "Shirt", 10, 15.99],
  [6343, "Jeans", 22, 39.99],
  [3223, "Socks", 36, 9.99],
  [2233, "Hat", 12, 14.99],
  [9382, "Jacket", 5, 49.99]
];

function viewProducts() {
  console.clear();
  console.log("=== Inventory ===");
  const sorted = inventory.slice().sort((a, b) => a[0] - b[0]); 
  for (const [sku, name, qty, cost] of sorted) {
    console.log(`${sku} ${name} (${qty}) $${cost.toFixed(2)}`);
  }
}
function updateProduct() {
  const skuInput = prompt("Enter the SKU to update (e.g., 3223):");
  if (skuInput === null) return; 
  const sku = Number(skuInput);
  if (!Number.isFinite(sku)) {
    alert("Invalid SKU. Please enter a number.");
    return;
  }

  const idx = inventory.findIndex(item => item[0] === sku);
  if (idx === -1) {
    alert(`SKU ${sku} not found.`);
    return;
  }

  const qtyInput = prompt(`Enter a new quantity for SKU ${sku}:`);
  if (qtyInput === null) return; 
  const qty = Number(qtyInput);
  if (!Number.isFinite(qty) || qty < 0) {
    alert("Invalid quantity. Please enter a non-negative number.");
    return;
  }

  inventory[idx][2] = qty;
  alert(`Quantity for SKU ${sku} updated to ${qty}.`);
  viewProducts();
}

function inventoryMenu() {
  viewProducts();
  let cmd;
  while (true) {
    cmd = prompt(
`INVENTORY MENU
- Type: view, update, or exit

(You can also enter 1=view, 2=update, 3=exit)`
    );
    if (cmd === null) {
      console.log("Program terminated.");
      break;
    }

    const choice = cmd.trim().toLowerCase();
    if (choice === "view" || choice === "1") {
      viewProducts();
    } else if (choice === "update" || choice === "2") {
      updateProduct();
    } else if (choice === "exit" || choice === "3") {
      console.log("Exiting inventory program...");
      break;
    } else {
      alert("Invalid option. Please type 'view', 'update', or 'exit'.");
    }
  }
}
inventoryMenu();
