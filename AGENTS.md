
- Submission push alerts are dispatched by a database trigger (pg_net) with a shared secret in push_config; the browser never calls send-push. Why: keeps the alert sender closed to the public.
- The MCP server requires OAuth; consent page at /.lovable/oauth/consent, login via /admin-auth?next=. Why: no unauthenticated agent access.
