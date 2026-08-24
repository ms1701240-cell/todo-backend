import { Schema, model } from 'mongoose';
export interface ITask{
    title:string;
    completed:boolean

};
const TaskSchema=new Schema<ITask>({
    title:{required:true,type:String},
    completed:{required:true,type:Boolean,default:false}
    
});

export default model<ITask>('Task',TaskSchema);