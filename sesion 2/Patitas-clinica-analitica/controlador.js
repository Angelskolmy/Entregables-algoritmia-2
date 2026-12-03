import{
    prompts, 
    Historial, 
    Veterinarios, 
    Servicios, 
    mascotas, 
    Paciente_veterinario, 
    Link_vagons, 
    Especies, 
    PacienteVetCola, 
    Linked_Cola,
    RecepcionClinica, 
    PilaEnlazada,
    HistorialDeshacerRehacer,
    catalogo

}from "./Models_Interlance.js"  

export let Inst_linkedList= new Link_vagons() 
export let Inst_linkedCOla= new Linked_Cola() 
export let Inst_LinkedPila= new PilaEnlazada()
export const HistorialAccionesPila = new HistorialDeshacerRehacer()
let TurnosProgramados = []

export function GeneratorAuto(){ 

    console.log(` 
    
        cuantos registros desea generar 
        
        -1 100 

        -2 1000 

        -3 10000 

        -4 100000
    `) 

    let OpGenr  
    while(true){ 

        OpGenr= Number(prompts("ingrese numero de opcio deseado "))

        if( OpGenr <1 || OpGenr>4 || !Number.isInteger(OpGenr)){ 
            
            console.log("Numero de opcion inexistente") 
            continue
        } 

        break
    }  

    let GenBluk

    if(OpGenr == 1){ 
        GenBluk= 100
    } 
    else if(OpGenr == 2){ 
        GenBluk= 1000
    }
    else if(OpGenr == 3){ 
        GenBluk= 10000
    } 
    else if(OpGenr == 4){ 
        GenBluk= 100000
    }

    for( let Roar = 0; Roar< GenBluk; Roar++){  

        let AleatoriID= RandIdentifier()

        let CedNumPart= Math.floor(Math.random()*9000000000)+1000000000  
        let CedlDueño= "C.C "+CedNumPart

        let NombreMascota= mascotas[
            Math.floor(Math.random() * mascotas.length) 
        ]   

        let veterinario= Veterinarios[ 
            Math.floor(Math.random()*Veterinarios.length)
        ]

        let ServConsult= Array.from(Servicios.keys())[ 
            Math.floor(Math.random()*Servicios.size)
        ] 

        let Monto 
        let NombServ

        for(let[urok, asrak] of Servicios.entries()){ 

            if(ServConsult == urok){ 

                NombServ= asrak.Nombre 
                Monto= asrak.Precio

            }
        }

        let FechaServ= DateGenerator() 

        let EspecPEt=Especies[ 
            Math.floor(Math.random()* Especies.length)
        ] 

        let EdadMascota= Math.floor(Math.random()*30)  

        let Inst_Node_hist= new Paciente_veterinario(  
            CedlDueño, 
            NombreMascota, 
            FechaServ, 
            EspecPEt,
            NombServ, 
            Monto, 
            EdadMascota, 
            veterinario,
        ) 

        Inst_linkedList.NewNodoEnd(Inst_Node_hist) 

        Historial.set(AleatoriID,{ 

            CedulaDueño: CedlDueño, 
            PetName: NombreMascota, 
            DateServ: FechaServ, 
            Especie: EspecPEt, 
            MotivoConsulta: NombServ, 
            MontoConsult: Monto, 
            EdadPet: EdadMascota, 
            PetVeterinario: veterinario,
        })

    }
} 


export function GeneradorManual(){ 


    let bucleMan 
    while(true){ 

        bucleMan= Number(prompts("ingrese cantidad de mascotas a ingresar ")) 

        if(bucleMan<0 || !Number.isInteger(bucleMan)){ 
            console.log("ingreso invalido ") 
            continue
        } 

        break
    } 

    for(let Arrax = 0; Arrax< bucleMan; Arrax++){ 

        let Ced = Number(prompts("ingrese cedula del propietario ")) 

        while(Ced<1000000000 || Ced>9999999999 || !Number.isInteger(Ced)){ 

            console.log("numero de cedula invalido") 
            Ced= Number(prompts("ingrese cedula del propietario "))
        } 

        let CedulaPatron="C.C "+Ced


        let NombrePet 

        while(true){ 

            NombrePet= prompts("ingrese nombre de mascota ") 

            if(!/^\p{L}+$/u.test(NombrePet) || NombrePet.length>30){ 
                console.log("nombre invalido") 
                continue
            } 

            break
        } 

        let Fecha= DateGenerator() 
        let IdentifierRn= RandIdentifier() 

        let Espec  
        let conteross=0

        for(let Rasax of Especies){ 

            conteross+=1

            console.log("N° "+conteross,"-",Rasax)

        }  

        let EspecOp 

        while(true){ 

            EspecOp= Number(prompts("ingrese numero de opcion deseada "))

            if(EspecOp<1 || EspecOp> Especies.length || !Number.isInteger(EspecOp)){ 
                console.log("numero de opcion ingresado invalido") 
                continue
            } 

            break
        } 

        if(EspecOp == 1){ 
            Espec= Especies[0]
        }
        else if(EspecOp == 2){ 
            Espec= Especies[1]
        } 
        else if(EspecOp == 3){ 
            Espec= Especies[2]
        }
        else if(EspecOp == 4){ 
            Espec= Especies[3]
        }

        let ServCont  
        let MontCo 
        let orderConter=0

        for(let[Caraxes, Syrax] of Servicios.entries()){ 
            orderConter+=1
            console.log("N° "+orderConter+" - "+ Syrax.Nombre)
        } 

        let OpServMt 
        while(true){ 

            OpServMt= Number(prompts("ingrese numero de opcin deseado ")) 

            if(OpServMt<1 || OpServMt> Servicios.size || !Number.isInteger(OpServMt)){ 
                console.log("numero de opcion invalido") 
                continue
            } 

            break
        }  

        let DatoJUsz

        if(OpServMt == 1){ 
            DatoJUsz="ERT544"
        } 

        else if(OpServMt == 2){ 
            DatoJUsz="RUT723"
        } 
        
        else if(OpServMt == 3){ 
            DatoJUsz="YIT981"
        }

        else if(OpServMt == 4){ 
            DatoJUsz="ASH722"
        }

        else if(OpServMt == 5){ 
            DatoJUsz="ROL782"
        }

        else if(OpServMt == 6){ 
            DatoJUsz="MAR092"
        }

        else if(OpServMt == 7){ 
            DatoJUsz="KAR458"
        }


        let Raltz= Array.from(Servicios.entries()) 

        let investSoft= Raltz.filter(([Cipher, Value]) => Cipher == DatoJUsz)

        ServCont= investSoft[0][1].Nombre 
        MontCo= investSoft[0][1].Precio 

        let EdadMascota 

        while(true){ 

            EdadMascota=Number(prompts("ingrese edad de la mascota ")) 

            if(EdadMascota<0 || EdadMascota>100 || !Number.isInteger(EdadMascota)){ 
                console.log("edad ingresada invalida ") 
                continue
            } 

            break

        }  
        let Progresor=0

        for( let larok of Veterinarios){  
            Progresor+=1
            
            console.log("N° "+Progresor+ " - "+ larok)

        } 

        let opVetern= Number(prompts("ingrese Numero de veterinario deseado ")) 

        while(opVetern != 1 && opVetern != 2){ 
            console.log("numero de opcion invalido")
            opVetern= Number(prompts("ingrese Numero de veterinario deseado "))
        }   

        let VeternEscoj 

        if(opVetern == 1){
            VeternEscoj= Veterinarios[0]
        } 
        else if(opVetern == 2){ 
            VeternEscoj= Veterinarios[1]
        }

        console.log(`
            
            1. agregar al inicio 
            
            2. Agregar despeus de 
            
        `) 

        let opLinkedList 

        while(true){ 
            opLinkedList= Number(prompts("Numero de opcion deseada ")) 

            if(opLinkedList != 1 && opLinkedList != 2){ 
                console.log("ingreso invalido no puiede añadirse a lista") 
                continue
            }  

            if(opLinkedList== 2 && Inst_linkedList.Alpha == null){
                console.log("opcion no disponiblle, lsita vacia") 
                continue
            }

            break
        } 

        if(opLinkedList == 1){ 

            let Molde= new Paciente_veterinario( 

                CedulaPatron, 
                NombrePet, 
                Fecha,
                Espec, 
                ServCont, 
                MontCo, 
                EdadMascota,
                VeternEscoj,
            ) 

           let AdPositive= Inst_linkedList.NewNodoStart(Molde)  

           if(AdPositive == true){ 
                Historial.set(IdentifierRn,{ 

                    CedulaDueño:CedulaPatron, 
                    PetName:NombrePet,
                    DateServ:Fecha, 
                    Especie:Espec,
                    MotivoConsulta:ServCont, 
                    MontoConsult:MontCo,
                    EdadPet:EdadMascota, 
                    PetVeterinario:VeternEscoj,
                }) 
           }


        }
        else if(opLinkedList == 2){ 

            let Molde2= new Paciente_veterinario(
                CedulaPatron, 
                NombrePet, 
                Fecha,
                Espec, 
                ServCont, 
                MontCo, 
                EdadMascota,
                VeternEscoj,
            ) 

            let condicion = prompts("ingrese nombre de la mascota ") 

            while(!/^\p{L}+$/u.test(condicion) || condicion.length>30){
                console.log("nombre ingresado invalido ") 
                condicion = prompts("ingrese nombre de la mascota ")
            } 

            let evalve =  Inst_linkedList.NewNodoBetwen(Molde2, Cond => Cond.PetName === condicion)  

            if(evalve == false){ 
                console.log("ningun nodo cumple con la condicion nodo no ingresado")
                continue
            } 
            else{ 
                console.log("Nodo ingresado exitosamente")  

                Historial.set(IdentifierRn,{ 

                    CedulaDueño:CedulaPatron, 
                    PetName:NombrePet,
                    DateServ:Fecha, 
                    Especie:Espec,
                    MotivoConsulta:ServCont, 
                    MontoConsult:MontCo,
                    EdadPet:EdadMascota, 
                    PetVeterinario:VeternEscoj,
                }) 
            }
        }
    }
} 



export function DateGenerator(){ 

    let StartDate= new Date("2020-01-01") 
    let EndDate= new Date("2050-12-31") 

    let SumDate= new Date( 
        StartDate.getTime()+ Math.random()*(EndDate.getTime() - StartDate.getTime())
    ).toISOString().slice(0, 10)  

    return SumDate
} 

export function ValidarFecha(fecha){

    if(typeof fecha !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)){
        return false
    }

    const fechaConvertida = new Date(`${fecha}T00:00:00.000Z`)
    const fechaReal =
        !Number.isNaN(fechaConvertida.getTime()) &&
        fechaConvertida.toISOString().slice(0, 10) === fecha

    return fechaReal && fecha >= "2020-01-01" && fecha <= "2050-12-31"
}


export function RandIdentifier(){ 

    const numLoc= "0123456789" 
    const leterloc= "ABCDEFGHIJKLMNOPQRSTUVWXYZ" 
    let Identifier= "" 

    for (let Conter = 0; Conter<5; Conter++){ 
        Identifier+= leterloc[Math.floor(Math.random()* leterloc.length)]
    }  

    for(let Conter2 =0; Conter2<5; Conter2++){ 
        Identifier+= numLoc[Math.floor(Math.random()* numLoc.length)]
    } 

    return Identifier

} 

export function ListarLinked_list(){ 

    Inst_linkedList.listar_linkedList()

    return

}   

export function busquedaInstrumental(DatoBusq){ 

    let romos= Inst_linkedList.BusquedaNodo( kaido => kaido.PetName === DatoBusq)

    if(romos == false){ 
        return false
    }  
    else{  
        return true
    }

}

export function Buscar_Nodo(){ 

    let CondicionCompa 

    while(true){ 

        CondicionCompa= prompts("ingrese nombre de mascota a buscar ") 

        if (!/^\p{L}+$/u.test(CondicionCompa) || CondicionCompa.length>30){ 

            console.log("nombre ingresado invalido") 
            continue
        } 

        break
    } 

    let romos= Inst_linkedList.BusquedaNodo( kaido => kaido.PetName === CondicionCompa)

    if(romos == false){ 
        console.log("no se encontro nodo asociado a busqueda") 
        return
    }  
    else{ 
        console.log("Nodo encontrado mostrando historial")  
        console.table(romos.map(Retnodo => Retnodo.ShrodingerBox)) 
        return
    }
}

export function Listar_Historial (){ 

    let fortHistori= Array.from(Historial,([Enfort, valerfort]) => ({ 

        IdRegistro:Enfort, 
        ...valerfort

    })) 

    console.table(fortHistori)

} 

export function Elminar_Nodos(){  

    console.log(` 
        -1 borrar todas las conincidencias

        -2 borrar Registro exacto
    `)

    let ingrMdoDel 

    while(true){ 

        ingrMdoDel= Number(prompts("ingrese opcion de borrado deseada")) 

        if(ingrMdoDel!== 1 && ingrMdoDel!==2 ){ 
            console.log("opcion ingresada inexistente") 
            continue
        } 

        break
    } 

    if(ingrMdoDel== 1){   

        let nombre= prompts("ingrese nombre de mascota a borrar ")

        while(!/^\p{L}+$/u.test(nombre) || nombre.length>30){ 
            console.log("nombre ingresado invalido") 
            nombre= prompts("ingrese nombre de mascota a borrar ")
        }  

        let previasPartia= busquedaInstrumental(nombre) 

        if(previasPartia == false){ 
            console.log("nodo sin asociacion borrado bloqueado") 
            return
        }
        
        while(true){ 

            const Doom= Inst_linkedList.EliminarNodoCondRept(OkBlu => OkBlu.PetName === nombre) 

            if( Doom == false){
                console.log("todo nodo en coincidencia eliminado ") 
                return
            }
        }

    } 

    else if(ingrMdoDel== 2){ 

        let nombre= prompts("ingrese nombre de mascota a borrar ")

        while(!/^\p{L}+$/u.test(nombre) || nombre.length>30){ 
            console.log("nombre ingresado invalido") 
            nombre= prompts("ingrese nombre de mascota a borrar ")
        }  

        let previasPartia= busquedaInstrumental(nombre) 

        if(previasPartia == false){ 
            console.log("nodo sin asociacion borrado bloqueado") 
            return
        } 

        let fecha

        while(true){
            fecha = prompts("ingrese fecha de servicio (AAAA-MM-DD) ")

            if(!ValidarFecha(fecha)){
                console.log("fecha invalida; use AAAA-MM-DD entre 2020-01-01 y 2050-12-31")
                continue
            }

            break
        } 

        const Doom2= Inst_linkedList.EliminarNodoCondUnica(OkBlu => OkBlu.PetName === nombre, OkBlu2 => OkBlu2.DateServ === fecha) 

        if(Doom2 == false){ 

            console.log(" no se encontraron conincidencias linsta inmutable")
        }else{ 
            console.log(" NODO borrado  ") 
            return
        }

    } 
} 

export function Estado1(){ 

    let Estado= Inst_linkedList.EstadoContend() 

    let tamaño= Inst_linkedList.TamañoListTupo() 


    let Est 

    if(Estado == true){ 
        Est="Vacia"
    }
    else{ 
        Est="Continene nodos"
    } 

    let uster= {
        EstadoLinkedList:Est, 
        TamañoLinkedList: tamaño,
    } 

    console.table(uster)

}


export function ReporteMrd(){ 

    let Mascotas = new Set()  
    let Resultado = new Map()

    const BaseMaterial= Array.from(Historial.values()) 

    for(let [Trundle, lisandra] of Historial.entries()){ 

        Mascotas.add(lisandra.PetName)
    }  


    for(let Masc of Mascotas){  

        let RegenSol= RandIdentifier()

        let FiltroRolo= BaseMaterial.filter(AdAstra=> AdAstra.PetName === Masc)  
        let GanaciaXmascota= FiltroRolo.reduce((Rudra, indra) => { 
            return Rudra + indra.MontoConsult 
        },0)

        let CantAtenciones= FiltroRolo.length  

        Resultado.set(RegenSol,{ 

            Mascota: Masc, 
            Cant_Atenciones:CantAtenciones, 
            MontoTotalDeAtenciones:GanaciaXmascota, 
        })
    } 

    let conrors= Array.from(Resultado,([Rukerno,Kaenico])=>({ 

        RegistoSerial:Rukerno,
        ...Kaenico

    })) 

    console.table(conrors)

} 

export function GeneratorAutoCola(){

    console.log(`

        cuantos pacientes desea ingresar a la cola

        -1 100

        -2 1000

        -3 10000

        -4 100000
    `)

    let OpGenr
    while(true){

        OpGenr = Number(prompts("ingrese numero de opcion deseado "))

        if(OpGenr < 1 || OpGenr > 4 || !Number.isInteger(OpGenr)){
            console.log("Numero de opcion inexistente")
            continue
        }

        break
    }

    let GenBluk

    if(OpGenr == 1){
        GenBluk = 100
    }
    else if(OpGenr == 2){
        GenBluk = 1000
    }
    else if(OpGenr == 3){
        GenBluk = 10000
    }
    else if(OpGenr == 4){
        GenBluk = 100000
    }

    TurnosProgramados = []

    for(let Roar = 0; Roar < GenBluk; Roar++){

        let CedNumPart = Math.floor(Math.random()*9000000000)+1000000000
        let CedlDueño = "C.C "+CedNumPart

        let NombreMascota = mascotas[
            Math.floor(Math.random()*mascotas.length)
        ]

        let ServConsult = Array.from(Servicios.keys())[
            Math.floor(Math.random()*Servicios.size)
        ]

        let Monto
        let NombServ

        for(let [urok, asrak] of Servicios.entries()){

            if(ServConsult == urok){
                NombServ = asrak.Nombre
                Monto = asrak.Precio
            }
        }

        const MinutoLlegada = Math.floor(Math.random() * (12 * 60 - 8 * 60 + 1)) + 8 * 60
        let HoraLLegada = `${Math.floor(MinutoLlegada / 60).toString().padStart(2, "0")}:${(MinutoLlegada % 60).toString().padStart(2, "0")}`
        let Prioridad = Math.floor(Math.random()*2) == 0
            ? "Urgente"
            : "Generico"

        let PacienteCola = new PacienteVetCola(
            NombreMascota,
            CedlDueño,
            HoraLLegada,
            NombServ,
            Prioridad
        )

        TurnosProgramados.push(PacienteCola)
        Inst_linkedCOla.encolar(PacienteCola)
    }

    console.log(`${TurnosProgramados.length} turnos generados para la simulacion.`)
    return TurnosProgramados
} 

export function GeneratorAutoPila(){

    console.log(`

        cuantos pacientes desea apilar

        -1 100

        -2 1000

        -3 10000

        -4 100000
    `)

    let OpGenr
    while(true){

        OpGenr = Number(prompts("ingrese numero de opcion deseado "))

        if(OpGenr < 1 || OpGenr > 4 || !Number.isInteger(OpGenr)){
            console.log("Numero de opcion inexistente")
            continue
        }

        break
    }

    let GenBluk

    if(OpGenr == 1){
        GenBluk = 100
    }
    else if(OpGenr == 2){
        GenBluk = 1000
    }
    else if(OpGenr == 3){
        GenBluk = 10000
    }
    else if(OpGenr == 4){
        GenBluk = 100000
    }

    const PacientesApilados = []

    for(let Roar = 0; Roar < GenBluk; Roar++){

        let CedNumPart = Math.floor(Math.random()*9000000000)+1000000000
        let CedlDueño = "C.C "+CedNumPart

        let NombreMascota = mascotas[
            Math.floor(Math.random()*mascotas.length)
        ]

        let ServConsult = Array.from(Servicios.keys())[
            Math.floor(Math.random()*Servicios.size)
        ]

        let NombServ

        for(let [urok, asrak] of Servicios.entries()){
            if(ServConsult == urok){
                NombServ = asrak.Nombre
            }
        }

        const MinutoLlegada = Math.floor(Math.random() * (12 * 60 - 8 * 60 + 1)) + 8 * 60
        let HoraLLegada = `${Math.floor(MinutoLlegada / 60).toString().padStart(2, "0")}:${(MinutoLlegada % 60).toString().padStart(2, "0")}`
        let Prioridad = Math.floor(Math.random()*2) == 0
            ? "Urgente"
            : "Generico"

        let PacientePila = new PacienteVetCola(
            NombreMascota,
            CedlDueño,
            HoraLLegada,
            NombServ,
            Prioridad
        )

        Inst_LinkedPila.Apilar(PacientePila)
        PacientesApilados.push(PacientePila)
    }

    HistorialAccionesPila.RegistrarAccion({
        deshacer: () => {
            for(let i = 0; i < PacientesApilados.length; i++){
                const esperado = PacientesApilados[PacientesApilados.length - 1 - i]
                if(Inst_LinkedPila.VerTope() !== esperado){
                    throw new Error("La pila cambio; no se puede deshacer este lote de forma segura.")
                }
                Inst_LinkedPila.Desapilar()
            }
        },
        rehacer: () => {
            for(const paciente of PacientesApilados){
                Inst_LinkedPila.Apilar(paciente)
            }
        },
    })

    console.log(`${PacientesApilados.length} pacientes apilados.`)
    return PacientesApilados
}

export function SimularCola(Turnos = TurnosProgramados){
    if(!Array.isArray(Turnos)){
        throw new TypeError("Los turnos de simulacion deben enviarse en un arreglo.")
    }

    if(Turnos.length === 0){
        console.log("No hay turnos generados. Genere turnos antes de simular.")
        return {
            atenciones: [],
            esperaPromedio: {
                Urgente: 0,
                Generico: 0,
            },
        }
    }

    const HoraInicio = 8 * 60
    const HoraFin = 12 * 60
    const DuracionAtencion = 10
    const TurnosOrdenados = Turnos
        .map((turno, orden) => {
            if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(turno.HoraLLegada)){
                throw new TypeError(`Hora de llegada invalida: ${turno.HoraLLegada}`)
            }

            const [hora, minuto] = turno.HoraLLegada.split(":").map(Number)
            return {
                turno,
                orden,
                minutoLlegada: hora * 60 + minuto,
            }
        })
        .sort((a, b) => a.minutoLlegada - b.minutoLlegada || a.orden - b.orden)

    for(const llegada of TurnosOrdenados){
        if(llegada.minutoLlegada < HoraInicio || llegada.minutoLlegada > HoraFin){
            throw new RangeError(
                `${llegada.turno.PETname} llego fuera del horario 08:00-12:00.`
            )
        }
    }

    const Recepcion = new RecepcionClinica()
    const Atenciones = []
    let IndiceLlegada = 0
    let TiempoActual = HoraInicio
    let FinAtencion = null

    const registrarLlegadasHasta = (limite) => {
        while(
            IndiceLlegada < TurnosOrdenados.length &&
            TurnosOrdenados[IndiceLlegada].minutoLlegada <= limite
        ){
            Recepcion.registrarLlegada(TurnosOrdenados[IndiceLlegada].turno)
            IndiceLlegada++
        }
    }

    const iniciarSiguienteAtencion = () => {
        const turno = Recepcion.llamarSiguiente()
        if(turno === null){
            return false
        }

        const [horaLlegada, minutoLlegada] = turno.HoraLLegada.split(":").map(Number)
        const MinutoLlegada = horaLlegada * 60 + minutoLlegada

        Atenciones.push({
            Mascota: turno.PETname,
            Prioridad: turno.Prioridad,
            MotivoConsulta: turno.motivoConsulta,
            HoraLlegada: turno.HoraLLegada,
            HoraAtencion: `${Math.floor(TiempoActual / 60).toString().padStart(2, "0")}:${(TiempoActual % 60).toString().padStart(2, "0")}`,
            MinutosEspera: TiempoActual - MinutoLlegada,
        })

        FinAtencion = TiempoActual + DuracionAtencion
        return true
    }

    while(
        IndiceLlegada < TurnosOrdenados.length ||
        !Recepcion.urgencias.Estavacia() ||
        !Recepcion.generales.Estavacia() ||
        FinAtencion !== null
    ){
        const ProximaLlegada = IndiceLlegada < TurnosOrdenados.length
            ? TurnosOrdenados[IndiceLlegada].minutoLlegada
            : Infinity

        if(FinAtencion !== null && FinAtencion <= ProximaLlegada){
            TiempoActual = FinAtencion
            FinAtencion = null
            registrarLlegadasHasta(TiempoActual)
            iniciarSiguienteAtencion()
            continue
        }

        if(ProximaLlegada !== Infinity){
            TiempoActual = Math.max(TiempoActual, ProximaLlegada)
            registrarLlegadasHasta(TiempoActual)

            if(FinAtencion === null){
                iniciarSiguienteAtencion()
            }
            continue
        }

        if(FinAtencion !== null){
            TiempoActual = FinAtencion
            FinAtencion = null
            iniciarSiguienteAtencion()
        }
    }

    const EsperaPromedio = {}
    for(const prioridad of ["Urgente", "Generico"]){
        const pacientes = Atenciones.filter(turno => turno.Prioridad === prioridad)
        EsperaPromedio[prioridad] = pacientes.length === 0
            ? 0
            : pacientes.reduce((total, turno) => total + turno.MinutosEspera, 0) / pacientes.length
    }

    console.table(Atenciones)
    console.log(`Espera promedio urgente: ${EsperaPromedio.Urgente.toFixed(2)} minutos`)
    console.log(`Espera promedio generales: ${EsperaPromedio.Generico.toFixed(2)} minutos`)

    return {
        atenciones: Atenciones,
        esperaPromedio: EsperaPromedio,
    }
}

export function ListarCol(){ 

    const listartColaAst= Inst_linkedCOla.listarCola()

    return
}  

export function ListarPila(){
    return Inst_LinkedPila.listarPila()
}

export function BuscarNodoCola(){

    let comparator 

    while(true){ 
        comparator= prompts("ingrese nombre de mascota a buscar ") 

        if(!/^\p{L}+$/u.test(comparator) || comparator.length>30){ 
            console.log("ingreso de nombre invalido") 
            continue
        } 

        break
    } 

    let Busqueda= Inst_linkedCOla.BuscarNodoEnCola(Russ => Russ.PETname === comparator) 

    if(Busqueda != null){ 

        console.log("Busqueda exitosa") 
        console.table(Busqueda.dato) 
        return

    }else{ 

        console.log("ningun nodo encontrado") 
        return

    }

} 

export function EstadoABsol(){ 

    let EstadoTab= Inst_linkedCOla.Estavacia()   
    let TamañoTab= Inst_linkedCOla.LenCola()
    let varico

    if(EstadoTab == true){ 

        varico= "Vacia"

    }else{ 
        varico= "In NODOS"
    } 

    let kruger={ 

        EstadoCOla:varico, 
        TmañoCola:TamañoTab,

    } 

    console.table(kruger)
} 

export function DesligarPuesto(){

    let kunlun = Inst_linkedCOla.Desencolar() 
    
    console.table(kunlun)

} 

export function primerTurno(){ 

    let kaladan= Inst_linkedCOla.VerFrente() 

    console.table(kaladan)
}

function obtenerContenidoPila(){
    const contenido = []
    let nodoActual = Inst_LinkedPila.Tope

    while(nodoActual !== null){
        contenido.push(nodoActual.ShrodingerBox)
        nodoActual = nodoActual.Proximo
    }

    return contenido
}

function reemplazarContenidoPila(contenido){
    while(!Inst_LinkedPila.EstaVacia()){
        Inst_LinkedPila.Desapilar()
    }

    for(let i = contenido.length - 1; i >= 0; i--){
        Inst_LinkedPila.Apilar(contenido[i])
    }
}

function seleccionarOpcionDeLista(titulo, opciones){
    if(opciones.length === 0){
        throw new Error(`No hay opciones disponibles para ${titulo.toLowerCase()}.`)
    }

    console.log(`\n${titulo}`)
    for(let i = 0; i < opciones.length; i++){
        console.log(`N° ${i + 1} - ${opciones[i]}`)
    }

    while(true){
        const seleccion = Number(prompts("Ingrese el numero de opcion deseada "))
        if(!Number.isInteger(seleccion) || seleccion < 1 || seleccion > opciones.length){
            console.log("Numero de opcion ingresado invalido.")
            continue
        }

        return opciones[seleccion - 1]
    }
}

export function agregar(mascota, atencion){
    if(mascota === undefined){
        mascota = mascotas[Math.floor(Math.random() * mascotas.length)]
    }

    if(atencion === undefined){
        const servicios = Array.from(
            Servicios.values(),
            servicio => servicio.Nombre
        )
        const CedNumPart = Math.floor(Math.random() * 9000000000) + 1000000000
        const TutorCedula = `C.C ${CedNumPart}`
        const motivoConsulta = seleccionarOpcionDeLista("Seleccione el servicio", servicios)
        const Prioridad = seleccionarOpcionDeLista(
            "Seleccione la prioridad",
            ["Urgente", "Generico"]
        )
        const MinutoLlegada = Math.floor(Math.random() * (12 * 60 - 8 * 60 + 1)) + 8 * 60
        const HoraLLegada = `${Math.floor(MinutoLlegada / 60).toString().padStart(2, "0")}:${(MinutoLlegada % 60).toString().padStart(2, "0")}`

        atencion = { TutorCedula, HoraLLegada, motivoConsulta, Prioridad }
    }

    if(typeof mascota !== "string" || mascota.trim() === ""){
        throw new TypeError("mascota debe ser un nombre no vacio.")
    }

    if(atencion === null || typeof atencion !== "object"){
        throw new TypeError("atencion debe ser un objeto con los datos del turno.")
    }

    const paciente = new PacienteVetCola(
        mascota,
        atencion.TutorCedula,
        atencion.HoraLLegada,
        atencion.motivoConsulta,
        atencion.Prioridad
    )

    Inst_LinkedPila.Apilar(paciente)
    HistorialAccionesPila.RegistrarAccion({
        deshacer: () => {
            if(Inst_LinkedPila.VerTope() !== paciente){
                throw new Error("La pila cambio; no se puede deshacer esta agregacion de forma segura.")
            }
            Inst_LinkedPila.Desapilar()
        },
        rehacer: () => Inst_LinkedPila.Apilar(paciente),
    })

    console.log("Paciente agregado a la pila.")
    console.table(paciente)
    return paciente
}

export function eliminar(mascota, condicion){
    if(mascota === undefined){
        mascota = prompts("Ingrese el nombre de la mascota a eliminar ")
    }

    if(condicion === undefined){
        condicion = () => true
    }

    if(typeof mascota !== "string" || mascota.trim() === ""){
        throw new TypeError("mascota debe ser un nombre no vacio.")
    }

    if(typeof condicion !== "function"){
        throw new TypeError("condicion debe ser una funcion.")
    }

    const contenidoAntes = obtenerContenidoPila()
    const indice = contenidoAntes.findIndex(
        paciente => paciente.PETname === mascota && condicion(paciente)
    )

    if(indice === -1){
        console.log("No se encontro esa mascota en la pila.")
        return null
    }

    const eliminado = contenidoAntes[indice]
    const contenidoDespues = contenidoAntes.filter((_, posicion) => posicion !== indice)
    reemplazarContenidoPila(contenidoDespues)

    HistorialAccionesPila.RegistrarAccion({
        deshacer: () => reemplazarContenidoPila(contenidoAntes),
        rehacer: () => reemplazarContenidoPila(contenidoDespues),
    })

    console.log("Paciente eliminado de la pila.")
    console.table(eliminado)
    return eliminado
}

export function deshacer(){
    const resultado = HistorialAccionesPila.Deshacer()
    if(!resultado){
        console.log("No hay acciones para deshacer.")
    }else{
        console.log("Accion de pila deshecha.")
    }
    return resultado
}

export function rehacer(){
    const resultado = HistorialAccionesPila.Rehacer()
    if(!resultado){
        console.log("No hay acciones para rehacer.")
    }else{
        console.log("Accion de pila rehecha.")
    }
    return resultado
}

function esCategoriaValida(categoria){
    return categoria !== null &&
        typeof categoria === "object" &&
        typeof categoria.Nombre === "string" &&
        Array.isArray(categoria.Servicios) &&
        Array.isArray(categoria.Subcategorias)
}

function enumerarCategorias(categoria, ruta = [], resultado = []){
    const rutaActual = [...ruta, categoria.Nombre]
    resultado.push({
        categoria,
        ruta: rutaActual.join(" / "),
    })

    for(const subcategoria of categoria.Subcategorias){
        enumerarCategorias(subcategoria, rutaActual, resultado)
    }

    return resultado
}

function buscarCategoria(nombre, categoria = catalogo){
    if(categoria.Nombre === nombre){
        return categoria
    }

    for(const subcategoria of categoria.Subcategorias){
        const encontrada = buscarCategoria(nombre, subcategoria)
        if(encontrada !== null){
            return encontrada
        }
    }

    return null
}

function seleccionarCategoriaCatalogo(){
    const opciones = enumerarCategorias(catalogo)
    console.log("Seleccione una categoria del catalogo:")

    for(let i = 0; i < opciones.length; i++){
        console.log(`N° ${i + 1} - ${opciones[i].ruta}`)
    }

    while(true){
        const seleccion = Number(prompts("Ingrese el numero de opcion deseada "))
        if(!Number.isInteger(seleccion) || seleccion < 1 || seleccion > opciones.length){
            console.log("Numero de opcion ingresado invalido.")
            continue
        }

        return opciones[seleccion - 1].categoria
    }
}

function resolverCategoria(categoria){
    if(categoria === undefined){
        return seleccionarCategoriaCatalogo()
    }

    if(typeof categoria === "string"){
        const encontrada = buscarCategoria(categoria)
        if(encontrada === null){
            throw new RangeError(`No existe la categoria "${categoria}" en el catalogo.`)
        }
        return encontrada
    }

    if(!esCategoriaValida(categoria)){
        throw new TypeError("categoria debe ser un nombre o un nodo valido del catalogo.")
    }

    return categoria
}

export function contarServicios(categoria, mostrarResultado = true){
    const categoriaActual = resolverCategoria(categoria)
    let total = categoriaActual.Servicios.length

    for(const subcategoria of categoriaActual.Subcategorias){
        total += contarServicios(subcategoria, false)
    }

    if(mostrarResultado){
        console.log(
            `Servicios en ${categoriaActual.Nombre} y sus subcategorias: ${total}`
        )
    }

    return total
}

export function listarCatalogo(categoria = catalogo, nivel = 0, imprimir = true){
    const categoriaActual = resolverCategoria(categoria)
    if(!Number.isInteger(nivel) || nivel < 0){
        throw new RangeError("nivel debe ser un entero mayor o igual a cero.")
    }

    const sangriaCategoria = "  ".repeat(nivel)
    const sangriaServicio = "  ".repeat(nivel + 1)
    const lineas = [`${sangriaCategoria}${categoriaActual.Nombre}`]

    for(const servicio of categoriaActual.Servicios){
        const precio = new Intl.NumberFormat("es-CO").format(servicio.Precio)
        lineas.push(`${sangriaServicio}- ${servicio.Nombre}: $${precio}`)
    }

    for(const subcategoria of categoriaActual.Subcategorias){
        lineas.push(...listarCatalogo(subcategoria, nivel + 1, false))
    }

    if(imprimir){
        console.log(lineas.join("\n"))
    }

    return lineas
}

export function profundidad(categoria, mostrarResultado = true){
    const categoriaActual = resolverCategoria(categoria)
    let profundidadHijas = 0

    for(const subcategoria of categoriaActual.Subcategorias){
        profundidadHijas = Math.max(
            profundidadHijas,
            profundidad(subcategoria, false)
        )
    }

    const resultado = profundidadHijas + 1
    if(mostrarResultado){
        console.log(`Profundidad de ${categoriaActual.Nombre}: ${resultado}`)
    }

    return resultado
}

function normalizarNombreServicio(nombre){
    return nombre
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase()
}

function coincideNombreServicio(nombreCatalogo, nombreBuscado){
    const nombreNormalizado = normalizarNombreServicio(nombreCatalogo)
    const busquedaNormalizada = normalizarNombreServicio(nombreBuscado)

    if(nombreNormalizado === busquedaNormalizada){
        return true
    }

    if(!busquedaNormalizada.includes("\uFFFD")){
        return false
    }

    const partesEscapadas = busquedaNormalizada
        .split("\uFFFD")
        .map(parte => parte.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    const patron = partesEscapadas.join("[\\s\\S]")
    return new RegExp(`^${patron}$`).test(nombreNormalizado)
}

function enumerarServiciosCatalogo(categoria, ruta, resultado = []){
    for(const servicio of categoria.Servicios){
        resultado.push({
            servicio,
            ruta: [...ruta, servicio.Nombre],
        })
    }

    for(const subcategoria of categoria.Subcategorias){
        enumerarServiciosCatalogo(
            subcategoria,
            [...ruta, subcategoria.Nombre],
            resultado
        )
    }

    return resultado
}

function seleccionarServicioCatalogo(categoria){
    const rutaCategoria = encontrarRutaCategoria(categoria) || [categoria.Nombre]
    const opciones = enumerarServiciosCatalogo(categoria, rutaCategoria)

    if(opciones.length === 0){
        console.log(`No hay servicios en ${categoria.Nombre} ni en sus subcategorias.`)
        return null
    }

    console.log("Seleccione el servicio que desea buscar:")
    for(let i = 0; i < opciones.length; i++){
        const { servicio, ruta } = opciones[i]
        const precio = new Intl.NumberFormat("es-CO").format(servicio.Precio)
        console.log(`N° ${i + 1} - ${ruta.join(" > ")} ($${precio})`)
    }

    while(true){
        const seleccion = Number(prompts("Ingrese el numero de opcion deseada "))
        if(!Number.isInteger(seleccion) || seleccion < 1 || seleccion > opciones.length){
            console.log("Numero de opcion ingresado invalido.")
            continue
        }

        return opciones[seleccion - 1]
    }
}

export function buscarServicio(categoria, nombre, mostrarResultado = true, servicioObjetivo = null){
    const categoriaActual = resolverCategoria(categoria)
    if(nombre === undefined){
        const seleccion = seleccionarServicioCatalogo(categoriaActual)
        if(seleccion === null){
            return null
        }
        nombre = seleccion.servicio.Nombre
        servicioObjetivo = seleccion.servicio
    }

    if(typeof nombre !== "string" || nombre.trim() === ""){
        throw new TypeError("nombre debe ser un texto no vacio.")
    }

    nombre = nombre.trim()
    let encontrado = null

    for(const servicio of categoriaActual.Servicios){
        if(
            servicioObjetivo === null
                ? coincideNombreServicio(servicio.Nombre, nombre)
                : servicio === servicioObjetivo
        ){
            encontrado = servicio
            break
        }
    }

    if(encontrado === null){
        for(const subcategoria of categoriaActual.Subcategorias){
            encontrado = buscarServicio(
                subcategoria,
                nombre,
                false,
                servicioObjetivo
            )
            if(encontrado !== null){
                break
            }
        }
    }

    if(mostrarResultado){
        if(encontrado === null){
            console.log(`No se encontro el servicio "${nombre}" en ${categoriaActual.Nombre}.`)
        }else{
            console.log("Servicio encontrado:")
            console.table(encontrado)
        }
    }

    return encontrado
}

function encontrarRutaCategoria(categoriaBuscada, categoriaActual = catalogo, ruta = []){
    const rutaActual = [...ruta, categoriaActual.Nombre]
    if(categoriaActual === categoriaBuscada){
        return rutaActual
    }

    for(const subcategoria of categoriaActual.Subcategorias){
        const rutaEncontrada = encontrarRutaCategoria(
            categoriaBuscada,
            subcategoria,
            rutaActual
        )
        if(rutaEncontrada !== null){
            return rutaEncontrada
        }
    }

    return null
}

export function rutaDeServicio(
    categoria,
    nombre,
    ruta = null,
    mostrarResultado = true,
    servicioObjetivo = null
){
    const categoriaActual = resolverCategoria(categoria)
    if(nombre === undefined){
        const seleccion = seleccionarServicioCatalogo(categoriaActual)
        if(seleccion === null){
            return null
        }
        nombre = seleccion.servicio.Nombre
        servicioObjetivo = seleccion.servicio
    }

    if(typeof nombre !== "string" || nombre.trim() === ""){
        throw new TypeError("nombre debe ser un texto no vacio.")
    }

    nombre = nombre.trim()
    const rutaCategoria = ruta === null
        ? encontrarRutaCategoria(categoriaActual) || [categoriaActual.Nombre]
        : ruta
    let rutaEncontrada = null

    for(const servicio of categoriaActual.Servicios){
        if(
            servicioObjetivo === null
                ? coincideNombreServicio(servicio.Nombre, nombre)
                : servicio === servicioObjetivo
        ){
            rutaEncontrada = [...rutaCategoria, servicio.Nombre]
            break
        }
    }

    if(rutaEncontrada === null){
        for(const subcategoria of categoriaActual.Subcategorias){
            rutaEncontrada = rutaDeServicio(
                subcategoria,
                nombre,
                [...rutaCategoria, subcategoria.Nombre],
                false,
                servicioObjetivo
            )
            if(rutaEncontrada !== null){
                break
            }
        }
    }

    if(mostrarResultado){
        if(rutaEncontrada === null){
            console.log(`No se encontro el servicio "${nombre}" en ${categoriaActual.Nombre}.`)
        }else{
            console.log(`Ruta del servicio: ${rutaEncontrada.join(" > ")}`)
        }
    }

    return rutaEncontrada
}

function sumarPreciosServicios(categoria){
    let total = categoria.Servicios.reduce(
        (suma, servicio) => suma + servicio.Precio,
        0
    )

    for(const subcategoria of categoria.Subcategorias){
        total += sumarPreciosServicios(subcategoria)
    }

    return total
}

export function precioPaquete(categoria, mostrarResultado = true){
    const categoriaActual = resolverCategoria(categoria)
    const subtotal = sumarPreciosServicios(categoriaActual)
    const precioFinal = subtotal * 0.9

    if(mostrarResultado){
        console.log(`Subtotal: $${new Intl.NumberFormat("es-CO").format(subtotal)}`)
        console.log("Descuento aplicado una sola vez: 10%")
        console.log(`Precio del paquete: $${new Intl.NumberFormat("es-CO").format(precioFinal)}`)
    }

    return precioFinal
}

export function serviciosEnRango(categoria, min, max, imprimir = true){
    const categoriaActual = resolverCategoria(categoria)
    if(min === undefined){
        min = Number(prompts("Ingrese el precio minimo "))
    }
    if(max === undefined){
        max = Number(prompts("Ingrese el precio maximo "))
    }

    if(!Number.isFinite(min) || !Number.isFinite(max) || min > max){
        throw new RangeError("El rango debe tener precios numericos y min <= max.")
    }

    const encontrados = categoriaActual.Servicios.filter(
        servicio => servicio.Precio >= min && servicio.Precio <= max
    )

    for(const subcategoria of categoriaActual.Subcategorias){
        encontrados.push(...serviciosEnRango(subcategoria, min, max, false))
    }

    if(imprimir){
        if(encontrados.length === 0){
            console.log("No hay servicios dentro del rango indicado.")
        }else{
            console.table(encontrados)
        }
    }

    return encontrados
}

function costoTotalIterativo(lista){
    let total = 0
    let nodoActual = lista.Alpha

    while(nodoActual !== null){
        const costo = nodoActual.ShrodingerBox.MontoConsult
        if(!Number.isFinite(costo)){
            throw new TypeError("Cada atencion debe tener un MontoConsult numerico.")
        }
        total += costo
        nodoActual = nodoActual.Proximo
    }

    return total
}

function agregarAtencionDePrueba(lista, mascota, idServicio, fecha){
    const servicio = Servicios.get(idServicio)
    if(servicio === undefined){
        throw new RangeError(`No existe el servicio de prueba ${idServicio}.`)
    }

    lista.NewNodoEnd(new Paciente_veterinario(
        "C.C. 1000000000",
        mascota,
        fecha,
        "Gato",
        servicio.Nombre,
        servicio.Precio,
        4,
        "Dra. Ríos"
    ))
}

function compararResultadosRecursivos(lista, mascota){
    const condicion = atencion => atencion.PetName === mascota
    const busquedaIterativa = lista.BusquedaNodo(condicion)
    const busquedaRecursiva = lista.buscarRecursivo(condicion)
    const busquedaCoincide = busquedaIterativa === false
        ? busquedaRecursiva === false
        : busquedaRecursiva !== false &&
            busquedaIterativa[0] === busquedaRecursiva[0]
    const tamanioIterativo = lista.TamañoListTupo()
    const tamanioRecursivo = lista.tamanioRecursivo()
    const costoIterativo = costoTotalIterativo(lista)
    const costoRecursivo = lista.costoTotalRecursivo()

    return {
        TamanioIterativo: tamanioIterativo,
        TamanioRecursivo: tamanioRecursivo,
        CostoIterativo: costoIterativo,
        CostoRecursivo: costoRecursivo,
        BusquedaCoincide: busquedaCoincide,
        ResultadosCoinciden:
            tamanioIterativo === tamanioRecursivo &&
            costoIterativo === costoRecursivo &&
            busquedaCoincide,
    }
}

export function VerificarRecursividadHistoriales(){
    const historialLola = new Link_vagons()
    agregarAtencionDePrueba(historialLola, "Lola", "ERT544", "2025-02-02")
    agregarAtencionDePrueba(historialLola, "Lola", "RUT723", "2025-03-15")
    agregarAtencionDePrueba(historialLola, "Lola", "YIT981", "2025-05-20")

    const historialToby = new Link_vagons()
    agregarAtencionDePrueba(historialToby, "Toby", "ERT544", "2025-01-10")
    agregarAtencionDePrueba(historialToby, "Toby", "ASH722", "2025-04-04")
    agregarAtencionDePrueba(historialToby, "Toby", "ROL782", "2025-06-11")

    const historialMia = new Link_vagons()
    agregarAtencionDePrueba(historialMia, "Mía", "MAR092", "2025-02-18")

    const resultados = {
        Lola: compararResultadosRecursivos(historialLola, "Lola"),
        Toby: compararResultadosRecursivos(historialToby, "Toby"),
        "Mía": compararResultadosRecursivos(historialMia, "Mía"),
    }

    if(
        !resultados.Lola.ResultadosCoinciden ||
        !resultados.Toby.ResultadosCoinciden ||
        !resultados["Mía"].ResultadosCoinciden
    ){
        throw new Error("Los resultados recursivos no coinciden con los iterativos.")
    }

    console.table(resultados)
    console.log("Los tamaños, costos y busquedas coinciden en los tres historiales.")
    return resultados
}

export function ImprimirHistorialAlReves(){
    return Inst_linkedList.imprimirAlReves()
}

export function ProbarTamanioRecursivo100000(){
    const cantidadAtenciones = 100000
    const servicio = Servicios.get("ERT544")
    if(servicio === undefined){
        throw new Error("No se encontro el servicio base para generar atenciones.")
    }

    const historial = new Link_vagons()
    const inicioGeneracion = Date.now()

    for(let i = 0; i < cantidadAtenciones; i++){
        historial.NewNodoEnd(new Paciente_veterinario(
            `C.C. ${1000000000 + i}`,
            mascotas[i % mascotas.length],
            "2025-01-01",
            Especies[i % Especies.length],
            servicio.Nombre,
            servicio.Precio,
            i % 20,
            Veterinarios[i % Veterinarios.length]
        ))
    }

    console.log(
        `${cantidadAtenciones} atenciones generadas en ${Date.now() - inicioGeneracion} ms.`
    )
    console.log(`Tamanio iterativo almacenado: ${historial.TamañoListTupo()}`)

    try{
        const tamanioRecursivo = historial.tamanioRecursivo()
        console.log(`Tamanio recursivo: ${tamanioRecursivo}`)
        return tamanioRecursivo
    }catch(error){
        if(error instanceof RangeError && /call stack/i.test(error.message)){
            console.log(`tamanioRecursivo no pudo terminar: ${error.message}`)
            console.log(
                "La recursion necesita O(n) memoria auxiliar para sus marcos; el limite de pila de llamadas se alcanzo."
            )
            return null
        }

        throw error
    }
}