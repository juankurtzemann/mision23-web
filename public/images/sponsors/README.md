# Logos de Sponsors

Para activar el logo de un sponsor:

1. Dropear el archivo en esta carpeta. Formato preferido: **SVG**. Si no hay SVG, **PNG con fondo transparente** mínimo 600×300px.
2. Editar `src/lib/sponsors.ts` y rellenar el campo `logo` del sponsor con la ruta. Ej: `logo: "/images/sponsors/tetr.svg"`.

## Convención de naming

- `tetr.svg`
- `grupo-orono.svg`
- `crucijuegos.svg`
- `filippini.svg`
- `rey-del-mate.svg`
- `star-promotores.svg`
- `palace-garden.svg`
- `dawer-brokers.svg`

(coincide con el `id` de cada sponsor en sponsors.ts)

## Sin logo

Si un sponsor no tiene `logo` (string vacío), el componente cae a un placeholder con el `name` del sponsor en typografía heading. No rompe nada.

## Tamaños recomendados

| Tier    | Render box (alto) |
|---------|-------------------|
| Platino | h-44 / h-52       |
| Oro     | h-32 / h-36       |
| Plata   | h-24 / h-28       |
| Bronce  | h-20              |
| Amigos  | h-14              |

El logo se renderiza con `object-contain` así que no importa el aspect ratio mientras el SVG/PNG tenga padding interno mínimo.
