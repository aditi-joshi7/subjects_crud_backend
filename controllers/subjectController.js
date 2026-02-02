import Subject from '../models/subjectModel.js';

export const getAllSubjects = (req, res) => {
    Subject.getAll((err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
};

export const getSubjectById = (req, res) => {
    const { id } = req.params;
    Subject.getById(id, (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(result[0]);
        }
    });
};

export const createSubject = (req, res) => {
    const newSubject = req.body;
    Subject.create(newSubject, (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json({ id: result.insertId, ...newSubject });
        }
    });
};

export const updateSubject = (req, res) => {
    const { id } = req.params;
    const updatedSubject = req.body;
    Subject.update(id, updatedSubject, (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json({ id, ...updatedSubject });
        }
    });
};

export const deleteSubject = (req, res) => {
    const { id } = req.params;
    Subject.delete(id, (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json({ message: 'Subject deleted successfully' });
        }
    });
};
