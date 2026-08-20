const correo = document.getElementById("inpemail");
const contraseña = document.getElementById("inpcontraseña");
const enviar = document.getElementById("enviar");

const validarCorreo = () => {

    const valor = correo.value.trim();

    if (valor === "") {
        alert("El correo no puede estar vacío");
        return false;
    }

    if (valor.length < 3) {
        alert("El correo debe tener mínimo 3 caracteres");
        return false;
    }

    if (!valor.includes("@")) {
        alert("El correo debe tener @");
        return false;
    }

    if (!valor.includes(".")) {
        alert("El correo debe tener .");
        return false;
    }

    return true;
};


const validarContraseña = () => {
    let cont = 0;
    const valor = contraseña.value;

    if (valor.length < 8) {
        alert("La contraseña debe tener mínimo 8 caracteres");
        return false;
    }

    if (!/[A-Z]/.test(valor)) {
        alert("Debe tener al menos una letra mayúscula");
        return false;
    }
    
    if (!/[0-9]/.test(valor)) {
        alert("Debe tener al menos un número");
        return false;
    }
    const sm_c=()=>{
        cont+1
    };
    return true ;
};


enviar.addEventListener("click", (evento) => {

    evento.preventDefault();

    if (validarCorreo() && validarContraseña()) {
        alert("¡Datos correctos!");
    }

});
