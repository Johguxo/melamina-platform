---
name: new-module
description: Scaffolds a new feature module under src/modules following the MelaminaPro frontend conventions. Use when the user asks to create a new module (e.g. "crea el módulo de cotizaciones", "add a new module called quotes"). Generates the module folder with a page, types, and registers the route in the sidebar and router.
---

# new-module

Scaffolds a new feature module in `melamina-platform` following project conventions.

## When to invoke

User requests creating a brand-new top-level feature module — one that gets its own sidebar entry and route. Examples:
- "crea un módulo de cotizaciones"
- "añade un módulo nuevo llamado reportes"
- "scaffold module: invoices"

If the user just wants a new page inside an existing module, use `new-page` instead.

## Required input

Ask the user (only if not already in the message):
- **Module name** in kebab-case (e.g. `quotes`, `invoices`, `reports`)
- **Display label** in Spanish for the sidebar (e.g. "Cotizaciones")

## Conventions to follow

- Files in **kebab-case**, components in **PascalCase**
- Folder per module: `src/modules/<name>/`
- TypeScript strict, prefer `import type` for type-only imports (project uses `verbatimModuleSyntax`)
- TailwindCSS for styling (no CSS files)
- Page component default-exports
- No comments unless WHY is non-obvious

## Steps

1. **Verify** the module doesn't already exist: check `src/modules/<name>/`.

2. **Create files**:

   `src/modules/<name>/<name>-page.tsx`:
   ```tsx
   export default function <Pascal>Page() {
     return (
       <div>
         <h1 className="text-2xl font-semibold text-slate-900 mb-2"><Label></h1>
         <p className="text-sm text-slate-500">Descripción del módulo.</p>
       </div>
     );
   }
   ```

   `src/modules/<name>/<name>-types.ts` (empty stub, ready for domain types):
   ```ts
   export interface <Pascal> {
     id: string;
   }
   ```

3. **Register route** in `src/routes/app-routes.tsx`:
   - Add `import <Pascal>Page from '../modules/<name>/<name>-page';`
   - Add `<Route path="/<name>" element={<<Pascal>Page />} />` inside the `MainLayout` route group.

4. **Register sidebar entry** in `src/layouts/main-layout.tsx`:
   - Append `{ to: '/<name>', label: '<Label>' }` to `NAV_ITEMS`.

5. **Verify** by running `npx tsc -b` (silently — only report if it fails).

6. **Report** what was created and the URL where the new module is accessible (`/<name>`).

## Notes

- Do NOT create README or docs for the module unless asked.
- Do NOT add React Query hooks or Axios resources here — those go via the `api-resource` skill once the backend endpoint exists.
- Do NOT add tests unless the user asks.
