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

router.put('/:id', async (req, res) => {
  try{
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({message: "Invalid id"})
      return;
    }
    const { text, isDone } = req.body;
    const data = {};
    if (text !== undefined) {
      if (typeof text !== "string" || text.trim() === "" || text.trim().length > 200 ) {
        res.status(400).json({message: "Invalid text"})
        return;
      } 
      data.text = text.trim();
    }  
    if (isDone !== undefined) {
      if (typeof isDone !== "boolean") {
        res.status(400).json({message: "Invalid isDone"})
        return;
      }
      data.isDone = isDone;
    }

    if (Object.keys(data).length === 0) {
      res.status(400).json({message: "Nothing to update"})
      return;
    }

    const todo = await prisma.todo.findUnique({ where: { id } });
    if (!todo) {
      res.status(404).json({message: "Todo not found"})
      return;
    }

    const updated = await prisma.todo.update({ where: { id }, data });
    res.json(updated);

  } catch(err) {
    console.error(err);
    res.status(500).json({message: "Failed to update a todo"})
  }
})

router.delete('/:id', async (req, res) => {
  try{
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({message: "Invalid id"})
      return;
    }
    const todo = await prisma.todo.findUnique({where: {id}});
    if (!todo) {
      res.status(404).json({message: "Todo not found"})
      return;
    }
    await prisma.todo.delete({where: {id}});
    res.status(204).send()

  } catch(err) {
    console.error(err);
    res.status(500).json({message: "Failed to delete a todo"})
  }
})

export default router