import{
    prompts, 
    Historial, 
    Veterinarios, 
    Servicios, 
    mascotas, 
    Paciente_veterinario, 
    Link_vagons, 
    Especies

}from "./Patitas-clinica-analitica/Models_Interlance.js"  


import{ 
    GeneratorAuto,
    GeneradorManual,
    ListarLinked_list, 
    Listar_Historial, 
    Buscar_Nodo, 
    Elminar_Nodos, 
    Estado1, 
    GeneratorAutoCola, 
    GeneratorAutoPila,
    ListarCol, 
    BuscarNodoCola, 
    EstadoABsol, 
    DesligarPuesto, 
    primerTurno,
    SimularCola,
    ListarPila,
    agregar,
    eliminar,
    deshacer,
    rehacer,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango,
    VerificarRecursividadHistoriales,
    ImprimirHistorialAlReves,
    ProbarTamanioRecursivo100000

}from "./Patitas-clinica-analitica/controlador.js" 

import{ 

    reksailen

}from "./Patitas-clinica-analitica/ReportePatitas.js"

while(true){    

    console.log(`
        
        opciones disponibles del sistema 

        1- Listar registros

        2- Generador de nodos linke y cola
        
        3- Eliminar Nodo

        4- Estado de lista

        5- Buscar Nodo

        6- Reporte general

        7- Buscar paciente en cola

        8- Estado cola

        9- Desencolar primer turno

        10-  ver primer turno 

        11- Simular recepcion de la manana

        12- Agregar paciente a la pila

        13- Eliminar paciente de la pila

        14- Deshacer accion de pila

        15- Rehacer accion de pila

        16- Listar pila de pacientes

        17- Contar servicios de una categoria

        18- Imprimir catalogo completo

        19- Consultar profundidad de una categoria

        20- Buscar servicio en el catalogo

        21- Consultar ruta de un servicio

        22- Calcular precio del paquete

        23- Buscar servicios por rango de precio

        24- Comparar metodos recursivos con Lola, Toby y Mia

        25- Imprimir lista enlazada al reves

        26- Probar tamanio recursivo con 100000 atenciones

        0- salir de motor patitas
        
    `)


    let OpIndexApogis 

    while(true){ 

        OpIndexApogis= Number(prompts("ingrese numero de opcion deseado ")) 

        if( OpIndexApogis<0 || OpIndexApogis>26 || !Number.isInteger(OpIndexApogis)){
            console.log("opcion selecionada no valida") 
            continue
        } 

        break
    } 

    if(OpIndexApogis == 1){  

        let opcrock= Number(prompts(" 1 Listar historial / 2 Listar Linked Lis / 3 listar cola "))

        while(opcrock != 1 && opcrock != 2 && opcrock != 3){  
            console.log("opcion ingresada invalida") 
            opcrock= Number(prompts(" 1 Listar historial / 2 Listar Linked Lis/ 3 listar cola  "))
        } 

        if(opcrock == 1){ 
            Listar_Historial() 
        } 
        else if(opcrock == 2){ 
            ListarLinked_list()
        } 
        else if(opcrock == 3){ 
            ListarCol()
        }

        continue
    } 

    else if(OpIndexApogis == 2){ 
        
        let opcrock1= Number(prompts(" 1 Generador Automatico/ 2 Generador manual / 3 generar cola / 4 generar pila"))

        while(opcrock1 != 1 && opcrock1 != 2 && opcrock1 != 3 && opcrock1 != 4){  
            console.log("opcion ingresada invalida") 
            opcrock1= Number(prompts(" 1 Generador Automatico/ 2 Generador manual / 3 generar cola / 4 generar pila"))
        } 

        if(opcrock1 == 1){ 
            GeneratorAuto()
        } 
        else if(opcrock1 == 2){ 
            GeneradorManual()
        } 
        else if(opcrock1 == 3){ 
            GeneratorAutoCola()
        }
        else if(opcrock1 == 4){
            GeneratorAutoPila()
        }

        continue
    }

    else if(OpIndexApogis == 3){ 
        Elminar_Nodos()
        continue
    }

    else if(OpIndexApogis == 4){  

        Estado1()
        continue
    }

    else if(OpIndexApogis == 5){ 
        Buscar_Nodo()
        continue
    }

    else if(OpIndexApogis == 6){ 
        reksailen()
        continue
    }

    else if(OpIndexApogis == 7){ 
        BuscarNodoCola()
        continue
    }

    else if(OpIndexApogis == 8){ 
        EstadoABsol()
        continue
    }

    else if(OpIndexApogis == 9){ 
        DesligarPuesto()
        continue
    }

    else if(OpIndexApogis == 10){ 
        primerTurno()
        continue
    } 
    else if(OpIndexApogis == 11){ 
        SimularCola()
        continue
    }
    else if(OpIndexApogis == 12){ 
        agregar()
        continue
    }
    else if(OpIndexApogis == 13){ 
        eliminar()
        continue
    }
    else if(OpIndexApogis == 14){ 
        deshacer()
        continue
    }
    else if(OpIndexApogis == 15){ 
        rehacer()
        continue
    }
    else if(OpIndexApogis == 16){
        ListarPila()
        continue
    }
    else if(OpIndexApogis == 17){
        contarServicios()
        continue
    }
    else if(OpIndexApogis == 18){
        listarCatalogo()
        continue
    }
    else if(OpIndexApogis == 19){
        profundidad()
        continue
    }
    else if(OpIndexApogis == 20){
        buscarServicio()
        continue
    }
    else if(OpIndexApogis == 21){
        rutaDeServicio()
        continue
    }
    else if(OpIndexApogis == 22){
        precioPaquete()
        continue
    }
    else if(OpIndexApogis == 23){
        serviciosEnRango()
        continue
    }
    else if(OpIndexApogis == 24){
        VerificarRecursividadHistoriales()
        continue
    }
    else if(OpIndexApogis == 25){
        ImprimirHistorialAlReves()
        continue
    }
    else if(OpIndexApogis == 26){
        ProbarTamanioRecursivo100000()
        continue
    }

    else if(OpIndexApogis == 0){ 
        
        console.log("salio del programa") 
        break
    }

}