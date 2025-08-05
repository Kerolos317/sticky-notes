import { Router } from "express";
import noteService from "./note.service.js";
import auth from "../user/auth.middleware.js";
const router = Router()



router.post('/' ,auth ,  noteService.createSingleNote)
router.patch('/all' ,auth ,  noteService.updateTitle)
router.patch('/:noteId' ,auth ,  noteService.updateNote)
router.put('/replace/:noteId' ,auth ,  noteService.replaceNote)
router.delete('/:noteId' ,auth ,  noteService.deleteNoteById)
router.get('/paginate-sort' ,auth ,  noteService.paginateAndSortNotes)
router.get('/note-by-content' ,auth ,  noteService.getNoteByExactContent)
router.get("/note-with-user", auth, noteService.getNotesWithUser);
router.get("/aggregate", auth, noteService.aggregateNotes);
router.get('/:id' ,auth ,  noteService.getNoteById)
router.delete("/", auth, noteService.deleteAllNotes);




export default router