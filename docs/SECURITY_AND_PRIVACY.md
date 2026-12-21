# Security and Privacy

## Supabase
Review all tables, views, storage buckets and functions for row-level security and least-privilege access. Test cross-user reads and writes with separate accounts. Never rely on UI visibility or client-side role checks for authorization.

## AI workflows
Keep provider credentials in server-side secrets. Define which prompts, conversation data and uploaded files leave the application, provider retention assumptions, user disclosure and deletion policy.

## Content rendering
Markdown and syntax-highlighted content may contain untrusted input. Sanitize HTML-capable rendering and prevent unsafe links or script execution.

## Application controls
Validate requests server-side, rate-limit costly operations, avoid logging secrets or private prompts, and implement secure session handling. Add SECURITY.md with a monitored private disclosure channel before accepting external vulnerability reports.
