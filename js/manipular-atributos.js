const btnFacebook = document.getElementById('btnfacebook');
const inmagenUnica = document.querySelector('#imagen-unica');


btnFacebook.innerHTML = '<img src="img/facebook.png" alt="Facebook">';
inmagenUnica.setAttribute('alt', 'texto alternativo agregado con js')
btnFacebook.setAttribute('href', 'https://web.facebook.com/?_rdc=1&_rdr#')