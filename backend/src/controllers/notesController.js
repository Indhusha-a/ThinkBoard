import Note from '../models/Note.js';

//GET request logic to fetch all notes from the database
export async function getAllNotes(req, res) {
    try{
        const notes = await Note.find().sort({createdAt: -1}); // Sort notes by creation date in descending order
        res.status(200).json(notes);
    }catch(error){
        res.status(500).json({ message: "Error fetching notes" });
        console.error("Error fetching notes:", error);
    }
}

//GET request logic to fetch a single note by ID from the database
export async function getNoteById(req, res) {
    try{
        const note = await Note.findById(req.params.id);
        if(!note) return res.status(404).json({ message: "Note not found" });
        res.status(200).json(note);
    }catch(error){
        res.status(500).json({ message: "Error fetching note" });
        console.error("Error fetching note:", error);
    }
}

//POST request logic to create a new note in the database
export async function createNotes(req, res) {
    try{
        const { title, content } = req.body;
        const newNote = new Note({ title, content });
        await newNote.save();
        res.status(201).json({ message: "Note created successfully" });

    }catch(error){
        res.status(500).json({ message: "Error creating note" });
        console.error("Error creating note:", error);
    }
}

//PUT request logic to update an existing note in the database  
export async function updateNotes(req, res) {
    try{
        const {title, content} = req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, {title, content}, {new: true});
        
        if(!updatedNote) return res.status(404).json({ message: "Note not found" });
        res.status(200).json({ message: "Note updated successfully" });
    } catch(error){
        res.status(500).json({ message: "Error updating note" });
        console.error("Error updating note:", error);
    }
}

//DELETE request logic to delete a note from the database
export async function deleteNotes(req, res) {
    try{
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        if(!deletedNote) return res.status(404).json({ message: "Note not found" });
        res.status(200).json({ message: "Note deleted successfully" });
    } catch(error){
        res.status(500).json({ message: "Error deleting note" });
        console.error("Error deleting note:", error);
    }
}
