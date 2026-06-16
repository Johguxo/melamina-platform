---
name: new-page
description: Creates a new page inside an existing module of melamina-platform (e.g. detail view, form, settings sub-page). Use when the user asks to add a screen/view within a module like "añade una página de detalle de cliente" or "crea la vista de nuevo proyecto". Generates the page component, optional React Query hook stub, and registers the nested route.
---

# new-page

Adds a new page (sub-route) inside an existing module.

## When to invoke

User wants to add a screen *within* an existing module. Examples:
- "añade la página de detalle de cliente"
- "crea la vista de nuevo proyecto"
- "agrega una pantalla de configuración de usuarios dentro de config"

If the module itself doesn't exist yet, run `new-module` first.

## Required input

Ask only if missing:
- **Module** the page belongs to (must exist under `src/modules/`)
- **Page name** in kebab-case (e.g. `client-detail`, `new-project`, `users-settings`)
- **Display title** in Spanish (e.g. "Detalle de Cliente")
- **Route path** — relative to module root (e.g. `/:id` for detail, `/new` for create)

## Conventions to follow

- File name: `src/modules/<module>/<page-name>.tsx`
- Component: PascalCase, default export
- TailwindCSS only
- TypeScript strict, `import type` for type-only imports
- Use `useParams()` from `react-router-dom` for dynamic params
- If the page lists/fetches data, leave a `TODO: fetch` placeholder — do NOT invent an API endpoint. Use `api-resource` skill afterwards if needed.

## Steps

1. **Verify** the module folder exists. If not, stop and tell the user to run `new-module` first.

2. **Create the page file** at `src/modules/<module>/<page-name>.tsx`:
   ```tsx
   import { useParams } from 'react-router-dom'; // only if route has params

   export default function <Pascal>Page() {
     // const { id } = useParams<{ id: string }>(); // if applicable
     return (
       <div>
         <h1 className="text-2xl font-semibold text-slate-900 mb-2"><Title></h1>
         <p className="text-sm text-slate-500">Contenido de la página.</p>
       </div>
     );
   }
   ```

3. **Register nested route** in `src/routes/app-routes.tsx`. Convert the module's flat route into a nested one if needed:
   ```tsx
   <Route path="/<module>">
     <Route index element={<<Module>Page />} />
     <Route path="<sub-path>" element={<<Pascal>Page />} />
   </Route>
   ```

4. **Verify** with `npx tsc -b` (only report if it fails).

5. **Report** the new route URL and the file path.

## Notes

- Don't touch the sidebar — nested pages don't get top-level nav entries unless the user asks.
- Don't add forms libraries (react-hook-form, formik) unless the project already uses them or the user requests it.
- No tests unless requested.
