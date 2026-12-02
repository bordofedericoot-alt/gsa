# GSA · Gestión de Stock Asistida

App de control de stock (metas diarias, códigos QR, pedidos y recepciones). Funciona sin Internet.
Los datos **no están en este repositorio**: cada teléfono guarda los suyos. Acá solo está la app.

Versión 2.3.0. Metas elegidas por jerarquía de necesidades, frecuencia de control libre con frecuencia recomendada por ítem
y consumo mensual aproximado que la app va corrigiendo. La pantalla se adapta al girar el teléfono y en tablets.

---

## 1. Publicar en GitHub Pages (una sola vez)

1. Crear una cuenta en https://github.com (si no hay).
2. **Crear un repositorio nuevo llamado exactamente `USUARIO.github.io`**
   (reemplazar USUARIO por el nombre de la cuenta, en minúsculas), **público**.
   > Tiene que ser ese nombre: así la app queda en `https://USUARIO.github.io/` y el archivo
   > de verificación de la APK (paso 3) queda en la raíz del dominio, que es donde Android lo busca.
   > Si la app se publica en una subcarpeta (`USUARIO.github.io/otro-repo/`), la APK muestra la barra de dirección.
3. En el repositorio: **Add file → Upload files** y arrastrar **todo el contenido** de esta carpeta
   (no la carpeta en sí): `index.html`, `manifest.webmanifest`, `sw.js`, `_config.yml`, `.nojekyll`,
   las carpetas `icons` y `screenshots`. Luego **Commit changes**.
   > En Mac, el Finder esconde los archivos que empiezan con punto (`.nojekyll`): tocar `Cmd + Shift + .`
   > para verlo antes de arrastrar. Si igual no se subió, no pasa nada: `_config.yml` lo cubre.
   > El archivo `.well-known/assetlinks.json` no viene en esta carpeta: se crea en el paso 3 de la APK.
4. **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.**
5. Esperar 1 o 2 minutos y abrir `https://USUARIO.github.io/` en Chrome del teléfono. Tiene que aparecer GSA.

### Pasar los datos que ya tienen los teléfonos
La app publicada guarda sus datos aparte del archivo .html que se usaba hasta ahora. Una sola vez:
- en el archivo .html de siempre: **Opciones → Exportar Excel**;
- en la app publicada (o en la APK): **Opciones → Importar Excel**.

---

## 2. Crear la APK con PWABuilder

1. Entrar a https://www.pwabuilder.com, pegar `https://USUARIO.github.io/` y tocar **Start**.
   Debe mostrar el manifiesto, el service worker y los íconos en verde.
2. **Package For Stores → Android → Generate Package** (opciones):
   | Opción | Valor |
   |---|---|
   | Package ID | `ar.com.cagnoli.gsa` (o el que prefieran; no se puede cambiar después) |
   | App name / Launcher name | `GSA` |
   | App version / version code | `2.3.0` / `1` (subir el código en cada APK nueva: 2, 3…) |
   | Display mode | **Standalone** (sin barra de dirección; la barra del reloj y la batería queda visible con el color de la app). **Fullscreen** la oculta también |
   | Orientation | **Default** (así gira con el teléfono; no elegir Portrait) |
   | Status bar / Navigation bar color | `#12373F` |
   | Splash screen | color de fondo `#12373F` |
   | Notification delegation | activado (para los avisos de metas y saldos) |
   | Signing key | **Create new**: completar nombre, organización y dos contraseñas |
3. Descargar el .zip. Adentro vienen:
   - `*.apk` → la app para instalar en los teléfonos (`app-release-signed.apk`);
   - `*.aab` → solo si algún día la suben a Google Play;
   - `signing.keystore` y `signing-key-info.txt` → **guardarlos en un lugar seguro**. Sin ellos no se puede
     publicar una actualización de la APK con el mismo nombre;
   - `assetlinks.json` → el archivo que quita la barra de dirección (paso siguiente).

### 3. Quitar la barra de dirección (obligatorio)
Android solo abre la app a pantalla completa si el sitio confirma que la APK es suya:
1. En GitHub: **Add file → Create new file**, escribir `.well-known/assetlinks.json` como nombre y pegar el contenido
   del `assetlinks.json` que vino en el zip de PWABuilder → **Commit changes**.
   (Si ya existe, abrirlo → lápiz (Edit) → **reemplazar todo** por ese contenido.)
2. Verificar en el navegador: `https://USUARIO.github.io/.well-known/assetlinks.json` tiene que mostrar ese contenido
   (con el `package_name` y una huella `sha256_cert_fingerprints`).
3. Instalar la APK en el teléfono (permitir «instalar apps desconocidas» para el navegador o el administrador de
   archivos) y abrirla: **no debe aparecer la barra de dirección**.
   Si aparece: esperar unos minutos a que GitHub publique el archivo, desinstalar y volver a instalar la APK.

---

## Actualizar la app
- Cambios en la app (nuevo `index.html`): subirlo a GitHub reemplazando el anterior. Los teléfonos toman la
  versión nueva la próxima vez que abren la app con conexión. **No hace falta una APK nueva.**
- **De la 2.1.x a la 2.3.0:** subir `index.html`, `sw.js` y la carpeta `screenshots` reemplazando los anteriores.
  No tocar `.well-known/assetlinks.json` (si se pisa, vuelve a aparecer la barra de dirección en la APK).
  Los datos de cada teléfono se conservan. Las copias en Excel de la 2.3.0 usan el formato 6: un teléfono que
  todavía tenga la 2.1.x no las puede importar hasta que abra la app con conexión y se actualice.
- Solo hace falta una APK nueva si cambia el nombre, el ícono o el Package ID (se firma con la misma clave guardada).
- Si se cambian íconos o el manifiesto, cambiar también `VER` en `sw.js` (por ejemplo `gsa-2.3.1`).

## Para tener en cuenta
- **Requisitos:** Android 5.0 o superior con **Google Chrome** instalado y actualizado (la APK usa el motor de Chrome).
- **Los datos viven en el teléfono**, dentro de Chrome. Si en Chrome se borran los datos de navegación de
  `USUARIO.github.io` o se desinstala Chrome, se pierden. Hacer copias con **Opciones → Exportar Excel**.
- **Clave del administrador:** este repositorio es público y el código se puede leer. Después de instalar,
  cambiar la clave de fábrica en **Opciones → Clave del administrador** (la clave nueva se guarda cifrada en el teléfono).
- Funciona sin Internet: solo necesita conexión para la primera apertura y para recibir actualizaciones.
