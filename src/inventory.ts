export type Item = {
  id: string;
  tenantId: string;
  name: string;
  sku: string;
  quantity: number;
};

export class InventoryStore {
  private items = new Map<string, Item>();

  list(tenantId: string): Item[] {
    return [...this.items.values()].filter((item) => item.tenantId === tenantId);
  }

  add(item: Item): Item {
    if (!item.name.trim()) throw new Error("Item name is required");
    if (!item.sku.trim()) throw new Error("SKU is required");
    if (!Number.isInteger(item.quantity) || item.quantity < 0) {
      throw new Error("Quantity must be a non-negative integer");
    }
    if (this.items.has(item.id)) throw new Error("Item ID already exists");
    this.items.set(item.id, item);
    return item;
  }

  find(tenantId: string, id: string): Item | undefined {
    const item = this.items.get(id);
    return item?.tenantId === tenantId ? item : undefined;
  }
}
