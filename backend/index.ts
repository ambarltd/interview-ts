import express from 'express';
import { initSchema, getDb } from './db';

const args = process.argv.slice(2);
const PORT = args[0] == "--port" ? args[1] : 80;
main();

async function main() {
  const app = express();
  app.use(express.json());

  await initSchema();

  app.get('/tryme', (_, res) => {
    res.send('Hello from the backend!')
  })

  app.get('/notes', async (_, res) => {
    const db = await getDb();
    const notes = await db.all(
      'SELECT id, title, body, created_at FROM notes WHERE visible = true ORDER BY id DESC'
    );
    res.json(notes);
  })

  app.post('/notes', async (req, res) => {
    const { title, body } = req.body ?? {};
    console.log('posting note');
    console.log(req);
    console.log(JSON.stringify(req.body));
    if (typeof title !== 'string' || typeof body !== 'string') {
      res.status(400).json({ error: 'title and body are required strings' });
      return;
    }
    const db = await getDb();
    const result = await db.run(
      'INSERT INTO notes (title, body) VALUES (?, ?)',
      title,
      body
    );
    res.status(201).json({ id: result.lastID, title, body });
  })

  app.put('/delete-note', async (req, res) => {
    const { id } = req.body ?? {};
    if (typeof id !== 'number') {
      res.status(400).json({ error: 'id is required number' });
      return;
    }
    const db = await getDb();
    await db.run(
      'UPDATE notes SET visible = false WHERE id = ?',  
      id
    );
    res.status(200).send();
  })

  app.listen(PORT, () => {
    console.log(`Example app listening on port ${PORT}`)
  });
}
