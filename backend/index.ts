import express from 'express';

main();

async function main() {
  const app = express();

  app.get('/tryme', (_, res) => {
    res.send('Hello from the backend!')
  })

  const port = 3000
  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
  });
}
