import  Express  from "express";
import cors from 'cors';
import { Request,Response } from "express";
import tasks,{ITask} from "./models/Tasks";
import mongoose from "mongoose";
import dontenv from "dotenv";
import { SignIn, SignUp } from "./Controller/authcontroller";

dontenv.config();
const app=Express();
app.use(cors());
app.use(Express.json());

const PORT = process.env.PORT || 5000;

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/taskdb';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully'))
  .catch((err) => console.log('DB Connection Error:', err));

  app.get('/api/tasks',async(req:Request,res:Response)=>{
    try{
       const task=await tasks.find();
       res.json(task);
    }catch(err: any){
        res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/tasks',async(req:Request,res:Response)=>{
    try{
         const box=new tasks({title:req.body.title});
        const savedbox= await box.save();
        res.json(savedbox);
    }catch(err:any){
        res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/tasks/:id',async(req:Request,res:Response)=>{
  try{
      const updatetask=await tasks.findByIdAndUpdate(
        req.params.id,
        { title: req.body.title, completed: req.body.completed },
      { new: true }
      );
      res.json(updatetask);
  }catch (err: any) {
    res.status(400).json({ error: err.message });
  }
  });

  app.delete('/api/tasks/:id', async (req: Request, res: Response) => {
  try {
    await tasks.findByIdAndDelete(req.params.id);
    res.json({ message: 'Task deleted successfully' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});
app.post('/api/auth/signup', SignUp);
app.post('/api/auth/signin', SignIn);


 