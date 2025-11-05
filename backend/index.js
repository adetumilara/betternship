const data = [
  { id: 1, title: "Buy milk", content: "2 liters" },
  { id: 2, title: "Call Sam", content: "Discuss roadmap" },
];

const express = require("express");
const app = express();
const port = 3000;
const router = express.Router();

app.use(express.json());

app.use(router);

router.get("/", (req, res) => {
  res.json({ message: "Welcome to Notes API" });
});

router.get("/notes", (req, res) => {
  res.json({ message: data });
});

router.post("/notes", (req, res) => {
  const { id, title, content } = req.body;
  data.push({ id, title, content });

  res.json({
    message: `Note with id ${id} created`,
    note: { id, title, content },
    data,
  });
});

router.patch("/notes/:id", (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  const noteIndex = data.findIndex((note) => note.id == id);
  if (noteIndex !== -1) {
    data[noteIndex] = { ...data[noteIndex], title, content };
    res.json({
      message: `Note with ${id} updated`,
      note: data[noteIndex],
      data,
    });
  } else {
    res.status(404).json({ message: "Note not found" });
  }
});
router.delete("/notes/:id", (req, res) => {
  const { id } = req.params;
  const noteIndex = data.findIndex((note) => note.id == id);
  if (noteIndex !== -1) {
    data.splice(noteIndex, 1);
    res.json({ message: `Note with ${id} deleted`, data });
  } else {
    res.status(404).json({ message: "Note not found" });
  }
});

app.listen(port, () => {
  console.log(`Server is runnning in port ${port}`);
});
