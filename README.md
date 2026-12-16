# Calculadora en TypeScript

Calculadora básica en TypeScript que toma dos números definidos como constantes y calcula las cuatro operaciones fundamentales: suma, resta, multiplicación y división.

## Requisitos

- [Node.js](https://nodejs.org/)
- [tsx](https://github.com/privatenumber/tsx) (instalado globalmente o ejecutado con `npx tsx`)

## Uso

Ejecuta el archivo con `tsx`:

```bash
npm install -g tsx
tsx calculadora.ts
```

Si no tienes `tsx` instalado de forma global, puedes usar `npx`:

```bash
npx tsx calculadora.ts
```

Para cambiar los valores, modifica las constantes `num1` y `num2` en `calculadora.ts`.

## Operaciones disponibles

- **Suma** (`sumar`)
- **Resta** (`restar`)
- **Multiplicación** (`multiplicar`)
- **División** (`dividir`, incluye validación para división por cero)
