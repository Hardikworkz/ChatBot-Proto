// SERVER CREATED
const express = require('express');
const app = express();
const aiRoutes = require('./routes/ai.routes');
const cors = require('cors');

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.send('Server is running!');
});

app.use('/ai', aiRoutes);

// APP EXECUTED
module.exports = app;