# Árbol de PrevIA y referencia histórica

PrevIA se organiza por servicios y funcionalidades. La tabla relaciona cada carpeta de primer nivel observada en el repositorio histórico de KillaConnect con el código y la documentación disponibles aquí. El [árbol histórico detallado](references/killaconnect/historical-tree.md) incluye los nombres de archivos y subcarpetas que se pudieron verificar.

| KillaConnect | Dónde vive en PrevIA | Alcance |
| --- | --- | --- |
| `.github/` | [`.github/`](../.github/) | CI y configuración de GitHub. |
| `app/` | [`web/src/features/family/`](../web/src/features/family/) y [`web/src/features/field/`](../web/src/features/field/) | Flujos web de hogares y campo. La app móvil nativa queda pendiente. |
| `backend/` | [`api/src/`](../api/src/) y [`api/sql/`](../api/sql/) | API NestJS, PostgreSQL y migraciones. |
| `bot/` | [`api/src/messaging/`](../api/src/messaging/), [`api/src/notifications/`](../api/src/notifications/) y [`api/src/ai/`](../api/src/ai/) | Mensajería y asistencia. El asistente conversacional independiente queda pendiente. |
| `compartido/` | [`docs/contracts/`](contracts/) y [`web/src/lib/api/`](../web/src/lib/api/) | Contrato OpenAPI y cliente web. |
| `data/` | [`data/`](../data/) y [`deliverables/`](../deliverables/) | Muestra oficial y entregables del reto. |
| `docs/` | [`docs/`](./) | Diseño, contratos y documentación técnica. |
| `documentacion/` | [`docs/sdd/`](sdd/) y [`docs/handoff/`](handoff/) | Diseño del sistema y notas de continuidad. |
| `ia/` | [`api/src/ai/`](../api/src/ai/) | Integración de asistencia de PrevIA. |
| `investigaciones/` | [`docs/research/`](research/) | Investigación técnica y referencias. |
| `ipad/` | [`web/src/features/public/`](../web/src/features/public/) | Vigía web en `/tablet`. La aplicación nativa de iPad queda pendiente. |
| `launcher/` | [`web/src/features/drive/`](../web/src/features/drive/) | Recorrido simulado en `/drive`. La versión para radio Android queda pendiente. |
| `mapa/` | [`web/src/map/`](../web/src/map/) y [`web/src/map3d/`](../web/src/map3d/) | Infraestructura cartográfica y visualización 3D. |
| `marca/` | [`web/src/brand/`](../web/src/brand/) y [`docs/design/`](design/) | Marca y sistema visual de PrevIA. |
| `motor/` | [`api/pipeline/`](../api/pipeline/), [`api/src/risk/`](../api/src/risk/) y [`api/src/plan/`](../api/src/plan/) | Ingesta, cálculo de riesgo y optimización del plan. |
| `p2p/` | Pendiente | El intercambio entre pares queda por implementar. |
| `recompensas/` | Pendiente | El módulo de recompensas queda por implementar. |
| `scripts/` | [`scripts/`](../scripts/) | Arranque, tareas de apoyo y verificación de la demo. |
| `web/` | [`web/`](../web/) | Aplicación React, Vite y TypeScript. |

## Listar todos los archivos de PrevIA

Desde la raíz del repositorio, este comando imprime el árbol completo de archivos versionados en el commit actual, con sus rutas relativas:

```bash
git ls-tree -r --name-only HEAD
```

Los detalles para ejecutar las dos vistas están en [Modos de pantalla](design/DEVICE-VIEWS.md).
