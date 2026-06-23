import express, { Request, Response } from "express";
import { pool } from "./db";
import cors from "cors";

const app = express();
pool.connect()
  .then(() => console.log("Database Connected"))
  .catch((err) => console.error(err));
app.use(cors());
app.use(express.json());

app.use(express.json());

type Note = {
  id: number;
  title: string;
};

let notes: Note[] = [
  {
    id: 1,
    title: "Learn TypeScript"
  }
];

// Home Route
app.get("/", (req: Request, res: Response) => {
  res.send("Notes API Running");
});

// Get All Notes
app.get("/notes", async (req: Request, res: Response) => {
  const result = await pool.query("SELECT * FROM notes");
  res.json(result.rows);
});

// Add Note
app.post("/notes", async (req: Request, res: Response) => {
  const { title,content } = req.body;

  const result = await pool.query(
    "INSERT INTO notes (title,content) VALUES ($1,$2) RETURNING *",
    [title, content]
  );

  res.status(201).json(result.rows[0]);
});

app.delete("/notes/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  await pool.query(
    "DELETE FROM notes WHERE id = $1",
    [id]
  );

  res.json({
    message: "Note deleted successfully"
  });
});

app.put("/notes/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { title,content} = req.body;

  const result = await pool.query(
    "UPDATE notes SET title = $1,content = $2 WHERE id = $3 RETURNING *",
    [title, content, id]
  );

  res.json(result.rows[0]);
});
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});