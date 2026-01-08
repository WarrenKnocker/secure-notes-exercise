import { SecureNote } from "../Types/SecureNote";
import './SecureNoteBlock.css';


export function SecureNoteBlock({ note }: { note: SecureNote }) {
    return (
        <div className="secureNoteBlock">
            <h2 className="noteTitle"> <strong>Title:</strong> {note.title}</h2>
            <p className="noteId"> <strong>ID:</strong> {note.id}</p>
            <p className="noteContent"> <strong>Content:</strong> {note.content}</p>
            <p className="noteSensitivity"> <strong>Sensitivity:</strong>        {note.sensitivity}</p>
        </div>
    );
}