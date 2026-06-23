import { useEffect, useState } from "react";

type Note = {
  id: number;
  title: string;
  content: string;
  created_at: string;
};

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/notes")
      .then((res) => res.json())
      .then((data) => {
  console.log(data);
  setNotes(data);
});
  }, []);
  const addNote = async () => {
  const res = await fetch("http://localhost:5000/notes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({title,content}),
  });

  const newNote = await res.json();

  setNotes([...notes, newNote]);
  setTitle("");
  setContent("");
};

const deleteNote = async (id: number) => {
  await fetch(`http://localhost:5000/notes/${id}`, {
    method: "DELETE",
  });

  setNotes(notes.filter((note) => note.id !== id));
};

const updateNote = async () => {
  const res = await fetch(
    `http://localhost:5000/notes/${editId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
  title: editTitle,
  content: editContent
})
    }
  );

  const updatedNote = await res.json();

  setNotes(
    notes.map((note) =>
      note.id === editId ? updatedNote : note
    )
  );

  setEditId(null);
  setEditTitle("");
};

  return (
     <div className="app">
  <h1> Notes</h1>
  <div className="search-box">
  <input
    type="text"
    placeholder="Search notes..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>

  <div className="input-group">
  <input
    type="text"
    placeholder="Note title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
  />

  <textarea
    placeholder="Write your note..."
    value={content}
    onChange={(e) => setContent(e.target.value)}
  />

  <button className="add-btn" onClick={addNote}>
    Add Note
  </button>
</div>

  {notes
 .filter((note) =>
  note.title.toLowerCase().includes(search.toLowerCase()) ||
  (note.content || "").toLowerCase().includes(search.toLowerCase())
)
  .map((note) => (
    <div className="note-card" key={note.id}>
      <h3>{note.title}</h3>
      <p>{note.content}</p>

      <div className="note-actions">
        <button
  className="edit-btn"
  onClick={() => {
  setEditId(note.id);
  setEditTitle(note.title);
  setEditContent(note.content);
}}
>
  Edit
</button>
        <button
          className="delete-btn"
          onClick={() => deleteNote(note.id)}
        >
          Delete
        </button>
      </div>
      {editId === note.id && (
  <div className="edit-form">
    <input
      type="text"
      value={editTitle}
      onChange={(e) => setEditTitle(e.target.value)}
    />
    <textarea
  value={editContent}
  onChange={(e) => setEditContent(e.target.value)}
/>

    <button className="save-btn" onClick={updateNote}>
      Save
    </button>
  </div>
)}
    </div>
  ))}
</div>
);
}

export default App;