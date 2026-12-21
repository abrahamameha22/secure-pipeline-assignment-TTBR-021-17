const express = require('express');
const app = express();
app.get('/user', (req, res) => {
  const query = "SELECT * FROM users WHERE id = " + req.query.id;
  const result = eval(req.query.code);
  res.send(query + result);
});

