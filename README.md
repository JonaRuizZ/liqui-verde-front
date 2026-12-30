# LiquiVerde — Frontend Web

Aplicación web del desafío técnico **LiquiVerde (Grupo Lagos)**. Permite buscar productos y generar listas de compras según presupuesto y sostenibilidad.

## Stack

React, Vite, TypeScript, Tailwind CSS, `fetch` nativo y `pnpm`.

## Requisitos

- Node.js 22.12 o superior
- pnpm
- Backend de LiquiVerde corriendo en `http://localhost:3000`, con el dataset cargado

## Ejecución local

```bash
git clone https://github.com/JonaRuizZ/liqui-verde-front.git
cd liqui-verde-front
pnpm install
cp .env.example .env      # PowerShell: Copy-Item .env.example .env
pnpm dev
```

La aplicación queda en `http://localhost:5173`.

Variable de entorno:

```env
VITE_API_URL=http://localhost:3000/api
```

Para compilar: `pnpm build`.

## Funcionalidades

**Buscador de productos:** búsqueda por nombre, marca o código de barras, con precio, categoría, etiquetas y EcoScore.

**Optimizador de lista:** se define un presupuesto, el balance entre sostenibilidad y ahorro, y opcionalmente las categorías. Sin categorías seleccionadas se usan todas.

| Métrica | Significado |
|---|---|
| Total gastado | Suma de los precios de la lista |
| Presupuesto restante | Presupuesto menos total gastado |
| Productos | Cantidad de productos elegidos |
| Score promedio | Sostenibilidad promedio de la lista (0 a 100) |
| Ahorro vs. promedio | Diferencia con el precio promedio de cada categoría |
| Locales / EcoScore A-B | Productos locales y productos con nota A o B |

## Estructura

```text
src/
├── components/   # Componentes de UI
├── hooks/        # Estado y llamadas a la API
├── pages/        # Vistas
├── services/     # Cliente HTTP por recurso
├── types/        # Interfaces TypeScript
└── utils/        # Constantes y formato CLP
```

## Uso de IA

- **Gemini:** apoyo en la arquitectura por capas, la maquetación con Tailwind y la documentación.
- **Claude:** revisión del código, métricas de ahorro e impacto en la interfaz y redacción de este README.
