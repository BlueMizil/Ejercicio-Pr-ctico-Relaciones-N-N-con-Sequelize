// URL base de la API. Como el frontend se sirve desde el mismo
// servidor Express, usamos rutas relativas ('/peliculas', etc).

const listaPeliculas = document.getElementById('lista-peliculas');
const listaActores = document.getElementById('lista-actores');
const selectPelicula = document.getElementById('asignar-pelicula');
const selectActor = document.getElementById('asignar-actor');
const mensaje = document.getElementById('mensaje');

function mostrarMensaje(texto, esError = false) {
  mensaje.textContent = texto;
  mensaje.style.color = esError ? 'crimson' : 'green';
}

// Trae las peliculas desde la API y las pinta en pantalla,
// ademas de rellenar el <select> del formulario de asignacion
async function cargarPeliculas() {
  const respuesta = await fetch('/peliculas');
  const peliculas = await respuesta.json();

  listaPeliculas.innerHTML = '';
  selectPelicula.innerHTML = '';

  peliculas.forEach((pelicula) => {
    const nombresActores = pelicula.Actors && pelicula.Actors.length
      ? pelicula.Actors.map((a) => a.nombre).join(', ')
      : 'sin actores asignados';

    const item = document.createElement('li');
    item.textContent = `${pelicula.titulo} (${pelicula.anio}) - ${nombresActores}`;
    listaPeliculas.appendChild(item);

    const opcion = document.createElement('option');
    opcion.value = pelicula.id;
    opcion.textContent = pelicula.titulo;
    selectPelicula.appendChild(opcion);
  });
}

// Trae los actores desde la API y los pinta en pantalla,
// ademas de rellenar el <select> del formulario de asignacion
async function cargarActores() {
  const respuesta = await fetch('/actores');
  const actores = await respuesta.json();

  listaActores.innerHTML = '';
  selectActor.innerHTML = '';

  actores.forEach((actor) => {
    const nombresPeliculas = actor.Peliculas && actor.Peliculas.length
      ? actor.Peliculas.map((p) => p.titulo).join(', ')
      : 'sin peliculas asignadas';

    const item = document.createElement('li');
    item.textContent = `${actor.nombre} - ${nombresPeliculas}`;
    listaActores.appendChild(item);

    const opcion = document.createElement('option');
    opcion.value = actor.id;
    opcion.textContent = actor.nombre;
    selectActor.appendChild(opcion);
  });
}

document.getElementById('form-pelicula').addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const titulo = document.getElementById('pelicula-titulo').value;
  const anio = document.getElementById('pelicula-anio').value;

  try {
    const respuesta = await fetch('/peliculas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo, anio }),
    });

    if (!respuesta.ok) {
      const error = await respuesta.json();
      throw new Error(error.error || 'No se pudo crear la pelicula');
    }

    mostrarMensaje('Pelicula creada correctamente');
    evento.target.reset();
    await cargarPeliculas();
  } catch (error) {
    mostrarMensaje(error.message, true);
  }
});

document.getElementById('form-actor').addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const nombre = document.getElementById('actor-nombre').value;
  const fecha_nacimiento = document.getElementById('actor-fecha').value;

  try {
    const respuesta = await fetch('/actores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, fecha_nacimiento }),
    });

    if (!respuesta.ok) {
      const error = await respuesta.json();
      throw new Error(error.error || 'No se pudo crear el actor');
    }

    mostrarMensaje('Actor creado correctamente');
    evento.target.reset();
    await cargarActores();
  } catch (error) {
    mostrarMensaje(error.message, true);
  }
});

document.getElementById('form-asignar').addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const pelicula_id = selectPelicula.value;
  const actor_id = selectActor.value;

  try {
    const respuesta = await fetch('/asignar-actor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pelicula_id, actor_id }),
    });

    if (!respuesta.ok) {
      const error = await respuesta.json();
      throw new Error(error.error || 'No se pudo asignar el actor');
    }

    mostrarMensaje('Actor asignado correctamente a la pelicula');
    await cargarPeliculas();
    await cargarActores();
  } catch (error) {
    mostrarMensaje(error.message, true);
  }
});

// Carga inicial al abrir la pagina
cargarPeliculas();
cargarActores();
