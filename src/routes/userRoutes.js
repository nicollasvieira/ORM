import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Criar Usuário (CREATE)
router.post("/users", async (req, res) => {
    try {
        const { name, email, age } = req.body;
        const user = await User.create({ name, email, age });
        res.json(user);
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
});

// Listar Usuários (READ)
router.get("/users", async (req, res) => {
    const users = await User.findAll();
    res.json(users);
});

export default router;