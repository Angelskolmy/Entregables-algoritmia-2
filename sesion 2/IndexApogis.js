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
    Estado1

}from "./Patitas-clinica-analitica/controlador.js" 

import{ 

    reksailen

}from "./Patitas-clinica-analitica/ReportePatitas.js"

while(true){    

    console.log(`
        
        opciones disponibles del sistema 

        1- Listar registros

        2- Generador de nodos
        
        3- Eliminar Nodo

        4- Estado de lista

        5- Buscar Nodo

        6- Reporte general

        7-

        8-

        9-

        10-  

        0- salir de motor patitas
        
    `)


    let OpIndexApogis 

    while(true){ 

        OpIndexApogis= Number(prompts("ingrese numero de opcion deseado ")) 

        if( OpIndexApogis<0 || OpIndexApogis>10 || !Number.isInteger(OpIndexApogis)){ 
            console.log("opcion selecionada no valida") 
            continue
        } 

        break
    } 

    if(OpIndexApogis == 1){  

        let opcrock= Number(prompts(" 1 Listar historial / 2 Listar Linked Lis "))

        while(opcrock != 1 && opcrock != 2){  
            console.log("opcion ingresada invalida") 
            opcrock= Number(prompts(" 1 Listar historial / 2 Listar Linked Lis "))
        } 

        if(opcrock == 1){ 
            Listar_Historial() 
        } 
        else if(opcrock == 2){ 
            ListarLinked_list()
        }

        continue
    } 

    else if(OpIndexApogis == 2){ 
        
        let opcrock1= Number(prompts(" 1 Generador Automatico/ 2 Generaodr manual "))

        while(opcrock1 != 1 && opcrock1 != 2){  
            console.log("opcion ingresada invalida") 
            opcrock1= Number(prompts(" 1 Listar historial / 2 Listar Linked Lis "))
        } 

        if(opcrock1 == 1){ 
            GeneratorAuto()
        } 
        else if(opcrock1 == 2){ 
            GeneradorManual()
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
        
        continue
    }

    else if(OpIndexApogis == 8){ 
        
        continue
    }

    else if(OpIndexApogis == 9){ 
        
        continue
    }

    else if(OpIndexApogis == 10){ 
        
        continue
    }

    else if(OpIndexApogis == 0){ 
        
        console.log("salio del programa") 
        break
    }

}