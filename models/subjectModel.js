import db from '../config/db.js';

const Subject = {
    getAll: (callback) => {
        const sql = 'SELECT * FROM subjects';
        db.query(sql, callback);
    },
    getById: (id, callback) => {
        const sql = 'SELECT * FROM subjects WHERE id = ?';
        db.query(sql, [id], callback);
    },
    create: (data, callback) => {
        const sql = 'INSERT INTO subjects SET ?';
        db.query(sql, data, callback);
    },
    update: (id, data, callback) => {
        const sql = 'UPDATE subjects SET ? WHERE id = ?';
        db.query(sql, [data, id], callback);
    },
    delete: (id, callback) => {
        const sql = 'DELETE FROM subjects WHERE id = ?';
        db.query(sql, [id], callback);
    }
};

export default Subject;
