import express from "express";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Notas
 *   description: Gerenciamento de notas
 */

/**
 * @swagger
 * /notas:
 *   get:
 *     summary: Listar notas
 *     tags: [Notas]
 *     responses:
 *       200:
 *         description: Lista de notas
 */

router.get("/", (req, res) => {
  res.status(200).json([]);
});

export default router;