const express = require('express');
const mongoose = require('mongoose');
const courseRouter = require('./routes/courseRouter');

const app = express();
const PORT = 3000;

// url comes from the .env file so the password doesn't end up on github
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/course-api';

const databaseConnect = async () => {
    try {
        await mongoose.connect(uri);
        console.log('Successful Connection to MongoDB');
    } catch (error) {
        console.log(error);
    }
};

app.use(express.json()); // without this req.body is undefined
app.use('/courses', courseRouter);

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

databaseConnect();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
