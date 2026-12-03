import {
    catalogo,
    HistorialDeshacerRehacer,
    Link_vagons,
    Paciente_veterinario,
    PacienteVetCola,
    Servicios,
    Veterinarios,
} from "./Patitas-clinica-analitica/Models_Interlance.js"
import {
    buscarServicio,
    listarCatalogo,
    precioPaquete,
    rutaDeServicio,
    SimularCola,
} from "./Patitas-clinica-analitica/controlador.js"

const formatoPrecio = precio => new Intl.NumberFormat("es-CO").format(precio)

console.log("\n1. Catalogo de servicios y jerarquia")
console.log("------------------------------------")
console.log(`Catalogo raiz: ${catalogo.Nombre}`)
listarCatalogo(catalogo)

console.log("\n2. Simulacion de la manana con urgencias")
console.log("----------------------------------------")
const turnos = [
    new PacienteVetCola("Lola", "C.C. 1001", "08:00", "Control de peso", "Generico"),
    new PacienteVetCola("Toby", "C.C. 1002", "08:01", "Vacunacion anual", "Generico"),
    new PacienteVetCola("Mia", "C.C. 1003", "08:03", "Consulta urgente", "Urgente"),
    new PacienteVetCola("Rex", "C.C. 1004", "08:04", "Limpieza dental", "Generico"),
    new PacienteVetCola("Nala", "C.C. 1005", "08:09", "Dolor agudo", "Urgente"),
]
const resultadoSimulacion = SimularCola(turnos)
console.log(
    "Orden de atencion:",
    resultadoSimulacion.atenciones.map(atencion => atencion.Mascota).join(" -> ")
)

console.log("\n3. Correccion de registro con deshacer y rehacer")
console.log("------------------------------------------------")
const registro = {
    mascota: "Toby",
    motivoConsulta: "Control de peso",
}
const historialEdicion = new HistorialDeshacerRehacer()
const motivoAnterior = registro.motivoConsulta
const motivoCorregido = "Consulta por cojera"
registro.motivoConsulta = motivoCorregido
historialEdicion.RegistrarAccion({
    deshacer: () => { registro.motivoConsulta = motivoAnterior },
    rehacer: () => { registro.motivoConsulta = motivoCorregido },
})
console.log("Despues de corregir:", registro)
historialEdicion.Deshacer()
console.log("Despues de deshacer:", registro)
historialEdicion.Rehacer()
console.log("Despues de rehacer:", registro)

console.log("\n4. Historiales clinicos finales")
console.log("--------------------------------")
function agregarAtencion(lista, cedula, mascota, idServicio, fecha){
    const servicio = Servicios.get(idServicio)
    if(servicio === undefined){
        throw new Error(`Servicio de demostracion no encontrado: ${idServicio}`)
    }

    lista.NewNodoEnd(new Paciente_veterinario(
        cedula,
        mascota,
        fecha,
        "Perro",
        servicio.Nombre,
        servicio.Precio,
        5,
        Veterinarios[0]
    ))
}

const historiales = {
    Lola: new Link_vagons(),
    Toby: new Link_vagons(),
    Mia: new Link_vagons(),
}
agregarAtencion(historiales.Lola, "C.C. 1001", "Lola", "RUT723", "2026-12-02")
agregarAtencion(historiales.Lola, "C.C. 1001", "Lola", "ERT544", "2026-12-02")
agregarAtencion(historiales.Toby, "C.C. 1002", "Toby", "ASH722", "2026-12-02")
agregarAtencion(historiales.Toby, "C.C. 1002", "Toby", "ROL782", "2026-12-02")
agregarAtencion(historiales.Mia, "C.C. 1003", "Mia", "MAR092", "2026-12-02")

for(const [mascota, historial] of Object.entries(historiales)){
    console.log(`${mascota}:`)
    historial.listar_linkedList()
    console.log(`Total: $${formatoPrecio(historial.costoTotalRecursivo())}`)
}

console.log("\n5. Busqueda, ruta y precio del paquete")
console.log("--------------------------------------")
const nombreServicio = "Radiografía de pata"
const servicioEncontrado = buscarServicio(catalogo, nombreServicio, false)
const rutaServicio = rutaDeServicio(catalogo, nombreServicio, null, false)
if(servicioEncontrado === null || rutaServicio === null){
    throw new Error(`No se encontro el servicio de demostracion: ${nombreServicio}`)
}
console.log(`Servicio: ${servicioEncontrado.Nombre}`)
console.log(`Ruta: ${rutaServicio.join(" > ")}`)
console.log(`Precio del servicio: $${formatoPrecio(servicioEncontrado.Precio)}`)
console.log(`Precio del paquete Patitas (10% de descuento): $${formatoPrecio(precioPaquete(catalogo, false))}`)
