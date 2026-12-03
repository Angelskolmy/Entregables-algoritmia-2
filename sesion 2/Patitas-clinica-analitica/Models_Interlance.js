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

    }],

    ["OFT560",{
        Nombre: "Valoración oftalmológica",
        Precio: 56000,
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

export let catalogo = {
    Nombre: "Patitas",
    Servicios: [],
    Subcategorias: [
        {
            Nombre: "Prevención",
            Servicios: [Servicios.get("ERT544"), Servicios.get("RUT723")],
            Subcategorias: []
        },
        {
            Nombre: "Consultas",
            Servicios: [],
            Subcategorias: [
                {
                    Nombre: "Traumatología",
                    Servicios: [Servicios.get("ASH722")],
                    Subcategorias: [
                        {
                            Nombre: "Imágenes",
                            Servicios: [Servicios.get("ROL782")],
                            Subcategorias: []
                        }
                    ]
                }
            ]
        },
        {
            Nombre: "Cirugías",
            Servicios: [Servicios.get("MAR092"), Servicios.get("YIT981")],
            Subcategorias: [
                {
                    Nombre: "Seguimiento",
                    Servicios: [Servicios.get("KAR458")],
                    Subcategorias: []
                }
            ]
        },
        {
            Nombre: "Especializada",
            Servicios: [],
            Subcategorias: [
                {
                    Nombre: "Oftalmología",
                    Servicios: [Servicios.get("OFT560")],
                    Subcategorias: []
                }
            ]
        }
    ]
};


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

    tamanioRecursivo(){
        return this._tamanioRecursivo(this.Alpha)
    }

    _tamanioRecursivo(nodo){
        if(nodo === null){
            return 0
        }

        return 1 + this._tamanioRecursivo(nodo.Proximo)
    }

    costoTotalRecursivo(){
        return this._costoTotalRecursivo(this.Alpha)
    }

    _costoTotalRecursivo(nodo){
        if(nodo === null){
            return 0
        }

        const costo = nodo.ShrodingerBox.MontoConsult
        if(!Number.isFinite(costo)){
            throw new TypeError("Cada atencion debe tener un MontoConsult numerico.")
        }

        return costo + this._costoTotalRecursivo(nodo.Proximo)
    }

    buscarRecursivo(condicion){
        if(typeof condicion !== "function"){
            throw new TypeError("condicion debe ser una funcion.")
        }

        const encontrado = this._buscarRecursivo(this.Alpha, condicion)
        return encontrado === null ? false : [encontrado]
    }

    _buscarRecursivo(nodo, condicion){
        if(nodo === null){
            return null
        }

        if(condicion(nodo.ShrodingerBox)){
            return nodo
        }

        return this._buscarRecursivo(nodo.Proximo, condicion)
    }

    imprimirAlReves(){
        const impresos = this._imprimirAlReves(this.Alpha)
        if(impresos === 0){
            console.log("La lista no contiene atenciones.")
        }
        return impresos
    }

    _imprimirAlReves(nodo){
        if(nodo === null){
            return 0
        }

        const impresos = this._imprimirAlReves(nodo.Proximo)
        console.log(nodo.ShrodingerBox)
        return impresos + 1
    }

}  

export class PacienteVetCola{ 

    constructor(PETname=0, TutorCedula=0, HoraLLegada=0, motivoConsulta=0, Prioridad=0){ 

        this.PETname= PETname 
        this.TutorCedula= TutorCedula 
        this.HoraLLegada= HoraLLegada 
        this.motivoConsulta = motivoConsulta
        this.Prioridad= Prioridad
    }

}

export class Linked_Cola{ 


    constructor(Genesis= null, Jaula=0, Apocalipto= null){ 

        this.Genesis= Genesis 
        this.Jaula= Jaula 
        this.Apocalipto= Apocalipto

    }

    encolar(dato){
        const nuevoNodo = new PlankNode(dato)

        if(this.Estavacia()){
            this.Genesis = nuevoNodo
            this.Apocalipto = nuevoNodo
        }
        else{
            this.Apocalipto.Proximo = nuevoNodo
            this.Apocalipto = nuevoNodo
        }

        this.Jaula++
        return true
    }

    Desencolar(){
        if(this.Estavacia()){
            return null
        }

        const dato = this.Genesis.ShrodingerBox
        this.Genesis = this.Genesis.Proximo
        this.Jaula--

        if(this.Genesis === null){
            this.Apocalipto = null
        }

        return dato
    }

    VerFrente(){
        return this.Estavacia() ? null : this.Genesis.ShrodingerBox
    }

    Estavacia(){
        return this.Genesis === null
    }

    LenCola(){
        return this.Jaula
    }

    BuscarNodoEnCola(condicion){
        let nodoActual = this.Genesis
        let posicion = 0

        let DicKost=0

        while(nodoActual !== null){
            if(condicion(nodoActual.ShrodingerBox)){
                return DicKost={
                    dato: nodoActual.ShrodingerBox,
                    posicion,
                }
            }

            nodoActual = nodoActual.Proximo
            posicion++
        }

        return null
    }

    listarCola(){
        let DatosCola = []
        let nodoActual = this.Genesis

        while(nodoActual !== null){
            DatosCola.push(nodoActual.ShrodingerBox)
            nodoActual = nodoActual.Proximo
        }

        console.table(DatosCola)
        return DatosCola
    }

}

export class RecepcionClinica{

    constructor(){
        this.urgencias = new Linked_Cola()
        this.generales = new Linked_Cola()
    }

    registrarLlegada(turno){
        if(turno.Prioridad === "Urgente"){
            return this.urgencias.encolar(turno)
        }

        if(turno.Prioridad === "Generico"){
            return this.generales.encolar(turno)
        }

        throw new RangeError(`Prioridad no reconocida: ${turno.Prioridad}`)
    }

    llamarSiguiente(){
        if(!this.urgencias.Estavacia()){
            return this.urgencias.Desencolar()
        }

        if(!this.generales.Estavacia()){
            return this.generales.Desencolar()
        }

        return null
    }
}

export class PilaEnlazada {
    constructor() {
        this.Tope = null
        this.Tamanio = 0
    }

    Apilar(dato) {
        const nuevoNodo = new PlankNode(dato, this.Tope)
        this.Tope = nuevoNodo
        this.Tamanio++
    }

    Desapilar() {
        if (this.EstaVacia()) {
            return null
        }

        const dato = this.Tope.ShrodingerBox
        this.Tope = this.Tope.Proximo
        this.Tamanio--

        return dato
    }

    VerTope() {
        return this.EstaVacia() ? null : this.Tope.ShrodingerBox
    }

    EstaVacia() {
        return this.Tope === null
    }

    LenPila() {
        return this.Tamanio
    }

    listarPila() {
        const datosPila = []
        let nodoActual = this.Tope

        while(nodoActual !== null){
            datosPila.push(nodoActual.ShrodingerBox)
            nodoActual = nodoActual.Proximo
        }

        console.table(datosPila)
        return datosPila
    }
}

export class HistorialDeshacerRehacer {
    constructor() {
        this.PilaDeshacer = new PilaEnlazada()
        this.PilaRehacer = new PilaEnlazada()
    }

    RegistrarAccion(accion) {
        if (
            accion === null ||
            typeof accion !== "object" ||
            typeof accion.deshacer !== "function" ||
            typeof accion.rehacer !== "function"
        ) {
            throw new TypeError("La accion debe incluir funciones deshacer y rehacer.")
        }

        this.PilaDeshacer.Apilar(accion)

        while (!this.PilaRehacer.EstaVacia()) {
            this.PilaRehacer.Desapilar()
        }

        return true
    }

    Deshacer() {
        const accion = this.PilaDeshacer.VerTope()
        if (accion === null) {
            return false
        }

        accion.deshacer()
        this.PilaDeshacer.Desapilar()
        this.PilaRehacer.Apilar(accion)
        return true
    }

    Rehacer() {
        const accion = this.PilaRehacer.VerTope()
        if (accion === null) {
            return false
        }

        accion.rehacer()
        this.PilaRehacer.Desapilar()
        this.PilaDeshacer.Apilar(accion)
        return true
    }
}