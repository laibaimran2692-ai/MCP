import test from "node:test";
import assert from "node:assert/strict";
import { InventoryStore } from "./inventory.js";

test("tenant can only list its own inventory", () => {
  const store = new InventoryStore();
  store.add({ id: "a", tenantId: "tenant-a", name: "Notebook", sku: "NB-1", quantity: 4 });
  store.add({ id: "b", tenantId: "tenant-b", name: "Pen", sku: "P-1", quantity: 8 });
  assert.equal(store.list("tenant-a").length, 1);
  assert.equal(store.list("tenant-b").length, 1);
  assert.equal(store.list("tenant-c").length, 0);
});

test("rejects negative quantities", () => {
  const store = new InventoryStore();
  assert.throws(() => store.add({
    id: "x", tenantId: "tenant-a", name: "Bad item", sku: "BAD", quantity: -1
  }), /non-negative integer/);
});
