import { Router } from 'express';
import { Actor, Pelicula } from '../models/index.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const actores = await Actor.findAll({
      include: {
        model: Pelicula,
        through: { attributes: [] },
      },
    });
    res.json(actores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener los actores' });
  }
});

router.post('/', async (req, res) => {
  const { nombre, fecha_nacimiento } = req.body;

  if (!nombre || !fecha_nacimiento) {
    return res
      .status(400)
      .json({ error: 'nombre y fecha_nacimiento son obligatorios' });
  }

  try {
    const nuevoActor = await Actor.create({ nombre, fecha_nacimiento });
    res.status(201).json(nuevoActor);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear el actor' });
  }
});

export default router;
