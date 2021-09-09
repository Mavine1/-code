const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Hello Node.js'));
app.listen(3000);
// Contribution: 2021-09-10 00:02
