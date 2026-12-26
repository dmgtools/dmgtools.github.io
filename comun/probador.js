// Cambia la página del marco según lo elegido y lo recuerda para la próxima visita.
const vista = document.getElementById('vista');
const resumen = document.getElementById('resumen');
const CLAVE = 'probador-dmgtools';
let elegido = { diseno: document.documentElement.dataset.diseno, textos: document.documentElement.dataset.textos, pantalla: 'ancha', modo: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' };
try {
  elegido = { ...elegido, ...JSON.parse(localStorage.getItem(CLAVE)) };
} catch { /* sin memoria: se empieza por la opción activa */ }

const marcada = (clave) => document.querySelector(`input[name="${clave}"]:checked`);
for (const clave of Object.keys(elegido)) (document.querySelector(`input[name="${clave}"][value="${CSS.escape(elegido[clave])}"]`) ?? document.querySelector(`input[name="${clave}"]`))?.click();

function ponerModo() {
  vista.style.colorScheme = elegido.modo;
  vista.contentWindow?.postMessage(elegido.modo, '*');
}
vista.addEventListener('load', ponerModo);

function mostrar() {
  for (const clave of Object.keys(elegido)) elegido[clave] = marcada(clave)?.value;
  const pagina = `${elegido.diseno}/textos-${elegido.textos}.html`;
  if (vista.getAttribute('src') !== pagina) vista.src = pagina;
  ponerModo();
  document.body.classList.toggle('movil', elegido.pantalla === 'movil');
  resumen.textContent = `diseño ${elegido.diseno} con textos ${elegido.textos}`;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(elegido));
  } catch { /* sin memoria */ }
}
document.addEventListener('change', mostrar);
mostrar();
