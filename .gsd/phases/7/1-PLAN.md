---
phase: 7
plan: 1
wave: 1
depends_on: ["1.1","1.2","2.1","2.2","3.1","4.1","4.2","5.1","5.2","6.1"]
files_modified: []
autonomous: true

must_haves:
  truths:
    - "npm run build completes with exit code 0"
    - "npm run lint completes with 0 errors"
    - "No TypeScript errors (tsc --noEmit)"
    - "No 'localhost:5000' literal remains in any src/ file"
    - "No '@supabase/supabase-js' import remains in any src/ file"
---

# Plan 7.1: Build Verification + Lint Fix

<objective>
Run the full build pipeline and fix any errors that arise. This is the final
gate before the site is production-ready.

Purpose: Proves that all prior phases integrate correctly and the code compiles.
Output: A clean build with zero errors and zero lint warnings.
</objective>

<context>
Load for context:
- package.json  (to confirm build/lint scripts)
- .gsd/SPEC.md  (Success Criteria checklist)
</context>

<tasks>

<task type="auto">
  <name>Run TypeScript check and fix any type errors</name>
  <files>Any files with TypeScript errors found</files>
  <action>
    Run: npx tsc --noEmit

    Fix any TypeScript errors found. Common issues to watch for:
    - Missing type imports from react-helmet-async
    - useForm generic type inference issues with Zod
    - Controller render prop types
    - Missing return types in new components
    - Import paths that don't resolve

    Fix errors one file at a time, re-run tsc --noEmit after each fix.
    AVOID: Do not use @ts-ignore or @ts-expect-error as a fix — resolve the actual type error.
  </action>
  <verify>npx tsc --noEmit exits with code 0 and zero output</verify>
  <done>Zero TypeScript errors across entire project</done>
</task>

<task type="auto">
  <name>Run ESLint and fix lint errors</name>
  <files>Any files with lint errors found</files>
  <action>
    Run: npm run lint

    Fix any ESLint errors found. Common issues:
    - react-hooks/exhaustive-deps warnings from useEffect with missing deps
    - Unused imports (especially after removing manual useState)
    - any types used explicitly

    Run npm run lint after each fix to confirm resolution.
    AVOID: Do not use eslint-disable comments — fix the underlying issue.
  </action>
  <verify>npm run lint exits with 0 errors and 0 warnings</verify>
  <done>Zero ESLint errors</done>
</task>

<task type="auto">
  <name>Run production build and verify output</name>
  <files>dist/ (generated)</files>
  <action>
    Run: npm run build

    If build fails:
    - Read the error output carefully
    - Fix the specific file/line mentioned
    - Re-run npm run build

    After successful build:
    Run: npm run preview
    Open http://localhost:4173 in browser and verify:
    1. Home page loads correctly
    2. Navigate to /services/cancer-pain → detail page loads
    3. Navigate to /privacy-policy → legal page loads
    4. Check browser console for any runtime errors

    Also verify in the built output:
    - grep -r "localhost:5000" dist/ → should return nothing
    - grep -r "supabase" dist/ → should return nothing (or only in source maps)
  </action>
  <verify>
    npm run build exits with code 0.
    npm run preview serves the site with all routes working.
    grep -r "localhost:5000" dist/ returns no results.
  </verify>
  <done>Production build succeeds. All routes work in preview. No hardcoded dev URLs in bundle.</done>
</task>

</tasks>

<verification>
- [ ] npx tsc --noEmit → 0 errors
- [ ] npm run lint → 0 errors
- [ ] npm run build → exit code 0
- [ ] npm run preview → home, /services/:slug, /privacy-policy all load
- [ ] grep -r "localhost:5000" dist/ → no results
</verification>

<success_criteria>
- [ ] All three commands pass clean
- [ ] Production preview works end-to-end
</success_criteria>
