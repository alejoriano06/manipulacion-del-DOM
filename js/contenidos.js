//cambiar contenidos a elementos unicos

const caja_unica = document.getElementById('caja-unica')
const titulo2 = document.querySelector(' #titulo2')

caja_unica.innerText = 'cambio en el texto #1'
caja_unica.innerHTML = 'cambio en el texto #2'
caja_unica.textContent = 'cambio en el texto #3'
titulo2.innerText = 'Manipulación de estilos css y clases'

// cambiar contenidos a elemntos multiples

const cajass = document.querySelectorAll('.caja-contenidos');

cajass.forEach((caja, index) => {

    caja.textContent = 'caja multiple numero ' + index;
    caja.style.color = 'red';
    caja.style.fontSize = '45px';
    caja.style.textAlign = 'right'

}

);

