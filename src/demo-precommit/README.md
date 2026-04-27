# Archivos de demo – Pre-commit validations

Cada demo tiene dos variantes:
- `*.bad.ts`   → contiene la violación intencional → **bloquea el commit**
- `*.fixed.ts` → versión corregida                 → **el commit pasa**

---

## Cómo usar en sesión

```bash
# 1. Ver qué archivos de demo existen
ls src/demo-precommit/

# 2. Stagear el archivo que quieres demostrar (versión bad)
git add src/demo-precommit/demo-01-naming-variable.bad.ts

# 3. Intentar commit → será bloqueado por el hook pre-commit
git commit -m "demo: naming variable"

# 4. Resetear el staging y stagear la versión corregida
git restore --staged src/demo-precommit/demo-01-naming-variable.bad.ts
git add src/demo-precommit/demo-01-naming-variable.fixed.ts

# 5. Commit exitoso
git commit -m "feat: naming variable correcto"
```

---

## Índice de demos

| # | Archivo bad | Regla violada | Nivel |
|---|-------------|---------------|-------|
| 01 | demo-01-naming-variable.bad.ts | `@typescript-eslint/naming-convention` variables | error |
| 02 | demo-02-naming-function.bad.ts | `@typescript-eslint/naming-convention` funciones | error |
| 03 | demo-03-naming-class.bad.ts | `@typescript-eslint/naming-convention` clases | error |
| 04 | demo-04-max-params.bad.ts | `max-params` (máx 4) | error |
| 05 | demo-05-max-depth.bad.ts | `max-depth` (máx 3 niveles) | error |
| 06 | demo-06-complexity.bad.ts | `complexity` (máx 10) | error |
| 07 | demo-07-test-fail.bad.spec.ts | Jest test fallido | error |

---

## Demo 07 – Test fallido (instrucción especial)

El archivo `demo-07-test-fail.bad.spec.ts` usa `it.skip` para no romper el pipeline normal.
Para activar el error en la demo:

```bash
# Editar el archivo: cambiar  it.skip  →  it
# Luego stagear y commitear
git add src/demo-precommit/demo-07-test-fail.bad.spec.ts
git commit -m "demo: test fallido"
# → bloqueado por jest --bail
```

---

## Notas importantes

- Los archivos `.bad.*` están en el `ignores` de ESLint, por eso `npm run lint` pasa normalmente.
- `lint-staged` usa `--no-ignore`, lo que fuerza la validación cuando se stagean.
- Nunca stagear más de un archivo bad a la vez durante la demo.
