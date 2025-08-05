import mongoose from 'mongoose';

const connectDB = async () =>{
  try {
    const result = await mongoose.connect("mongodb://127.0.0.1:27017/sticky-notes");
    // console.log(result);
    console.log("DB connected ✅");
    
  } catch (error) {
    console.log(`Fail to connect on DB ` , error);
    
  }
}


export default connectDB