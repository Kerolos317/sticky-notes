import NoteModel from "../../DB/models/Note.model.js";


const createSingleNote = async (req , res , next)=>{
  try {
    const userId = req.userId
    const {title , content} = req.body
    const note = await NoteModel.create({title , content , userId})
    res.status(201).json({ message: "Note created", note });
  } catch (error) {
    res.status(500).json({ message: "Note doesn't  created", error: err.message });
  }
}


const updateNote = async (req , res , next)=>{
  try {
    const userId = req.userId
    const {noteId} = req.params

    const note = await NoteModel.findOne({_id:noteId , userId})
    if (!note) {
      return res.status(404).json({message:"note not found or not authorized"})
    }
    const updatedNote = await NoteModel.findByIdAndUpdate(
      noteId,
      req.body,
      {new:true , runValidators:true}
    )
    res.status(200).json({message:"note Updated" , note:updatedNote})
  } catch (error) {
    res.status(500).json({message: "Update note failed", error: error.message})
  }
}

const replaceNote = async (req, res) => {
  try {
    const { noteId } = req.params;
    const userId = req.userId;
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Both title and content are required for replacement" });
    }

    const note = await NoteModel.findOne({ _id: noteId, userId });
    if (!note) {
      return res.status(404).json({ message: "Note not found or unauthorized" });
    }

    const replaced = await NoteModel.findByIdAndUpdate(
      noteId,
      { title, content, userId },
      { new: true, runValidators: true,}
    );

    res.status(200).json({ message: "Note replaced", note: replaced });
  } catch (err) {
    res.status(500).json({ message: "Replace note failed", error: err.message });
  }
};


const updateTitle = async (req, res) => {
  try {
    const userId = req.userId;
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const result = await NoteModel.updateMany(
      { userId },
      { title },
      { runValidators: true }
    );

    res.status(200).json({message: "All notes updated",});

  } catch (error) {
    res.status(500).json({ message: "Update all titles failed", error: error.message });
  }
};


export const deleteNoteById = async (req, res) => {
  try {
    const { noteId } = req.params;
    const userId = req.userId;

    const note = await NoteModel.findOneAndDelete({ _id: noteId, userId });

    if (!note) {
      return res.status(404).json({ message: "Note not found or unauthorized" });
    }

    res.status(200).json({ message: "Note deleted", note });

  } catch (error) {
    res.status(500).json({ message: "Delete note failed", error: error.message });
  }
};


const paginateAndSortNotes = async (req, res) => {
  try {
    const userId = req.userId;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const notes = await NoteModel.find({ userId })
      .sort({ createdAt: -1 }) 
      .skip(skip)
      .limit(limit);

    res.status(200).json({ page, limit, count: notes.length, notes });

  } catch (error) {
    res.status(500).json({ message: "Pagination failed", error: error.message });
  }
};


const getNoteById = async (req, res) => {
  try {
    const userId = req.userId;
    const { id: noteId } = req.params;

    const note = await NoteModel.findOne({ _id: noteId, userId });

    if (!note) {
      return res.status(404).json({ message: "Note not found or unauthorized" });
    }

    res.status(200).json({ note });

  } catch (error) {
    res.status(500).json({ message: "Failed to get note", error: error.message });
  }
};


const getNoteByExactContent = async (req, res) => {
  try {
    const userId = req.userId;
    const { content } = req.query;

    if (!content) {
      return res.status(400).json({ message: "Content is required in query" });
    }

    const note = await NoteModel.findOne({ userId, content });

    if (!note) {
      return res.status(404).json({ message: "Note not found with that content" });
    }

    res.status(200).json({ note });

  } catch (error) {
    res.status(500).json({ message: "Failed to get note", error: error.message });
  }
};


const getNotesWithUser = async (req, res) => {
  try {
    const userId = req.userId;

    const notes = await NoteModel.find({ userId })
      .select("title userId createdAt")
      .populate({
        path: "userId",
        select: "email -_id"
      });

    res.status(200).json({ count: notes.length, notes });

  } catch (error) {
    res.status(500).json({ message: "Failed to get notes with user", error: error.message });
  }
};


const aggregateNotes = async (req, res) => {
  try {
    const userId = req.userId;
    const { title } = req.query;

    const pipeline = [
      {
        $match: {
          userId: userId
        }
      },
      {
        $lookup: {
          from: "users", 
          localField: "userId",
          foreignField: "_id",
          as: "userInfo"
        }
      },
      {
        $unwind: "$userInfo"
      },
      {
        $project: {
          title: 1,
          content: 1,
          createdAt: 1,
          "userInfo.name": 1,
          "userInfo.email": 1
        }
      }
    ];

    if (title) {
      pipeline.unshift({
        $match: {
          userId: userId,
          title: { $regex: title, $options: "i" }
        }
      });
    }

    const notes = await NoteModel.aggregate(pipeline);

    res.status(200).json({ count: notes.length, notes });

  } catch (error) {
    res.status(500).json({ message: "Aggregation failed", error: error.message });
  }
};


const deleteAllNotes = async (req, res) => {
  try {
    const userId = req.userId;

    const result = await NoteModel.deleteMany({ userId });

    res.status(200).json({
      message: "All notes deleted",
      deletedCount: result.deletedCount
    });

  } catch (error) {
    res.status(500).json({ message: "Failed to delete notes", error: error.message });
  }
};



export default  {
  createSingleNote,
  updateNote,
  replaceNote,
  updateTitle,
  deleteNoteById,
  paginateAndSortNotes,
  getNoteById,
  getNoteByExactContent,
  getNotesWithUser,
  aggregateNotes,
  deleteAllNotes

}