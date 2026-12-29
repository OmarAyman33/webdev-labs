const express = require('express');
const Courses = require('../models/Course');

const router = express.Router();

// GET /courses
router.get('/', async (req, res) => {
    const courses = await Courses.find();
    res.json(courses); // 200 OK by default
});

// GET /courses/:id
router.get('/:id', async (req, res) => {
    const course = await Courses.findById(req.params.id);
    if (!course) {
        return res.status(404).json({ message: 'Course not found' }); // 404 not found :(
    }
    res.json(course);
});

// POST /courses
router.post('/', async (req, res) => {
    // if a required field is missing the schema throws a ValidationError (handled in server.js)
    const newCourse = await Courses.create(req.body || {});
    res.status(201).json(newCourse); // 201 Created
});

// PUT /courses/:id
router.put('/:id', async (req, res) => {
    // updateOne doesn't check the schema rules unless we tell it to
    const result = await Courses.updateOne(
        { _id: req.params.id },
        { $set: req.body || {} },
        { runValidators: true }
    );
    if (result.matchedCount === 0) {
        return res.status(404).json({ message: 'Course not found' });
    }
    // updateOne doesn't return the course itself so we get it again
    const course = await Courses.findById(req.params.id);
    res.json(course);
});

// DELETE /courses/:id
router.delete('/:id', async (req, res) => {
    const result = await Courses.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) {
        return res.status(404).json({ message: 'Course not found' });
    }
    res.status(204).end(); // 204 No Content, course was found and deleted
});

module.exports = router;
