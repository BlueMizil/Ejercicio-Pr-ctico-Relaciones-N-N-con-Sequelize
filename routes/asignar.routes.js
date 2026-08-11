import { Router } from 'express';
import { sequelize, Pelicula, Actor, PeliculasActores } from '../models/index.js';

const router = Router();

router.post('/', async (req, res) => {
  const { pelicula_id, actor_id } = req.body;

  if (!pelicula_id || !actor_id) {
    return res
      .status(400)
      .json({ error: 'pelicula_id y actor_id son obligatorios' });
  }

  try {
    const resultado = await sequelize.transaction(async (t) => {
      const pelicula = await Pelicula.findByPk(pelicula_id, { transaction: t });
      const actor = await Actor.findByPk(actor_id, { transaction: t });

      if (!pelicula) {
        throw new Error('La pelicula indicada no existe');
      }
      if (!actor) {
        throw new Error('El actor indicado no existe');
      }
      const vinculo = await PeliculasActores.create(
        { pelicula_id, actor_id },
        { transaction: t }
      );

      return { pelicula, actor, vinculo };
    });

    res.status(201).json({
      mensaje: 'Actor asignado correctamente a la pelicula',
      pelicula: resultado.pelicula,
      actor: resultado.actor,
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
});

export default router;
