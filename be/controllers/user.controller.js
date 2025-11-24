const crypto = require('crypto');
const db = require('../models'); 

exports.createApiKey = async (req, res) => {
    const value = crypto.randomBytes(16).toString('hex');

    try {
        const newApiKey = await db.ApiKey.create({
            keyValue: value,
            status: 'valid',
            outOfDate: null
        });

        res.status(201).json({
            message: 'API Key berhasil dibuat.',
            data: newApiKey,
            id: newApiKey.id
        });
    } catch (error) {
        console.error("Gagal membuat API Key:", error);
        res.status(500).json({ error: 'Terjadi kesalahan internal.' });
    }
};

exports.saveUser = async (req, res) => {
    const { firstName, lastName, email, apiKeyId } = req.body;

    if (!apiKeyId) {
        return res.status(400).json({ error: 'apiKeyId wajib diisi.' });
    }

    try {
        const apiKey = await db.ApiKey.findByPk(apiKeyId);
        if (!apiKey) {
            return res.status(404).json({ error: 'ApiKey tidak valid atau tidak ditemukan.' });
        }

        const existingUser = await db.User.findOne({ where: { apiKeyId: apiKeyId } });
        if (existingUser) {
            return res.status(409).json({ 
                error: 'ApiKey ini sudah terpakai. Mohon generate key baru.' 
            });
        }

        const newUser = await db.User.create({
            firstName,
            lastName,
            email,
            apiKeyId: apiKey.id
        });
        
        res.status(201).json({
            message: 'User berhasil dibuat dan ditautkan.',
            data: newUser
        });

    } catch (error) {
        console.error("Gagal menyimpan user:", error);
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ error: 'Email sudah terdaftar.' });
        }
        res.status(500).json({ error: 'Terjadi kesalahan internal.' });
    }
};