import{
    prompts, 
    Historial, 
    Veterinarios, 
    Servicios, 
    mascotas, 
    Paciente_veterinario, 
    Link_vagons, 
    Especies

}from "./Models_Interlance.js"  

export let Inst_linkedList= new Link_vagons()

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