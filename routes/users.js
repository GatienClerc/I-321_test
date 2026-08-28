/***********************************************************************************************************************
 * Program name :           routes/users.js
 * Description :            API off the table users
 * Author :                 Gatien Clerc
 * Creation date :          11.03.2026
 * Modified by :            Thierry Perroud
 * Modification date :      25.03.2026
 * Version :                0.1.7
 **********************************************************************************************************************/
"use strict";
import express from 'express';

import { CRUD } from "../database/database-connection.js";

const router = express.Router();



/**
 * @swagger
 * /api/users:
 *   get:
 *     tags:
 *       - Users
 *     summary: Get all users
 *     description: Retrieve a list of users.
 *     parameters:
 *       - in: query
 *         name: name
 *         required: false
 *         schema:
 *           type: string
 *         description: Search users by name
 *         example: one
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Number of results to return
 *         example: 10
 *     responses:
 *       200:
 *         description: Liste des utilisateur
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 name:
 *                   type: integer
 *       400:
 *         description: Bad request
 *       404:
 *         description: Page not found
 *       500:
 *         description: Internal server error
 */
router.get('/', auth, async (req, res) => {
  try {
    // Variables
    const column = req.query.column;
    const filter = req.query.filter;
    const limit = parseInt(req.query.limit);

    // Reading the entries
    const allUsers = await CRUD.getAllFromEntity("users", column, filter, limit);
    res.status(200).json(allUsers);
  }
  catch (error) {
    res.status(500).json({error: error.message});
  }
})

export default router;