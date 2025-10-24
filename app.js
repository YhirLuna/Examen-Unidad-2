const inptNombre = document.getElementById('inptNombre');
const inptAnimal = document.getElementById('inptAnimal');
const inptEdad = document.getElementById('inptEdad');
const inptRaza = document.getElementById('inptRaza');
const inptEstado = document.getElementById('inptEstado');

const btnSave = document.getElementById('btnSave');
const btnRemove = document.getElementById('btnRemove');

btnSave.addEventListener('click', () => {
    const person = {
        nombre: inptNombre.value,
        animal: inptAnimal.value,
        edad: inptEdad.value,
        raza: inptRaza.value,
        estado: inptEstado.value,
    };
    localStorage.setItem('person', JSON.stringify(person));
    console.log('Datos guardados en el local Storage', person);
});


btnRemove.addEventListener('click', () => {
    localStorage.removeItem('person');
    console.log('Datos borrados del local Storage');
});


document.addEventListener('DOMContentLoaded', () => {
    const dataLocal = localStorage.getItem('person');

    if(dataLocal){
        console.log(dataLocal);

        const personx = JSON.parse(dataLocal);
        
        inptNombre.value = personx.nombre;
        inptAnimal.value = personx.animal;
        inptEdad.value = personx.edad;
        inptRaza.value = personx.raza;
        inptEstado.value = personx.estado;

        
    }else{
        console.log('No hay datos');

    }
});
