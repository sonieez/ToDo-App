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

router.post('/', async (req, res) => {
  try{
    const { text } = req.body;
    if (typeof text !== "string" || text.trim() === "" || text.trim().length > 200 ) {
      res.status(400).json({message: "Invalid todo"})
      return;
    } 
    const todo = await prisma.todo.create({data : { text: text.trim() }})
    res.status(201).json(todo);
  } catch (err) {
    console.error(err);
    res.status(500).json({message: "Failed to add a todo"})
  }
})

export default router