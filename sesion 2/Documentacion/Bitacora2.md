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

## Entrega y comprobaciones pendientes

Los enunciados tambien solicitan un repositorio publico `patitas-motor`, los archivos `src/` y `pruebas/`, un `README.md`, pruebas reproducibles por reto y commits diferenciados, incluyendo una version `v0.1`. En el estado revisado, la carpeta del proyecto contiene los tres archivos JavaScript mencionados arriba; no contiene esos directorios ni ese README, y no se verifico un repositorio independiente `patitas-motor` ni los commits requeridos. Por tanto, las pruebas aisladas de esta bitacora no deben confundirse con el cumplimiento completo de esos criterios.

La ejecucion interactiva actual se inicia desde `sesion 2` con:

```powershell
node .\IndexApogis.js
```

La generacion manual/automatica usa `prompt-sync`; para probar las funciones de forma repetible conviene incorporar mas adelante scripts de prueba no interactivos, sin alterar los datos clinicos de produccion.