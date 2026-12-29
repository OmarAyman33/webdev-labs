const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 5000;

// url comes from the .env file (or compose.yaml) so the password doesn't end up on github
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/course-api';

const databaseConnect = async () => {
    try {
        await mongoose.connect(uri);
        console.log('Successful Connection to MongoDB');
    } catch (error) {
        console.log(error);
    }
};

databaseConnect();

// 0.0.0.0 so it can be reached from outside the container
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});
