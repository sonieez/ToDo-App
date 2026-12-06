import { Router } from "express"
import prisma from "../lib/prisma.js";

const router = Router();

router.get('/', async (req, res) => {
  try{
    const todos = await prisma.todo.findMany({ orderBy: { createdAt: 'desc'}})
    res.json(todos);
  } catch (err) {
    res.status(500).json({message: "Failed to load todos"})
    console.error(err);    
  }
});

export default router