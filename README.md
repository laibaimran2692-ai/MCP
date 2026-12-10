# Stockroom MCP — Independent Learning Project

An independently written educational implementation of a Stockroom-style inventory MCP service.

## What is included
- 21 ordered learning folders matching the bootcamp's step naming convention.
- A runnable TypeScript MCP server foundation with inventory tools.
- A small local SQLite-style data layer represented with an in-memory repository for the first runnable milestone.
- Security, tenancy, persistence, UI, deployment, testing, and distribution learning notes with implementation checkpoints.

## Important scope note
This repository is an original learning implementation, not a claim that a production service has been deployed. External services (database provider, identity provider, Cloudflare account, payment provider, Claude/ChatGPT app hosting) require your own accounts, credentials, configuration, and verification. Do not add secrets to Git.

## Quick start
1. Install Node.js 20 or newer.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. In a second terminal run `npm test`.

The runnable starter server is in `src/`. The 21 folders contain step-specific READMEs and starter artifacts/checklists. Complete each checkpoint and record your own test evidence before submitting.

## Project structure
See `docs/ROADMAP.md` for the 21-step map and completion criteria.
