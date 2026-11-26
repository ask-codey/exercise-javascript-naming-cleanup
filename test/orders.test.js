// Checks the names in src/orders.ts, and that the orders still work after your renames.
// Run it with: npm test. You don't need to change this file.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as orders from "../src/orders.ts";

const source = readFileSync(new URL("../src/orders.ts", import.meta.url), "utf8");

// Gives back the class named name from src/orders.ts, or fails with what to rename.
function classNamed(name, hint) {
  assert.equal(typeof orders[name], "function", hint);
  return orders[name];
}

// Four blueberry muffins at $3.25 for Maya: the example in README.md.
function mayaOrder() {
  const Order = classNamed("Order", "src/orders.ts should still have its class Order.");
  const OrderLine = classNamed("OrderLine", "Rename the class order_line to OrderLine: classes are PascalCase.");
  const order = new Order(1, { name: "Maya", email: "maya@example.com" });
  order.addLine(new OrderLine("Blueberry muffin", 4, 3.25));
  return order;
}

test("the sales tax rate is the constant SALES_TAX_RATE, 0.08", () => {
  assert.equal(orders.SALES_TAX_RATE, 0.08, "Rename salesTaxRate to SALES_TAX_RATE: a value that never changes is a constant.");
  assert.ok(!("salesTaxRate" in orders), "salesTaxRate is still there: rename it to SALES_TAX_RATE.");
});

test("the class order_line is now OrderLine", () => {
  classNamed("OrderLine", "Rename the class order_line to OrderLine: classes are PascalCase.");
  assert.ok(!("order_line" in orders), "order_line is still there: rename it to OrderLine.");
});

test("an order line of 4 muffins at 3.25 has quantity 4 and unitPrice 3.25", () => {
  const OrderLine = classNamed("OrderLine", "Rename the class order_line to OrderLine first.");
  const line = new OrderLine("Blueberry muffin", 4, 3.25);
  assert.equal(line.quantity, 4, "Rename qty to quantity: whole words, not abbreviations.");
  assert.equal(line.unitPrice, 3.25, "Rename unit_price to unitPrice: properties are camelCase.");
  assert.ok(!("qty" in line) && !("unit_price" in line), "qty or unit_price is still there: rename both.");
});

test("lineTotal() of 4 muffins at 3.25 gives 13", () => {
  const OrderLine = classNamed("OrderLine", "Rename the class order_line to OrderLine first.");
  const line = new OrderLine("Blueberry muffin", 4, 3.25);
  assert.equal(typeof line.lineTotal, "function", "Rename LineTotal to lineTotal: methods are camelCase.");
  assert.equal(line.lineTotal(), 13);
});

test("the example: Maya's 4 muffins at 3.25 with 8% tax: calculateTotal() gives 14.04", () => {
  const order = mayaOrder();
  assert.equal(typeof order.calculateTotal, "function", "Rename calculate_total to calculateTotal: methods are camelCase.");
  assert.equal(order.calculateTotal(), 14.04);
});

test("addLine() twice makes lineCount 2", () => {
  const order = mayaOrder();
  assert.equal(typeof order.addLine, "function", "Rename AddLine to addLine: methods are camelCase.");
  const OrderLine = orders.OrderLine;
  order.addLine(new OrderLine("Sourdough loaf", 1, 6.5));
  assert.equal(order.lineCount, 2, "Rename LineCount to lineCount: a getter is camelCase, like a property.");
});

test("an order starts with isPaid false, and markPaid() makes it true", () => {
  const order = mayaOrder();
  assert.equal(order.isPaid, false, "Rename paid to isPaid: a true-or-false name reads like a question.");
  assert.equal(typeof order.markPaid, "function", "Rename MarkPaid to markPaid: methods are camelCase.");
  order.markPaid();
  assert.equal(order.isPaid, true);
  assert.ok(!("paid" in order), "paid is still there: rename it to isPaid.");
});

test("the order's customer is order.customer, and Maya's name is order.customer.name", () => {
  const order = mayaOrder();
  assert.equal(order.customer?.name, "Maya", "Rename the property Customer to customer: properties are camelCase.");
  assert.match(source, /^\s*name: string;/m, "In the type Customer, rename strName to name: no type in the name.");
  assert.doesNotMatch(source, /strName/, "strName is still there: rename it to name.");
});

test("the order's lines are private with #: no _lines property", () => {
  const order = mayaOrder();
  assert.ok(!("_lines" in order), "Make _lines a private field, #lines: JavaScript's own private fields start with #.");
  assert.equal(order.lineCount, 1, "lineCount should still count the lines once they're in #lines.");
});
