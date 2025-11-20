let alumnos = [];


class Alumno {
    constructor(nombre, apellidos, email, telefono, fechaNacimiento, dni){
        this.id = generarID();
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.email = email;
        this.telefono = telefono;
        this.fechaNacimiento = fechaNacimiento;
        this.dni = dni;
        this.evaluaciones = [];

        alumnos.push(this);
    }
}

class Evaluaciones {
    constructor(nombre, nota, comentarios){
        this.nombre = nombre;
        this.nota = nota;
        this.comentarios = comentarios;
    }
}

function generarID(){
    return Date.now();
}

function comprobarStringsVacios(string){
    return string.length == 0;
}

function comprobarEmail(email){
    let expresionReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return expresionReg.test(email) && !comprobarStringsVacios(email);
}

function comprobarTelefono(telefono){
    let expresionReg = /^\d{9,12}$/;
    return expresionReg.test(telefono) && !comprobarStringsVacios(telefono);
}

function registrarAlumnos(nombre, apellidos, email, telefono, fechaNacimiento, dni){

    let comprobarNombre = !comprobarStringsVacios(nombre);
    let comprobarApellidos = !comprobarStringsVacios(apellidos);
    let emailValido = !comprobarEmail(email);
    let telefonoValido = !comprobarTelefono(telefono);
    let fechaNacimientoValida = !comprobarStringsVacios(fechaNacimiento);
    let dniValido = !comprobarStringsVacios(dni);

    if(comprobarNombre && comprobarApellidos && emailValido && telefonoValido && fechaNacimientoValida && dniValido){
        console.log("Entrado al if");
        return new Alumno(nombre, apellidos, email, telefono, fechaNacimiento, dni);
    }
    else {
        return
    }
}


function obtenerAlumnoPorId(){
    let id ="";
    let existAlumno = alumnos.find(alumno => alumno.id === id);

    console.log(existAlumno ? "Alumno Existe" : "Alumno no existe");
}

