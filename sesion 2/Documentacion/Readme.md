# Motor Patitas

Aplicacion de consola en JavaScript para gestionar registros veterinarios de ejemplo y practicar estructuras de datos. El sistema mantiene sus datos en memoria; no utiliza una base de datos.

## Requisitos

- Node.js 22 o superior.
- npm.

El proyecto usa modulos ES y `prompt-sync` para el menu interactivo. Instala dependencias desde la raiz si aun no estan instaladas:

```powershell
npm install
```

## Como ejecutar

Menu interactivo existente:

```powershell
node ".\sesion 2\IndexApogis.js"
```

Demostracion automatica, sin preguntas interactivas:

```powershell
node ".\sesion 2\demo.js"
```

Pruebas reproducibles:

```powershell
node ".\sesion 2\Patitas-clinica-analitica\todo.js"
```

Cada prueba imprime `OK` o `FALLA`; si una falla, el proceso termina con codigo distinto de cero.

## Demostracion

`sesion 2/demo.js` ejecuta, en orden:

1. El catalogo de servicios con su jerarquia y precios.
2. Una simulacion matutina donde las urgencias se atienden antes que los turnos generales, conservando el orden de llegada dentro de cada prioridad.
3. La correccion de un motivo de consulta, con una accion de deshacer y otra de rehacer.
4. Los historiales finales de Lola, Toby y Mia, junto con sus costos.
5. La busqueda de un servicio, su ruta dentro del catalogo, su precio y el total del paquete con descuento.

Los ejemplos son temporales y no modifican el historial global del menu.

## Estructuras implementadas y uso en Patitas

La implementacion original se conserva en `sesion 2/Patitas-clinica-analitica/`. `IndexApogis.js` sigue siendo el menu; `Models_Interlance.js` contiene los modelos y estructuras; `controlador.js` contiene operaciones y coordinacion; `ReportePatitas.js` genera reportes. No se trasladaron clases a `src/`, evitando duplicar logica o cambiar las rutas de importacion existentes. `sesion 2/demo.js` y `sesion 2/Patitas-clinica-analitica/todo.js` reutilizan directamente esas clases y funciones.

- **Nodo (`PlankNode`)**: guarda el dato y la referencia al siguiente elemento. Es la unidad de la lista enlazada, la cola y la pila.
- **Lista enlazada (`Link_vagons`)**: conserva atenciones clinicas; permite insertar, buscar, eliminar, consultar el tamano y recorrer los registros.
- **Cola (`Linked_Cola`)**: mantiene turnos FIFO, con referencias al frente y al final.
- **Recepcion (`RecepcionClinica`)**: coordina dos colas FIFO, una urgente y otra general; prioriza la urgente.
- **Pila (`PilaEnlazada`)**: mantiene pacientes con comportamiento LIFO.
- **Editor (`HistorialDeshacerRehacer`)**: usa dos pilas para revertir o reaplicar cambios.
- **Catalogo**: arbol de categorias y subcategorias con servicios y precios; permite contar, listar, buscar, obtener rutas, calcular profundidad y paquetes, y filtrar por rango.

## Complejidad

`n` es la cantidad de elementos; en el catalogo, `N` es la cantidad de categorias y servicios y `h` su profundidad. La memoria indicada es auxiliar, salvo cuando se especifica que se almacenan elementos.

| Estructura | Operacion | Tiempo | Memoria auxiliar | Uso |
|---|---|---:|---:|---|
| Nodo | Crear nodo / leer o cambiar enlace | O(1) | O(1) | Enlaza elementos de lista, cola y pila. |
| Lista enlazada | Insertar al inicio o al final | O(1) | O(1) | Agregar atenciones; usa cabeza y cola. |
| Lista enlazada | Buscar o eliminar por condicion | O(n) | O(1) iterativa | Localizar una atencion. |
| Lista enlazada | Contar o sumar costos | O(n) | O(1) iterativa; O(n) recursiva | Obtener tamanio y costo del historial. |
| Lista enlazada | Imprimir al reves | O(n) | O(n) por llamadas recursivas | Mostrar primero la atencion mas reciente. |
| Cola enlazada | Encolar, desencolar, ver frente, vacia y tamano | O(1) | O(1) por operacion; O(n) almacenada | Administrar turnos FIFO. |
| Cola enlazada | Buscar o listar | O(n) | O(1) busqueda; O(n) salida listada | Consultar turnos. |
| Recepcion | Registrar llegada o llamar siguiente | O(1) | O(1) por turno; O(n) almacenada | Despachar urgencias antes que generales. |
| Pila enlazada | Apilar, desapilar, ver tope, vacia y tamano | O(1) | O(1) por operacion; O(n) almacenada | Mantener pacientes en orden LIFO. |
| Historial de edicion | Deshacer o rehacer | O(1) mas el costo de la accion | O(1) mas las acciones almacenadas | Corregir cambios y restaurarlos. |
| Historial de edicion | Registrar accion | O(1), o O(r) al vaciar `r` acciones de rehacer | O(1) auxiliar | Crear una nueva rama del historial. |
| Catalogo recursivo | Contar, buscar, obtener ruta, profundidad, precio o rango | O(N) peor caso | O(h) llamadas; O(N) para resultados listados | Consultar servicios y categorias. |
| Simulacion de recepcion | Ordenar llegadas y despachar | O(n log n) | O(n) | Simular la manana y calcular esperas. |

Las operaciones recursivas dependen del limite de pila del entorno; por ejemplo, un conteo recursivo sobre 100.000 nodos puede producir `RangeError: Maximum call stack size exceeded`.

## Estructura actual

```text
package.json
sesion 2/
  demo.js
  IndexApogis.js
  Documentacion/
    Readme.md
    Bitacora2.md
  Patitas-clinica-analitica/
    Models_Interlance.js
    controlador.js
    ReportePatitas.js
    todo.js
```

No se creo `src/`: conservar los archivos fuente y sus importaciones evita una migracion estructural en este proyecto academico. Las nuevas demostraciones, pruebas y documentacion consumen la implementacion ya existente.
