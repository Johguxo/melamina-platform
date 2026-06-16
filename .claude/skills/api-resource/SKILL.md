---
name: api-resource
description: Generates an Axios + React Query resource layer (list/get/create/update/delete) for a backend REST endpoint in melamina-platform. Use when the user asks to "connect a module to the API", "create CRUD hooks for X", "wire up clients endpoint", or similar. Creates the resource file and typed React Query hooks following project conventions.
---

# api-resource

Generates a typed API resource client with React Query hooks for a backend REST endpoint.

## When to invoke

User wants to wire a module to the backend. Examples:
- "conecta el módulo de clientes con el API"
- "crea los hooks CRUD para proyectos"
- "wire up the warehouse materials endpoint"

## Required input

Ask only if missing:
- **Resource name** singular kebab-case (e.g. `client`, `project`, `material`)
- **Endpoint path** plural (e.g. `/clients`, `/projects`, `/materials`) — backend convention is plural REST
- **Module** the resource belongs to
- **Domain fields** — at minimum the entity shape. If the user doesn't provide it, ask for the fields or read the corresponding Prisma model in `melamina-saas-backend/prisma/schema.prisma` if accessible.

## Conventions to follow

- Backend response envelope: `{ data, message, error }` (per CLAUDE.md). The resource client must unwrap `.data`.
- Auth is handled centrally by `src/shared/api/api-client.ts` (Bearer token interceptor) — do NOT re-add auth headers.
- TypeScript strict, `import type` for type-only imports.
- File naming: `<resource>-api.ts` (HTTP layer) and `<resource>-queries.ts` (React Query hooks).
- Query keys: tuple form `['<resource>'] as const`, `['<resource>', id] as const`.
- Mutations invalidate the list query on success.

## Steps

1. **Read** `src/shared/api/api-client.ts` to confirm the exported name (`apiClient`) and error shape (`ApiErrorPayload`).

2. **Create types file** `src/modules/<module>/<resource>-types.ts` (or extend the existing one):
   ```ts
   export interface <Pascal> {
     id: string;
     // ...fields
     createdAt: string;
     updatedAt: string;
   }

   export type <Pascal>CreateInput = Omit<<Pascal>, 'id' | 'createdAt' | 'updatedAt'>;
   export type <Pascal>UpdateInput = Partial<<Pascal>CreateInput>;
   ```

3. **Create HTTP layer** `src/modules/<module>/<resource>-api.ts`:
   ```ts
   import { apiClient } from '../../shared/api/api-client';
   import type { <Pascal>, <Pascal>CreateInput, <Pascal>UpdateInput } from './<resource>-types';

   interface Envelope<T> { data: T; message?: string }

   const base = '<endpoint>';

   export const <camel>Api = {
     async list(): Promise<<Pascal>[]> {
       const res = await apiClient.get<Envelope<<Pascal>[]>>(base);
       return res.data.data;
     },
     async get(id: string): Promise<<Pascal>> {
       const res = await apiClient.get<Envelope<<Pascal>>>(`${base}/${id}`);
       return res.data.data;
     },
     async create(input: <Pascal>CreateInput): Promise<<Pascal>> {
       const res = await apiClient.post<Envelope<<Pascal>>>(base, input);
       return res.data.data;
     },
     async update(id: string, input: <Pascal>UpdateInput): Promise<<Pascal>> {
       const res = await apiClient.patch<Envelope<<Pascal>>>(`${base}/${id}`, input);
       return res.data.data;
     },
     async remove(id: string): Promise<void> {
       await apiClient.delete(`${base}/${id}`);
     },
   };
   ```

4. **Create React Query hooks** `src/modules/<module>/<resource>-queries.ts`:
   ```ts
   import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
   import { <camel>Api } from './<resource>-api';
   import type { <Pascal>CreateInput, <Pascal>UpdateInput } from './<resource>-types';

   const KEY = ['<resource-plural>'] as const;

   export function use<Pascal>List() {
     return useQuery({ queryKey: KEY, queryFn: <camel>Api.list });
   }

   export function use<Pascal>(id: string) {
     return useQuery({
       queryKey: [...KEY, id] as const,
       queryFn: () => <camel>Api.get(id),
       enabled: Boolean(id),
     });
   }

   export function useCreate<Pascal>() {
     const qc = useQueryClient();
     return useMutation({
       mutationFn: (input: <Pascal>CreateInput) => <camel>Api.create(input),
       onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
     });
   }

   export function useUpdate<Pascal>(id: string) {
     const qc = useQueryClient();
     return useMutation({
       mutationFn: (input: <Pascal>UpdateInput) => <camel>Api.update(id, input),
       onSuccess: () => {
         qc.invalidateQueries({ queryKey: KEY });
         qc.invalidateQueries({ queryKey: [...KEY, id] });
       },
     });
   }

   export function useDelete<Pascal>() {
     const qc = useQueryClient();
     return useMutation({
       mutationFn: (id: string) => <camel>Api.remove(id),
       onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
     });
   }
   ```

5. **Verify** with `npx tsc -b` (only report if it fails).

6. **Report** the files created and an example of how to consume the hooks in a page.

## Notes

- Only include the operations the resource actually needs. If the user says "read-only", skip create/update/delete.
- Don't add optimistic updates by default — only when requested.
- Don't generate forms or UI — that's outside this skill's scope.
- If the project later adopts openapi-typescript (per CLAUDE.md), this skill should be revisited to use generated types.
