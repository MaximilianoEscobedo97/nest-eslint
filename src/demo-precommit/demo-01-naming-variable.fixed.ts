// ============================================================
// DEMO 01 – Nomenclatura de variables  (VERSIÓN CORREGIDA)
// REGLA  : @typescript-eslint/naming-convention
// SOLUCIÓN: renombrar a camelCase
// ============================================================
// Pasos de demo:
//   git add src/demo-precommit/demo-01-naming-variable.fixed.ts
//   git commit -m "feat: corrige naming variable"
//   → El commit se crea correctamente
// ============================================================

export function getGreeting(): string {
  const helloMessage = 'Hola Directivos'; // ✓ camelCase válido
  return helloMessage;
}
