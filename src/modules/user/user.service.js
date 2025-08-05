import UserModel from "../../DB/models/User.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


const encrypt = (text) => {
  return Buffer.from(text).toString("base64");
};

const signup = async (req, res, next) => {
  try {
    const { name, email, password, phone, age } = req.body;

    const checkEmailExist = await UserModel.findOne({ email });
    if (checkEmailExist) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const encryptedPhone = encrypt(phone);

    const user = await UserModel.create({
      name,
      email,
      password: hashedPassword,
      phone: encryptedPhone,
      age,
    });

    res.status(201).json({ message: "User created", id: user._id });
  } catch (err) {
    res.status(500).json({ message: "Signup failed", error: err.message });
  }
};


const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const checkUserExist = await UserModel.findOne({ email });    
    if (!checkUserExist) {
      return res.status(400).json({ message: "User doesn't exist" });
    }

    const isMatch = await bcrypt.compare(password, checkUserExist.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { userId: checkUserExist._id },
      "secret-key",
      { expiresIn: "1h" }
    );

    res.status(200).json({ message: "Login successful", token });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
};


const updateUser  = async (req , res , next)=>{
  try {
    const userId = req.userId;
    const updatedData = req.body

    if (updatedData.password) {
      return res.status(400).json({message:"password can't update"})
    }

    if (updatedData.email) {
      const emailExist = await UserModel.findOne({email : updatedData.email , _id:{$ne:userId}})
      if (emailExist) {
        return res.status(400).json({message:"Email already Exist"})
      }
    }

    const updatedUser = await UserModel.findByIdAndUpdate(userId , updatedData , {new: true})
    res.status(200).json({message:"User Updated" , user:updatedUser} )
  } catch (error) {
    res.status(500).json({ message: "Update failed", error: error.message });
  }
}


const deleteUser  = async (req , res , next)=>{
  try {
    const userId = req.userId;

    await UserModel.findByIdAndDelete(userId)
    res.status(200).json({message:"User deleted"} )
  } catch (error) {
    res.status(500).json({ message: "Delete failed", error: error.message });
  }
}


const getUser  = async (req , res , next)=>{
  try {
    const userId = req.userId;

    const user = await UserModel.findById(userId)
    res.status(200).json({user: user} )
  } catch (error) {
    res.status(500).json({ message: "get user failed", error: error.message });
  }
}


export default {
  signup,
  login,
  updateUser,
  deleteUser,
  getUser

};
