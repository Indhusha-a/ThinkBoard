import mongoose from "mongoose";

// Define the Note schema
// Model based on that schema

const noteSchema = new mongoose.Schema({
    title: {type: String, required: true},
    content: {type: String, required: true},
    createdAt: {type: Date, default: Date.now}
},
{timestamps: true}
);

const Note = mongoose.model("Note", noteSchema);

export default Note;