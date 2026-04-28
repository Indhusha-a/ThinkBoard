import express from 'express';
import notesRoutes from './routes/notesRoutes.js';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import rateLimiter from './middleware/rateLimiter.js';
import cors from 'cors';


dotenv.config();
const app = express();
app.use(cors({
  origin: 'http://localhost:5173', // Allow requests from this origin
}));

// Connect to MongoDB
connectDB();
const PORT = process.env.PORT || 5001;

//Middleware
app.use(express.json()); //this middleware will parse JSON bodies: req.body
app.use(rateLimiter);



// app.use((req, res, next) => {
//   console.log(`request method is ${req.method} and request URL is ${req.url}`);
//   next();
// });

app.use("/api/notes", notesRoutes);

// app.get("/api/notes", (req, res) => {
//     //send something back to client
//     res.send("you got 10 notes");
// });

// app.post("/api/notes", (req, res) => {
//     //create a new note
//     res.status(201).json({ message: "note created" });
// });

// app.put("/api/notes/:id", (req, res) => {
//     //update an existing note
//     res.status(200).json({ message: "note updated" });
// });

// app.delete("/api/notes/:id", (req, res) => {
//     //delete a note
//     res.status(200).json({ message: "note deleted" });
// });


app.listen(5001, () => {
  console.log('Server is running on port 5001');
});

//mongodb+srv://dextroyer4968_db_user:Indu6463_@cluster0.nmtjvnt.mongodb.net/?appName=Cluster0