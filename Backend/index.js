const connectToMongo = require('./db');
const express = require('express');
var cors = require('cors')

connectToMongo();
const app = express();
const port = 5000;

// Middleware to parse JSON bodies
app.use(cors())
app.use(express.json());

// Use routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

// Corrected string interpolation for console.log
app.listen(port, () => {
    console.log(`iNoteBook Backend listening at http://localhost:${port}`);
});
