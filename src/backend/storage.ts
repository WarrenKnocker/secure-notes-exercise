import type { SecureNote } from "./types.js";

export class NoteStorage {

    private notes: SecureNote[] = [];

    private static _instance: NoteStorage;
    private constructor(){}

    public static get instance() {
        if(!NoteStorage._instance) {
            NoteStorage._instance = new NoteStorage();
        }
        return NoteStorage._instance;
    }
    
    getNotes(): SecureNote[] {
        return this.notes;
    }
    
    addNote(note: SecureNote): void {
        this.notes.push(note);
    }
    clearNotes(): void {
        this.notes = [];
    }
}