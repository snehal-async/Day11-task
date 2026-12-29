import bcrypt from 'bcrypt';
import { pool } from '../config/database.js';

const userModel = {
    async findByEmail(email) {
        const result = await pool.query(
            'SELECT * FROM users WHERE email = $1 LIMIT 1',
            [email]
        );
        return result.rows[0] || null;
    },

    async findById(id) {
        const result = await pool.query(
            'SELECT * FROM users WHERE id = $1 LIMIT 1',
            [id]
        );
        return result.rows[0] || null;
    },

    async create({ name, email, password, mobile }) {
        const hashedPassword = bcrypt.hashSync(password.trim(), 10);
        const result = await pool.query(
            `INSERT INTO users (name, email, password, mobile)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [name?.trim() || null, email.trim(), hashedPassword, mobile?.trim() || null]
        );
        return result.rows[0];
    },

    async updateRefreshToken(id, refreshToken) {
        const result = await pool.query(
            'UPDATE users SET refresh_token = $1 WHERE id = $2 RETURNING *',
            [refreshToken, id]
        );
        return result.rows[0] || null;
    },

    comparePassword(password, hashedPassword) {
        return bcrypt.compareSync(password, hashedPassword);
    },
};

export default userModel;
