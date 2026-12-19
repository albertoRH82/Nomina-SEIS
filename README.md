# Nómina Bomberos

Calculadora personal de nómina, calendario de turnos, permisos, RED, retén y agenda para Bomberos de Cartagena (no oficial).

## 1. Publicar en GitHub Pages
1. Crea un repositorio nuevo en GitHub y sube **todos** los archivos de esta carpeta (incluido `.nojekyll`).
2. **Settings → Pages → Branch: main / (root) → Save**.
3. A los pocos minutos estará en `https://TU-USUARIO.github.io/NOMBRE-REPO/`.

## 2. Instalar como app
- **Android (Chrome):** menú ⋮ → «Instalar aplicación».
- **iPhone (Safari):** Compartir → «Añadir a pantalla de inicio».

## 3. Lectura de fotos con Claude (opcional)
Fuera de Claude, la lectura de fotos (retén, nómina, RED, agenda) necesita un servidor intermedio gratuito de Cloudflare que guarda tu clave de Claude. Sin él, el resto de la app funciona igual.

1. Crea una clave en https://console.anthropic.com → API Keys, y añade unos euros de saldo (cada foto cuesta céntimos).
2. Crea cuenta gratis en https://dash.cloudflare.com → **Workers & Pages → Create → Create Worker** → ponle un nombre → Deploy.
3. Pulsa **Edit code**, borra todo, pega el contenido de `worker.js` y pulsa **Deploy**.
4. En el Worker: **Settings → Variables and Secrets → Add**:
   - `ANTHROPIC_API_KEY` (tipo Secret): tu clave del paso 1.
   - `APP_TOKEN` (tipo Secret): una contraseña inventada por ti.
   - `ALLOWED_ORIGIN` (tipo Text): `https://TU-USUARIO.github.io`
5. Copia la dirección del Worker (`https://nombre.usuario.workers.dev`).
6. En la app: toca el estado de sincronización de la cabecera (o Ajustes → «Datos y aplicación»), pega la dirección y la contraseña en «Lectura de fotos con Claude» y pulsa Guardar. Hay que hacerlo una vez en cada dispositivo.

`worker.js` no se sube a GitHub Pages si no quieres; solo se pega en Cloudflare.
