// Checks the names in src/order-repository.ts, and that saving and finding orders still works after your renames.
// Run it with: npm test. You don't need to change this file.
import { test } from "node:test";
import assert from "node:assert/strict";
import { Order } from "../src/orders.ts";

// The file is loaded by its new name; until it's renamed, this is null and the tests below say so.
const repositoryFile = await import("../src/order-repository.ts").catch(() => null);

// Gives back a new InMemoryOrderRepository, or fails with what to rename.
function newRepository() {
  assert.ok(repositoryFile, "Rename the file src/OrderRepository.ts to src/order-repository.ts: the bakery's file names are kebab-case.");
  assert.equal(typeof repositoryFile.InMemoryOrderRepository, "function",
    "Rename the class InMemoryOrderRepo to InMemoryOrderRepository: whole words, not abbreviations.");
  return new repositoryFile.InMemoryOrderRepository();
}

// A new order for Jordan with the given id.
function anOrder(id) {
  return new Order(id, { name: "Jordan", email: "jordan@example.com" });
}

test("the file is named order-repository.ts", () => {
  assert.ok(repositoryFile, "Rename the file src/OrderRepository.ts to src/order-repository.ts: the bakery's file names are kebab-case.");
});

test("the class InMemoryOrderRepo is now InMemoryOrderRepository", () => {
  newRepository();
  assert.ok(!("InMemoryOrderRepo" in repositoryFile), "InMemoryOrderRepo is still there: rename it to InMemoryOrderRepository.");
});

test("save() an order with id 2, then findById(2) gives back the same order", () => {
  const repository = newRepository();
  const order = anOrder(2);
  assert.equal(typeof repository.save, "function", "Rename Save to save: methods are camelCase.");
  assert.equal(typeof repository.findById, "function", "Rename find_by_id to findById: methods are camelCase.");
  repository.save(order);
  assert.equal(repository.findById(2), order);
  assert.equal(repository.findById(3), undefined, "findById(3) gives back undefined when no order has id 3.");
});

test("getUnpaid() with two orders, one paid, gives back the one unpaid order", () => {
  const repository = newRepository();
  assert.equal(typeof repository.getUnpaid, "function", "Rename get_unpaid to getUnpaid: methods are camelCase.");
  const paid = anOrder(1);
  const unpaid = anOrder(2);
  assert.equal(typeof paid.markPaid, "function", "Finish the renames in src/orders.ts first: this test marks an order paid with markPaid().");
  paid.markPaid();
  repository.save(paid);
  repository.save(unpaid);
  assert.deepEqual(repository.getUnpaid(), [unpaid]);
});

test("the saved orders are private with #: no m_orders property", () => {
  const repository = newRepository();
  assert.ok(!("m_orders" in repository), "Make m_orders a private field, #orders: JavaScript's own private fields start with #, and m_ is a prefix the guides don't use.");
});
