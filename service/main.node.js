require('dotenv').config();

const express   = require('express'),
      app       = express(),
      cors      = require('cors'),
      port      = process.env.PORT;

process.on('uncaughtException', function (err) {
    console.log(err);
});

require('dotenv').config();

app.use(express.json());

app.use(cors());

const router = require('./routes/router.js');

app.use('/api', router);

app.listen(port, () => console.log(`Backend-Server running on http://localhost:${port}/api`));