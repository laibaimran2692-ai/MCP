# Security notes

The included server is a local educational prototype. It uses a fixed demo tenant and in-memory storage, so it is not production authentication or durable multi-tenant isolation.

Before production:
1. Verify OAuth/JWT tokens server-side.
2. Derive tenant identity from verified claims, never from untrusted tool arguments.
3. Enforce tenant scoping in every database query and add database constraints/policies.
4. Store secrets in the hosting platform's secret manager.
5. Validate inputs, rate-limit sensitive operations, and audit mutations.
6. Add authorization tests for cross-tenant access.
