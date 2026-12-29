const mongoose = require('mongoose');

const coursesSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    instructor: { type: String, required: true },
    price: { type: Number, required: true, min: 0 }, // 0 means free course
    category: { type: String, required: true }, // e.g. Web Development, Design, Marketing
    enrolledStudents: { type: Number, default: 0, min: 0 },
});

// export the model not the schema
module.exports = mongoose.model('Courses', coursesSchema);
