const express = require('express');
const morgan = require('morgan');

var app = express();

// Morgan middleware for HTTP request logging
app.use(morgan('dev'));

app.get('/', (req, res) => {
    res.status(200).sendFile('./index.js', { root: __dirname });
});

app.get('/data', (req, res) => {
    res.sendFile('./data.json', { root: __dirname });
});

module.exports = app;
app.listen(8080);