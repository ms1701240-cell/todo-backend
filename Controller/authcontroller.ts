import { Response,Request } from "express";
import User from "../models/User";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


const JWT_SECRET = process.env.JWT_SECRET as string ;
export const SignUp= async(req:Request,res:Response):Promise<void>=>{
try{
const {name,email,password}=req.body;//1-بحط اللي المستخدم مله في الفورم في علبه الطلب واسمائهم دي اللي انا كاتبهاا في الاوبجيكت دي بتبقي اسماء النيم بتاعتهم في اتش تي ام ال 
const exsistinguser=await User.findOne({email});//2-بتاكد هل الايميل اللي كتبه المستخدم موجود قبل كده ولا لا 
if(exsistinguser){
res.status(400).json({ message: 'User already exists.' });
    return
}
const passwordHash=await bcrypt.hash(password,10);//3-اعمل هاش للباسورد 

const newUser=new User({name,email,passwordHash});//4- اخزن بيانات المستخدم الجديده اللي سجلها واحفظها في مونجو
await newUser.save();

res.status(201).json({ message: 'User registered successfully!' });
}catch(error){
    res.status(500).json({ message: 'Server error', error });
}
};

export const SignIn=async(req:Request,res:Response):Promise<void>=>{
    try{
       const{email,password}=req.body;
       const user=await User.findOne({email});
       if (!user) {
      res.status(400).json({ message: 'Invalid credentials.' });
      return;
    }
    const ismatchpassword=await bcrypt.compare(password,user.passwordHash);
    if (!ismatchpassword) {
      res.status(400).json({ message: 'Invalid credentials.' });
      return;
    }

   const token = jwt.sign({ userId: user._id, email: user.email }, JWT_SECRET, { expiresIn: '1d' });
   res.status(200).json({
      message: 'Logged in successfully',
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
    }catch(error){
        res.status(500).json({ message: 'Server error', error });
    }
}
