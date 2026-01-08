import { useMutation, useQuery , useQueryClient} from "@tanstack/react-query";
import { SecureNoteBlock } from "./SecureNoteBlock.js";
import type { SecureNote } from "../Types/SecureNote.js";
import './SecureNotesList.css';
import { useState } from "react";


export function SecureNotesList() {

    const [id, setId] = useState('');
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [sensitivity, setSensitivity] = useState<'low'| 'high'>('low');

    const queryClient = useQueryClient();

    // The notes list is stored in data
    const { isPending, error, data } = useQuery<{ notes: SecureNote[] }>({
        queryKey: ['notesList'],
        queryFn: () =>
            fetch('http://localhost:3000/api/notes').then((res) =>
                res.json(),
            ),
    });

    const createNoteMutation = useMutation({
        mutationFn: async (newNote: SecureNote) => {
            const res = await fetch('http://localhost:3000/api/notes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newNote),
            })
            if (!res.ok) {
                throw new Error('Failed to create note')
            }
            return res.json();
        },
        onSuccess: () => {
            // This refreshed the list of notes after a new one is created
            queryClient.invalidateQueries({ queryKey: ['notesList'] });
            setId('');
            setTitle('');
            setContent('');
            setSensitivity('low');
        }
    })

    function handleSubmit(e : React.FormEvent){
        e.preventDefault();
         createNoteMutation.reset();
        const newNote: SecureNote = {
            id: crypto.randomUUID(),
            title,
            content,
            sensitivity,
        };
        createNoteMutation.mutate(newNote);
    }

    if (isPending) return <div className="loadingNotes"> Notes are loading from the server. Or the Server is not running. </div>
    
    if (error)  return <div className="errorLoading">Error loading notes!</div>

    return (
        <div className="secureNotesListWrapper">
            <div className="introMessage">
                <h1>Welcome to Secure Notes!</h1>
            </div>
            
            <div className="secureNoteForm">
                <h2>Create a New Secure Note</h2>
                <div className="formContainer">
                    <form className="form" onSubmit={handleSubmit}>
                        <label>Title</label>
                        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />

                        <label>Content</label>
                        <textarea value={content} onChange={(e) => setContent(e.target.value)} />

                        <label>Sensitivity</label>
                        <select value={sensitivity} onChange={(e) => setSensitivity(e.target.value as 'low' | 'high')}>
                            <option value="low">Low</option>
                            <option value="high">High</option>
                        </select>

                        <div className="buttonContainer"> 
                            <button type="submit"> Create Note</button>
                        </div>
                        
                        <div className="statusMessageContainer">
                            {createNoteMutation.isPending && (<p className="statusMessage">Saving note…</p>)}
                            {createNoteMutation.isSuccess && ( <p className="statusMessage">Note saved successfully</p>)}
                            {createNoteMutation.isError && (<p className="statusMessage">Failed to save note</p>)}
                        </div>
                        

                    </form>
                </div>
            </div>

            <div className="NotesListGrid">
            {data.notes.length === 0 ? (
                <p>No secure notes available.</p>
                ) : (
                data.notes.map((note) => (
                    <SecureNoteBlock note={note} />
                ))
            )}
            </div>
        </div>
       
    );
}