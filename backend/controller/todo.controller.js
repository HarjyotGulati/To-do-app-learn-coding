import Todo from "../model/todo.model.js";

export const createTodo = async(req,res)=>{
    const todo = new Todo({
        text:req.body.text,
        completed:req.body.completed,
        user:req.user._id
    });
    try{
        const newTodo = await todo.save();
        res.status(201).json({
            message:"Todo created successfully",
            data:newTodo
        })
    }catch(err){
        res.status(500).json({
            message:"Internal Server Error."
        })
        console.log(err);
    }
}

export const getTodo = async(req,res)=>{
    try{
        const todos = await Todo.find({user:req.user._id})
        res.status(200).json({
            message:"Todos Fetched Successfully.",
            data:todos
        })
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            message:"Internal server error."
        })
    }
}

export const updateTodo = async(req,res)=>{
    try{
        const todo = await Todo.findByIdAndUpdate(req.params.id,req.body,{new:true});
        res.status(200).json({
            message:"Todo updated successfully.",
            data:todo
        })
    }
    catch(err){
        res.status(500).json({
            message:"Internal server error."
        })
    }
}

export const deleteTodo = async(req,res)=>{
    try{
       const todo =  await Todo.findByIdAndDelete(req.params.id);
        if(!todo){
            return res.status(404).json({
                message:"Todo not found."
            })
        }
     res.status(200).json({message:"Todo deleted successfully."});
    }catch(err){
        res.status(500).json({
            message:"Internal server error."
        })
        console.log(err);
    }
}