# Demo ejecutiva de validaciones pre-commit

## Objetivo

Mostrar, en una sesión breve, que el proyecto evita que código con problemas llegue al repositorio.

## Qué valida el proyecto antes del commit

El hook de [pre-commit](../.husky/pre-commit) ejecuta:

1. `lint-staged`
   - `prettier --write`
   - `eslint --fix`
2. `npm run test -- --bail`

Configuración relevante:

- Reglas ESLint en [eslint.config.mjs](../eslint.config.mjs)
- Script principal en [package.json](../package.json)

## Mensaje clave para directivos

> Antes de aceptar un commit, el proyecto valida formato, estándares de codificación y pruebas unitarias. Si algo incumple la política, el commit se bloquea automáticamente.

---

## Resumen ejecutivo de validaciones

### Validaciones que bloquean el commit

- Formato inválido detectado por `prettier/prettier`
- Nombres fuera del estándar por `@typescript-eslint/naming-convention`
- Exceso de complejidad por `complexity`
- Demasiados niveles de anidación por `max-depth`
- Demasiados parámetros por `max-params`
- Tests fallidos por `jest --bail`

### Validaciones que alertan, pero no bloquean

- Funciones demasiado largas por `max-lines-per-function`
- Promesas flotantes por `@typescript-eslint/no-floating-promises`
- Argumentos potencialmente inseguros por `@typescript-eslint/no-unsafe-argument`

> Nota: estas reglas están en nivel `warn`, por eso sirven como alerta técnica, no como bloqueo.

---

## Escenario 1: commit bloqueado por nombre de variable inválido

### Código de ejemplo

```ts
const bad_name = this.appService.getHello();
return bad_name;
```

### Qué incumple

- La variable no está en `camelCase` ni `UPPER_CASE`

### Resultado esperado

- El commit se bloquea
- ESLint muestra error de `naming-convention`

### Mensaje de negocio

> El estándar de nombres mejora mantenibilidad y reduce errores de lectura entre equipos.

---

## Escenario 2: commit bloqueado por nombre de función inválido

### Código de ejemplo

```ts
function ProcesarPago() {
  return true;
}
```

### Qué incumple

- Las funciones deben estar en `camelCase`

### Resultado esperado

- El commit se bloquea antes de llegar al repositorio

---

## Escenario 3: commit bloqueado por clase con nombre inválido

### Código de ejemplo

```ts
export class customer_service {}
```

### Qué incumple

- Las clases deben estar en `PascalCase`

### Resultado esperado

- El commit se bloquea

---

## Escenario 4: commit bloqueado por exceso de parámetros

### Código de ejemplo

```ts
function createInvoice(a: string, b: string, c: string, d: string, e: string) {
  return `${a}-${b}-${c}-${d}-${e}`;
}
```

### Qué incumple

- La regla `max-params` permite máximo 4 parámetros

### Resultado esperado

- El commit se bloquea

### Mensaje de negocio

> Obliga a diseñar funciones más claras, reutilizables y menos propensas a errores.

---

## Escenario 5: commit bloqueado por exceso de anidación

### Código de ejemplo

```ts
function validateOrder(order: boolean, stock: boolean, payment: boolean, shipping: boolean) {
  if (order) {
    if (stock) {
      if (payment) {
        if (shipping) {
          return 'ok';
        }
      }
    }
  }

  return 'error';
}
```

### Qué incumple

- La regla `max-depth` permite hasta 3 niveles

### Resultado esperado

- El commit se bloquea

---

## Escenario 6: commit bloqueado por complejidad excesiva

### Código de ejemplo

```ts
function evaluateFlow(value: number) {
  if (value === 1) return 'a';
  if (value === 2) return 'b';
  if (value === 3) return 'c';
  if (value === 4) return 'd';
  if (value === 5) return 'e';
  if (value === 6) return 'f';
  if (value === 7) return 'g';
  if (value === 8) return 'h';
  if (value === 9) return 'i';
  if (value === 10) return 'j';
  if (value === 11) return 'k';
  return 'default';
}
```

### Qué incumple

- La regla `complexity` permite máximo 10

### Resultado esperado

- El commit se bloquea

---

## Escenario 7: advertencia por función muy larga

### Qué demostrar

- Una función que supera el límite de líneas configurado genera advertencia
- El equipo recibe retroalimentación técnica
- El commit puede continuar si no hay errores ni tests fallidos

### Mensaje de negocio

> No todo incumplimiento se bloquea. Algunas reglas funcionan como guía evolutiva para mejorar calidad sin frenar productividad.

---

## Escenario 8: commit bloqueado por test fallido

### Qué demostrar

Modifica temporalmente una expectativa en un test para forzar fallo.

Ejemplo en un test:

```ts
expect(appController.getHello()).toBe('Hola directivos');
```

### Resultado esperado

- ESLint puede pasar
- Jest falla
- El commit se bloquea

### Mensaje de negocio

> No solo se valida estilo; también se protege el comportamiento esperado del sistema.

---

## Guion sugerido para la sesión

### Apertura de 30 segundos

> Este proyecto no depende únicamente de revisiones manuales. Antes de aceptar un commit, valida estándares de desarrollo y pruebas automáticamente.

### Demostración recomendada de 3 pasos

1. Mostrar un caso que falle por estándar de código
2. Corregirlo y mostrar que el flujo avanza
3. Mostrar un caso que falle por test para evidenciar protección funcional

### Cierre ejecutivo

> El beneficio es simple: menos defectos entran al repositorio, la calidad deja de depender de disciplina individual y pasa a estar automatizada.

---

## Secuencia exacta para la demo en vivo

### Demo A: bloqueo por naming convention

1. Introducir este cambio temporal:

```ts
const bad_name = 'demo';
return bad_name;
```

2. Ejecutar:

```bash
git add src/app.controller.ts
git commit -m "feat: demo naming"
```

3. Explicar que el commit se cancela por estándar incumplido.

### Demo B: corrección y commit válido

1. Reemplazar por:

```ts
const demoMessage = 'demo';
return demoMessage;
```

2. Ejecutar nuevamente:

```bash
git add src/app.controller.ts
git commit -m "feat: demo naming corregido"
```

3. Explicar que ahora pasa lint y tests.

### Demo C: bloqueo por test fallido

1. Alterar temporalmente un `expect`
2. Ejecutar commit
3. Mostrar que el problema ya no es de estilo, sino de comportamiento

---

## Recomendación de presentación

- Duración ideal: 5 a 7 minutos
- Mostrar solo 2 fallos y 1 éxito
- Enfocar el mensaje en reducción de riesgo, consistencia y control preventivo
- Evitar detalle técnico profundo salvo que lo pidan

## Frase final sugerida

> Con este esquema, la calidad mínima exigida se valida automáticamente antes de que el código forme parte del historial del proyecto.