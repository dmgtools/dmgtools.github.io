// Repositorios inventados para las pruebas
export const nuevo = (cambios = {}) => ({
  nombre: 'mi-app-nueva', descripcion: 'Ordena <b>fotos</b> & "vídeos" por fecha', web: null, temas: ['fotos'], lenguaje: 'Rust', licencia: 'MIT',
  creado: '2027-03-01T10:00:00Z', icono: false,
  version: { etiqueta: 'v0.1.0', fecha: '2027-03-02T10:00:00Z', archivos: [
    { nombre: 'mi-app-0.1.0-windows-x64.zip', bytes: 3_000_000, enlace: 'https://github.com/dmgtools/mi-app-nueva/releases/download/v0.1.0/a.zip' },
    { nombre: 'mi-app-0.1.0-setup.exe', bytes: 2_000_000, enlace: 'https://github.com/dmgtools/mi-app-nueva/releases/download/v0.1.0/a.exe' },
    { nombre: 'mi-app_0.1.0_amd64.deb', bytes: 2_000_000, enlace: 'https://github.com/dmgtools/mi-app-nueva/releases/download/v0.1.0/a.deb' },
    { nombre: 'SHA256SUMS.txt', bytes: 300, enlace: 'https://github.com/dmgtools/mi-app-nueva/releases/download/v0.1.0/SHA256SUMS.txt' },
  ] },
  ...cambios,
});
