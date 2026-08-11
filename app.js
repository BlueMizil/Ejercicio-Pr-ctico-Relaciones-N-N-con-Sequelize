import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sequelize } from './models/index.js';
import peliculasRoutes from './routes/peliculas.routes.js';
import actoresRoutes from './routes/actores.routes.js';
import asignarRoutes from './routes/asignar.routes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static('public'));

app.use('/peliculas', peliculasRoutes);
app.use('/actores', actoresRoutes);
app.use('/asignar-actor', asignarRoutes);

const PORT = process.env.PORT || 3000;

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log('Conexion a la base de datos establecida y tablas sincronizadas');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('No se pudo conectar a la base de datos:', error);
  });
