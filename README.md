# PhishLab

**Laboratorio interactivo de simulación de phishing, detección de amenazas y respuesta a incidentes**, contextualizado para una demostración educativa de la UGEL N.° 04 Trujillo Sur Este.

PhishLab es una aplicación estática y 100 % frontend para representar el ciclo de un incidente en cuatro sistemas conectados: Red Team, bandeja de usuario, Centro SOC e Incident Response. Todos los mensajes, dominios, usuarios e indicadores son de demostración. La aplicación no envía correo ni se conecta a servicios o infraestructura institucionales. El portal solo acepta la clave fija de práctica `phishlab-demo`, la valida localmente y la descarta; no la guarda ni la comparte.

## Requisitos

- Node.js 20.19+ o 22.12+
- npm

## Instalación y ejecución

```bash
npm install
npm run dev
```

Vite mostrará la dirección local (normalmente `http://localhost:5173`). Para comprobar la versión estática:

```bash
npm run lint
npm test
npm run build
npm run preview
```

## Pantallas y rutas

| Ruta | Pantalla | Quién la usa |
| --- | --- | --- |
| `/` | Inicio: explica el laboratorio, muestra los 4 roles e inicia la demostración | Expositor 1 (introducción) |
| `/attacker` | Atacante: redacta y envía el correo falso | Expositor 1 |
| `/victim` | Víctima: bandeja, correo con señales de alerta y portal falso | Expositor 2 |
| `/soc` | Analista SOC: compara dominios, confirma phishing y escala | Expositor 3 |
| `/response` | Respuesta: contiene, recupera la cuenta y genera el informe | Expositor 4 |
| `/cierre` | Resultados: matriz de evidencias y aprendizajes, 5 claves y cronología completa | Todos |
| `/guion` | Guion completo para ensayar (se puede imprimir o guardar como PDF) | Todos |

## Cómo exponer (guía para los 4 expositores)

La **barra de turno** aparece arriba en todas las pantallas:

- Los 6 pasos (Inicio, 4 roles, Cierre) muestran quién ya terminó (verde), de quién es el turno (azul) y permiten saltar a cualquier pantalla.
- La tarjeta inferior indica **«Qué hacer»** (el clic exacto) y **«Qué decir»** (2–3 frases para el público). Se puede ocultar con «Ocultar Qué decir» si se proyecta la pantalla.
- El botón **«Ir a la pantalla de …»** lleva al expositor al lugar correcto. Cada pantalla avisa «Todavía no es tu turno» si se entra fuera de orden.

Recomendación: una sola laptop conectada al proyector, pasándosela de expositor en expositor. El estado se guarda en `localStorage` y se sincroniza entre pestañas **del mismo navegador** (`BroadcastChannel`); no se sincroniza entre computadoras distintas porque no hay backend. «Reiniciar» (arriba a la derecha) vuelve al principio.

## Arquitectura

- `src/features/simulation/`: motor de estados (`engine.ts`), store Zustand con persistencia y sincronización entre pestañas (`store.ts`) y tipos (`types.ts`).
- `src/features/presenter/script.ts`: guion por paso (rol, pantalla, acción y frases) y reglas de turno. `ui-store.ts` guarda preferencias locales de vista.
- `src/hooks/useTurn.ts`: deriva el turno actual desde el estado compartido.
- `src/layouts/AppShell.tsx` y `src/components/`: estructura común, barra de turno y componentes reutilizables.
- `src/pages/`: una pantalla por rol más inicio, cierre y guion.
- `src/styles/lab.css`: estilos de la interfaz (tipografía grande para proyectar). `src/index.css`: base y Tailwind.
- `vercel.json`: fallback de rutas para el despliegue estático en Vercel.
## Despliegue en Vercel

Importar el repositorio en Vercel y usar la configuración detectada por Vite:

- **Build command:** `npm run build`
- **Output directory:** `dist`

`vercel.json` reescribe las rutas de la aplicación para que puedan abrirse directamente o recargarse. No se requieren variables de entorno ni servicios externos.

## Seguridad y alcance

La variante `rnicrosoft.test` ilustra visualmente la sustitución de `m` por `rn` con dominios reservados para pruebas. El botón de Red Team solo registra un evento y hace visible un mensaje dentro de la interfaz. El portal usa una identidad de demostración y acepta exclusivamente la clave pública de práctica `phishlab-demo`; esa clave fija no se obtiene ni se conserva desde el campo. Las acciones de bloqueo, revocación, restablecimiento y MFA solo actualizan el estado local del ejercicio.
