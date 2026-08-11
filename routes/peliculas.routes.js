import { Router } from 'express';
import { Pelicula, Actor } from '../models/index.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const peliculas = await Pelicula.findAll({
      include: {
        model: Actor,
        through: { attributes: [] },
      },
    });
    res.json(peliculas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener las peliculas' });
  }
});

router.post('/', async (req, res) => {
  const { titulo, anio, actorIds } = req.body;

  if (!titulo || !anio) {
    return res.status(400).json({ error: 'titulo y anio son obligatorios' });
  }

  try {
    const nuevaPelicula = await Pelicula.create({ titulo, anio });

    if (Array.isArray(actorIds) && actorIds.length > 0) {
      await nuevaPelicula.addActors(actorIds);
    }

    const peliculaConActores = await Pelicula.findByPk(nuevaPelicula.id, {
      include: { model: Actor, through: { attributes: [] } },
    });

    res.status(201).json(peliculaConActores);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res
        .status(409)
        .json({ error: 'Ya existe una pelicula con ese titulo' });
    }
    console.error(error);
    res.status(500).json({ error: 'Error al crear la pelicula' });
  }
});

export default router;
