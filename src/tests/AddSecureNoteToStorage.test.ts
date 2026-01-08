
import {expect, test} from 'vitest';
import {addSecureNoteToStorage} from '../backend/functions.js';
import { NoteStorage } from '../backend/storage.js';
import { beforeEach } from 'node:test';
import { SecureNote } from '../backend/types.js';

beforeEach(() => {
    // Clear the storage before each test
    NoteStorage.instance.clearNotes();
})

test('Should add a valid secure note to storage with sensitivity set to high. Date must be encoded to base64'
    , () => {
    const newNote : SecureNote = {
        id: '433ec976-e82f-4f0e-a917-13a04b41d27b',
        title: 'My Secure Note',
        content: 'This is a very secure note content.',
        sensitivity: 'high'
    };
    addSecureNoteToStorage(newNote);
    const storeNotes = NoteStorage.instance.getNotes();
    const testNote = storeNotes.find(note => note.id === newNote.id);
    expect(testNote?.id).toBe(newNote.id);
    expect(testNote?.title).not.toBe(newNote.title);
    expect(testNote?.content).not.toBe(newNote.content);
    expect(testNote?.sensitivity).toBe(newNote.sensitivity);
});