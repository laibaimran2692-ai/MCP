import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { InventoryStore } from "./inventory.js";

const server = new McpServer({ name: "stockroom-learning-server", version: "1.0.0" });
const store = new InventoryStore();

// Demo tenant only. Replace with verified identity from an auth provider before production.
const DEMO_TENANT = "demo-tenant";

server.tool("health_check", "Check whether the Stockroom learning MCP server is running.", {}, async () => ({
  content: [{ type: "text", text: JSON.stringify({ ok: true, service: "stockroom-learning-server" }) }]
}));

server.tool("list_inventory", "List inventory items for the current demo tenant.", {}, async () => ({
  content: [{ type: "text", text: JSON.stringify(store.list(DEMO_TENANT), null, 2) }]
}));

server.tool(
  "add_inventory_item",
  "Add an inventory item to the current demo tenant.",
  { name: z.string().min(1), sku: z.string().min(1), quantity: z.number().int().nonnegative() },
  async ({ name, sku, quantity }) => {
    try {
      const item = store.add({
        id: crypto.randomUUID(), tenantId: DEMO_TENANT, name, sku, quantity
      });
      return { content: [{ type: "text", text: JSON.stringify(item) }] };
    } catch (error) {
      return { isError: true, content: [{ type: "text", text: error instanceof Error ? error.message : "Unknown error" }] };
    }
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
