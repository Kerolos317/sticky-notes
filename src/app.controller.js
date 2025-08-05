import express from 'express';
import connectDB from './DB/connection.db.js';
import userController from './modules/user/user.controller.js';
import noteController from './modules/note/note.controller.js';

function bootstrap() {
  const app = express()
  const port = 3000
  //DB connect
  connectDB()
  // convert buffer data
  app.use(express.json())

  //app-routes
  app.use("/users" ,userController)
  app.use("/notes" ,noteController)
  app.all('{/*dummy}' , (req ,res) =>{
    res.json({message : "In-valid route"})
  })
  app.listen(port, () => console.log(`Server app listening on port ${port}🚀`))
}

export default bootstrap