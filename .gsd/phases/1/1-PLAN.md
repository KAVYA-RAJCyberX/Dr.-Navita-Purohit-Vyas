---
phase: 1
plan: 1
wave: 1
depends_on: []
files_modified:
  - package.json
  - .gitignore
  - .env.example
autonomous: true
user_setup:
  - task: "Create .env file"
    why: "Local credentials cannot be committed to the repo"
    vars:
      - name: VITE_API_URL
        value: "http://localhost:5000"
        note: "For dev. Leave empty string in production (same-domain reverse proxy)"
      - name: DB_HOST
        value: "localhost"
      - name: DB_USER
        value: "<your mysql user>"
      - name: DB_PASSWORD
        value: "<your mysql password>"
      - name: DB_NAME
        value: "<your database name>"

must_haves:
  truths:
    - "@supabase/supabase-js is absent from node_modules and package.json"
    - "react-helmet-async is present in package.json dependencies"
    - ".env.example exists at repo root documenting all 5 required vars"
    - ".gitignore includes .env"
  artifacts:
    - ".env.example"
---

# Plan 1.1: Env Config + Dependency Cleanup

<objective>
Remove the unused Supabase dependency, install react-helmet-async, and establish
the environment variable configuration pattern that all other phases depend on.

Purpose: Nothing else can proceed until the API URL is configurable and the right
packages are in place.

Output:
- Supabase removed from package.json and node_modules
- react-helmet-async added to package.json
- .env.example documenting all required env vars
- .gitignore updated to exclude .env
</objective>

<context>
Load for context:
- .gsd/SPEC.md
- .gsd/ARCHITECTURE.md
- package.json
- .gitignore
</context>

<tasks>

<task type="auto">
  <name>Remove Supabase, install react-helmet-async</name>
  <files>package.json, package-lock.json, node_modules/</files>
  <action>
    Run these two commands in sequence from the project root:
    1. npm uninstall @supabase/supabase-js
    2. npm install react-helmet-async

    After running, verify @supabase/supabase-js is gone from package.json dependencies
    and react-helmet-async appears in dependencies.

    AVOID: Do not manually edit package.json — always use npm commands so
    package-lock.json stays in sync.
  </action>
  <verify>
    Run: node -e "const p = require('./package.json'); console.log('supabase:', p.dependencies['@supabase/supabase-js']); console.log('helmet:', p.dependencies['react-helmet-async'])"
    Expected: supabase: undefined, helmet: some version string
  </verify>
  <done>package.json has react-helmet-async in dependencies and no @supabase/supabase-js entry</done>
</task>

<task type="auto">
  <name>Create .env.example and update .gitignore</name>
  <files>.env.example, .gitignore</files>
  <action>
    Create .env.example at the repo root with exactly this content:

    ```
    # Frontend — Vite environment variables (prefix with VITE_ to expose to browser)
    # In production with a reverse proxy (same domain), set this to empty string.
    # In local development, set to your Express server address.
    VITE_API_URL=http://localhost:5000

    # Backend — MySQL connection (used by db.js, NOT exposed to browser)
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=
    DB_NAME=icare_appointments
    ```

    Then open .gitignore and ensure these lines exist (add if missing):
    .env
    .env.local
    .env.production

    AVOID: Do not create an actual .env file — only .env.example goes in the repo.
    The user must create their own .env from this template.
  </action>
  <verify>
    PowerShell: Test-Path ".env.example"  → True
    PowerShell: Select-String -Path ".gitignore" -Pattern "^\.env$"  → returns a match
  </verify>
  <done>.env.example exists with all 5 vars documented. .gitignore excludes .env</done>
</task>

</tasks>

<verification>
After all tasks:
- [ ] npm ls @supabase/supabase-js returns "empty" or error (not found)
- [ ] npm ls react-helmet-async shows the installed version
- [ ] .env.example exists with correct content
- [ ] .gitignore contains .env entry
</verification>

<success_criteria>
- [ ] All tasks verified above
- [ ] npm install runs clean (no peer dependency errors from removal)
</success_criteria>
