import sequelize from '../config/database.js';
import Pelicula from './Pelicula.js';
import Actor from './Actor.js';
import PeliculasActores from './PeliculasActores.js';


Pelicula.belongsToMany(Actor, {
  through: PeliculasActores,
  foreignKey: 'pelicula_id',
  otherKey: 'actor_id',
});

Actor.belongsToMany(Pelicula, {
  through: PeliculasActores,
  foreignKey: 'actor_id',
  otherKey: 'pelicula_id',
});

export { sequelize, Pelicula, Actor, PeliculasActores };
