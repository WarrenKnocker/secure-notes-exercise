import { MockEncryption } from "./encryption.js";
import { NoteStorage } from "./storage.js";
import type { SecureNote } from "./types.js";
import * as z from "zod";


export function addSecureNoteToStorage(note : SecureNote) {
    
    try {
        const zodNote = z.object({
        id: z.string(),
        sensitivity: z.enum(['low', 'high']),
        title: z.string().min(5, "Title cannot be empty"),
        content: z.string().min(10, "Content cannot be empty")
        });

        const validatedNote = zodNote.parse(note); // Will throw if validation fails
        
        // If sensitivity is high, encrytpt the content
        if (validatedNote.sensitivity === 'high') {
            const encrypter = new MockEncryption();
            validatedNote.title = encrypter.encrypt(validatedNote.title);
            validatedNote.content = encrypter.encrypt(validatedNote.content);
        }
        
        // Check for duplicates
        if (checkForDuplicateNotes(validatedNote.id)) {
            throw new Error("Duplicate note with the same ID found");
        }

        // If validation passes, add the note to storage
        NoteStorage.instance.addNote(validatedNote);
        console.log("Note added successfully:", validatedNote);
    
    } catch (error) {
        if (error instanceof z.ZodError) {
            console.error("Validation errors:", error.issues);
        }
        throw error;
    }
   


}

function checkForDuplicateNotes(id : string) : boolean {
    
    NoteStorage.instance.getNotes().forEach((note) => {
        if (note.id === id) {
            return true;
        }
    })
    return false;
}

 