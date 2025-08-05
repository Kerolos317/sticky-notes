import mongoose, { Schema , model } from "mongoose";

const noteSchema = new Schema({
  title: {
    type: String,
    required: true,
    validate: {
      validator: function(value) {
        return value !== value.toUpperCase();
      },
      message: "Title must not be entirely uppercase."
    }
  },
  content:{
    type: String,
    require: true
  },
  userId:{
    type: Schema.ObjectId,
    ref:"User",
    require: true
  },
},{
  timestamps:true,

})

const NoteModel = model("Note", noteSchema) || mongoose.models.Note
export default NoteModel