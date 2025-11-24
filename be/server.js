const express = require('express');

const app = express();
const port = 3000;
const routes = require('./routes/index.route');

app.use(express.json());
