# GSA · Gestión de Stock Asistida

App de control de stock (metas diarias, códigos QR, pedidos y recepciones). Funciona sin Internet.
Los datos **no están en este repositorio**: cada teléfono guarda los suyos. Acá solo está la app.

Versión 3.9.8. **3.9.8 · Pedir varios juntos**: en «Realizar pedidos» se tildan los ítems; «Copiar para Excel» copia solo lo tildado y los deja marcados («Copiado») para después marcarlos todos juntos como «Pedido realizado» desde la barra de abajo.

**3.9.7 · Pedidos más claros**: un ítem con la cantidad cambiada a mano sale de «Realizar pedidos» si un conteo posterior lo deja por encima del P.P., cada pedido explica por qué se pide ahora y el gráfico proyecta la cantidad esperada hasta el próximo conteo. **3.9.6 · Frecuencia de conteo por grupo**: manteniendo presionado un grupo se elige cada cuántos días se cuentan sus ítems; todos se reconfiguran y la app los sigue corrigiendo con sus conteos y retiros (los inteligentes parten de ese valor), y cada ítem puede tener después su propia frecuencia. **3.9.5 · Menos uso de Firebase**: «Actualizar» trae solo lo nuevo (antes descargaba el inventario entero en cada toque), los teléfonos ya no vuelven a subir los ítems que recibieron, las operaciones nuevas no leen la nube antes de subirse, el usuario de almacén no recalcula la configuración y, si se llega al límite diario gratis, la app explica cuándo se renueva y reintenta cada media hora. **3.9.4 · Plazo de entrega por artículo**: cada artículo usa sus propios pedidos; si tardó más que su proveedor manda lo suyo (no se promedia para abajo), el proveedor se mide por artículo y pesa según qué tan parecidos son sus artículos, y se puede cargar el plazo propio al crear o editar el ítem (para lo que se fabrica a pedido). **3.9.4 · «Ya se pidió» queda en camino y vuelve a pedir lo que falta**: lo cargado como «Ya se pidió» pasa a «Pendientes de recepción»; si aun con todo lo que viene en camino el stock queda en el punto de pedido, el ítem vuelve a «Realizar pedidos» con stock objetivo − (stock + pendiente de entrega). Un pedido con fecha vieja no arranca atrasado.

**3.9.3 · Lector de remitos con memoria precargada, ítems ocasionales y gestión**: la pantalla de vinculación muestra las 2 mejores opciones y «Selección manual»; el lector se entrenó y midió con 2000 remitos y facturas de prueba (renglones 99,8 %, cantidades 99,9 %, artículo correcto entre las opciones 100 %) y propone la equivalencia de los envases («X100»). Ítems ocasionales, Croston/SBA/TSB para consumo intermitente, rangos ± en la ficha, cambio de unidad con conversión del historial, Panel del día, exactitud y nivel de servicio (también en el Excel), ítems sin consumo, resumen de todos los almacenes, recorrido por rol y Opciones reordenadas.
**3.9.2 · Sesión con la cuenta de Google, un solo administrador y verificación de conteos**: se quitó la pantalla de contraseña: con la nube, cada persona entra con su cuenta de Google y esa es su sesión. El único administrador (bordo.federico.ot@gmail.com) crea los espacios, invita y decide los roles (usuario de almacén o supervisor). En el teléfono de otra persona puede entrar al modo administrador con **la contraseña de administrador** (en Firebase queda solo su huella, que nadie puede leer); al salir, el teléfono vuelve al modo de su rol. Al guardar un conteo que no cierra con lo esperado (por ejemplo, había 100 y se cuentan 4), la app pregunta: ofrece la corrección más probable (cajas en vez de unidades, gramos en vez de kilos, un error de tipeo), pide volver a contar si la diferencia es muy grande y registra el motivo. Después de entrar con Google se elige **el almacén** (con más de uno, pregunta al abrir; «Cambiar de almacén» en el botón de la inicial). Los ingresos los registran solo el administrador y los supervisores. Cantidad real ≤ P.P. → «Realizar pedidos»; cantidad esperada ≤ P.P. → meta de conteo. P.P. más prudente en ítems de baja rotación o que se usan de a mucho (no baja de un retiro grande típico, baja de a poco y avisa cuando es una estimación con pocos registros). «Ya se pidió» con fecha, decimales en todos los ítems, aviso de ítems sin valor, rachas en el modo Easy, y Chrome ya no confunde los campos con contraseñas. Arreglados la pestaña «Aplazados» y el tilde del conteo en la lista del grupo. **Antes de actualizar: publicá las reglas de `GSA_3.9.2_Firebase.zip`** y después definí la contraseña de administrador desde tu teléfono (paso a paso en `docs/GSA_Paso_a_paso_nube.txt`, «Actualizar a la 3.9.2»).
**3.9.1 · Frecuencia de conteo inteligente o fija y calendario que se adapta**: cada artículo se cuenta cuando hace falta. Los nuevos se controlan a los 15 días y después la app decide con los retiros registrados (si están al día, se cuenta menos seguido); el calendario se adelanta antes de llegar al punto de pedido y cuando el consumo cambia de ritmo; las metas automáticas se recalculan cada mañana según lo que hace falta controlar y lo que el equipo viene contando (lo urgente siempre entra). El indicador de la nube aparece solo cuando no está sincronizado. Usa las mismas reglas de Firebase que la 3.9.0.

**3.9.0 · Usuarios, roles y contraseña para todos**: cada persona entra con su propia contraseña (la contraseña dice quién es) y tiene un mail y un rol: **Usuario de almacén** (lo de siempre del modo usuario), **Supervisor** (además, montos, precios, plazos, indicadores y proveedores, sin gestionar Usuarios ni Espacios) y **Administrador** (todo, más Opciones → Usuarios: roles, suspender, reiniciar la contraseña y eliminar). Cada registro queda con el nombre y el mail de quien lo hizo. Con la nube, cada uno entra con **su mail y su contraseña** (Firebase); varias personas pueden compartir un teléfono. **Antes de actualizar: en Firebase activá «Correo electrónico/contraseña» y publicá las reglas de `GSA_3.9.0_Firebase.zip`** (paso a paso en `docs/GSA_Paso_a_paso_nube.txt`, «Actualizar a la 3.9.0»). El indicador de la nube ya no parpadea: es un ícono ✓ que muestra el detalle al tocarlo. 
Novedades de la 3.8.0: **Nube con Firebase**: cuenta Google, espacios de trabajo, invitaciones con código, roles (administrador, supervisor y operador) verificados en el servidor y sincronización automática registro por registro, con las mismas reglas de combinación de GSA y una cola de operaciones pendientes que funciona sin Internet. Para activarla hay que crear el proyecto de Firebase y agregar la sección `firebase` al `config.json` (paso a paso en `docs/GSA_Paso_a_paso_nube.txt`; reglas en el paquete `GSA_3.9.0_Firebase.zip`). La configuración se puede pegar solo en el teléfono del administrador: las invitaciones (un QR o un link) la llevan a los demás. Desde la 3.8.5 la nube viene incluida (cualquiera crea su espacio y comparte el QR), se quitó Microsoft 365, hay botón «Actualizar», respaldos automáticos diarios y la lectura de remitos fotografiados es mucho más precisa. Desde la 3.8.4 se puede ordenar el almacén y cada artículo puede tener varios proveedores con sus códigos. Desde la 3.8.6, **Opciones → Limpiar historial antiguo** resume lo anterior a una fecha sin cambiar el estado del inventario (lo comprueba ítem por ítem) y libera espacio también en Firebase (**hay que publicar las reglas nuevas** de `GSA_3.8.6_Firebase.zip`), y cada proveedor tiene sus **tiempos de entrega** con indicadores, que el administrador puede cargar. Desde la 3.8.3 el administrador tiene la pestaña «Novedades» para supervisar conteos, ingresos y retiros. Desde la 3.8.2, 2 días después de la fecha estimada de un pedido (y el día siguiente a un ingreso atrasado) el artículo entra a las metas para verificar la cantidad total. Desde la 3.8.1 sumarse es escanear un QR y entrar con Google, crear el espacio es una sola pantalla y se puede pasar una memoria en Excel a la nube. Sin esa configuración la app funciona igual que antes. 
Novedades de la 3.7.0: **Revisión de fórmulas**: un solo modelo de riesgo para el punto de pedido, las metas, el índice de riesgo, aplazar y los golpes (binomial negativa y retiros de tamaño aleatorio en vez de la normal; plazo del proveedor log-normal; pedido demorado que cuenta según la probabilidad de llegar; stock estimado con la parte del consumo que se registra; «P.P. de hoy» con los días sin contar; stock objetivo = P.P. + ciclo, sin reserva). **Consumo esporádico**: los artículos que se usan de a golpes se reconocen solos y su punto de pedido cubre un golpe más la chance de otro mientras llega el pedido. **3.7.1 · Revisión del remito en tarjetas**: cada renglón muestra, en este orden y para editar ahí mismo, el artículo en la app, cómo lo llama el proveedor y la cantidad a ingresar, con un resumen arriba para confirmar de un vistazo. **3.7.2 · Notificaciones sin saturar el teléfono**: como mucho 3 seguidas y después 1 hora de pausa (si había más, la tercera avisa cuántas quedaron); la campana guarda todas, completas. 
Novedades de la 3.6.0: **Modo Easy 3.0** (Opciones, en los dos modos): pantallas simples, botones grandes, poco texto y movimiento; el usuario tiene Contar, Metas, Recibir (foto del remito, QR o a mano), Retirar, Buscar y Avisos, y el administrador una versión simple de cada pantalla. **Opciones agrupadas** con un buscador que entiende errores de tipeo y sinónimos. **Gráficos 3D** y animaciones (se apagan con «Animaciones: No»). **Indicador «Remito conocido»** en cada artículo. **Confiabilidad de entregas** de cada proveedor (regularidad de plazos, pedidos completos y exactitud de los remitos) y su ficha armada con sus remitos (razones sociales, CUIT, unidades, formato). **Lectura de remitos más fuerte** (sombras, fotos torcidas, segunda pasada) y **aprendizaje de las correcciones** (artículos rechazados, renglones que no son mercadería, abreviaturas, equivalencias, formato y punto de venta de cada proveedor, varias razones sociales y CUIT).
Novedades de la 3.5.0: **Primera vez:** al abrir GSA en un teléfono nuevo, lo primero es crear la contraseña del administrador (o importar una copia en Excel que ya traiga las cuentas). **Restablecer de fábrica** (Más → Administración del inventario) borra todo y deja la app como recién instalada. **Lectura de remitos y facturas** (foto o PDF, con OCR que funciona dentro del teléfono) que prepara la recepción para que solo haya que confirmar; **aprendizaje** de nombres de proveedores, descripciones de artículos y **equivalencias de unidades por proveedor** (1 caja = 10…); **cantidades decimales** (metros, kg, litros); **diseño para tablets, notebooks y monitores** (barra lateral, varias columnas, pantallas 4K); **centro de ayuda con recorridos guiados**; **asistente** que responde con los datos de la app; panel con próximos a vencer y confiabilidad.
Novedades de la 3.3.0: El Excel guarda **todo**: también las cuentas de administrador (solo la huella de cada contraseña), todas las preferencias y el historial del dólar. **Lotes y vencimientos** por ítem (FEFO), **una notificación por artículo** («ALERTA: Contar cantidad — artículo — motivo»), **centro de notificaciones** con historial y **calendario de conteos** de 14 días.
Novedades de la 3.2.0: **Analítica** (predicción, consumos anormales, confiabilidad, fecha de quiebre y estacionalidad), **presupuesto y gastos por grupo** con gráficos circulares, **panel ejecutivo**, **objetivos**, **simulador de abastecimiento** y «Podrías aprovechar y adelantar compras».
Novedades de la 3.1.0: **Varios administradores** (cada uno con su contraseña, que identifica la cuenta; Opciones → Administradores), **cobertura propia por ítem**, **«No pedir» que vuelve solo** a la lista, **compras anticipadas**, **stock negativo** sin recortes artificiales (déficit), marca **↻ Alta rotación** y auditoría matemática.
**Importante (desde la 3.4): subí también la carpeta `ocr`** (unos 12 MB: Tesseract.js y pdf.js, licencia Apache-2.0). Es el lector de remitos y facturas; la app la descarga recién la primera vez que se lee un documento y la guarda para usar sin conexión. Si falta, la app intenta bajarla de jsDelivr (solo la biblioteca: los documentos nunca salen del teléfono). El instructivo está en `docs/Instructivo_GSA.docx`.
Detalle en `docs/CHANGELOG.md`, fórmulas en `docs/AUDITORIA_MATEMATICA.md` y pruebas en `docs/PRUEBAS.md` (la carpeta `docs` es opcional).
Novedades de la 3.0.2: **Íconos de los grupos:** al crear o editar un grupo se puede elegir entre todos los emojis (más de 1.900):
«Sugeridos» para un almacén, categorías (caras, personas, animales y naturaleza, comida, viajes y lugares, actividades, objetos,
símbolos y banderas) y un buscador en español que no distingue tildes («llave», «balde», «camion»). Solo se ofrecen los emojis que el
teléfono puede dibujar (los más nuevos se ven como un cuadrado vacío en teléfonos viejos). Los emojis compuestos (👨‍👩‍👧‍👦, 🧑‍🔧,
banderas) se guardan enteros.
Novedades de la 3.0.1: modo usuario y modo administrador (pantalla de inicio que pregunta quién usa la app), lector QR con la cámara
en vivo, precios en dólares con su equivalente en pesos, prioridad 1-2-3, plazos de entrega por proveedor y por artículo, pedidos por
proveedor, avisos cada 1 h 30 de 7 a 14 h de lunes a sábado y «pañol» pasa a llamarse «almacén».
Novedades de la 2.6.4: **P.P. y consumo fijos:** en cada ítem se puede dejar fijo el punto de pedido, el consumo mensual o los dos
(formulario del ítem, o Opciones → P.P. inteligente → «Consumos inteligentes»). Con los dos fijos la app calcula todo con esos
valores y ya no corrige uno con el otro. **Consumos inteligentes:** compara el consumo en uso con el que mide la app (aumentar,
disminuir, mantener, revisar) y deja elegir, ítem por ítem, si la app lo autorregula. **Indicadores:** antes de las metas diarias,
lista de ítems con riesgo de quiebre en las próximas 2 semanas según el consumo medido por la app. **Pedidos:** cada ítem dice hasta
cuándo alcanza el stock contado con el consumo que usa. Un ítem desactivado ya no se puede pasar a pedir.
Novedades de la 2.6.3: **Metas extra:** los días con menos de 5 metas se suman 5 metas extra (puntos extra) con los ítems de mayor
**índice de importancia de control** (1 a 100, visible en cada ítem: riesgo de quiebre según consumo, stock y demora del proveedor,
más días sin contar). **Ítems de temporada:** mantener presionado → «Desactivar» / «Activar» (fuera del control, sin consumo en ese
tiempo, fondo amarillo). En «Realizar pedidos», mantener presionado un ítem abre su menú; el historial de pedidos permite «Marcar
varios» y «Marcar todo». Un ingreso cargado después de un conteo que ya lo incluía ya no se cuenta dos veces.
Novedades de la 2.6.0: **Informes:** Opciones → «Descargar informe» arma un PDF del mes elegido con un índice navegable (tocás un
ítem y va a su hoja) y una hoja por ítem con el gráfico de consumos, ingresos, stock y punto de pedido de los últimos 12 meses,
el consumo promedio de 3 meses, el consumo y los ingresos del mes. Opciones → «Valorizar pañol» arma un Excel tipo presupuesto
en AR$ (cantidad, precio unitario, subtotal y valor total) con el nuevo dato «Valor de la unidad (AR$)» de cada ítem.
Las copias de Excel de la 2.5.x se siguen importando igual (la columna nueva es opcional).
En el historial del ítem, manteniendo presionado un registro (control, ingreso, retiro o movimiento de pedidos) y con la clave del
administrador se puede corregir o eliminar; la corrección queda marcada y llega a los otros teléfonos.
Combinación revisada: los cambios hechos a la vez en varios teléfonos (o con «Combinar» desde Excel) terminan iguales en todos;
importante: todos los teléfonos con «Fecha y hora automática».
P.P. 0 = pedir cuando se agota (repuestos caros de poca rotación): se pide recién al usar la última unidad, 1 o el lote mínimo.
«Realizar pedidos»: valor de cada pedido (cantidad × valor de la unidad) y total; al cambiar la cantidad el ítem queda en la lista.
Días que debe durar el stock y % de reserva por grupo: mantener presionado el grupo → «Configurar grupo».
Pedidos: «Restablecer lista», eliminar/deshacer movimientos del historial manteniéndolos presionados, la lista se recalcula sola.
Novedades de la 2.5.1: Metas también sábados y domingos (opcionales: suman puntos extra y no cortan la racha); los conteos fuera de
las metas suman puntos extra; «Administración del inventario» con clave del administrador y «Deshacer la última operación».
Desde la 2.5.0, **trabajo compartido con Microsoft 365:** varios teléfonos con el mismo inventario a través de una carpeta
compartida de OneDrive o SharePoint (cuentas de cualquier empresa). Cada teléfono sigue funcionando sin Internet; con conexión
sube lo suyo y trae lo de los demás al abrir la app, cada minuto mientras está abierta y después de cada movimiento. Se suman
conteos, ingresos, retiros, pedidos y metas; en cada dato de un ítem gana el cambio más reciente; lo borrado se borra en todos.
Sin cuenta de Microsoft se sigue trabajando con copias de Excel: «Importar Excel» → «Combinar» suma la copia de otro teléfono sin pisar nada.
Novedades de la 2.4.3: la frecuencia de control y el plazo de entrega cargados a mano funcionan como el P.P.: son el punto de
partida y la app los va acercando de a poco a lo que indican los conteos y los pedidos recibidos.
Novedades de la 2.4.2: el P.P. cargado a mano ya no se pisa (la app lo toma como un cambio de consumo o de plazos y sigue
ajustando desde ese valor, útil para prepararse para una temporada); botón «Aplazar 1 semana» en cada pedido por realizar;
cambiar la cantidad a pedir ya no pide la clave del administrador; opción de calcular el punto de pedido con una regla simple
(consumo de 30 días o del plazo del proveedor, el mayor, + la reserva) y plazos promedio sin las grandes demoras del proveedor.
Modelo de reposición: la app calcula sola el **punto de pedido** (cuándo pedir) y el **stock objetivo**
(cuánto pedir: lo que se consume mientras llega el pedido + 60 días con 20 % de reserva, ajustable) a partir del consumo
registrado, su tendencia de crecimiento y el plazo real de cada proveedor. La cantidad a pedir descuenta lo que ya está en
camino, los pedidos atrasados dejan de contarse y una revisión diaria agrega a «Realizar pedidos» los ítems que, por el
stock estimado, ya llegaron al punto de pedido. Ítems críticos, lote mínimo y múltiplo de compra por ítem.
La frecuencia de control también se corrige sola: se acorta enseguida cuando los conteos muestran más diferencia de la
esperada (por ejemplo, retiros sin registrar) y se alarga de a poco cuando coinciden.
Sigue todo lo de la 2.3.x: metas por jerarquía de necesidades, frecuencia de control recomendada por ítem, QR, retiros,
pedidos y recepciones. La pantalla se adapta al girar el teléfono y en tablets.

---

## 1. Publicar en GitHub Pages (una sola vez)

1. Crear una cuenta en https://github.com (si no hay).
2. **Crear un repositorio nuevo llamado exactamente `USUARIO.github.io`**
   (reemplazar USUARIO por el nombre de la cuenta, en minúsculas), **público**.
   > Tiene que ser ese nombre: así la app queda en `https://USUARIO.github.io/` y el archivo
   > de verificación de la APK (paso 3) queda en la raíz del dominio, que es donde Android lo busca.
   > Si la app se publica en una subcarpeta (`USUARIO.github.io/otro-repo/`), la APK muestra la barra de dirección.
3. En el repositorio: **Add file → Upload files** y arrastrar **todo el contenido** de esta carpeta
   (no la carpeta en sí): `index.html`, `manifest.webmanifest`, `sw.js`, `config.json`, `_config.yml`, `.nojekyll`,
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

## 1 bis. Trabajo compartido con Microsoft 365 (opcional, una sola vez)

Hace falta registrar la app en Microsoft Entra ID para que pueda entrar con cuentas de Microsoft y usar OneDrive.
Lo hace alguien con permiso para registrar aplicaciones en la empresa (unos 5 minutos).

1. Entrar a https://entra.microsoft.com → **Identidad → Aplicaciones → Registros de aplicaciones → Nuevo registro**.
2. **Nombre:** `GSA · Gestión de Stock Asistida`.
3. **Tipos de cuenta admitidos:** «Cuentas en cualquier directorio organizativo (multiinquilino) y cuentas personales de Microsoft».
   Así la app sirve también para otra empresa con sus propias cuentas. Si solo se va a usar en Cagnoli, alcanza con
   «Solo cuentas de este directorio organizativo».
4. **URI de redirección:** plataforma **«Aplicación de página única (SPA)»** y la dirección exacta de la app, con barra final:
   `https://USUARIO.github.io/` (la misma que abre la APK).
5. **Registrar.** Copiar el **«Id. de aplicación (cliente)»** (tiene la forma `00000000-0000-0000-0000-000000000000`).
6. **Permisos de API → Agregar un permiso → Microsoft Graph → Permisos delegados:** `Files.ReadWrite.All`, `User.Read`,
   `offline_access`, `openid` y `profile`. Después, **«Conceder consentimiento de administrador»** para la empresa
   (así nadie ve la pantalla de permisos al entrar).
7. En este repositorio, editar **`config.json`** y poner el Id. copiado:
   ```json
   { "microsoft": { "clientId": "00000000-0000-0000-0000-000000000000", "tenant": "common" } }
   ```
   (`"tenant": "organizations"` deja entrar solo cuentas de empresa; también se puede poner el Id. de inquilino de una empresa).

**Usarlo:** en un teléfono, Opciones → **Trabajo compartido** → «Entrar con Microsoft» → **«Crear carpeta compartida»**
(se crea «GSA - nombre» en el OneDrive de esa cuenta con lo que tiene ese teléfono). La app muestra el enlace y un QR.
En los demás teléfonos: Opciones → Trabajo compartido → entrar cada uno con su cuenta → **«Sumarme»** pegando el enlace
o con «Escanear el QR».

- En la carpeta queda **`GSA_Inventario.xlsx`**, el inventario completo que la app actualiza (como mucho cada 20 minutos).
  Sirve para mirarlo o como respaldo; no se edita a mano: los cambios se hacen desde la app.
- Los archivos `estado-….json.gz` son lo de cada teléfono (cada uno escribe solo el suyo). No borrarlos.
- **Importar una copia con «Reemplazar todo»**, «Restablecer stock», «Reiniciar conteo», «Blanquear indicadores» o
  «Limpiar memoria» en un teléfono que comparte la carpeta **reemplaza el inventario en todos** (los demás conservan solo
  lo que registraron después). Para sumar la copia de otro teléfono usar «Combinar».
- La sesión de Microsoft se renueva sola. Si Microsoft pide volver a entrar (por ejemplo, después de varios días sin abrir
  la app o si se cambió la contraseña), la app lo intenta sola al abrirse y, si no puede, avisa en Opciones → Trabajo compartido.
- Sincroniza mientras la app está abierta. Cerrada no sincroniza: lo hace apenas se abre.
- **Otra empresa:** puede usar este mismo registro (si se eligió «multiinquilino»; puede que su administrador tenga que
  aprobarlo la primera vez) o registrar la app en su propio Entra ID y cargar su Id. en Opciones → Trabajo compartido
  (o en el `config.json` de su propia copia del repositorio). Sus datos quedan en su OneDrive.

## 2. Crear la APK con PWABuilder

1. Entrar a https://www.pwabuilder.com, pegar `https://USUARIO.github.io/` y tocar **Start**.
   Debe mostrar el manifiesto, el service worker y los íconos en verde.
2. **Package For Stores → Android → Generate Package** (opciones):
   | Opción | Valor |
   |---|---|
   | Package ID | `ar.com.cagnoli.gsa` (otra empresa: el suyo, por ejemplo `com.empresa.gsa`; no se puede cambiar después) |
   | App name / Launcher name | `GSA` |
   | App version / version code | `3.9.8` / el siguiente número (la primera APK `1`; en cada APK nueva, uno más) |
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
- **De la 3.x, 2.6.x o 2.5.x a la 3.9.8:** subir `index.html`, `sw.js` y la carpeta `ocr` reemplazando los anteriores (el `config.json` que ya tenga el Id. de la aplicación no se toca). No hace falta una APK nueva.
  Las copias en Excel de la 3.6 a 3.9 usan el formato 14 (la 3.8 agrega las hojas NUBE; la 3.8.4, «Proveedores (JSON)»; la 3.9, el rol, el mail y el estado de cada usuario en ADMINISTRADORES y «Hecho por» en PEDIDOS e HISTORIAL PP, y quién creó y modificó cada ítem y grupo; la 3.9.1, el modo de la frecuencia de cada artículo; la 3.9.3, la hoja INDICADORES; la 3.9.7, la frecuencia de conteo de cada grupo en GRUPOS): un teléfono que todavía tenga una versión anterior no las puede importar hasta que abra la app con conexión y se actualice. Desde la 3.3.1 la copia incluye las cuentas de administrador (solo huellas de las contraseñas): guardala como archivo confidencial.
- **De la 2.4.x a la 3.9.8:** subir `index.html`, `sw.js`, `config.json` y la carpeta `ocr` (con el Id. de la aplicación, ver 1 bis) reemplazando los anteriores. No hace falta una APK nueva.
  Sin `config.json` la app funciona igual que antes: el trabajo compartido pide el Id. en Opciones.
  La regla simple del punto de pedido se elige en Opciones → P.P. inteligente → «Cómo se calcula el punto de pedido»
  (o viene encendida en una copia de Excel con `pp_regla_simple = si` en CONFIGURACIÓN; la 2.4.1 ignora esa clave).
- **De la 2.4.0 a la 2.4.1:** subir `index.html` y `sw.js` reemplazando los anteriores. No hace falta una APK nueva.
  Al abrir la 2.4.1 se activa una vez «Aplicar sola la frecuencia recomendada» (Opciones → Metas); si se apaga después, queda apagada.
- **De la 2.3.x (o anterior) a la 3.9.8:** subir `index.html`, `sw.js` y la carpeta `ocr` reemplazando los anteriores
  (si vienen de la 2.1.x, también la carpeta `screenshots`). No tocar `.well-known/assetlinks.json`
  (si se pisa, vuelve a aparecer la barra de dirección en la APK). **No hace falta una APK nueva.**
  Los datos de cada teléfono se conservan: al abrir la 3.9.8 con el consumo ya registrado, la app recalcula sola el
  punto de pedido de cada ítem (los ítems con pocos registros siguen con el P.P. cargado hasta juntar datos) y la frecuencia de control.
  Las copias en Excel de la 2.4.x usan el formato 7: un teléfono que todavía tenga la 2.3.x o anterior no las puede
  importar hasta que abra la app con conexión y se actualice. Las copias viejas (formatos 1 a 6) se importan sin problema.
- Solo hace falta una APK nueva si cambia el nombre, el ícono o el Package ID (se firma con la misma clave guardada).
- Si se cambian íconos o el manifiesto, cambiar también `VER` en `sw.js` (por ejemplo `gsa-3.1.1`).

## Para tener en cuenta
- **Requisitos:** Android 5.0 o superior con **Google Chrome** instalado y actualizado (la APK usa el motor de Chrome).
- **Los datos viven en el teléfono**, dentro de Chrome. Si en Chrome se borran los datos de navegación de
  `USUARIO.github.io` o se desinstala Chrome, se pierden. Hacer copias con **Opciones → Exportar Excel**.
- **Usuarios:** este repositorio es público y el código se puede leer, pero no contiene ninguna contraseña. Con la nube, cada persona entra con su cuenta de Google
  y el rol lo decide el único administrador en **Opciones → Usuarios**; la contraseña de administrador se guarda en Firebase solo como huella, que nadie puede leer,
  y las reglas del servidor la verifican. Sin la nube, las cuentas de administrador del teléfono se guardan como huella PBKDF2 con sal (esa huella viaja en la copia de Excel,
  nunca la contraseña); es una protección local del teléfono. Usá una contraseña de administrador larga y cambiala si la escribiste en un teléfono ajeno y dudás.
- Funciona sin Internet: solo necesita conexión para la primera apertura y para recibir actualizaciones.
