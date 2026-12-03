import assert from "node:assert/strict"
import {
    HistorialDeshacerRehacer,
    Linked_Cola,
    Link_vagons,
    PacienteVetCola,
    PlankNode,
    PilaEnlazada,
    RecepcionClinica,
} from "./Models_Interlance.js"

let fallas = 0

function probar(nombre, prueba){
    try{
        prueba()
        console.log(`OK - ${nombre}`)
    }catch(error){
        fallas++
        console.log(`FALLA - ${nombre}: ${error.message}`)
    }
}

probar("Nodo: enlaza el dato y el siguiente nodo", () => {
    const siguiente = new PlankNode("siguiente")
    const nodo = new PlankNode("actual", siguiente)
    assert.equal(nodo.ShrodingerBox, "actual")
    assert.equal(nodo.Proximo, siguiente)
})

probar("Nodo: los valores por defecto forman un nodo terminal", () => {
    const nodo = new PlankNode()
    assert.equal(nodo.ShrodingerBox, 0)
    assert.equal(nodo.Proximo, null)
})

probar("Lista: inserta y busca un registro", () => {
    const lista = new Link_vagons()
    const registro = { mascota: "Lola" }
    lista.NewNodoEnd(registro)
    assert.equal(lista.TamañoListTupo(), 1)
    assert.equal(lista.BusquedaNodo(item => item.mascota === "Lola")[0].ShrodingerBox, registro)
})

probar("Lista: lista vacia reporta sus casos borde", () => {
    const lista = new Link_vagons()
    assert.equal(lista.EstadoContend(), true)
    assert.equal(lista.TamañoListTupo(), 0)
    assert.equal(lista.BusquedaNodo(() => true), false)
    assert.equal(lista.EliminarNodoCondRept(() => true), false)
})

probar("Cola: encola y desencola en orden FIFO", () => {
    const cola = new Linked_Cola()
    cola.encolar("Lola")
    cola.encolar("Toby")
    assert.equal(cola.VerFrente(), "Lola")
    assert.equal(cola.Desencolar(), "Lola")
    assert.equal(cola.Desencolar(), "Toby")
    assert.equal(cola.LenCola(), 0)
})

probar("Cola: desencolar una cola vacia devuelve null", () => {
    const cola = new Linked_Cola()
    assert.equal(cola.Estavacia(), true)
    assert.equal(cola.VerFrente(), null)
    assert.equal(cola.Desencolar(), null)
})

probar("Recepcion: atiende urgencias antes que generales", () => {
    const recepcion = new RecepcionClinica()
    const general = new PacienteVetCola("Lola", "C.C. 1", "08:00", "Control", "Generico")
    const urgente = new PacienteVetCola("Mia", "C.C. 2", "08:01", "Dolor", "Urgente")
    recepcion.registrarLlegada(general)
    recepcion.registrarLlegada(urgente)
    assert.equal(recepcion.llamarSiguiente(), urgente)
    assert.equal(recepcion.llamarSiguiente(), general)
})

probar("Recepcion: llamar sin turnos devuelve null", () => {
    const recepcion = new RecepcionClinica()
    assert.equal(recepcion.llamarSiguiente(), null)
})

probar("Pila: apila y desapila en orden LIFO", () => {
    const pila = new PilaEnlazada()
    pila.Apilar("A")
    pila.Apilar("B")
    assert.equal(pila.VerTope(), "B")
    assert.equal(pila.Desapilar(), "B")
    assert.equal(pila.Desapilar(), "A")
    assert.equal(pila.LenPila(), 0)
})

probar("Pila: desapilar una pila vacia devuelve null", () => {
    const pila = new PilaEnlazada()
    assert.equal(pila.EstaVacia(), true)
    assert.equal(pila.VerTope(), null)
    assert.equal(pila.Desapilar(), null)
})

probar("Editor: deshace y rehace una correccion", () => {
    const historial = new HistorialDeshacerRehacer()
    let motivo = "Control de peso"
    const anterior = motivo
    const corregido = "Consulta por cojera"
    motivo = corregido
    historial.RegistrarAccion({
        deshacer: () => { motivo = anterior },
        rehacer: () => { motivo = corregido },
    })
    assert.equal(historial.Deshacer(), true)
    assert.equal(motivo, anterior)
    assert.equal(historial.Rehacer(), true)
    assert.equal(motivo, corregido)
})

probar("Editor: sin acciones no permite deshacer ni rehacer", () => {
    const historial = new HistorialDeshacerRehacer()
    assert.equal(historial.Deshacer(), false)
    assert.equal(historial.Rehacer(), false)
})

if(fallas > 0){
    console.log(`FALLA - ${fallas} prueba(s) fallaron.`)
    process.exitCode = 1
}else{
    console.log("OK - Todas las pruebas terminaron correctamente.")
}
