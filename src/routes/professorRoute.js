import express from "express";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Professores
 *   description: Gerenciamento de professores
 */

/**
 * @swagger
 * /professores:
 *   get:
 *     summary: Listar professores
 *     tags: [Professores]
 *     responses:
 *       200:
 *         description: Lista de professores
 */

router.get("/", (req, res) => {
  res.status(200).json([]);
});

export default router;