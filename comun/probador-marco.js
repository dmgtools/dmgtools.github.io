
// Solo en el probador: la página del marco se pone en claro o en oscuro cuando se lo piden.
addEventListener('message', (ev) => {
  if (ev.source === parent && ['light', 'dark'].includes(ev.data)) document.documentElement.style.colorScheme = ev.data;
});
