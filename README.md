# Bomberos Cartagena

App personal (no oficial) con las pestañas **Nómina, Calendario, RED, Permisos, Retén, Presiones, Agenda, Ajustes y Guardadas**, preparada para funcionar fuera de Claude, por ejemplo en GitHub Pages.

> ⚠️ **Datos personales.** Este repositorio lleva dentro tus datos de nómina, la agenda con nombres y teléfonos de compañeros y las fotos del retén. Mantén el repositorio **privado**. Ten en cuenta que una web de GitHub Pages es **pública para cualquiera que tenga el enlace**, aunque el repositorio sea privado (salvo en GitHub Enterprise con control de acceso).

## Contenido

| Archivo | Qué es |
|---|---|
| `index.html` | La app principal |
| `agenda.html` | Pestaña Agenda (va dentro de la app) |
| `botellas.html` | Pestaña Presiones (va dentro de la app) |
| `claude-shim.js` | Adaptador para que funcione fuera de Claude |
| `data/seed.json` | Tus datos guardados a 14/12/2026: ajustes de nómina, agenda, presiones, RED y retén |
| `fotos/` | Fotos del retén ya subidas |
| `manifest.webmanifest`, `icono.png`, `sw.js` | Para instalarla en el móvil como app y abrirla sin conexión |
| `.nojekyll` | Para que GitHub Pages sirva los archivos tal cual |

## Cómo subirlo

1. Crea un repositorio **privado** en GitHub (por ejemplo `bomberos-cartagena`).
2. Pulsa **Add file → Upload files** y arrastra **todo el contenido** de esta carpeta, incluidas las carpetas `data` y `fotos`. El archivo `.nojekyll` está oculto: si no aparece al arrastrar, créalo vacío con **Add file → Create new file**.
3. Pulsa **Commit changes**.

## Cómo publicarlo como web

1. En el repositorio: **Settings → Pages**.
2. En **Source**, elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
3. Al cabo de un minuto saldrá la dirección, del tipo `https://TU-USUARIO.github.io/bomberos-cartagena/`.

GitHub Pages en repositorios privados necesita un plan de pago (GitHub Pro o superior). Con el plan gratuito, el repositorio tendría que ser público, y entonces **no conviene** dejar dentro `data/seed.json`, `fotos/` ni la lista de contactos de `agenda.html`.

En el móvil, abre la dirección y usa **Añadir a pantalla de inicio** para tenerla como una app.

## Qué cambia respecto a la versión de Claude

- **Sin sincronización entre dispositivos.** Cada móvil u ordenador guarda sus propios datos en el navegador. La primera vez que se abre, arranca con los datos de `data/seed.json`; a partir de ahí, lo que cambies se queda solo en ese dispositivo. La etiqueta «sincronizado» indica únicamente que se ha guardado en ese dispositivo.
- **Sin lectura automática de fotos.** Las funciones que leen una foto (la lista de la Agenda, el retén del tablón) muestran que no están disponibles. Puedes seguir subiendo fotos del retén y rellenando los datos a mano.
- **Descargas.** Los botones de descargar (por ejemplo la imagen de Presiones) descargan el archivo de forma normal.
- Si borras los datos del navegador, la app vuelve a arrancar con los datos de `data/seed.json`.

## Actualizar los datos de arranque

Si más adelante quieres que un dispositivo nuevo arranque con datos más recientes, sustituye `data/seed.json` por uno nuevo y súbelo al repositorio.
