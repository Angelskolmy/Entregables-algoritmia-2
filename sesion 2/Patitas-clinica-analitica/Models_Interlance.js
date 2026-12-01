import PromptSync from  "prompt-sync";
export const prompts= PromptSync();   

export let Historial= new Map([

    ["NXLRC08770",{ 

        CedulaDueño:"C.C 2679652828", 
        PetName:"Lucky", 
        DateServ:"2029-11-08", 
        Especie:"Perro", 
        MotivoConsulta:"Vacunación anual", 
        MontoConsult:85000, 
        EdadPet:"12", 
        PetVeterinario:"Dr. Gómez",

    }],

])

export let Veterinarios= ["Dra. Ríos", "Dr. Gómez"] 

export let Servicios= new Map ([ 

    ["ERT544",{ 

        Nombre:"Vacunación anual", 
        Precio: 85000,

    }], 

    ["RUT723",{ 

        Nombre: "Control de peso", 
        Precio: 40000,

    }], 

    ["YIT981",{ 

        Nombre:"Limpieza dental", 
        Precio: 150000,

    }], 

    ["ASH722",{ 

        Nombre: "Consulta por cojera", 
        Precio: 60000,

    }],

    ["ROL782",{ 

        Nombre:"Radiografía de pata", 
        Precio:120000,

    }], 

    ["MAR092",{ 

        Nombre:"Esterilización", 
        Precio:280000,

    }], 

    ["KAR458",{ 

        Nombre: "Control posquirúrgico", 
        Precio: 0,

    }]

]);

export let mascotas = [
  "Max", "Luna", "Rocky", "Bella", "Coco",
  "Toby", "Mía", "Simba", "Nala", "Thor",
  "Lola", "Bruno", "Kira", "Zeus", "Canela",
  "Rufo", "Maya", "Rex", "Pelusa", "Duke",
  "Chispa", "Nina", "Oso", "Sasha", "Beto",
  "Pepita", "Firulais", "Mora", "Leo", "Daisy",
  "Garfield", "Tango", "Lucky", "Princesa", "Milo",
  "Ginger", "Boby", "Frida", "Chocolate", "Pancho",
  "Misu", "Sol", "Teo", "Perla", "Gato",
  "Trueno", "Cleo", "Bimba", "Copito", "Tigre"
]; 
 
export let Especies= ["Perro", "Gato", "Loro", "Tortuga"]


export class Paciente_veterinario{ 

    constructor(CedulaDueño=0, PetName=0, DateServ=0, Especie=0, MotivoConsulta=0, MontoConsult=0, EdadPet=0, PetVeterinario=0){  

        this.CedulaDueño= CedulaDueño
        this.PetName= PetName 
        this.DateServ= DateServ  
        this.Especie= Especie
        this.MotivoConsulta= MotivoConsulta  
        this.MontoConsult= MontoConsult 
        this.EdadPet= EdadPet    
        this.PetVeterinario= PetVeterinario
    }

} 


export class PlankNode{ 

    constructor(ShrodingerBox = 0, Proximo= null){ 

        this.ShrodingerBox= ShrodingerBox 
        this.Proximo= Proximo
    }

} 


export class Link_vagons{ 

    constructor( Alpha=null, Dimension=0, Omega=null){ 

        this.Alpha=Alpha 
        this.Dimension=Dimension 
        this.Omega=Omega 

    }   

    TamañoListTupo(){ 

        let tamaño= this.Dimension
        return tamaño
    } 

    EstadoContend(){

        if(this.Alpha == null && this.Omega == null){ 
            
            return true
        }
        else{ 
            return false
        }

    }

    listar_linkedList(){ 

        let Baclog= [] 

        let Position_actu= this.Alpha; 

        while( Position_actu != null){ 

            Baclog.push(Position_actu.ShrodingerBox)
            Position_actu= Position_actu.Proximo
        }

        console.table(Baclog)

    }


    NewNodoStart(PetPacient1){   

        if(this.Alpha == null){ 
            let newObject= new PlankNode(PetPacient1) 
            this.Alpha= newObject; 
            this.Omega= newObject
            this.Dimension++; 

            return true

        }
        else{ 

            let newObject= new PlankNode(PetPacient1) 
            newObject.Proximo= this.Alpha;
            this.Alpha= newObject; 
            this.Dimension++;

            return true

        }
    }  

    NewNodoEnd(PetPacient2){

        let instanceNode= new PlankNode(PetPacient2)

        if(this.Alpha == null){ 

            this.Alpha= instanceNode
            this.Omega= instanceNode
        }
        else{ 
            this.Omega.Proximo= instanceNode 
            this.Omega= instanceNode
        } 

        this.Dimension++;
    } 

    NewNodoBetwen(PetPacient3, Evalu){ 

        let ActuPosit= this.Alpha 

        while(ActuPosit!= null && !Evalu(ActuPosit.ShrodingerBox) ){ 
            ActuPosit= ActuPosit.Proximo; 
        }  

        if( ActuPosit== null){
            return false
        } 

        const NodoReal = new PlankNode(PetPacient3, ActuPosit.Proximo)
        ActuPosit.Proximo = NodoReal

        if (this.Omega === ActuPosit) {
            this.Omega = NodoReal
        }

        this.Dimension++
        return true
    } 

    BusquedaNodo(Evalu2){   

        if(this.Alpha == null){ 

            return false
        }

        let ResultNodeBuscq=[]

        let CicloPotActu= this.Alpha  

        while(CicloPotActu != null && !Evalu2(CicloPotActu.ShrodingerBox)){ 

            CicloPotActu= CicloPotActu.Proximo  
        }  

        if( CicloPotActu == null){ 
            return false
        } 

        ResultNodeBuscq.push(CicloPotActu) 

        return ResultNodeBuscq
        
    }

    EliminarNodoCondRept(Evalu3){ 

        if(this.Alpha == null){ 

            return false

        } 

        if(Evalu3(this.Alpha.ShrodingerBox)){ 

            const Delete= this.Alpha  
            this.Alpha= Delete.Proximo 

            if(this.Omega === Delete){ 
                this.Omega = this.Alpha
            }

            this.Dimension-- 
            return true

        } 

        let previusli= this.Alpha;
        let Present= this.Alpha.Proximo; 

        while(Present !== null){ 

            if(Evalu3(Present.ShrodingerBox)){  

                if (this.Omega === Present) {
                    this.Omega = previusli
                }

                previusli.Proximo= Present.Proximo;
                this.Dimension--;
                return true
            } 

            previusli= Present 
            Present= Present.Proximo
        } 

        return false

    } 

    EliminarNodoCondUnica( Value4, Value5){ 

        if(this.Alpha == null){ 
            return false
        } 

        if(Value4(this.Alpha.ShrodingerBox) && Value5(this.Alpha.ShrodingerBox)){ 
            
            const eliminado = this.Alpha
            this.Alpha = eliminado.Proximo

            if (this.Omega === eliminado) {
            this.Omega = this.Alpha
            }

            this.Dimension--
            return true
        } 

        let previusli= this.Alpha;
        let Present= this.Alpha.Proximo; 

        while(Present !== null){ 

            if(Value4(Present.ShrodingerBox) && Value5(Present.ShrodingerBox)){ 
                
                if (this.Omega === Present) {
                    this.Omega = previusli
                }
                
                previusli.Proximo= Present.Proximo;
                this.Dimension--;
                return true
            } 

            previusli= Present 
            Present= Present.Proximo
        }

        return false

    }

}