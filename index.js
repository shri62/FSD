const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();

const routeTasks = require('./src/routes/tasks');

// Allow the separately hosted frontend to call this API (CORS)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', process.env.CLIENT_URL || '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use(express.static(path.join(__dirname, 'client/build')));
app.use(bodyParser.json());

app.use('/api/tasks', routeTasks, (req, res) => res.sendStatus(401));

app.get('*', (req, res) => {
  const indexFile = path.join(__dirname, 'client/build/index.html');
  res.sendFile(indexFile, err => {
    if (err) res.send('simple-mern API is running. Try /api/tasks');
  });
});

const port = process.env.PORT || 5000;
app.listen(port);

console.log(`listening on ${port}`);
