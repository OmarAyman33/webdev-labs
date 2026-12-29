const express = require('express');
const mongoose = require('mongoose');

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

databaseConnect();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
