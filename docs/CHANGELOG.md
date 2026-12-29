# GSA · Registro de cambios

## 3.9.8 — 29/12/2026

### Pedir varios juntos
- **En «Realizar pedidos» se pueden tildar los ítems** (una casilla en cada tarjeta, o «Seleccionar todos»). «Copiar para Excel» y «Mensaje» copian solo lo tildado; sin nada tildado copian toda la lista, como antes.
- **Al copiar no se destilda nada:** los ítems quedan marcados con «Copiado» (también si se cierra la app) y una barra abajo ofrece **«Pedido realizado»** para pasarlos todos juntos a «En camino», con confirmación y «Deshacer».
- Si se cambia la cantidad de un ítem después de copiarlo, pierde la marca «Copiado» y la confirmación avisa que no coincide con lo copiado.
- Lo que sale de la lista (se pidió, se aplazó, se descartó o un conteo mostró que sobra) sale también de la selección.

## 3.9.7 — 29/12/2026

### Pedidos que ya no hacen falta
- **Un ítem con la cantidad a pedir cambiada a mano seguía en «Realizar pedidos» aunque un conteo posterior mostrara stock de sobra** (garrafas de gas: el 28/12 se contó 1 con P.P. 2, se cambió la cantidad; el 29/12 se contaron 3 y seguía en la lista con «alcanza 114 días»; lo mismo con los guantes de nitrilo, contados 10 con P.P. 5). Ahora, si un conteo posterior a su entrada en la lista lo deja por encima del P.P., sale de la lista y queda en el historial de pedidos con el motivo. Un ítem agregado a mano a la lista se queda hasta el próximo conteo; las compras anticipadas no salen.
- **Cada pedido dice por qué se pide ahora:** el stock frente al P.P., cuánto tarda en llegar, cuánto se usa en ese tiempo y cuánto quedaría al llegar (el margen de seguridad según la prioridad). Por ejemplo, un kit con stock 2, P.P. 2 y 36 días de entrega: se usan ~0,9 y al llegar quedarían ~1,1.

### Gráfico del ítem
- **La cantidad esperada se proyecta hasta el próximo conteo,** con la marca de «hoy» y lo esperado para ese día. Antes la proyección terminaba en el último registro: si el conteo era de hoy, no se veía.
- La línea de cantidad esperada se dibuja por encima de la real, para que no quede tapada cuando coinciden.

## 3.9.6 — 29/12/2026

### Frecuencia de conteo por grupo
- **Mantener presionado un grupo → «Cada cuántos días se cuentan sus ítems»:** se elige la cantidad de días (con atajos de 7 a 90) y la app muestra antes qué va a pasar: cuántos ítems hay, cuántos son inteligentes y cuántos fijos.
- **Reconfigura todos los ítems del grupo,** también los que tenían una frecuencia propia. El próximo conteo de cada uno se recalcula desde su último conteo. Volver a cambiar la frecuencia del grupo vuelve a reconfigurarlos a todos.
- **Sin romper la frecuencia inteligente:** en los ítems inteligentes el valor del grupo queda como punto de partida. La app lo sigue corrigiendo con los conteos y retiros: acorta enseguida si hace falta, alarga de a poco, respeta los topes (imprescindibles y clase A hasta 30 días) y los artículos nuevos siguen su aprendizaje. Los ítems fijos quedan en ese valor.
- **Ítems sin consumo medido todavía:** usan el valor elegido (antes volvían a 15 días) hasta que haya retiros para medir.
- **Cada ítem puede tener su propia frecuencia:** al crearlo o editarlo. En los inteligentes ahora también se puede cargar, como «Partir de (días)»: la app arranca de ese valor y lo corrige. El formulario avisa cuál es la frecuencia del grupo.
- **Ítems nuevos del grupo:** los fijos empiezan con la frecuencia del grupo; los inteligentes hacen su aprendizaje (primer control a los 15 días) y después parten de la frecuencia del grupo.
- **Quitar la frecuencia del grupo:** cada ítem queda como está.
- Es tarea del administrador o de un supervisor. La frecuencia del grupo viaja con la nube (se combina con el cambio más reciente) y con el Excel (columna «Frecuencia de conteo (días)» de la hoja GRUPOS; los Excel anteriores se siguen importando igual).

## 3.9.5 — 29/12/2026

### Menos lecturas y escrituras en Firebase
El 28/12 el espacio llegó al límite diario del plan gratis de Firebase (50 000 lecturas) y la app mostró «Se alcanzó el límite de uso de la nube». Medido con dos teléfonos y el inventario real (149 ítems), estos eran los gastos y así quedan:
- **«Actualizar»:** descargaba el inventario entero en cada toque (unas 600 lecturas con el inventario de prueba, más con el historial real). Ahora sube lo pendiente y trae solo lo nuevo de los demás teléfonos (unas 5 lecturas). La verificación completa contra la nube queda para una vez por semana.
- **Ítems que rebotaban entre teléfonos:** cuando un teléfono cambiaba una parte de un ítem (por ejemplo, la frecuencia), los demás no reconocían que ya lo tenían igual a la nube y lo volvían a subir entero, y eso rebotaba. Ahora se reconoce: volver a abrir la app pasó de unas 130 lecturas y 40 escrituras a unas 10 lecturas y 2 escrituras.
- **Diferencias solo de marcas de tiempo:** un ítem con los mismos datos y marcas de tiempo distintas ya no cuenta como cambiado.
- **Registro de auditoría:** cada operación leía la nube para ver si ya estaba subida; ahora solo se verifica si hubo un intento anterior que pudo quedar sin respuesta. Las conciliaciones automáticas (red de seguridad, sin cambio del usuario) ya no agregan renglones al registro.
- **Usuario de almacén:** su teléfono intentaba recalcular el P.P. y las frecuencias, que solo puede cambiar el administrador; la nube lo rechazaba y al otro día lo volvía a intentar. Ahora esos recálculos los hacen el administrador y los supervisores.
- **«Todos los almacenes»:** el almacén actual sale de los datos del teléfono (antes descargaba todo) y el resumen de los otros se guarda 6 horas.
- **Si igual se llega al límite:** el mensaje explica que se renueva solo de madrugada (entre las 4 y las 5) y que la app sigue funcionando en el teléfono; reintenta cada media hora en lugar de a cada rato. Nada se pierde: lo cargado queda en el teléfono y se sube después.
- Sin cambios en las reglas de Firebase ni en el formato del Excel.

## 3.9.4 — 28/12/2026

### Pedidos: «Ya se pidió» y lo que viene en camino
- **«Ya se pidió» queda en camino:** el ítem pasa a «Pendientes de recepción» con la fecha y la cantidad cargadas (la fecha cuenta para el plazo de entrega del proveedor).
- **Si con lo pedido no alcanza, vuelve a «Realizar pedidos»:** si aun sumando todo lo que viene en camino el stock queda igual o por debajo del P.P., el ítem vuelve a la lista con lo que falta: **stock objetivo − (stock + pendiente de entrega)**. La tarjeta lo explica («Volvió a la lista: aun con N en camino…») y en el modo Easy dice «Ya hay N en camino: esto es lo que falta». El historial de pedidos registra «sugerido» con el motivo.
- **Antes**, después de un pedido (de la app o por fuera) el ítem no volvía a la lista hasta un conteo nuevo, aunque lo pedido no alcanzara.
- **Fecha vieja sin atraso inmediato:** un pedido cargado con fecha de hace tiempo ya no se toma como atrasado (ni se descuenta) apenas se carga: el atraso se cuenta desde que se registra. El plazo del proveedor se sigue midiendo desde la fecha real del pedido.
- **Cuándo se revisa:** al cargar «Ya se pidió», al abrir Pedidos, al registrar ingresos y al cambiar datos del ítem. Aplazado o «No pedir»: manda esa decisión. «Deshacer» deja todo como estaba.
- Sin cambios en las reglas de Firebase ni en el formato del Excel.

### Plazo de entrega por artículo (además del proveedor)
- **Cada artículo tiene su plazo:** un mismo proveedor puede entregar en días lo que tiene en stock y en meses lo que fabrica a pedido. El plazo de cada artículo sale de sus propios pedidos (desde «Pedido realizado» o «Ya se pidió» hasta la primera entrega) y el del proveedor queda como punto de partida.
- **Regla de seguridad:** si los pedidos del artículo tardaron **más** que lo que dice el proveedor (o el plazo cargado), manda lo del artículo, sin promediar para abajo. Si tardaron **menos**, baja de a poco (el proveedor pesa al menos como 1 pedido). Ejemplo: un artículo que tardó 120 días con hermanos de 10 días usa 120 (antes quedaba en ~19 y el P.P. salía tarde).
- **El proveedor se mide por artículo:** cada artículo cuenta una vez (los que se piden seguido no tapan a los lentos) y lo que pesa el proveedor depende de qué tan parecidos son sus artículos: con plazos parejos pesa como antes (hasta 3 pedidos); con plazos muy distintos casi no pesa.
- **Artículo sin pedidos propios:** usa el proveedor con toda su dispersión; si sus artículos tardan muy distinto, la ventana es ancha, el P.P. sale con más margen y la ficha avisa «sus artículos tardan de A a B días».
- **Plazo propio cargado a mano:** campo nuevo «Plazo de entrega de este artículo» al crear o editar el ítem (para lo que se fabrica o se trae a pedido). Si un pedido después tarda más, manda lo que tardó. Si se carga un plazo más corto que lo medido, la app avisa y pide confirmar.
- **Pedidos en camino:** la fecha probable de llegada y el «atrasado» salen del plazo del artículo (con la regla de seguridad, un artículo de 120 días ya no aparece «atrasado» antes de tiempo). Si el artículo tiene pedidos propios o plazo cargado, los tiempos cargados para el proveedor ya no pisan su ventana.
- **Fichas:** la del ítem muestra «Plazo de entrega» con su origen (propio, cargado o del proveedor); la del proveedor suma «Plazo de cada artículo», con los lentos primero y marcados «tarda más que el resto».
- Sin cambios en las reglas de Firebase ni en el formato del Excel (el plazo propio ya era un dato del ítem: columna «Plazo de reposición (días)» del Excel).

## 3.9.3 — 28/12/2026

### Lector de remitos y facturas
- **Vinculación nueva:** cada renglón que la app no reconoce sola muestra **las 2 mejores opciones** en tarjetas grandes (nombre, código, ubicación, proveedor, grupo y cuánto se parece), y una tercera, **«Selección manual»**, para buscar entre todos los artículos. Un toque elige.
- **Memoria precargada:** el lector se entrenó y se midió con **2000 remitos y facturas de prueba** (formatos argentinos, 40 proveedores que nombran distinto al mismo artículo, errores de lectura como «0» por «O» o «1» por «I»). Lo aprendido quedó incorporado:
  - formas de renglón: «ítem + código + descripción + cantidad», «código + cantidad + descripción», cantidad pegada a la unidad («24UN»), cantidad en su propia columna aunque la descripción tenga números con unidad («ISO VG 68 BID 20L», «WD 40 X 311 GR»);
  - abreviaturas y sinónimos del rubro (ROD/RULEMÁN = rodamiento, BULÓN = tornillo, TCA = tuerca, TPR = cable tipo taller, ARAND = arandela, GALV/ZN = galvanizado…) y medidas equivalentes (disco 4 1/2" = 115 mm);
  - sufijos que cambian el artículo (2RS ≠ ZZ);
  - unidades nuevas (balde, pote, tubo, frasco) y unidades mal leídas («UN1», «K6»);
  - **envases en la descripción** («X100», «CAJA X 50», «BID 20L», «X 20 LT»): propone la equivalencia («¿1 envase = 100 unidades?» → «Sí, usar 100»).
- **Varios proveedores por artículo:** cada proveedor puede llamar distinto al mismo artículo y tener su propio código; lo que confirma el administrador se guarda por proveedor.
- Resultado en las pruebas: renglones 99,8 %, cantidades 99,9 %, códigos 99,8 %, artículo correcto entre lo automático y las 2 opciones 100 % (antes: 88 %, 94 %, 55 % y 90 %). Con 500 documentos nuevos de otra tanda: 99,7 %, 99,9 %, 99,7 % y 99,1 % sin memoria del proveedor.

### Ítems ocasionales
- En la ficha (modo administrador): **«Marcar como ítem ocasional»**. No se pide ni entra en las metas, pero queda el historial de cuándo y cuánto llegó o se usó. «Quitar ocasional» devuelve el P.P. que tenía.

### Punto de pedido y cálculos
- **Consumo intermitente:** para los ítems que se usan algunas semanas sí y otras no, la app prueba Croston, Croston corregido (SBA) y TSB contra el promedio con las últimas semanas, y usa el que mejor acertó si mejora al menos 5 %. La ficha dice qué método usa y cuánto mejor acertó.
- **Rango visible:** la ficha muestra la cantidad esperada con su margen («~40 ± 6, casi seguro entre 22 y 58») y el consumo del plazo de entrega que cubre el P.P.
- **Cambio de unidad con historial:** si se cambia la unidad de un ítem que ya tiene conteos (por ejemplo kg → g), la app pide el factor (propone 1000) y convierte conteos, ingresos, retiros, pedidos, P.P., lote y múltiplo; el precio pasa a ser por la unidad nueva.

### Gestión
- **Panel del día** (supervisor y administrador): metas de hoy, diferencias de conteo con su motivo, para pedir, pedidos atrasados y avisos.
- **Exactitud y nivel de servicio** por mes (conteos que coinciden con los registros; conteos de ítems con P.P. que no encontraron el estante vacío). También en el Excel, hoja **INDICADORES**.
- **Ítems sin consumo:** artículos con 12 meses sin uso y su valor inmovilizado, con «Desactivar» u «Ocasional».
- **Todos los almacenes** (administrador, con la nube): resumen de cada almacén (artículos, para pedir, en camino, en cero, valor y último conteo) y «Pasar a este almacén».
- **Recorrido por rol:** la primera vez, una guía de 4 pasos distinta para usuario de almacén, supervisor y administrador; después, en Ayuda → «Recorrido para mi rol».

### Opciones y navegación
- **Opciones reordenadas:**
  - «Atajos» arriba: Deshacer la última operación, Usuarios y Cambiar de almacén.
  - Lo destructivo junto en «Borrar y restablecer»: Reiniciar conteo y Limpiar historial antiguo.
  - Remitos dentro de «Compras, recepción y remitos».
  - Grupos nuevos «Precios y moneda» y «Avisos y notificaciones».
  - Asistente en Ayuda.
  - Lo más usado primero.
- El usuario de almacén ya no ve «Documentos y aprendizaje».
- En el modo Easy, la barra del usuario de almacén suma **Metas** y **Avisos**.
- «Deshacer» también después de «Ya se pidió» (en conteos y retiros ya estaba).

## 3.9.2 — 25/12/2026

### Sesión con la cuenta de Google, un solo administrador
- **Se quitó el inicio de sesión dentro de la app.** Con la nube, cada persona entra con **su cuenta de Google** y esa cuenta es su sesión (sin pantalla de contraseña al abrir ni cierre por inactividad). Sin la nube, la app abre directo en modo usuario.
- **Un solo administrador:** la cuenta bordo.federico.ot@gmail.com. Es la única que crea espacios, invita y decide el rol de cada uno: **Usuario de almacén** o **Supervisor** (no se puede invitar ni ascender a nadie a administrador). Lo controlan la app y las reglas del servidor.
- **Modo administrador en el teléfono de otra persona:** el administrador toca «Modo administrador» (o el botón de la inicial → «Entrar como administrador») y escribe **la contraseña de administrador**. Ese teléfono pasa a modo administrador para el inventario (artículos, pedidos, precios, informes, limpiar historial, etc.), con los registros a nombre de la cuenta del teléfono «(modo administrador)». Usuarios, invitaciones, teléfonos y la contraseña siguen siendo solo de la cuenta del administrador.
  - Al salir del modo administrador, el teléfono **vuelve solo al modo de su rol** (usuario de almacén o supervisor) y pierde el permiso en el servidor.
  - Se cierra solo a las 2 horas (se renueva mientras se usa; nunca más de 4 h en el servidor), o si la app queda más de 10 minutos en segundo plano.
  - Cinco intentos fallidos seguidos bloquean 1 minuto.
  - **La contraseña no está en la app ni en el servidor:** en Firebase queda solo su huella (`/sec/admin`), que nadie puede leer; el teléfono manda una prueba que las reglas comparan con esa huella. El administrador la cambia desde su teléfono: botón de la inicial → «Contraseña de administrador» (o Opciones → Usuarios).
- El supervisor entra al modo administrador sin contraseña (sus permisos de siempre) y vuelve al modo usuario al salir.
- **Opciones → Usuarios:** el administrador ve a todos, cambia el rol (usuario de almacén / supervisor), suspende, habilita, elimina, invita y gestiona invitaciones y teléfonos. Los demás ven quién es el administrador.
- Sin la nube, la contraseña de administrador es la de las cuentas de administrador locales (Opciones → Usuarios).

### Elegir el almacén
- Después de entrar con Google aparece la lista de **almacenes** (espacios de trabajo) a los que tiene acceso esa cuenta, para elegir en cuál trabajar. Si la cuenta tiene más de uno, al abrir la app pregunta **«¿En qué almacén vas a trabajar?»**.
- **Cambiar de almacén** en cualquier momento: botón de la inicial → «Cambiar de almacén». Sube lo pendiente, trae el inventario del almacén elegido y sigue con el rol que la cuenta tiene ahí.
- Una cuenta sin almacenes ve «Tu cuenta todavía no tiene almacenes: pedile una invitación al administrador» (crear almacenes es solo del administrador).

### Permisos
- **Los ingresos (llegada de mercadería, remitos y facturas) los registran solo el administrador y los supervisores.** El usuario de almacén cuenta y registra retiros: ya no ve «Llegó», «Llegó mercadería» ni «Leer remito». Lo controla la app (las reglas del servidor no distinguen un ingreso dentro del registro del artículo).

### Punto de pedido y cantidad esperada
- **Cantidad real ≤ P.P. → «Realizar pedidos».** Al contar, si la cantidad (más lo que ya viene en camino) queda igual o por debajo del P.P. que se ve en la ficha, el ítem pasa a la lista de pedidos, aunque el modelo esté por bajar el P.P.
- **Cantidad esperada ≤ P.P. → meta de conteo.** Si la cantidad que la app estima hoy llega al P.P. y el ítem no se contó hoy, entra en las metas como «Pedido sin detectar: contalo para confirmar el pedido», también en ítems con pocos datos.
- **Ítems de baja rotación o que se usan de a mucho:** la app separa el consumo **estable**, **inestable en cantidad**, **intermitente** y **de a mucho y de vez en cuando** (semanas con consumo y variación del tamaño, contando los retiros registrados y lo que bajó entre conteos sin retiro registrado).
  - En los intermitentes, el P.P. del modelo **nunca queda por debajo de un retiro grande típico** (el más grande de los últimos 2 años si es de a mucho o hay pocos datos).
  - El P.P. **baja de a poco**: como mucho 25 % (estable), 15 % (inestable) o 10 % (intermitente) por vez, y no más seguido que cada 7, 14 o 30 días. Sube sin demora.
  - **Con pocos registros no lo baja** y la ficha y la revisión del P.P. dicen «**estimación con pocos registros** (N consumos y M conteos): tomala como orientativa».
- La cantidad esperada se corrige con cada registro: último conteo + lo que llegó − los retiros registrados − la parte del consumo que no se suele registrar (la app la aprende comparando lo que bajó entre conteos con los retiros registrados), con la tendencia del consumo. Cada conteo nuevo la vuelve a fijar.

### Pedidos
- **«Ya se pidió»**, junto a «Aplazar» y «No pedir»: para lo que se pidió por fuera de la app. Pide **la fecha y la cantidad**; el ítem queda en camino desde esa fecha, y esa fecha cuenta para el plazo de entrega y la puntualidad del proveedor.
- Arreglado: la pestaña **«Aplazados»** de Pedidos no se abría.

### Conteo
- **Decimales en todos los ítems**: el teclado del conteo tiene coma y se puede contar, recibir o retirar con hasta 3 decimales también en ítems por unidades.
- Arreglado: en la lista del grupo, al escribir la cantidad **no aparecía el tilde verde** si era igual al último conteo (y en algunos teclados la coma convertía 12,5 en 125).

### Avisos y desempeño
- **Ítems sin valor:** el administrador recibe el aviso «N ítems sin valor (desvalorizados)» con los nombres, para cargarles el precio.
- **Rachas y «Mi desempeño» en el modo Easy:** el inicio muestra la racha de días con todas las metas cumplidas y Metas tiene la pestaña «Mi desempeño» (en el modo Easy no estaban).

### Campos y Chrome
- Chrome ya no toma los campos de la app como usuario y contraseña ni ofrece guardarlos: todos llevan `autocomplete="off"` y las contraseñas de GSA se escriben en campos enmascarados que los gestores de contraseñas no guardan (importante al escribir la contraseña de administrador en un teléfono ajeno). Si Chrome ya había guardado algo de GSA, borralo en Chrome → Administrador de contraseñas.

### Verificación de conteos (cuando lo contado no cierra)
- Al guardar un conteo, la app lo compara con lo que esperaba: el stock estimado, la variación normal de los retiros de ese artículo en los días desde el último conteo y un margen de ±5 %, más lo que viene en camino. Si la diferencia está fuera de lo razonable (más de 3 desvíos y al menos 3 unidades o el 20 %), **pregunta antes de guardar.**
- Busca la explicación más probable y la ofrece como botón:
  - **Unidad equivocada:** cajas o paquetes en vez de unidades (primero el múltiplo y el lote mínimo del artículo, después envases comunes de 2 a 100), kilos en vez de gramos, metros en vez de centímetros, litros en vez de mililitros.
  - **Error de tipeo:** un dígito de más o de menos, dos dígitos invertidos, un cero de más, la coma corrida.
  - Siempre están «Vuelvo a contar» y «Está bien así».
- Si la diferencia es muy grande (4 desvíos o más), el **usuario de almacén tiene que volver a contarlo** sin ver el número anterior; si el segundo conteo es distinto, se vuelve a analizar. Supervisores y administradores pueden confirmarlo directo.
- Si se confirma un faltante, se pregunta qué pasó: se usaron sin registrar el retiro, **hay en otra ubicación** (se cuenta lo de ahí y se suma), se rompieron o vencieron, o no sabe. Si se contó cero, primero pregunta si revisó bien la ubicación.
- Lo respondido queda guardado en el registro del conteo (lo que se escribió, la corrección, el reconteo y el motivo).

### Nube
- **Reglas nuevas (3.9.2):** un único administrador por su mail, roles de equipo (usuario de almacén y supervisor), `/sec/admin` (huella de la contraseña, ilegible) y `/elev/{uid}` (modo administrador temporal en otro teléfono). **Hay que publicarlas** (`GSA_3.9.2_Firebase.zip`). Ya no hace falta el proveedor «Correo electrónico/contraseña» (puede quedar activado).

## 3.9.1 — 24/12/2026

### Frecuencia de conteo inteligente o fija (por artículo)
- Al crear o modificar un artículo se elige **Inteligente** (la app decide cuándo volver a contarlo) o **Fija** (siempre cada la misma cantidad de días; la app puede sugerir otra, pero nunca la cambia sola). Los artículos anteriores siguen la opción general «Aplicar sola la frecuencia recomendada».
- **Artículo nuevo: primer control a los 15 días** (antes 30).
- **Aprendizaje** (menos de 3 conteos): el próximo conteo cae cuando se espera haber visto ~3 retiros más (3 ÷ días con retiros por día, entre 7 y 15 días); sin retiros, a los 7 días del primer conteo y 14 después del segundo (alta, día 7, día 21). Así se confirma si el consumo es lineal u ocasional.
- Con 3 conteos, la frecuencia sale del desvío entre lo que proyectaban los retiros registrados y lo que se contó: **si los retiros están al día, el error casi no crece y se cuenta menos seguido**; si faltan retiros, más seguido. La explicación muestra qué parte de lo consumido explican los retiros.
- **Topes por valor y criticidad** (ABC por consumo valorizado en US$): A hasta 30 días, B hasta 60, C hasta 90; imprescindibles (P1) hasta 30.
- **Patrón de consumo** de cada artículo (lineal, errático, ocasional o irregular, con los retiros por semana) en la explicación de la frecuencia.
- La lista de frecuencias recomendadas muestra solo las de frecuencia fija: las inteligentes se ajustan solas (acortan enseguida y alargan de a poco, al contar).

### Calendario de conteos que se adapta
- **Fecha tope por proyección:** cada artículo se programa, a más tardar, el día anterior a que su stock proyectado (con la tendencia del consumo y lo que viene en camino) llegue al punto de pedido. Si el proveedor es poco puntual, se adelanta lo que va de su plazo mediano a su máximo.
- **Cambio de ritmo:** si los retiros de las últimas 2 semanas superan en 50 % a los de los 90 días anteriores (150 % si el consumo es ocasional; un solo retiro grande no cuenta), el artículo pasa a «Dato a confirmar»; si bajan a la mitad, se cuenta en los próximos 3 días para evitar sobrestock.
- **Artículos nuevos repartidos:** como mucho un tercio de las metas de un día son artículos nunca contados (si no hay otra cosa para contar, se completan con nuevos). Al crear un artículo con el P.P. vacío, la app propone uno con el consumo cargado (o con la mediana de su grupo).
- **Metas autorreguladas:** la cantidad automática se recalcula cada mañana con las fechas tope de los próximos 14 días (la mínima que alcanza para cumplirlas todas), los nuevos repartidos y lo que el equipo viene contando (como mucho 1,5 × el promedio + 2; sube 2 por día mientras se cumplan todas). **Lo urgente siempre entra**, aunque supere la cantidad. Lo que no se contó un día se vuelve a evaluar al siguiente, y un artículo contado hoy puede volver mañana si su proyección lo pide. Al actualizar, las metas pasan una vez a automáticas.

### Nube
- El indicador de sincronización **solo aparece cuando NO está sincronizado** (pendientes, sin conexión, error, sin acceso o una sincronización que tarda más de 4 segundos).
- **Corrección:** al bajar el espacio completo (teléfono nuevo o verificación), los registros que se habían subido juntos y compartían la misma marca de tiempo podían saltearse en el corte entre páginas: ahora cada página sigue exactamente después del último documento. Y un conteo que llega antes que su artículo ya no se descarta: espera a que llegue el artículo.

### Excel
- ITEMS suma la columna «Frecuencia (modo)» (inteligente o fija). Las copias anteriores se siguen importando.

## 3.9.0 — 24/12/2026

### Usuarios, roles y contraseña para todos
- **Todos entran con su contraseña** y la contraseña identifica a la persona (no hace falta elegir el nombre). Al abrir la app aparece la pantalla de contraseña; vuelve a pedirla si la app quedó en segundo plano más de 30 minutos (Opciones → «Cerrar la sesión sola»: 5, 15, 30 o 60 minutos, o solo al abrir). Cinco intentos fallidos seguidos bloquean 30 segundos.
- **Cada cuenta tiene un mail** (único) y un rol: **Usuario de almacén**, **Supervisor** o **Administrador**.
  - Usuario de almacén: lo mismo que el modo usuario de siempre (contar, recibir, retirar, metas, buscar, avisos). No ve montos ni precios.
  - Supervisor: todo lo del usuario de almacén más el modo administrador (montos, precios, plazos, indicadores, proveedores, pedidos, informes, exportar el Excel). No gestiona Usuarios ni Espacios, ni lo que borra o reemplaza el inventario completo (restablecer de fábrica, borrar datos, poner el stock en cero, limpiar historial, deshacer, reemplazar con un Excel).
  - Administrador: todo, más **Opciones → Usuarios** y los Espacios de la nube.
- **Opciones → Usuarios** (administrador): agregar (nombre, mail, rol y contraseña provisoria que la persona cambia al entrar), editar, cambiar el rol, suspender / habilitar, reiniciar la contraseña y eliminar. Nadie puede suspenderse, eliminarse ni cambiarse el rol a sí mismo, y siempre queda al menos un administrador.
- Botón con la inicial del usuario arriba a la derecha: quién está, «Cerrar sesión», «Cambiar mi contraseña». El encabezado muestra nombre y rol.
- Si a alguien le falta permiso para algo, un supervisor o administrador puede autorizar esa acción sola escribiendo su contraseña en ese teléfono.
- **Quién hizo cada registro:** conteos, ingresos, retiros, pedidos, creación y cambios de artículos y grupos y cambios de P.P. guardan el nombre y el mail. En el Excel, la columna «Registrado por» queda «Nombre <mail>»; PEDIDOS y HISTORIAL PP tienen «Hecho por»; la hoja ADMINISTRADORES suma Rol, Mail, Estado y «Debe cambiar la contraseña»; ITEMS, «Creado por» y «Modificado por», y GRUPOS, «Creado por» (las copias anteriores se siguen importando).
- Primera vez: la bienvenida pide nombre, **mail** y contraseña del administrador.

### Con la nube: cuentas con mail y contraseña (Firebase)
- Cada persona crea su cuenta con su **mail y su contraseña** (Firebase Authentication, «Correo electrónico/contraseña»). Se quitó la dependencia de una cuenta de Google; quien entraba con Google entra una última vez («¿Entrabas con Google?») y crea su contraseña, conservando su espacio y su rol.
- «Olvidé mi contraseña» manda un mail para crear una nueva.
- **Teléfono compartido:** varias personas pueden usar el mismo teléfono, cada una con su contraseña; los registros quedan a nombre de cada una. Sin Internet se entra con la última contraseña usada en ese teléfono (queda solo una huella PBKDF2).
- El administrador, en Usuarios: cambia roles, suspende, reinicia (Firebase manda el mail para crear una contraseña nueva y la persona tiene que volver a entrar) y elimina. Los teléfonos de esa persona lo aplican en segundos.
- **Reglas nuevas** (`GSA_3.9.0_Firebase.zip`): estados activo / revocado / eliminado, marca de reinicio, volver a sumarse con una invitación nueva después de eliminado, y el supervisor puede cargar un Excel al espacio. **Hay que activar «Correo electrónico/contraseña» en Firebase y publicar las reglas antes de actualizar la app** (paso a paso, «Actualizar a la 3.9.0»).

### Indicador de la nube
- El cartel «Sincronizado recién» dejó de parpadear: ahora es solo un ícono (✓ sincronizado, ↻ sincronizando con giro lento, ⬆ pendientes, ⚠ problema, ◐ local). Los cambios de menos de 1,5 segundos no se muestran. Al tocarlo muestra el estado, el espacio, el usuario, la última sincronización, los pendientes, «Actualizar ahora» y «Nube y sincronización».

## 3.8.6 — 23/12/2026

### Limpiar historial antiguo (Opciones → Limpiar historial antiguo)
- El administrador elige una fecha (como mínimo 30 días atrás), ve antes cuánto se resume y lo autoriza con su contraseña (se pide siempre, aunque ya haya entrado como administrador).
- **Lo anterior a esa fecha se resume ítem por ítem:** los ingresos y retiros de cada tramo entre dos conteos se juntan en uno con la suma. Quedan sueltos los ingresos con lote, el primero de cada pedido (mide el plazo del proveedor) y los retiros excepcionales. Los conteos se resumen al último de cada mes donde el P.P. inteligente ya no los usa (en general, los de hace más de unos dos años). Lo de la fecha en adelante queda completo.
- **El estado del inventario no cambia:** antes de tocar nada, cada ítem se calcula con todo y resumido. Tienen que dar exactamente igual el stock, los lotes, los plazos de los pedidos, el P.P., la cantidad a pedir y la frecuencia de conteo. El consumo y el stock estimado pueden diferir menos de 1 %. Si algo cambiaría, ese ítem queda con su historial completo. No se borran ítems, grupos, proveedores, pedidos ni configuración.
- Antes de limpiar queda un respaldo completo en el teléfono y se puede deshacer enseguida. Queda registrado quién limpió, hasta qué fecha y cuánto.
- **Con la nube:** primero se sincroniza todo. El resultado sube como versión nueva del inventario del espacio y cada teléfono la toma solo, conservando lo suyo posterior a la fecha (también uno que estaba sin conexión). Después se borran de Firebase las versiones anteriores del inventario y las operaciones de auditoría anteriores a la fecha, en tandas. Si se corta o se llega al límite diario del plan gratis, sigue sola. Avisa qué teléfonos no se conectan desde antes de la fecha.
- **Reglas de Firebase nuevas** (`firestore.rules` 3.8.6): permiten que un administrador borre solo versiones anteriores del inventario y sus operaciones, nunca el inventario vigente. Hay que publicarlas para liberar espacio en la nube; sin ellas la limpieza funciona igual en los teléfonos y avisa qué falta.
- Además, como GSA guarda como mucho los últimos 500 retiros y 300 ingresos por artículo, resumir lo viejo hace que ese tope tarde mucho más en llegar.
- **Prueba** (datos inventados: 6 artículos con 3 años de movimientos, fecha hace 1 año): de 3.148 conteos, 2.192 retiros y 677 ingresos quedaron 2.295, 1.630 y 564, con el inventario idéntico ítem por ítem. Con la nube (tres teléfonos, uno sin conexión) se borraron de Firebase los 2.327 registros de la versión anterior y la auditoría vieja, y los tres teléfonos quedaron iguales sin perder el conteo hecho sin conexión.

### Tiempos de entrega por proveedor
- En la ficha de cada proveedor, **«Tiempos de entrega»**: mínimo, mediana y máximo, con 5 indicadores: puntualidad (% de pedidos dentro del plazo), atraso promedio, previsibilidad, tendencia (últimos 3 pedidos contra los anteriores) y pedidos en camino con los atrasados. En la lista de proveedores, chips con la puntualidad, la tendencia y los atrasados.
- **El administrador puede cargar el mínimo, la mediana y el máximo** de cada proveedor («Editar tiempos»). Con eso la app calcula la fecha de llegada de los pedidos en camino, mide la puntualidad contra el máximo cargado y los usa como plazo del proveedor en el P.P. inteligente. Cada artículo lo sigue corrigiendo con sus propios pedidos. «Volver a lo medido» los quita.
- Los tiempos cargados viajan con la nube y con el Excel (hoja APRENDIZAJE REGLAS, tipo «plazo»). Las versiones anteriores ignoran esos renglones.

### Inicio
- Las olas del fondo están difuminadas, un poco más oscuras y con un movimiento leve y continuo. No tapan el ícono.

## 3.8.5 — 23/12/2026

### Lectura de remitos reforzada
- **Fotos:** la app busca la hoja dentro de la foto y descarta la mesa y el fondo (también con sombras), endereza la perspectiva y agranda las fotos chicas (WhatsApp) antes de leer. Si el recorte saliera peor, usa la foto entera.
- **Renglones:** se limpian las marcas sueltas de los bordes («E», «|», «—»…). La cantidad es la de su columna, la que va con su unidad al final o la que cumple cantidad × precio = importe, y no un número de la descripción («GRASA … X 1 KG    24 UN», «10 CINTA … 20 MTS»). Se corrigen las confusiones típicas del lector («SLT» = 5 LT, «so» = 50, «05 LT» = 0,5 LT, «2,5» leído como «25» cuando el importe lo confirma, importes como «183.600.00»). Cuando el remito tiene una sola columna numérica al final («6,00»), esa columna es la cantidad.
- **Encabezado y pie:** no se toman como artículos el domicilio, el teléfono, el transporte, los bultos ni el «Recibí conforme». La fecha del remito no se confunde con la de inicio de actividades ni con el vencimiento del CAI.
- **Asociación:** las palabras pegadas por el lector («CORREAENVA-42») se comparan sin espacios.
- **Pruebas:** con 23 remitos de prueba (datos inventados: 8 formatos, escaneados, fotografiados con inclinación, perspectiva, sombra, desenfoque y compresión de WhatsApp, y un PDF), se lee bien el 98–99 % de los renglones (antes, 71 %) y la cantidad exacta en el 95–98 %; con un inventario de nombres distintos a los del proveedor, el 98 % de los renglones queda asociado al artículo correcto o como primera sugerencia, sin asociaciones automáticas equivocadas.

### Nube para cualquiera, sin Microsoft 365
- **Conexión incluida:** GSA ya trae la conexión a la nube. Cualquiera entra con Google, crea su espacio y comparte el QR. Quien quiera su propia base de datos la configura con el paso a paso (`GSA_Paso_a_paso_nube.txt`) y la invitación la lleva a los demás. Un sitio que no deba ofrecer la nube pone `"firebase": false` en su config.json.
- **Microsoft 365 se quitó:** el trabajo compartido por OneDrive/SharePoint ya no está en Opciones. Un teléfono que lo usaba conserva todos sus datos y ve un aviso una sola vez.
- **Casi en vivo:** los cambios propios se suben a los 0,7 s (antes 2,5 s). Lo que llega de otros se aplica en 0,2 s. Al volver a la app o recuperar Internet se renueva la escucha. Prueba: un conteo aparece en otro teléfono en 1,5 s.
- **Botón «Actualizar»** arriba en las pantallas principales: sube lo pendiente, renueva la escucha y compara todo con la nube. Sin nube, vuelve a leer los datos.
- **Respaldos automáticos:** una copia completa por día en cada teléfono (los últimos 7), en el mismo Excel de la copia de seguridad. Opciones → Respaldos automáticos → Descargar o Restaurar (con su resumen y confirmación).
- **«Tus espacios»** muestra primero el último espacio que se usó en ese teléfono.
- **Robustez probada:** tres teléfonos cargando a la vez conteos, ingresos y retiros del mismo artículo, cambios al mismo campo y un teléfono sin conexión terminan con el mismo inventario y sin perder ninguna operación. Un Excel exportado se carga en una base nueva y quien se suma con el QR recibe exactamente lo mismo.

### Inicio
- El fondo del logo tiene olas suaves que se mecen y un brillo que respira detrás del ícono, sin taparlo. Con «reducir movimiento» del teléfono quedan quietas.

## 3.8.4 — 23/12/2026

### Novedades, dentro de Almacén
- «Novedades» pasa a ser la tercera pestaña de **Almacén** (Grupos · Ítems · Novedades) en el modo administrador. La barra de abajo vuelve a tener 2 botones de cada lado con el escáner al centro. El botón Almacén y la pestaña muestran cuántos registros nuevos hay. Los filtros de Novedades pasan a ser botones (Todo, Conteos, Ingresos, Retiros).

### Ordenar el almacén a gusto
- **«Ordenar por»** en Todos los ítems, en cada grupo, en la vista de lista y en el modo simple: como se cargaron, nombre (A → Z / Z → A, con números en orden: «Correa 2» antes que «Correa 10»), criticidad (índice ⚑, más crítico primero), cantidad (menos o más stock primero), lo que antes se agota, ubicación (recorrido), último conteo (más antiguo primero) y código.
- Cada teléfono recuerda su criterio. Los desactivados quedan al final. En modo usuario, al ordenar por cantidad cada tarjeta muestra el stock.

### Varios proveedores por artículo, cada uno con su código
- En la ficha del artículo, **«🚚 Proveedores»**: todos los proveedores que lo pueden traer, con **su código** y **cómo lo llama** cada uno en sus remitos. El **principal** es el que se usa en los pedidos. También desde mantener presionado el artículo → «Proveedores y sus códigos».
- **Al leer un remito**, el renglón se reconoce por el código o el nombre de ese proveedor desde el primer remito («reconocido por el código del proveedor»). Lo confirmado en remitos anteriores sigue teniendo prioridad. El mismo código con otro proveedor no se toma solo: queda como sugerencia para confirmar. No se puede cargar el mismo código de un proveedor en dos artículos.
- La ficha junta lo cargado y lo aprendido de los remitos confirmados (códigos, nombres, unidades y cantidad de remitos de cada proveedor).
- El filtro por proveedor y la búsqueda del almacén encuentran el artículo por cualquiera de sus proveedores y sus códigos.
- Se guarda en el Excel (columna «Proveedores (JSON)» de la hoja de ítems), en la nube y al combinar teléfonos.

## 3.8.3 — 23/12/2026

### Novedades: supervisar lo que registran los usuarios
- **Nueva pestaña «Novedades»** en el modo administrador (también en el modo simple): todos los conteos, ingresos y retiros agrupados por día, con un resumen de cada día.
- Cada registro muestra el **stock según los registros antes → después** (en los conteos: «Según registros» → «Contó» y la diferencia), la cantidad cargada, la hora y **quién lo registró**. Los conteos muestran además el conteo anterior, lo que entró y salió desde entonces y el P.P.; los ingresos, el pedido, si quedó completo, de dónde vino y el lote; los retiros, para qué.
- **Para revisar:** se destacan los conteos que subieron sin ingreso registrado, los que bajaron mucho más de lo que se consume, los contados en 0 y los retiros de más de lo que había. Filtros: Todo, Conteos, Ingresos, Retiros y «para revisar».
- **Mantener presionado** un registro abre «Corregir» y «Eliminar» (el mismo menú del historial del ítem, queda marcado como corregido). Tocarlo abre el ítem.
- La pestaña marca cuántos registros nuevos hay desde la última vez que la miraste.
- Desde esta versión cada conteo, ingreso y retiro guarda **quién lo registró** (la cuenta de Google en la nube, la cuenta de administrador o «Usuario»). Se guarda en el Excel (columna «Registrado por» en historial, ingresos y retiros). Los registros anteriores no tienen ese dato.

## 3.8.2 — 23/12/2026

### Metas por ingreso: verificar la cantidad total después de un pedido
- **2 días después de la fecha estimada de llegada** de un pedido, haya ingresado o no, el artículo entra a las metas de conteo para verificar la cantidad total.
- **Si llegó después de la fecha estimada,** también entra al día siguiente del ingreso.
- La fecha estimada es la misma que muestra «Llegaría ~» al hacer el pedido (día del pedido + plazo de entrega). Queda guardada en el teléfono para que no se mueva cuando el plazo se recalcula con la llegada.
- Si no se cuenta ese día (por ejemplo, cae en fin de semana), sigue en las metas de los días siguientes, hasta 14 días. Si ya se contó después de la fecha estimada y del ingreso, no se vuelve a pedir.
- Ocupan lugar en las metas del día y van primero, como lo programado en el calendario de conteos; nunca se quitan al bajar la cantidad de metas. En la tarjeta se ven con «📦 Ingreso» y el motivo, también para los usuarios.

## 3.8.1 — 22/12/2026

### Nube más fácil: sumarse con un QR, crear en una pantalla, Excel a la nube
- **Invitar = un QR.** «Invitar a alguien»: se elige con un toque qué va a hacer la persona (operador, supervisor o administrador), para cuántas personas y cuánto vale. Aparece un QR, el código y «Mandar el link» (WhatsApp, mail…).
- **Sumarse sin tipear.** La otra persona escanea el QR con la cámara de su teléfono o abre el link: GSA se abre con «Te invitaron a un espacio», «Continuar con Google» y una sola tarjeta «Sumarte a…» con quién invitó y el rol. Si su teléfono estaba vacío, entra directo; si tenía artículos, una sola pregunta (usar lo del espacio —recomendado, queda «Deshacer»— o sumar lo suyo). El QR también lo reconoce el lector de etiquetas de GSA, y el código se puede pegar o tipear (con o sin guiones, en minúsculas).
- **La configuración viaja en la invitación.** Si la conexión a Firebase se pegó solo en el teléfono del administrador, el link la lleva: los teléfonos nuevos no necesitan que nadie les cargue nada. Un link de otro proyecto nunca cambia la conexión de un teléfono vinculado.
- **Crear en una sola pantalla:** nombre (ya puesto) y con qué inventario empieza (el del teléfono, una copia en Excel o vacío). Un toque; el avance se ve paso a paso (creando, subiendo n de N, verificando) y al final propone invitar.
- **Excel a la nube:** crear el espacio desde una copia en Excel (se carga, se sube y se verifica), o «Cargar un Excel al espacio» en uno existente con un resumen (artículos nuevos, con datos más nuevos, movimientos) y «Sumar al espacio» o, para administradores, «Reemplazar todo el espacio».
- Lista de invitaciones con «Nueva invitación» y «Ver QR».

## 3.8.0 — 22/12/2026

### Nube con Firebase: cuentas Google, espacios, invitaciones, roles y sincronización
- **La misma GSA, con trabajo en la nube.** Todo sigue en el teléfono (IndexedDB) y funciona sin Internet; la nube es la copia compartida entre teléfonos y usuarios. Sin la configuración de Firebase, la app funciona igual que la 3.7.2.
- **Arranque:** la pantalla de carga dura 5 s más y muestra sus pasos (Inicializando GSA, Recuperando información local, Verificando cuenta, Comprobando conexión, Preparando espacio de trabajo). La primera vez, bienvenida con «Continuar con Google» o «Usar GSA solo en este teléfono» (sin Internet, solo local). La sesión de Google queda guardada y se recupera sola.
- **«¿Cómo querés trabajar hoy?»:** si el teléfono ya estaba vinculado, muestra cuenta, espacio y rol y deja elegir nube o local (trabajar localmente no abandona el espacio). Opción «Recordar y no preguntar al abrir».
- **Espacios:** crear uno propio (sube el inventario, lo verifica registro por registro y recién ahí activa la sincronización; si falla, lo local queda intacto y se reintenta sin repetir) o sumarse con un código de invitación (GSA-XXXX-XXXX-XXXX, 60 bits al azar). Al sumarse muestra las diferencias con lo local y deja elegir: usar el espacio, combinar, bajar antes una copia en Excel o cancelar.
- **Roles:** administrador, supervisor y operador, verificados en el servidor con las reglas de Firestore (`firestore.rules`): pertenencia, rol, teléfono activo, invitación vigente/no revocada/con usos (el uso se descuenta en la misma escritura). Nadie puede darse permisos. Son independientes de las contraseñas de administrador de GSA.
- **Administración del espacio:** invitaciones (generar, copiar, compartir, revocar, vencimiento, usos), usuarios (rol, último acceso, revocar), teléfonos (revocar, volver a habilitar), permisos de los operadores y auditoría.
- **Motor de sincronización:** cada cambio deja una operación en la cola local (almacén `syncops`, en la misma transacción); se sube con una transacción que combina el registro de la nube con el del teléfono usando las reglas de GSA (marca por dato con reloj híbrido, desempate determinista, uniones, lápidas). Operaciones idempotentes con registro de auditoría. Escucha solo lo nuevo; descarga por páginas; reintentos con espera progresiva y azar; conciliación por huellas como red de seguridad. Épocas para los reemplazos completos (solo administradores, con conexión y confirmación; la versión anterior queda guardada).
- **Indicador de estado** en el encabezado y **Opciones → Nube y sincronización**.
- **Excel:** hojas NUBE y NUBE_OPERACIONES; importa todas las versiones anteriores; combinar una copia vieja no pisa lo nuevo ni revive lo borrado.
- **Microsoft 365:** al pasar a la nube de GSA queda en pausa en ese teléfono (nunca dos motores a la vez) y se puede volver.
- Base local versión 2 (almacén de operaciones pendientes). El SDK oficial de Firebase (13.5.1, Apache 2.0) va dentro del HTML y se activa solo con la nube configurada.
- Guía completa: `docs/GSA_3.8.0_Nube_Firebase.docx`. Reglas y pruebas de reglas: paquete `GSA_3.8.0_Firebase.zip`.

## 3.7.2 — 21/12/2026

### Notificaciones sin saturar el teléfono
- **En el teléfono salen como mucho 3 notificaciones seguidas** («seguidas»: con menos de 1 hora entre una y otra). Con la tercera empieza **1 hora sin notificaciones, sonido ni vibración**.
- Si en ese momento había más avisos, la tercera no es uno más sino un **resumen**: «GSA · N avisos más en la campana», con los primeros artículos y la hora hasta la que dura la pausa. Tocándolo se abre el historial de la campana.
- **La campana guarda todas, completas**: también las que no salieron en el teléfono y los avisos generales que manda el service worker con la app cerrada. Ya no hay «máximo de alertas por horario» (antes 12 por horario y el resto en los horarios siguientes): todas las alertas pendientes van juntas a la campana.
- El tope lo comparten la app abierta y el service worker (app cerrada), así entre los dos tampoco se pasan de 3. Con la app a la vista, un grupo de avisos muestra un solo cartel («12 avisos nuevos») y suena una sola vez.
- «Probar un aviso ahora» sale siempre y no gasta el tope. Si la hora del teléfono se atrasa, el tope empieza de nuevo (no queda trabado).
- Configurar (en Notificaciones) explica la regla y, si el teléfono está en pausa, hasta qué hora.
- Con la copia real (149 artículos), el primer horario tenía 23 alertas pendientes: antes salían 12 notificaciones de golpe (y 11 más en el horario siguiente); ahora salen 3 y las 23 quedan en la campana.

## 3.7.1 — 21/12/2026

### Revisión del remito en tarjetas
- Cada renglón del remito o la factura es una tarjeta con tres campos editables, en este orden: **el artículo en la app** (reconocido; sugerido con ✓ y ✕; o para elegir con el buscador), **cómo lo llama el proveedor** (descripción y código, se pueden corregir y lo corregido se aprende al confirmar) y **la cantidad a ingresar** (con − y +, o escribiéndola).
- La equivalencia que falta se carga en la misma tarjeta («1 caja = …»). Si se cambia la cantidad, la tarjeta pregunta si llegó otra cantidad (queda como diferencia con el documento) o si cada caja trae otra cantidad (se aprende).
- Arriba, un resumen de un vistazo: anillo con el porcentaje listo, cuántos renglones faltan revisar (tocándolo va al primero), cuántas unidades se ingresan y en cuántos artículos. El proveedor, el tipo, el número y la fecha quedan en una sola tarjeta.
- Los renglones que no se registran (flete, envío o los que sacás con ✕) quedan juntos al final, con «Incluir».
- Colores suaves por estado (listo, para revisar, a corregir), entrada escalonada de las tarjetas y un pulso al editar; sin animaciones si están desactivadas. En pantallas anchas los tres campos quedan en una fila.

## 3.7.0 — 20/12/2026

### Revisión de fórmulas: un solo modelo de riesgo
Se revisaron los 21 puntos de la «Revisión de fórmulas y modelo matemático propuesto» (17/12, sobre la 3.0.1) contra la 3.6.0. 19 seguían existiendo y se corrigieron; 1 ya estaba corregido desde la 3.2 (gasto del mes con el precio del pedido); 1 se corrigió en parte (consumo cargado: una sola demanda en todas las pantallas). Detalle con ejemplos en «Correcciones_de_formulas_GSA_3.7.docx».
- **Punto de pedido exacto:** el consumo hasta que llega un pedido se calcula como binomial negativa (o suma de retiros de tamaño aleatorio cuando se conocen), no como normal; con 9 plazos posibles del proveedor. P.P. = menor stock con el que la probabilidad de quedarse sin stock queda dentro del nivel de servicio de la prioridad.
- **P.P. de hoy:** el que dispara el pedido suma los días hasta la próxima revisión (3 un viernes) y el error del stock estimado por los días sin contar. Es el mismo en la ficha, la lista, las metas y los avisos.
- **Stock objetivo = P.P. de hoy + consumo de la cobertura**, sin reserva aparte (la seguridad ya está en el P.P.). Se terminó el «pedir de a 1 o 2 unidades» cuando el P.P. superaba al objetivo. Con la regla simple activada, el objetivo sigue siendo el de esa regla (plazo + cobertura con reserva).
- **Plazo del proveedor:** una sola distribución log-normal (proveedor → artículo) para el P.P., la ventana de llegada (percentiles 10 y 90), la fecha más probable (mediana) y el atraso (percentil 97,5). Cada pedido mide el plazo hasta que entra lo necesario (o se completa), no hasta la primera entrega parcial.
- **Pedido demorado:** después del percentil 90 cuenta según la probabilidad de que todavía llegue (baja de a poco, y más rápido si el proveedor ya tuvo pedidos que nunca llegaron). Antes pasaba de contar 100 % a 0 % de un día para otro.
- **Stock estimado:** registrado − (1 − ρ) × consumo previsto, con ρ la parte del consumo que se registra como retiro (se aprende de cada tramo y del consumo previsto sin retiros desde el último conteo). Antes: el mayor entre retiros y consumo (solo correcto si se registra todo o nada).
- **Error del stock estimado:** error de conteo fijo + consumo no visto (antes, un tramo corto con 2 unidades de diferencia inflaba el P.P. por día).
- **Un solo índice de riesgo** (= la probabilidad de quiebre del modelo), **una sola demanda** (ficha, «Se agota pronto», días que alcanza y metas), **días que alcanza con la tendencia** del consumo y **valor del almacén con el stock estimado** (con su rango).
- **Aplazar y juntar pedidos** con la misma cuenta que el P.P. (antes: 1; 0,5 o 0 desvíos con el plazo máximo).
- **Un solo detector de golpes** para conteos y retiros: la chance de ver ese consumo según el pronóstico previo es menor a 1 en 1.000 (1 en 100 en imprescindibles). Nueva respuesta «Puede volver a pasar» (esporádico) en el aviso.

### Consumo esporádico
- Los artículos que pasan la mitad del tiempo sin consumo y se usan de a golpes se reconocen solos: memoria de 365 días, sin tendencia propia, cada golpe descubierto al contar cuenta como un retiro de ese tamaño, y el P.P. cubre el desfase del golpe más la chance de otro golpe mientras llega el pedido.
- El aviso de golpe ya no salta en cada golpe del tamaño de siempre.

### Otros
- Ficha del P.P.: muestra el P.P. de hoy, la seguridad como probabilidad, los retiros (tamaño típico y mayor) y cuánto cuenta un pedido demorado.
- La reserva del grupo se usa solo con la regla simple.
- Ayuda: «Cómo se calcula el punto de pedido», «Consumo esporádico» y «Pedido demorado: cuánto cuenta».
- Excel: mismo formato 14; el tramo marcado «Esporádico (normal)» viaja en la hoja de controles.

## 3.6.0 — 20/12/2026

### Modo Easy 3.0
- Interruptor en Opciones, en el modo usuario y en el modo administrador. Afecta todas las pantallas menos Opciones. Viaja en el Excel con las demás preferencias.
- **Usuario:** Inicio con seis botones grandes: Contar (abre el escáner), Metas, Recibir, Retirar, Buscar y Avisos. Incluye el anillo de metas del día y una barra de tres botones (Inicio, Escanear, Opciones).
  - **Recibir:** foto del remito, con QR o a mano. Debajo, la lista de lo que está en camino, con «Llegó».
  - **Buscar:** filtra mientras se escribe. Cada resultado tiene Contar, Llegó y Retiré.
  - **Metas:** muestra la próxima meta con «Contar esta» y «Guiame».
  - **Ficha del artículo:** stock grande, Contar, Llegó y Retiré, y los últimos conteos en barras 3D.
  - **Almacén:** grupos en tarjetas con su avance.
  - **Avisos:** en lista simple.
- **Administrador:** versión simple de sus pantallas.
  - **Panel:** valor del almacén, presupuesto usado en anillo 3D, por pedir, en camino, riesgo de quiebre y gasto del mes. Gasto de 6 meses en barras 3D, gasto del mes por grupo en torta 3D y un botón grande para cada pantalla.
  - **Pedidos:** por proveedor, con su confiabilidad. Cada artículo tiene − / +, «Pedido hecho», Aplazar y No pedir.
  - **Indicadores:** números grandes, dos anillos (confiabilidad del inventario y pedidos a tiempo) y lo que se puede agotar o sobra.
  - **Proveedores** y **Objetivos:** en anillos.
  - **Simulador, Inteligencia, Calendario, Aprendizaje, Ayuda y Asistente:** se ven con el estilo Easy (sin textos de explicación, botones grandes).
- Fondo con formas que se mueven despacio, tarjetas con relieve que se inclinan al tocarlas, números que cuentan hasta su valor y aparición suave al desplazarse.

### Gráficos 3D y movimiento
- Barras con profundidad y sombra que crecen al aparecer, anillos con relieve y torta 3D con paredes y sombra.
- Animación de entrada en cada pantalla y respuesta al tocar los botones.
- «Animaciones: No (más liviano)» y el «reducir movimiento» del teléfono dejan todo quieto.

### Opciones agrupadas con búsqueda inteligente
- Arriba hay un buscador que encuentra cualquier opción por su nombre, su descripción o palabras parecidas. Entiende errores de tipeo («contrasena», «borar»), sinónimos («copia», «plata», «oscuro», «fácil») y palabras a medias, y resalta lo encontrado.
- Las ~50 opciones del administrador quedaron en 10 grupos que se abren de a uno; las del usuario, en 5 grupos. Ninguna opción se perdió.
- «Apariencia» quedó a mano en «Pantalla y modo Easy» y «Al contar y escanear».

### Indicador «Remito conocido» en cada artículo
- 📄 **Remito conocido:** la app ya sabe cómo llama el proveedor al artículo y cómo calcular la cantidad.
- 📄 **Nombre conocido:** sabe el nombre, pero falta la unidad.
- El indicador aparece en las tarjetas, en la lista tipo tabla y en la ficha. Al tocarlo se ve el detalle por proveedor: descripciones, códigos, equivalencias, documentos y la última vez.

### Proveedores: confiabilidad de entregas y ficha armada con sus remitos
- Índice de 0 a 100, ponderado con los componentes que tienen datos:
  - Regularidad de plazos (50 %): 100 × (1 − |promedio − mediana| ÷ mediana).
  - Pedidos completos en la primera entrega (25 %).
  - Exactitud de los remitos (25 %): renglones donde llegó lo que decía el remito.
- El detalle del proveedor muestra:
  - la mediana, el promedio, el mínimo y el máximo, con un gráfico 3D de las últimas entregas;
  - sus razones sociales, nombres y CUIT (se pueden agregar o quitar);
  - los remitos y facturas leídos, los artículos conocidos, las equivalencias, las unidades que usa, el formato (dónde escribe la cantidad, si usa códigos, punto de venta), lo facturado en 12 meses y el porcentaje de reconocimiento automático.
- El asistente responde «¿Qué proveedor es menos confiable?».

### Lectura de remitos y facturas más fuerte
- **Foto:**
  - empareja la luz (saca sombras) y estira el contraste;
  - endereza fotos torcidas más de 5° (hasta 15°);
  - hace una segunda pasada binarizada si la primera sale dudosa y prueba girada 90° si no encuentra texto;
  - descarta manchas y renglones casi ilegibles.
- Cada renglón leído con dudas queda marcado para revisar.
- Más formas de escribir las unidades: UNID., KIT, FCO, RESMA, BALDE, MTS., LTS, ML y otras.
- Los encabezados («Comprobante…», «Remito…») ya no se toman como renglones.
- Los renglones que no son mercadería (flete, envío, gastos) quedan sin registrar solos; se pueden incluir.
- **Parecido de descripciones:**
  - abreviaturas de uso común (ROD, GTE, TORN, TCA…) y las que aprende de cada proveedor;
  - palabras a medias;
  - peso por rareza de cada palabra;
  - los números de modelo tienen que coincidir.
- **Proveedor:**
  - un CUIT leído con un número mal se reconoce si coincide con uno aprendido cambiando un dígito (y se avisa);
  - un nombre aprendido leído con errores queda como sugerencia fuerte, siempre a confirmar.

### Aprende de las correcciones del usuario
- «No es este» en una sugerencia: no se vuelve a sugerir ese artículo para ese renglón. Cambiar un artículo reconocido también lo aprende.
- Al corregir una cantidad se elige por qué:
  - «llegó otra cantidad»: queda como faltante del remito y cuenta para la confiabilidad del proveedor;
  - «cada caja trae otra cantidad»: aprende la equivalencia.
- Renglones que el proveedor pone siempre y no son mercadería: «no registrarlo nunca»; «Incluir» corrige la regla.
- Aprende las abreviaturas del proveedor al confirmar artículos a mano (GTE = guante, NITR = nitrilo…).
- **Formato de cada proveedor:**
  - si escribe la cantidad al principio o al final (se usa para leer los renglones ambiguos);
  - el tipo de documento que manda;
  - su punto de venta (encuentra el número aunque esté escrito distinto).
- **Varias razones sociales, nombres y CUIT** para un mismo proveedor:
  - al confirmar un documento se aprende el CUIT nuevo (si no es de otro proveedor) y el nombre con que figuró;
  - también se cargan a mano desde Proveedores.

### Excel (formato 14)
- Hoja nueva **APRENDIZAJE REGLAS**: rechazos, renglones ignorados, abreviaturas y formato de cada proveedor.
- Los renglones de DOCUMENTOS guardan lo que decía el remito y lo que llegó.
- La preferencia del modo Easy viaja en el Excel.
- Las copias anteriores (formato 13 y antes) se siguen importando.

## 3.5.1 — 20/12/2026

### Nuevo
- **Primera vez en un teléfono:** si no hay ninguna cuenta de administrador (app recién instalada o recién restablecida), lo primero que muestra GSA es el alta de la contraseña del administrador (nombre, contraseña y repetirla; mínimo 6 caracteres). No se puede saltear. Al crearla, se entra directamente al modo administrador.
- En esa misma pantalla, **«Ya uso GSA: importar mi copia en Excel»**: importa sin pedir clave (todavía no hay ninguna). Si la copia trae las cuentas de administrador, se entra con esas mismas contraseñas.
- Un teléfono con datos pero sin ninguna cuenta (que seguía usando la clave de fábrica) también pide crear la contraseña al abrir. Desde ese momento la clave de fábrica deja de valer.
- **Restablecer de fábrica** (Más → Administración del inventario, solo administrador): borra absolutamente todo lo que GSA guardó en el teléfono. Incluye las bases de datos, el almacenamiento local, las cachés y las notificaciones mostradas. Se van los datos, las cuentas, la configuración, el aprendizaje y la conexión al trabajo compartido, y la app vuelve a la pantalla de primera vez.
  - Pide la contraseña, escribir BORRAR y la contraseña otra vez. Con la contraseña mal no se borra nada.
  - Ofrece exportar el Excel antes.
  - La carpeta compartida, los otros teléfonos y los Excel exportados no se tocan.
- Ayuda: dos artículos nuevos («Primera vez» y «Restablecer de fábrica»).

## 3.5.0 — Documentos, aprendizaje, pantallas grandes y ayuda (20/12/2026)

Incluye todo lo planificado como 3.4 (documentos y aprendizaje) y 3.5 (experiencia y entrega final).

**Lectura de remitos y facturas (2.21)**
- Inicio → «Leer remito o factura» (en los dos modos) y acceso rápido en el Panel. Se puede sacar una foto, elegir una foto o un PDF, o pegar el texto.
- **PDF con texto** (facturas electrónicas): se lee el texto exacto con pdf.js, sin OCR. **Foto o PDF escaneado**: OCR con Tesseract.js en español (modelo LSTM), dentro del teléfono y en un proceso aparte. Muestra una barra de progreso, se puede cancelar y no congela la app. En las pruebas, una foto de remito se leyó en menos de 2 segundos.
- Se reconocen el tipo (remito, factura u otro), el proveedor (razón social y CUIT validado con su dígito verificador), la fecha, el número y los renglones (cantidad, unidad, código, descripción, precio unitario e importe), además de subtotal, IVA y total. Se corrigen errores típicos del OCR en los números.
- **Vista previa editable**: tipo, número y fecha; el proveedor reconocido (y cómo se reconoció) o sugerencias para elegir; cada renglón con su estado (Listo, Elegí el artículo, Falta la equivalencia, Revisá la cantidad, No se registra); el texto original y la conversión a unidades internas; el pedido relacionado («faltaban 50 → quedan 20»); y lote y vencimiento si el ítem los controla.
- **Nada se registra hasta confirmar**, con un resumen previo. Cada ingreso guarda su documento de origen.
- **Factura ≠ recibido**: en una factura los renglones empiezan sin marcar «Llegó». El administrador puede actualizar los precios con los de la factura.
- **Duplicados**: un documento del mismo proveedor, tipo y número (o, sin número, la misma fecha y los mismos renglones) se avisa. El usuario de almacén no lo puede volver a registrar; el administrador sí, si confirma que es otro documento.
- **Recepción parcial**: se usa la misma lógica de pedidos de siempre (el saldo queda pendiente; lo que sobra suma al stock).

**Aprendizaje de proveedores, artículos y unidades (2.23)**
- **Nombres de proveedores**: cuando el usuario confirma que un nombre o un CUIT del documento corresponde a un proveedor, se guarda como nombre alternativo. Desde ahí se reconoce por CUIT, por nombre alternativo o por el nombre (sin importar S.A., S.R.L. y similares). Los parecidos solo se sugieren y piden confirmación; con dos parecidos se avisa que es ambiguo. El CUIT de la empresa se puede marcar como propio para que no se tome como proveedor.
- **Descripciones de artículos**: se reconocen por el código del proveedor, la descripción aprendida de ese proveedor, el código interno o la descripción idéntica. Los parecidos son sugerencias con su porcentaje: si los números no coinciden (6205 contra 6206) la similitud se castiga, para no confundir artículos distintos. Al confirmar, se aprende.
- **Equivalencias de unidades por proveedor + artículo + unidad** (1 caja = 10 de un proveedor y 1 caja = 20 de otro conviven). Las conversiones fijas se aplican solas: misma unidad, docena = 12, kg ↔ g, m ↔ cm. Una unidad desconocida pide la equivalencia y no se inventa. Se valida que sea un número mayor que 0, con hasta 3 decimales y entero si el ítem no admite decimales. Corregir una equivalencia la deja como «corregida» y no cambia las recepciones ya registradas.
- Más → **Documentos y aprendizaje**: pestañas Proveedores, Artículos, Unidades, Documentos e Historial (quién aprendió, corrigió o eliminó qué y cuándo), con estado, origen, fecha de creación y de último uso. El administrador corrige o elimina.

**Unidades internas y cantidades decimales**
- Cada ítem tiene su unidad interna (unidades, metros, cm, m², m³, kg, gramos, litros, ml, pares, juegos, rollos, cajas, bolsas, bidones, tambores). Con «Admite decimales», conteos, ingresos, retiros, lotes y correcciones aceptan hasta 3 decimales; el teclado del modo usuario muestra la coma. Los ítems sin decimales siguen exigiendo enteros.
- Las preguntas y botones usan la unidad («¿Cuántos metros llegaron?», «Registrar 10,5 metros»).

**Diseño responsive (2.8)**
- Notebooks y monitores (≥1100 px): las secciones pasan a una barra lateral y el contenido usa más ancho.
- Monitores grandes (≥1500 px): 3 columnas de tarjetas e indicadores en una fila. Pantallas 2K y 4K: toda la interfaz escala.
- Teléfono acostado: barra lateral compacta (como antes).
- Se verificó en 360×640, 640×360, 768×1024, 1024×768, 1280×720, 1920×1080 y 3840×2160 que ninguna de 11 pantallas se salga de ancho.

**Centro de ayuda (2.10)**: Más / Opciones → **Ayuda y recorridos guiados**. Tiene buscador, categorías y 30 explicaciones que se filtran según el modo.
- **Recorridos guiados**: Primeros pasos (usuario), Panel del administrador, Realizar pedidos, Notificaciones y Documentos. Oscurecen la pantalla, resaltan el control, explican y permiten avanzar, retroceder, reiniciar y cerrar (Esc). Los controles que no están habilitados no se muestran.

**Asistente (2.17)**: Más / Opciones → Asistente. Responde con los datos reales del teléfono: qué contar hoy, riesgo de quiebre, consumos fuera de lo habitual, pedidos pendientes, proveedor que concentra las compras, qué adelantar, qué vence, gasto del mes, qué pedir, confiabilidad y stock de un artículo.
- Cada respuesta explica de dónde sale y lleva a la pantalla correspondiente. **No cambia datos.** Las consultas de compras son solo del administrador.
- Funciona con reglas locales, sin Internet. Explica qué haría falta para una IA externa (API, costo, conexión y la política de no sacar datos de la empresa).

**Panel ejecutivo (2.18)**: se suman los indicadores **Próximos a vencer** y **Confiabilidad**. Ya estaban valor, riesgo, por pedir, en camino, sobrestock, stock crítico, alta rotación, presupuesto, cumplimiento, gasto de 6 meses y gráficos por grupo.

**Excel (formato 13)**
- Nuevas hojas PROVEEDORES ALIAS, ARTICULOS ALIAS, EQUIVALENCIAS, DOCUMENTOS y APRENDIZAJE HISTORIAL.
- ITEMS suma «Unidad interna» y «Admite decimales»; INGRESOS suma «Documento de origen (JSON)»; CONFIGURACIÓN suma cuit_empresa.
- Las cantidades con decimales se exportan e importan. Todo viaja también con el trabajo compartido. Los Excel anteriores se siguen importando.

**Correcciones**
- Fechas inválidas (30 de febrero, mes 13) se aceptaban en lotes, calendario y compras anticipadas: ahora se rechazan.
- En la barra lateral, el botón Escanear tapaba la etiqueta del Panel.
- Lotes con stock negativo: si el stock registrado estaba en negativo, lo que entraba con lote quedaba completo en el lote y los lotes sumaban más que el stock. Ahora lo que entra primero cubre el faltante y solo el resto queda en el lote. Se detectó en la prueba de operaciones al azar.
- Calendario de conteos por Excel: una fecha fijada a mano que se quitaba (o que ya se cumplió) no viajaba en el Excel, así que al combinar con otro teléfono la fecha volvía. Ahora la hoja CALENDARIO lleva también las fechas quitadas («Quitada», con su hora) y gana el cambio más reciente, igual que con la carpeta compartida. Se detectó en la prueba de dos teléfonos.
- Un retiro o un ingreso registrado en el mismo milisegundo que un conteo (posible en registros automáticos, no a mano) quedaba como anterior al conteo y no se descontaba. Ahora cada conteo, ingreso y retiro tiene su propia hora, siempre en orden.
- Asistente: un artículo que según el consumo ya se habría agotado mostraba «se agota en ~0 días» con una fecha pasada. Ahora dice «ya podría estar agotado (contalo)», igual que la pantalla de indicadores.
- Si hoy es domingo, el calendario de conteos igual muestra el día de hoy (las metas del domingo son opcionales) y después de lunes a sábado.

## 3.3.1 — Todo en el Excel (19/12/2026)

A pedido: el archivo de Excel es la memoria completa de la app.
- **Cuentas de administrador en el Excel.** Nueva hoja ADMINISTRADORES con cada cuenta: nombre, fechas, último ingreso, cuentas eliminadas y la huella de la contraseña (PBKDF2-HMAC-SHA256 con sal e iteraciones). La contraseña en sí nunca se escribe. Al restaurar o combinar la copia, otro teléfono recupera las cuentas y cada administrador entra con su misma contraseña. Una cuenta eliminada sigue eliminada y la clave de fábrica deja de valer. Las filas alteradas (sal o huella inválidas, iteraciones de menos) se rechazan con un aviso.
- **Todas las preferencias** (CONFIGURACIÓN → preferencias_json): tema, tamaño de letra, metas, vista, voz, lector en vivo, avisos, animaciones, tipos y máximo de alertas, anticipación de vencimientos, moneda, sonido y modo depósito.
- **Historial del valor del dólar** (nueva hoja HISTORIAL DÓLAR) y, en CONFIGURACIÓN, las alertas ya enviadas (el teléfono restaurado no las repite), las sugerencias «adelantar compras» ignoradas y el recordatorio de copia del mes.
- No viajan en el archivo solo las cosas propias de cada teléfono: la conexión de la carpeta compartida, el permiso de notificaciones y con qué modo arranca la app.
- El mismo valor del dólar ya no se repite en el historial al restaurar una copia.

**Excel (formato 12).** Las hojas y columnas anteriores siguen iguales; se siguen importando los formatos 1 a 11.

**Atención:** como ahora la copia lleva las huellas de las contraseñas, conviene guardarla como archivo confidencial. Con una huella no se puede leer la contraseña, pero una contraseña corta se podría adivinar probando.

## 3.3.0 — Avisos y control (19/12/2026)

**Nuevas funciones**
- **Lotes y vencimientos (2.15).** Se activan por ítem con la opción «Controla lotes y vencimientos» del formulario. Al registrar «Llegó mercadería» la app pide número de lote y vencimiento (vacío si no vence). También los pide cuando un conteo detecta mercadería sin registrar. Cada ingreso es un lote aparte; los lotes no se mezclan.
  - Los retiros salen del lote que vence primero (FEFO). Si un conteo da menos que la suma de los lotes, la diferencia sale de los que vencen primero. Si da más, el excedente queda «sin lote identificado».
  - La ficha del ítem muestra los lotes con cantidad, ingreso y vencimiento, y marca los vencidos y los próximos a vencer.
  - El administrador puede corregir un lote (número, cantidad, vencimiento) o eliminarlo. La corrección queda registrada con su autor y no cambia el stock contado.
  - El aviso llega con la anticipación configurada (30 días por defecto; Notificaciones → Configurar).
  - Los lotes no se guardan: se calculan siempre desde los ingresos, retiros, conteos y correcciones. Por eso quedan iguales en todos los teléfonos y en el Excel, y deshacer o corregir un ingreso o un retiro corrige solo sus lotes.
- **Una notificación por artículo (2.7).** Cada 1 h 30 (7:00, 8:30, 10:00, 11:30 y 13:00, de lunes a sábado), cada artículo activo con un problema recibe su propia notificación, en el formato «ALERTA: Contar cantidad — [Artículo] — [Motivo]».
  - Motivos, de más a menos urgente: stock negativo, riesgo de quiebre, lote vencido o por vencer, control vencido, stock estimado bajo el punto de pedido, diferencia entre inventario y conteo, anomalía de consumo y conteo programado para hoy.
  - Una alerta no se repite mientras el problema siga igual. Si se resuelve y vuelve a aparecer, se avisa de nuevo.
  - Hay un máximo por horario (12 por defecto). Las alertas que no entran salen en los horarios siguientes, primero las más urgentes.
  - Los avisos generales (metas, pedidos, copias) siguen en su resumen, pero ya no agrupan artículos.
  - Con la app instalada y cerrada, el service worker también avisa por artículo. Esas alertas se suman al historial al abrir la app y la app no las repite.
- **Centro de notificaciones (2.19).** Más → Notificaciones, con tres pestañas:
  - **Ahora:** artículos para contar con su motivo, más los avisos generales.
  - **Historial:** fecha y hora, artículo, tipo, motivo, prioridad y si se leyó. Se puede buscar, filtrar por tipo o por leídas, marcar como leída, eliminar, marcar todas y eliminar las leídas. El mismo evento no se registra dos veces.
  - **Configurar:** tipos de alerta activos, máximo por horario, anticipación de vencimientos y horarios.
- **Calendario de conteos (2.20).** Más → Calendario de conteos. Planifica los próximos 14 días hábiles (sin domingos; el sábado es opcional, como las metas) con la capacidad diaria igual a la cantidad de metas.
  - Prioridad: riesgo de quiebre, pedido sin detectar, dato a confirmar, control vencido, imprescindibles (P1), alta rotación, confiabilidad baja, diferencia en el último conteo y tiempo sin contar. Cada ítem muestra por qué está ese día.
  - El administrador puede mover un conteo a otra fecha o programar cualquier ítem. Lo fijado para hoy entra a las metas del día y genera la alerta «Conteo programado para hoy». Lo fijado para otro día sale de las metas pendientes de hoy.
  - La fecha fija se cumple al contar el ítem ese día o después.

**Excel (formato 11)**: INGRESOS suma el lote de cada ingreso; ITEMS suma «Controla lotes y vencimientos» y «Lotes: correcciones (JSON)»; nuevas hojas LOTES (informativa, calculada), CALENDARIO (las fechas fijadas a mano se vuelven a importar) y NOTIFICACIONES (historial). Con el trabajo compartido también viajan las fechas fijadas. El historial de notificaciones es de cada teléfono y solo vuelve al restaurar una copia.

**Correcciones**
- **P.P. 0 con stock negativo (error de la 3.1–3.2, encontrado con la prueba de invariantes).** Un ítem con P.P. 0 («pedir cuando se agota») en déficit pedía solo el mínimo (lote o 1) y seguía en negativo después de recibir. Ahora pide también lo que falta: con lote 4 y stock −13 pide 17 y queda en 4.
- La sincronización solo tomaba la clave de una copia de la 3.0 cuando no llegaba la configuración de alta rotación. Ahora se evalúan por separado.

## 3.2.0 — Analítica (19/12/2026)

**Nuevas funciones**
- **Analítica (2.13)**, en Más → Analítica y en la ficha de cada ítem:
  - **Predicción** del consumo de los próximos 30 días con la tendencia que mide la app, su rango (~80 %), la tendencia mensual, los días y tramos usados y el nivel de confianza.
  - **Consumos anormales**: el último tramo entre conteos frente al promedio de los anteriores. Alto si llega al 200 % o más, bajo si queda en el 50 % o menos, con el porcentaje y el porqué.
  - **Confiabilidad del inventario** por ítem, por grupo y del almacén (0–100). Mide cuántos conteos difieren de lo esperado y cuánto, con más peso a lo reciente.
  - **Fecha estimada de quiebre**: considera stock, consumo con tendencia, pedidos en camino y plazo del proveedor. Un pedido atrasado no se cuenta.
  - **Estacionalidad**: consumo de cada mes frente al promedio. Hace falta un año completo de conteos; con un solo año se informa como «posible».
  - Los ítems desactivados quedan fuera.
- **Presupuesto por grupo y gráficos circulares (2.4).** El presupuesto mensual se puede cargar por grupo; el total es la suma. En Indicadores y en el Panel hay dos gráficos circulares, presupuesto asignado y gastos del mes por grupo, con transición entre ambos. La leyenda muestra nombre, monto y %. Cada grupo conserva su color y se indica qué grupos no tienen datos. Desde esta versión el gasto se calcula al precio del momento del pedido.
- **Panel ejecutivo (2.18).** Suma stock crítico, alta rotación y medidores de presupuesto usado, cumplimiento de pedidos (90 días) y confiabilidad del inventario. Incluye el gasto de los últimos 6 meses con la línea del presupuesto y los gráficos circulares. Hay una opción para apagar las animaciones (Apariencia). No se usaron gráficos 3D: en el teléfono restan legibilidad y no agregan información.
- **Objetivos y rendimiento (2.22).** Más → Objetivos. Cada objetivo tiene nombre, descripción, indicador, valor objetivo y fecha límite, y muestra actual, partida, % de cumplimiento, la fórmula y su evolución diaria. Indicadores disponibles: ítems en quiebre, confiabilidad, cumplimiento de pedidos, conteos con diferencia, imprescindibles al día, ítems al día y presupuesto usado.
- **Simulador de abastecimiento (2.14).** Más → Simulador. Elegís ítems por pedir, un proveedor o un grupo, y armás hasta 3 escenarios con cantidades, % de consumo, demora, fecha de entrega y horizonte. Para cada uno ves stock mínimo, fecha y días sin stock, cobertura final y costo, todo comparado. No modifica ningún dato; «Aplicar este escenario» pide confirmación y solo pasa cantidades a «Realizar pedidos».
- **«Podrías aprovechar y adelantar compras de:» (2.16).** En Pedidos, al elegir un proveedor aparecen tarjetas de los ítems del mismo proveedor que llegan al punto de pedido en los próximos 30 días. Muestran stock, cantidad recomendada (con lote y múltiplo), cobertura, lo que hay en camino, impacto en dinero y si entra en el presupuesto. Se aceptan como compra anticipada o se ignoran por 14 días; nunca se piden solas.

**Excel (formato 10)**: GRUPOS suma el presupuesto mensual y lo gastado; PEDIDOS suma el precio y el grupo del momento del pedido; nueva hoja OBJETIVOS. Con el trabajo compartido también viajan el presupuesto y los objetivos.

## 3.1.0 — Núcleo (19/12/2026)
Base: GSA 3.0.2 (la 3.0.1 del usuario + todos los emojis para los grupos). No se quitó ninguna función.

**Nuevas funciones**
- **Varios administradores (2.1).** Cada administrador tiene su cuenta y su contraseña; la contraseña identifica la cuenta, sin nombre de usuario. Se administran en Opciones → Administradores (crear, editar, eliminar), solo con un administrador ingresado. Contraseñas guardadas como huella PBKDF2-HMAC-SHA256 con sal aleatoria de 16 bytes y 150.000 iteraciones. La clave propia de la 3.0 pasa a ser «Administrador principal» y se convierte a PBKDF2 en el primer ingreso. Las huellas ya no se exportan al Excel. Con trabajo compartido, las cuentas viajan a los otros teléfonos de la carpeta. Cada movimiento de pedidos guarda qué administrador lo hizo.
- **Cobertura por artículo (2.3).** Cada ítem hereda los días de stock de su grupo y el administrador puede cargarle unos propios (formulario del ítem). La pantalla indica «Propia del ítem» o «Del grupo». Si cambia la cobertura del grupo, todos sus ítems pasan a la nueva (también los personalizados); después se pueden volver a personalizar. La reserva (%) sigue siendo la del grupo.
- **«No pedir» con vuelta automática (2.9).** Se guarda el stock, la fecha y hora y el estado de la decisión. El ítem vuelve una sola vez a «Realizar pedidos» si un conteo posterior da menos que ese stock o si pasa una semana completa, con la explicación en la tarjeta. Si en ese momento ya no está en el punto de pedido, la decisión se cierra sin volver.
- **Compras anticipadas (2.11).** Desde el menú del ítem (mantener presionado) o desde Pedidos → «Compra anticipada»: cantidad, nota y fecha prevista de uso; editar o cancelar. Respetan lote mínimo y múltiplo, aparecen en el pedido del proveedor y suman al presupuesto; no cambian el consumo ni el punto de pedido.
- **Stock negativo sin correcciones (2.12).** Si se retira más de lo que había según los registros, el stock queda negativo (déficit) hasta que entra mercadería o se cuenta. El consumo estimado puede llevarlo a 0 pero no inventa un déficit. El déficit se ve en la ficha, los pedidos, la valorización (se valoriza en 0) y suma a la cantidad a pedir.
- **Alta rotación (2.2).** Marca ↻ «Alta rotación» (azul, distinta de la ★ de imprescindibles). Período y umbral configurables en Opciones → Alta rotación (por defecto 90 y 30 días). Se recalcula sola con cada movimiento.

**Correcciones de errores que ya tenía la 3.0.1** (encontrados con la prueba de convergencia por Excel)
- La fecha del precio cargado se perdía al pasar por el Excel y dos teléfonos quedaban distintos. Nueva columna «Precio cargado el (ISO)».
- Un valor en pesos cargado con el campo de la 2.6 se convertía a precio en distinto momento en cada teléfono. Ahora se guarda directamente como precio.

**Excel (formato 9)**: ITEMS suma «Cobertura propia (días)», «Cobertura usada», «Origen de la cobertura», ««No pedir»: decisión (JSON)», «Pedir: detalle (JSON)», «Alta rotación», «Días que dura el stock promedio», «Stock registrado (puede ser negativo)» y «Precio cargado el (ISO)»; PEDIDOS suma «Hecho por (administrador)»; CONFIGURACIÓN suma la alta rotación. Se siguen importando los formatos 1 a 8 (2.x y 3.0).
