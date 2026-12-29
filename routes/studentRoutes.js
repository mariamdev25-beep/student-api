const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// GET all students
router.get('/', async(req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM students');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET one student by id
router.get('/:id', async(req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM students WHERE id = ?', [req.params.id]
        );
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST create student
router.post('/', async(req, res) => {
    try {
        const { name, email, age, course } = req.body;
        const [result] = await pool.query(
            'INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)', [name, email, age, course]
        );
        res.status(201).json({
            message: 'Student created',
            id: result.insertId
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT update student
router.put('/:id', async(req, res) => {
    try {
        const { name, email, age, course } = req.body;
        const [result] = await pool.query(
            'UPDATE students SET name = ?, email = ?, age = ?, course = ? WHERE id = ?', [name, email, age, course, req.params.id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json({ message: 'Student updated' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE student
router.delete('/:id', async(req, res) => {
    try {
        const [result] = await pool.query(
            'DELETE FROM students WHERE id = ?', [req.params.id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json({ message: 'Student deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE student
router.delete('/:id', async(req, res) => {
    try {
        const [result] = await pool.query(
            'DELETE FROM students WHERE id = ?', [req.params.id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json({ message: 'Student deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE student
router.delete('/:id', async(req, res) => {
    try {
        const [result] = await pool.query(
            'DELETE FROM students WHERE id = ?', [req.params.id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json({ message: 'Student deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE student
router.delete('/:id', async(req, res) => {
    try {
        const [result] = await pool.query(
            'DELETE FROM students WHERE id = ?', [req.params.id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json({ message: 'Student deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;