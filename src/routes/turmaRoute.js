import express from "express";
import {
  listarTurmas,
  cadastrarTurma
} from "../controllers/turmaController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Turmas
 *   description: Gerenciamento de turmas
 */

/**
 * @swagger
 * /turmas:
 *   get:
 *     summary: Listar turmas
 *     tags: [Turmas]
 *     responses:
 *       200:
 *         description: Lista de turmas
 */
router.get("/", listarTurmas);

/**
 * @swagger
 * /turmas:
 *   post:
 *     summary: Criar turma
 *     tags: [Turmas]
 *     responses:
 *       201:
 *         description: Turma criada
 */
router.post("/", cadastrarTurma);

export default router;