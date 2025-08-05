import { Schema , model } from "mongoose";

const userSchema = new Schema({
  name:{
    type: String,
    require: true
  },
  email:{
    type: String,
    unique:true,
    require: true
  },
  password:{
    type: String,
    require: true
  },
  phone:{
    type: String,
    require: true
  },
  age:{
    type: Number,
    min:18,
    max:60
  },
})

const UserModel = model("User", userSchema)
export default UserModel