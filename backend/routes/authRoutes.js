const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const router = express.Router();

router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {

        const user = await pool.query(
            'SELECT * FROM users WHERE email=$1',
            [email]
        );

        if(user.rows.length === 0){
            return res.status(404).json({
                message:'User not found'
            });
        }

        const foundUser = user.rows[0];

        const valid = await bcrypt.compare(
            password,
            foundUser.password
        );

        if(!valid){
            return res.status(401).json({
                message:'Invalid credentials'
            });
        }

        const token = jwt.sign(
            {
                id: foundUser.id,
                role: foundUser.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn:'1d'
            }
        );

        res.json({
            token,
            role: foundUser.role,
            name: foundUser.name
        });

    } catch(err){
        res.status(500).json({
            error: err.message
        });
    }
});

module.exports = router;