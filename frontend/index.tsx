import { Button, Card, CardContent, ListItemText, ListItem, List, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';


const Notes = () => {
  const [title, setTitle] = useState<string>('');
  const [body, setBody] = useState<string>('');
  const [notes, setNotes] = useState<{ id: number, title: string, body: string, visible: boolean }[]>([]);

  const getNotes = async () => {
    const response = await fetch("/api/notes");
    const data = await response.json();
    setNotes(data);
  }

  const addNote = async (title: string, body: string) => {
    const response = await fetch("/api/notes", {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, body }),
    });
    const data = await response.json();
    setNotes([...notes, data]);
  }

  const deleteNote = async (id: number) => {
    await fetch("/api/delete-note", {
      method: "PUT",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id }),
    });
    setNotes(notes.filter(note => note.id !== id));
  }

  useEffect(() => {
    getNotes();
  }, []);

  return (
    <div>
      <Card style={{ width: '300px', margin: '10px' }}>
        <CardContent>
          <Typography variant="h6">Add a Note</Typography>
          <TextField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <TextField label="Body" value={body} onChange={(e) => setBody(e.target.value)} />
          <Button variant="contained" onClick={() => addNote(title, body)}>Add a Note</Button>
        </CardContent>
      </Card>
      <List style={{ width: '300px', margin: '10px' }}>
        {notes?.length > 0 ? notes?.map(note => (  
          <ListItem key={note.id}>
            <ListItemText primary={note.title} secondary={note.body} />
            <Button variant="contained" onClick={() => deleteNote(note.id)}>Delete</Button>
          </ListItem>
        )) : <ListItem><ListItemText primary="No notes found" /></ListItem>}
      </List>
        
    </div>
  )
}
const heading =
  <div>
    <Notes />
  </div>

const rootNode = document.getElementById('app');
ReactDOM.createRoot(rootNode!).render(heading);

// fetch("/api/notes").then(v => v.json()).then(notes => console.log(`notes: ${JSON.stringify(notes)}`));
fetch("/api/tryme").then(v => v.text()).then(txt => console.log(`Message from the backend: "${txt}"`));





// {notes?.length > 0 ? notes?.map(note => (  
//   <div key={note.id}>
//     <h2>{note.title}</h2>
//     <p>{note.body}</p>
//     <button onClick={() => deleteNote(note.id)}>Delete</button>
//   </div>
// )) : <p>No notes found</p>}