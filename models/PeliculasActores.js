import sequelize from '../config/database.js';

const PeliculasActores = sequelize.define(
  'PeliculasActores',
  {},
  {
    tableName: 'peliculas_actores',
    timestamps: false,
  }
);

export default PeliculasActores;
