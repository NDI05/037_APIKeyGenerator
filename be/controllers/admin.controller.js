const db = require('../models');

exports.createUser = async (req, res) => {
    const {email, password} = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Missing required user information' });
    }

    try {
        const newUser = await db.admin.create({
            email,
            password
        });

        res.status(201).json({
            message: 'User berhasil dibuat.',
            data: newUser
        });

    } catch (error) {
        console.error("Gagal membuat user:", error);

        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ error: 'Email sudah terdaftar.' });
        }
        
        res.status(500).json({ error: 'Terjadi kesalahan internal.' });
    }
};

exports.getAllUsers = async (req, res) => {
    try {
        const users = await db.User.findAll({
            include: db.ApiKey
        });
        res.status(200).json({
            message: 'Daftar semua user.',
            data: users
        });
    } catch (error) {
        console.error("Gagal mengambil daftar user:", error);
        res.status(500).json({ error: 'Terjadi kesalahan internal.' });
    }
}