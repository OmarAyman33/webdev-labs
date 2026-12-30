const express = require('express');
const courseRouter = require('./routes/courseRouter');

const app = express();

app.use(express.json()); // without this req.body is undefined
app.use('/courses', courseRouter);

// used by the CI test to check that the app works.
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

// express 5 sends any error thrown in the async routes here
app.use((err, req, res, next) => {
    // user ba3at 7aga 8alat (missing field, wrong type, or an id that isn't a mongodb id)
    if (err.name === 'ValidationError' || err.name === 'CastError') {
        return res.status(400).json({ message: err.message });
    }
    // broken json in the body already comes with its own status (400)
    if (err.status) {
        return res.status(err.status).json({ message: err.message });
    }
    console.log(err);
    res.status(500).json({ message: 'Something went wrong' });
});

// server.js starts the app, the tests import it without starting a server
module.exports = app;
