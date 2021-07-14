const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Hello Node.js'));
app.listen(3000);
// Contribution: 2021-07-15 00:02
