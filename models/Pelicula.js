import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Pelicula = sequelize.define(
  'Pelicula',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    titulo: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
    },
    anio: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: 'peliculas',
    timestamps: false,
  }
);

export default Pelicula;
