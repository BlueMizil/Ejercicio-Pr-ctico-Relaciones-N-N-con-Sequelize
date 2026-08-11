# Relaciones N-N con Sequelize: Peliculas, Actores y asignacion con transaccion

## Requisitos
- Node.js instalado
- Un proyecto de Supabase (o PostgreSQL local) con una base de datos creada

## Instalacion

1. Instalar dependencias:
   ```
   npm install
   ```
2. Copiar `.env.example` como `.env`:
   ```
   cp .env.example .env
   ```
3. Completar el `.env` con los datos de tu proyecto de Supabase (Project
   Settings > Database > Connection parameters) y dejar `DB_SSL=true`.
   Si usaras PostgreSQL local en vez de Supabase, poner `DB_SSL=false`.
4. Iniciar el servidor:
   ```
   npm start
   ```
5. Abrir en el navegador: `http://localhost:3000`

Al iniciar, Sequelize crea automaticamente las tablas `peliculas`, `actores`
y `peliculas_actores` si todavia no existen (usando `sequelize.sync()`).

## Endpoints

- `GET /peliculas` - lista todas las peliculas con sus actores
- `POST /peliculas` - crea una pelicula (body: `titulo`, `anio`, opcional `actorIds`)
- `GET /actores` - lista todos los actores con sus peliculas
- `POST /actores` - crea un actor (body: `nombre`, `fecha_nacimiento`)
- `POST /asignar-actor` - asigna un actor a una pelicula usando una transaccion
  (body: `pelicula_id`, `actor_id`)
