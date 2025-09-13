import express from 'express';
import { createTodo,getTodo,updateTodo,deleteTodo} from '../controller/todo.controller.js';
import {authenticate} from '../middleware/authorize.js'

const router  = express.Router()

router.use(authenticate);

router.post("/create",createTodo);
router.get("/fetch",getTodo);
router.put("/update/:id",updateTodo);
router.delete("/delete/:id",deleteTodo);

export default router;