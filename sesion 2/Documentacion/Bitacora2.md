# Bitacora - Motor Patitas

## Alcance y estado revisado

Esta bitacora reúne el diseño, los diagramas y el análisis de complejidad solicitados para los MiniRetos 1 a 4. También distingue esos requisitos del estado que se pudo comprobar en el proyecto actual para no presentar como implementado algo que todavía no está en los archivos.

El proyecto revisado está en `sesion 2/Patitas-clinica-analitica/`. Sus archivos actuales principales son `Models_Interlance.js`, `controlador.js` y `ReportePatitas.js`. El código usa módulos ES (`import`/`export`) y los nombres `PlankNode`, `Link_vagons` y `Paciente_veterinario`; no es todavía la estructura `src/Nodo.js`, `src/ListaEnlazada.js`, `pruebas/` ni el uso CommonJS (`require`/`module.exports`) descritos literalmente en los enunciados.

Las verificaciones de consola realizadas fueron:

- `node --check` sobre `Models_Interlance.js`, `controlador.js` y `ReportePatitas.js`: sintaxis correcta.
- Prueba aislada con `node --input-type=module` sobre la lista actual: inserción al inicio y al final, inserción después de la cola, búsqueda, eliminación exacta y eliminación repetida hasta vaciarla. Se verificaron `Alpha`, `Omega`, `Dimension` y el estado vacío; terminó con `Linked-list smoke tests passed`.
- La prueba fue temporal y no creó ni modificó archivos de código. No sustituye a los archivos de pruebas automatizadas pedidos por los retos.

## MiniReto 1 - Nodo y enlaces manuales

### Modelo conceptual

Un nodo contiene el dato de una atención y una referencia al nodo siguiente. El último nodo apunta a `null`.

```text
cabeza
  |
  v
[02/02 | Vacunacion | Dra. Rios | $85.000]
  |
  v
[15/03 | Control de peso | Dr. Gomez | $40.000]
  |
  v
[20/05 | Limpieza dental | Dra. Rios | $150.000]
  |
  v
 null
```

Las tres atenciones corresponden a Lola, gata de 4 anos. El recorrido empieza en `cabeza`, procesa el dato del nodo actual y avanza mediante `siguiente` hasta que el nodo actual sea `null`. El total esperado es:

```text
$85.000 + $40.000 + $150.000 = $275.000
```

### Enlace perdido

Si se asigna `null` al enlace del primer nodo:

```text
cabeza
  |
  v
[Vacunacion] -> null

[Control de peso] -> [Limpieza dental] -> null
```

El recorrido desde `cabeza` solo alcanza la vacunacion. Los otros nodos pueden seguir existiendo si hay otras referencias a ellos, pero dejaron de ser alcanzables desde la cabeza y ya no aparecen en ese recorrido. Una lista enlazada depende de que cada referencia `siguiente` mantenga conectado el camino.

### Correspondencia con el codigo actual

El rol de nodo lo cumple actualmente `PlankNode`, con `ShrodingerBox` para el dato y `Proximo` para el enlace; el dato clinico lo representa `Paciente_veterinario`. No se verifico una prueba manual de Lola con esas tres atenciones ni existe actualmente `src/Nodo.js` y `pruebas/nodos.js`.

## MiniReto 2 - Lista enlazada con cabeza y cola

En los diagramas, `H` es la cabeza, `T` la cola y `N` el nodo nuevo. Cada nodo finaliza con `siguiente = null`.

### Insercion al final

```text
Lista vacia:
H = null, T = null
agregarAlFinal(N)
H,T -> [N] -> null

Un nodo:
H,T -> [A] -> null
agregarAlFinal(B)
H -> [A] -> [B] -> null
                 T

Varios nodos:
H -> [A] -> [B] -> null
                 T
agregarAlFinal(C)
H -> [A] -> [B] -> [C] -> null
                          T
```

Con cabeza y cola, agregar al final enlaza `T.siguiente` al nodo nuevo y mueve `T`. En una lista vacia, cabeza y cola pasan a apuntar al mismo nodo.

### Insercion al inicio

```text
Lista vacia:
H = null, T = null
agregarAlInicio(N)
H,T -> [N] -> null

Un nodo:
H,T -> [A] -> null
agregarAlInicio(B)
H -> [B] -> [A] -> null
                 T

Varios nodos:
H -> [A] -> [B] -> null
                 T
agregarAlInicio(N)
H -> [N] -> [A] -> [B] -> null
                          T
```

Agregar al inicio enlaza el nuevo nodo con la cabeza anterior y mueve `H`. Si la lista estaba vacia, tambien se actualiza `T`.

### Complejidades

| Operacion | Complejidad | Motivo |
|---|---:|---|
| Agregar al final con cola | O(1) | Se enlaza usando directamente la referencia a la cola. |
| Agregar al inicio | O(1) | Solo se actualizan el nodo nuevo y la cabeza. |
| Recorrer | O(n) | Se visita cada nodo una vez. |
| Convertir a arreglo | O(n) | Se recorre y copia cada dato. |
| Comprobar si esta vacia | O(1) | Se consulta la referencia a la cabeza. |
| Obtener tamanio con contador | O(1) | Se lee el contador mantenido en cada insercion/eliminacion. |

### Correspondencia y prueba

En el codigo actual, `NewNodoStart` y `NewNodoEnd` implementan las inserciones; `Alpha`, `Omega` y `Dimension` cumplen los roles de cabeza, cola y tamanio. La prueba aislada verifico la lista vacia, el primer nodo, agregar al final y la consistencia de las referencias. No hay un archivo `pruebas/lista.js` con los seis casos formales exigidos.

## MiniReto 3 - Busqueda, insercion intermedia y eliminacion

### Diagramas de eliminacion

Eliminar la cabeza:

```text
Antes:   H -> [A] -> [B] -> [C] -> null
Despues: H --------> [B] -> [C] -> null
```

Eliminar un nodo intermedio:

```text
Antes:   H -> [A] -> [B] -> [C] -> null
Despues: H -> [A] --------> [C] -> null
```

Eliminar la cola:

```text
Antes:   H -> [A] -> [B] -> [C] -> null   T = [C]
Despues: H -> [A] -> [B] -> null          T = [B]
```

En una lista simplemente enlazada, eliminar la cola requiere recorrer desde la cabeza para encontrar el nodo anterior a la cola. Tener una referencia a la cola identifica el ultimo nodo, pero no permite retroceder al anterior; por eso esta eliminacion es O(n).

### Complejidades

| Operacion | Complejidad | Motivo |
|---|---:|---|
| Buscar por condicion | O(n) | En el peor caso se revisan todos los nodos. |
| Insertar despues de un nodo ya localizado | O(1) | Solo se cambian enlaces; la busqueda del nodo hace que el metodo completo sea O(n). |
| Eliminar cabeza | O(1) | Se mueve la cabeza al nodo siguiente. |
| Eliminar un nodo intermedio | O(n) | Se busca su anterior; el cambio de enlace es O(1). |
| Eliminar cola en lista simplemente enlazada | O(n) | Hay que localizar el nodo anterior para actualizar cola y su enlace. |

Los metodos actuales se llaman `BusquedaNodo`, `NewNodoBetwen`, `EliminarNodoCondRept` y `EliminarNodoCondUnica`. Las eliminaciones mantienen `Alpha`, `Omega` y `Dimension`; `EliminarNodoCondRept` elimina una coincidencia por llamada para que el controlador pueda repetirla. La prueba aislada verifico una busqueda, la eliminacion de una coincidencia y la eliminacion repetida hasta dejar la lista vacia. Los archivos de pruebas automatizadas con todos los casos borde del enunciado siguen pendientes.

## MiniReto 4 - Registro clinico e informes

### Diseno solicitado

El registro debe asociar cada mascota con su propia lista de atenciones:

```text
RegistroClinico
  |
  +-- "Lola" -> ListaEnlazada: vacunacion -> control de peso -> limpieza dental
  +-- "Toby" -> ListaEnlazada: atenciones de Toby
  +-- "Mia"  -> ListaEnlazada: atenciones de Mia
```

Por cada mascota, el reporte recorre su historial para presentar las atenciones en orden cronologico, el numero de atenciones y la suma de costos. La ultima vacunacion se localiza buscando por condicion, no accediendo por indice. Los totales de aceptacion indicados en el reto son Lola: $275.000, Toby: $265.000 y Mia: $280.000.

### Comparacion de complejidad

| Operacion | Lista enlazada | Arreglo |
|---|---:|---:|
| Agregar al final | O(1) con referencia a cola | O(1) amortizado |
| Agregar al inicio | O(1) | O(n), por desplazamiento |
| Acceder a la atencion k | O(n) | O(1) |
| Buscar por condicion | O(n) | O(n) |
| Eliminar la primera | O(1) | O(n), por desplazamiento |

### Estado observado en el proyecto actual

El codigo actual tiene un `Historial` global tipo `Map` y una instancia compartida de `Link_vagons`; no se comprobo una clase `RegistroClinico` que mantenga una lista separada por mascota. `ReporteMrd` agrupa los valores del mapa por nombre y calcula conteo y monto, pero no se verifico que obtenga la ultima vacunacion mediante busqueda ni que los datos actuales produzcan los tres totales de aceptacion. El reporte que se ejecuta en este proyecto trabaja con los registros que existan en `Historial`.

## MiniReto 5 - La cola

### Traza de Lola, Toby y Mia

En `Linked_Cola`, `Genesis` representa el frente y `Apocalipto` el final. En los dibujos, cada flecha es el enlace `Proximo`; el final siempre apunta a `null`.

**Estado inicial**

```text
frente / Genesis --> null
final  / Apocalipto --> null
```

**Paso 1: encolar Lola**

```text
frente / Genesis
       |
       v
   [Lola | null]
       ^
       |
final / Apocalipto
```

`Genesis` y `Apocalipto` cambian de `null` al nuevo nodo Lola.

**Paso 2: encolar Toby**

```text
frente / Genesis
       |
       v
   [Lola] --> [Toby | null]
                       ^
                       |
                final / Apocalipto
```

`Genesis` no cambia. `Apocalipto` cambia de Lola a Toby, y `Lola.Proximo` apunta a Toby.

**Paso 3: encolar Mia**

```text
frente / Genesis
       |
       v
   [Lola] --> [Toby] --> [Mia | null]
                                  ^
                                  |
                           final / Apocalipto
```

`Genesis` no cambia. `Apocalipto` cambia de Toby a Mia, y `Toby.Proximo` apunta a Mia.

**Paso 4: desencolar una vez**

```text
Desencolar() devuelve Lola

frente / Genesis
       |
       v
   [Toby] --> [Mia | null]
                       ^
                       |
                final / Apocalipto
```

`Genesis` cambia de Lola a Toby. `Apocalipto` sigue apuntando a Mia. Como la cola no queda vacia, el final no cambia.

### Medicion con 100.000 turnos

Se prepararon de antemano 100.000 objetos `PacienteVetCola`; no se incluyo la creacion de esos turnos en los tiempos. Para medir desencolar, se prepararon antes del cronometro una cola y un arreglo con las mismas referencias. Cada fila es una repeticion independiente. Se solicito recoleccion de memoria antes de iniciar cada cronometro, fuera del tiempo medido. Los tiempos estan en milisegundos (ms), medidos con `process.hrtime.bigint()` en Node.js v22.18.0. No se imprimieron datos durante el cronometraje.

| Repeticion | Encolar cola enlazada (ms) | Desencolar cola enlazada (ms) | `push` arreglo (ms) | `shift` arreglo (ms) |
|---:|---:|---:|---:|---:|
| 1 | 13.441 | 5.458 | 9.810 | 9170.350 |
| 2 | 36.651 | 8.346 | 10.999 | 8288.640 |
| 3 | 37.380 | 7.688 | 14.430 | 8409.942 |
| 4 | 29.884 | 10.949 | 12.501 | 8390.660 |
| 5 | 33.520 | 7.982 | 14.419 | 8320.922 |
| Mediana | 33.520 | 7.982 | 12.501 | 8390.660 |

Los tiempos tienen variacion entre repeticiones, por lo que la mediana es mas representativa que una sola ejecucion. Para estos datos, `shift()` tardo una mediana de 8390.660 ms, frente a 7.982 ms para `Desencolar()` en la cola enlazada.

### Por que cambia el tiempo

`Array.shift()` quita el elemento de indice cero y debe reorganizar los indices de los elementos que quedan; el trabajo crece con la cantidad de elementos, O(n). En `Linked_Cola`, `Desencolar()` guarda el dato de `Genesis`, mueve `Genesis` a `Genesis.Proximo` y actualiza el contador; no recorre ni mueve los demas nodos, por eso es O(1). Encolar con arreglo usa `push()` y es O(1) amortizado; en la cola enlazada se crea un nodo y se conecta desde `Apocalipto`, tambien O(1).

### Complejidad de las operaciones

| Operacion | `Linked_Cola` | Arreglo con `push` / `shift` | Justificacion |
|---|---:|---:|---|
| Encolar | O(1) | `push`: O(1) amortizado | La cola enlaza desde `Apocalipto`; el arreglo agrega al final, aunque ocasionalmente puede crecer su capacidad. |
| Desencolar | O(1) | `shift`: O(n) | La cola mueve `Genesis`; el arreglo debe desplazar/reindexar los elementos restantes. |
| Ver frente | O(1) | `arreglo[0]`: O(1) | Se accede a una referencia o indice conocido. |
| Esta vacia | O(1) | `length === 0`: O(1) | Se consulta `Genesis` o la propiedad `length`. |
| Obtener tamano | O(1) | `length`: O(1) | La cola lee `Jaula`, que se mantiene al insertar/eliminar; el arreglo lee su propiedad `length`. |

## MiniReto 6 - La recepcion

### Reglas usadas en el calculo manual

- El consultorio abre a las 08:00 y cada atencion dura 10 minutos, como en `SimularCola`.
- Solo se agrega a una cola a quien ya llego.
- Se atiende primero la cola urgente; dentro de cada prioridad se conserva FIFO.
- Si una llegada ocurre exactamente cuando termina una atencion, se registra esa llegada antes de llamar al siguiente paciente. El programa registra llegadas con hora menor o igual al instante de liberacion.
- Si no hay pacientes esperando, el consultorio espera a la proxima llegada.

La tabla manual de abajo se preparo antes de ejecutar la comparacion determinista. La funcion `SimularCola` ya existia en el proyecto, por lo que no se puede afirmar que este calculo se hizo antes de programar; esa parte del orden de trabajo solicitado no se cumple retroactivamente.

### Calculo manual

Turnos de prueba, entregados en este orden:

| Mascota | Prioridad | Llegada |
|---|---|---:|
| Lola | Urgente | 08:00 |
| Toby | Generico | 08:10 |
| Mia | Urgente | 08:05 |
| Rex | Generico | 08:12 |
| Kira | Urgente | 08:15 |

| Consultorio libre / evento | Esperan en urgencias | Esperan en generales | A quien se llama | Inicio | Fin |
|---|---|---|---|---:|---:|
| 08:00; llega Lola | Lola | - | Lola | 08:00 | 08:10 |
| 08:10; termina Lola y Toby llega exactamente ahora | Mia | Toby | Mia | 08:10 | 08:20 |
| 08:20; termina Mia | Kira | Toby, Rex | Kira | 08:20 | 08:30 |
| 08:30; termina Kira | - | Toby, Rex | Toby | 08:30 | 08:40 |
| 08:40; termina Toby | - | Rex | Rex | 08:40 | 08:50 |

Mia llega a las 08:05 durante la consulta de Lola. Rex y Kira tambien llegan mientras hay atencion. Por eso no pueden adelantarse a Lola, pero si esperan en sus respectivas colas para la siguiente liberacion.

### Comparacion con el programa

| Mascota | Resultado manual: llegada | Resultado manual: inicio | Espera manual | Resultado del programa: inicio | Espera del programa |
|---|---:|---:|---:|---:|---:|
| Lola | 08:00 | 08:00 | 0 min | 08:00 | 0 min |
| Mia | 08:05 | 08:10 | 5 min | 08:10 | 5 min |
| Kira | 08:15 | 08:20 | 5 min | 08:20 | 5 min |
| Toby | 08:10 | 08:30 | 20 min | 08:30 | 20 min |
| Rex | 08:12 | 08:40 | 28 min | 08:40 | 28 min |

La salida determinista de `SimularCola(turnos)` coincide con el calculo manual. No se observo sintoma de error, por lo que no se plantea una hipotesis ni una correccion. Promedios: urgencias = (0 + 5 + 5) / 3 = **3.33 minutos**; generales = (20 + 28) / 2 = **24 minutos**.

## MiniReto 7 - La pila y el editor

### Decision de implementacion

Se eligio una pila enlazada con nodos, igual que la cola enlazada del proyecto. `Apilar` crea un nodo encima de `Tope`; `Desapilar` mueve `Tope` al siguiente nodo. Ambas operaciones son O(1), no requieren desplazar los demas elementos y la estructura crece segun se necesite. Un arreglo con `push`/`pop` tambien seria sencillo y O(1) amortizado, pero los nodos mantienen consistencia con las estructuras enlazadas ya implementadas y muestran directamente el enlace entre elementos. El costo de esa consistencia es una referencia y una asignacion de nodo adicionales por elemento.

### Traza de deshacer y rehacer

En las dos columnas de historial, el tope esta a la izquierda. `Agregar A` significa la accion que inserto A; `Eliminar A` es la accion que retiro A. En la columna final, la pila de pacientes tambien se muestra de tope a fondo.

| Paso | Pila de deshacer (tope primero) | Pila de rehacer (tope primero) | Estado de la pila de pacientes / resultado |
|---|---|---|---|
| 1. Agregar A | Agregar A | - | A |
| 2. Agregar B | Agregar B, Agregar A | - | B, A |
| 3. Eliminar A | Eliminar A, Agregar B, Agregar A | - | B |
| 4. Deshacer | Agregar B, Agregar A | Eliminar A | B, A |
| 5. Deshacer | Agregar A | Agregar B, Eliminar A | A |
| 6. Rehacer | Agregar B, Agregar A | Eliminar A | B, A |
| 7. Agregar C | Agregar C, Agregar B, Agregar A | - | C, B, A. La nueva accion limpia la pila de rehacer. |
| 8. Rehacer | Agregar C, Agregar B, Agregar A | - | Sin cambios: `Rehacer()` devuelve `false` porque no hay acciones para rehacer. |

La traza se verifico ejecutando las ocho operaciones con la pila y el historial del controlador. En particular, despues de deshacer dos veces, la accion que se rehace es `Agregar B`; agregar C crea una nueva rama y elimina la posibilidad de rehacer acciones anteriores.

## MiniReto 8 - Integracion

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
|---|---|---|---|
| `PlankNode` (nodo) | Enlace secuencial al siguiente | Guarda un dato y la referencia `Proximo`; es el bloque de la lista, la cola y la pila. | Crear nodo y leer/escribir sus campos: O(1). |
| `Link_vagons` (lista enlazada) | Secuencial | Conserva registros clinicos en `Alpha` y `Omega`. | Insertar al inicio/final: O(1) con las referencias actuales; buscar o recorrer: O(n); eliminar segun condicion: O(n) en general. |
| `Linked_Cola` | FIFO | Almacena turnos, con `Genesis` como frente y `Apocalipto` como final. | Encolar, desencolar, ver frente, revisar vacia y tamano: O(1); buscar o listar: O(n). |
| `PilaEnlazada` | LIFO | Almacena pacientes generados y las acciones de historial. | Apilar, desapilar, ver tope, revisar vacia y tamano: O(1); listar: O(n). |
| `HistorialDeshacerRehacer` | LIFO en dos pilas | Mueve acciones entre `PilaDeshacer` y `PilaRehacer`; una nueva accion limpia rehacer. | Deshacer/rehacer: O(1) mas el costo de ejecutar el callback. Registrar una accion cuesta O(r) si hay que vaciar r acciones de rehacer. Deshacer un lote generado cuesta O(k), donde k es el tamano del lote. |
| `RecepcionClinica` | Dos colas FIFO con prioridad | Mantiene una cola urgente y otra general; siempre llama primero desde urgencias. | Registrar llegada y llamar al siguiente: O(1), sin contar la simulacion completa. |
| `SimularCola` | Recorrido cronologico y despacho por prioridad | Registra llegadas, simula atenciones de 10 minutos y calcula esperas. | Ordenar n llegadas: O(n log n); recorrer llegadas y despachos: O(n); calcular promedios: O(n). Total dominado por O(n log n). |
| Arreglo usado como cola de referencia | FIFO con `push`/`shift` | Se usa solo como comparacion de rendimiento del MiniReto 5. | `push`: O(1) amortizado; `shift`: O(n); frente, vacia y `length`: O(1). |

## MiniReto 9 - Recursion sobre el catalogo

### Diseno escrito antes de programar

El catalogo ya vive en `Models_Interlance.js`. Para respetar la estructura actual del proyecto y la instruccion de no crear carpetas, las funciones usaran ese objeto en vez de crear `src/catalogo.js`.

| Funcion | Caso base | Reduccion | Combinacion |
|---|---|---|---|
| `contarServicios(categoria)` | Si la categoria no tiene subcategorias, el resultado es la cantidad de servicios locales. | Resolver recursivamente cada subcategoria directa. | Sumar los servicios locales y los resultados de todas las subcategorias. |
| `listarCatalogo(categoria, nivel)` | Si no hay subcategorias, se imprimen la categoria y sus servicios, y termina esa rama. | Llamar a la misma funcion para cada subcategoria con `nivel + 1`. | Imprimir el nombre y servicios de la categoria actual con su sangria, seguido del contenido recursivo de sus subcategorias. Cada servicio muestra su precio. |
| `profundidad(categoria)` | Una categoria sin subcategorias tiene profundidad 1. | Calcular la profundidad de cada subcategoria. | Sumar 1 al maximo de las profundidades hijas; si no hay hijas, el maximo se toma como 0. Se cuentan niveles de categorias, no servicios. |

Esta formulacion permite que las tres funciones recorran subcategorias arbitrariamente profundas: al agregar una nueva rama al objeto, los recorridos no requieren nuevos `if` por nombre de categoria.

### Cambio de catalogo y verificacion

Se agrego `Especializada` al catalogo, con la subcategoria `Oftalmologia` y el servicio `Valoracion oftalmologica` a **$56.000**. El servicio tambien se agrego al mapa `Servicios`, de modo que el catalogo y las demas funciones que consultan ese mapa comparten el mismo registro. Para respetar la estructura existente, el catalogo continua en `Models_Interlance.js`; no se creo la carpeta `src`.

| Comprobacion | Resultado |
|---|---:|
| `contarServicios("Cirugías")` | 3 |
| `profundidad("Cirugías")` | 2 niveles |
| Servicios de `Especializada` y sus subcategorias | 1 |
| `profundidad("Especializada")` | 2 niveles |
| Servicios de todo el catalogo | 8 |
| Profundidad del catalogo desde `Patitas` | 4 niveles |

`listarCatalogo` imprime las categorias con dos espacios adicionales por nivel y los servicios con su precio. La rama nueva aparece con el servicio y el precio indicado. Tambien se probaron las funciones con una categoria temporal de tres niveles para comprobar que la recursion no depende de la profundidad actual del catalogo.

### Traza de llamadas de `contarServicios` en Cirugias

`Cirugías` contiene dos servicios directamente; su subcategoria `Seguimiento` contiene uno y no tiene mas subcategorias.

| Marco de llamada | Servicios locales | Subcategorias que se recorren | Retorno |
|---|---:|---|---:|
| `contarServicios(Cirugías)` | 2 | Llama a `contarServicios(Seguimiento)` | Espera el resultado hijo |
| `contarServicios(Seguimiento)` | 1 | Ninguna; caso base | 1 |
| Regreso a `contarServicios(Cirugías)` | 2 | Recibe 1 de `Seguimiento` | 2 + 1 = **3** |

La entrada de menu permite ejecutar `contarServicios` y `profundidad` escogiendo una categoria de la estructura; `listarCatalogo` imprime el arbol completo. Las pruebas de escritorio y de ejecucion confirmaron el conteo, la profundidad, el precio y el recorrido de la nueva rama.

## MiniReto 10 - Busqueda, rutas, paquetes y rangos

### Busqueda y ruta del servicio

Las pruebas se hicieron desde el nodo raiz `Patitas`, para comprobar que la busqueda recorre todas las categorias. La busqueda devuelve el mismo objeto del catalogo y se detiene al encontrar la primera coincidencia; si no hay coincidencia devuelve `null`.

| Caso | Resultado de `buscarServicio` | Resultado de `rutaDeServicio` |
|---|---|---|
| Servicio de primer nivel: `Vacunación anual` | Objeto de servicio encontrado | `["Patitas", "Prevención", "Vacunación anual"]` |
| Servicio mas profundo: `Radiografía de pata` | Objeto de servicio encontrado | `["Patitas", "Consultas", "Traumatología", "Imágenes", "Radiografía de pata"]` |
| Nombre inexistente | `null` | `null` |

La ruta termina en el servicio porque el modelo de servicios solo contiene `Nombre` y `Precio`; no relaciona servicios con especies o mascotas. Por esa razon no se agrega `Gata` a la ruta del ejemplo: esa relacion no existe en el catalogo actual.

En la ejecucion interactiva, `prompt-sync` puede entregar un caracter de reemplazo (`�`) cuando la consola no decodifica bien una vocal acentuada. La comparacion exacta rechazaba entonces `Vacunaci�n anual`, aunque el servicio estuviera en `Prevenci�n`. Para evitar que el usuario tenga que reescribir nombres acentuados, `buscarServicio` y `rutaDeServicio` ahora muestran opciones numeradas con la ruta y el precio de cada servicio de la categoria y sus subcategorias. Las llamadas directas tambien comparan nombres sin distinguir tildes y toleran ese caracter de reemplazo. Se verificaron los nombres exacto, sin tilde y con el caracter de reemplazo; los tres localizan el servicio correcto.

### Precio de paquete con descuento unico

`precioPaquete` utiliza una funcion auxiliar que suma primero los precios sin descuento. Solo despues de terminar el recorrido aplica el 10 % una vez.

| Categoria | Suma antes del descuento | 10 % | Precio final |
|---|---:|---:|---:|
| `Cirugías` | $430.000 | $43.000 | $387.000 |
| `Patitas` | $791.000 | $79.100 | $711.900 |

### Error comun: descontar en cada llamada recursiva

Si cada categoria devuelve su subtotal multiplicado por 0,9, las categorias profundas reciben el descuento varias veces y las categorias mas superficiales reciben menos descuentos. En el catalogo actual, para `Patitas`, la version incorrecta calcula:

```text
Prevencion: 125.000 x 0,9 = 112.500
Imagenes: 120.000 x 0,9 = 108.000
Traumatologia: (60.000 + 108.000) x 0,9 = 151.200
Consultas: 151.200 x 0,9 = 136.080
Cirugias: 430.000 x 0,9 = 387.000
Oftalmologia: 56.000 x 0,9 = 50.400
Especializada: 50.400 x 0,9 = 45.360
Patitas: (112.500 + 136.080 + 387.000 + 45.360) x 0,9 = 612.846
```

El resultado correcto es sumar los servicios una sola vez: $791.000. Luego se aplica un unico descuento de $79.100, para un total de **$711.900**. El resultado incorrecto de $612.846 descuenta mas del 10 % y varia segun la profundidad de cada servicio.

### Servicios en un rango de precios

El rango es inclusivo en ambos extremos. Para `serviciosEnRango(Patitas, 60.000, 120.000)`, el resultado incluye `Consulta por cojera` ($60.000), `Vacunación anual` ($85.000) y `Radiografía de pata` ($120.000). Se probo tambien que la busqueda del rango recorre subcategorias y conserva los servicios coincidentes.

Las cuatro funciones se pueden ejecutar desde las nuevas opciones del menu; cuando requieren categoria, nombre o limites, ellas mismas solicitan esos datos.

## Entrega y comprobaciones pendientes

Se agregaron la documentacion de producto en `sesion 2/Documentacion/Readme.md`, la demostracion `sesion 2/demo.js` y la prueba `sesion 2/Patitas-clinica-analitica/todo.js`. Por decision de mantener la estructura existente, no se creo `src/` ni se movieron las clases; la demostracion y las pruebas importan los modelos y funciones existentes. La prueba final informa `OK` o `FALLA` para los casos normales y borde del nodo, la lista, la cola, la pila, la recepcion y el historial de edicion. No se verifico un repositorio independiente `patitas-motor`, su publicacion ni los commits/versiones solicitados en otros enunciados.

La ejecucion interactiva actual se inicia desde `sesion 2` con:

```powershell
node .\IndexApogis.js
```

La generacion manual/automatica usa `prompt-sync`; para probar las funciones de forma repetible conviene incorporar mas adelante scripts de prueba no interactivos, sin alterar los datos clinicos de produccion.

## MiniReto 11 - Recursion en la lista enlazada

### Metodos recursivos

En `Link_vagons` se agregaron `tamanioRecursivo()`, `costoTotalRecursivo()` y `buscarRecursivo(condicion)`. Cada metodo inicia su recorrido desde `Alpha` y delega el trabajo en una funcion auxiliar que recibe el nodo actual. El caso base de los tres recorridos es llegar a `null`. `buscarRecursivo` conserva el resultado de `BusquedaNodo`: devuelve `false` si no encuentra coincidencia o un arreglo con el nodo encontrado.

`imprimirAlReves()` llama primero a su auxiliar con el siguiente nodo y solo imprime el nodo actual cuando la llamada recursiva retorna. Asi las atenciones salen desde la mas reciente hasta la mas antigua. No crea arreglos ni pilas explicitas: la pila de llamadas conserva temporalmente cada nodo pendiente y los procesa al desapilar los marcos.

### Comparacion con Lola, Toby y Mia

Se crearon listas de prueba independientes, sin modificar el historial clinico activo. En cada lista se compararon el tamano y el costo recursivos con sus recorridos iterativos; tambien se comparo la busqueda iterativa con la recursiva.

| Historial | Tamano iterativo | Tamano recursivo | Costo iterativo | Costo recursivo | Busqueda |
|---|---:|---:|---:|---:|---|
| Lola | 3 | 3 | $275.000 | $275.000 | Coincide |
| Toby | 3 | 3 | $265.000 | $265.000 | Coincide |
| Mia | 1 | 1 | $280.000 | $280.000 | Coincide |

Las tres comparaciones terminaron correctamente. Tambien se comprobo que la impresion inversa conserva el orden esperado y que tamano, costo y busqueda funcionan en una lista vacia.

### Prueba con 100.000 atenciones

La opcion 26 genera una lista temporal con 100.000 atenciones y ejecuta `tamanioRecursivo()`. En la ejecucion observada, la generacion tomo 45 ms y el tamano iterativo almacenado fue 100.000. El recorrido recursivo termino con `RangeError: Maximum call stack size exceeded`; la funcion de prueba lo informa en vez de ocultarlo. El tiempo de generacion depende del equipo y no es una garantia de rendimiento.

El fallo ocurre porque cada nodo agrega un marco a la pila de llamadas. La lista ocupa O(n) memoria para almacenar sus nodos y la version recursiva, ademas, necesita O(n) memoria auxiliar para los marcos. La version iterativa del tamano recorre la misma lista con O(1) memoria auxiliar y no depende de la profundidad de la pila del lenguaje.

### Complejidad temporal y espacial

La memoria de la tabla es auxiliar y no incluye los nodos que ya forman parte de la lista.

| Operacion | Version iterativa: tiempo | Version iterativa: memoria | Version recursiva: tiempo | Version recursiva: memoria |
|---|---|---|---|---|
| Tamano | O(n), visita cada nodo | O(1), conserva un contador y un cursor | O(n), una llamada por nodo | O(n), un marco por nodo |
| Costo total | O(n), suma el costo de cada nodo | O(1), conserva el total y un cursor | O(n), suma un nodo por llamada | O(n), un marco por nodo |
| Buscar | O(n) en el peor caso; puede detenerse antes | O(1), conserva el cursor | O(n) en el peor caso; puede detenerse antes | O(n) en el peor caso por los marcos activos |
| Imprimir al reves | No hay una version iterativa en la lista actual; una alternativa con pila explicita usa O(n) tiempo y O(n) memoria | O(n) si se usa una pila explicita | O(n), visita e imprime cada nodo | O(n), conserva las llamadas pendientes |

Las operaciones de busqueda requieren O(1) tiempo y memoria adicional si el primer nodo coincide; en el peor caso recorren toda la lista. Para la impresion inversa se eligio la recursion para cumplir la restriccion de no usar arreglos ni pilas explicitas.

## Cierre - resumen de MiniRetos y estructuras elegidas

| MiniReto | Construccion y estructura elegida | Motivo |
|---|---|---|
| 1. Nodo y enlaces | `PlankNode` contiene el dato y la referencia al nodo siguiente. | El enlace secuencial permite recorrer el historial sin desplazar otros registros. |
| 2. Lista enlazada | `Link_vagons` conserva cabeza (`Alpha`), cola (`Omega`) y tamano (`Dimension`). | Las referencias a ambos extremos permiten insertar al inicio y al final en O(1). |
| 3. Busqueda e insercion/eliminacion | Se amplian las operaciones de la lista enlazada para buscar por condicion y actualizar enlaces. | La lista evita desplazar elementos; la busqueda y la eliminacion por condicion requieren recorrido O(n). |
| 4. Registro clinico e informes | El dominio usa datos de atenciones y listas enlazadas; la demo crea un historial separado por mascota. El sistema existente conserva su `Map` global de datos y no se migro. | La lista mantiene el orden de atencion; el `Map` existente se conserva para no cambiar el almacenamiento del menu. |
| 5. Cola | `Linked_Cola` implementa FIFO con referencias al frente y al final. | Encolar y desencolar se realizan en O(1), a diferencia de desplazar los elementos de un arreglo con `shift()`. |
| 6. Recepcion | `RecepcionClinica` coordina una cola urgente y otra general. | Dos colas FIFO mantienen el orden de llegada por prioridad y permiten atender primero las urgencias. |
| 7. Pila y editor | `PilaEnlazada` implementa LIFO; `HistorialDeshacerRehacer` utiliza una pila para deshacer y otra para rehacer. | Las acciones mas recientes se procesan primero y las operaciones principales de pila son O(1). |
| 8. Integracion | Se conectan nodos, lista, colas, pilas, recepcion, historial de acciones y catalogo. | Cada estructura resuelve una necesidad distinta; la complejidad queda documentada por operacion. |
| 9. Recursion del catalogo | El catalogo se representa como categorias que contienen subcategorias y servicios; conteo, listado y profundidad recorren ese arbol. | La misma logica acepta nuevas ramas sin agregar condiciones especificas por nombre. |
| 10. Consultas del catalogo | Busqueda, ruta, precio de paquete y rango recorren la jerarquia del catalogo. | El recorrido recursivo consulta cualquier nivel y conserva el descuento unico al final del calculo. |
| 11. Recursion de la lista | Auxiliares recursivos calculan tamano, costo y busqueda; la impresion inversa usa el retorno de las llamadas. | El orden inverso se obtiene sin arreglos ni pilas explicitas; se documenta el costo O(n) de la pila de llamadas. |

Para evitar afectar las importaciones existentes, las clases siguen en `sesion 2/Patitas-clinica-analitica/`; el `README.md`, la demostracion y las pruebas son adiciones que reutilizan ese codigo. No se creo la estructura `src/` porque implicaria duplicar o reubicar la implementacion actual.