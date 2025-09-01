//cambiar estilos a elementos unicos
const estilo_unico = document.getElementById('estilo-unico');
const cajas_estilos = document.querySelectorAll('#estilos .caja'); 

estilo_unico.style.backgroundColor = 'red';
estilo_unico.style.textAlign = 'center';
estilo_unico.style.color = 'black';
estilo_unico.style.fontSize = '70px';
//cambiar estilos a elementos multiples estilos teniendo en cuenta su contenedor padre
cajas_estilos.forEach((caja, index) => {
    
    caja.style.border = '2px dashed blue';

}
);

//Manipulacion de clases 
estilo_unico.classList.add('active')