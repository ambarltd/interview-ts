import express from 'express';

const args = process.argv.slice(2);
const PORT = args[0] == "--port" ? args[1] : 80;
main();

async function main() {
  const app = express();

  app.get('/tryme', (_, res) => {
    res.send('Hello from the backend!')
  })

  app.listen(PORT, () => {
    console.log(`Example app listening on port ${PORT}`)
  });
}
