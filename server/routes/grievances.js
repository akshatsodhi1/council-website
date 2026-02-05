const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Grievance = require('../models/Grievance');
const fs = require('fs');
const path = require('path');

// Persistence File Path
const DATA_DIR = path.join(__dirname, '../data');
const DATA_FILE = path.join(DATA_DIR, 'grievances.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
    try {
        fs.mkdirSync(DATA_DIR);
    } catch (e) {
        console.error("Could not create data directory", e);
    }
}

// Helper: Load from file
const loadLocalGrievances = () => {
    try {
        if (fs.existsSync(DATA_FILE)) {
            const data = fs.readFileSync(DATA_FILE, 'utf8');
            return JSON.parse(data);
        }
    } catch (err) {
        console.error("Error loading local data:", err);
    }
    return [];
};

// Helper: Save to file
const saveLocalGrievances = (grievances) => {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(grievances, null, 2));
    } catch (err) {
        console.error("Error saving local data:", err);
    }
};

// Initialize in-memory cache from file
let localGrievances = loadLocalGrievances();

// Helper to check MongoDB connection
const isConnected = () => mongoose.connection.readyState === 1;

// @route   GET api/grievances
router.get('/', async (req, res) => {
    try {
        if (isConnected()) {
            const grievances = await Grievance.find().sort({ createdAt: -1 });
            return res.json(grievances);
        }
        // Fallback: Read from memory (which is synced with file)
        res.json(localGrievances.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/grievances
router.post('/', async (req, res) => {
    try {
        const { trackingId, title, category, description, submittedBy, date } = req.body;

        if (isConnected()) {
            const newGrievance = new Grievance({
                trackingId, title, category, description, submittedBy, date
            });
            const grievance = await newGrievance.save();
            return res.json(grievance);
        }

        // Fallback
        const newGrievance = {
            _id: Date.now().toString(),
            trackingId,
            title,
            category,
            description,
            submittedBy,
            date,
            status: 'Pending',
            createdAt: new Date()
        };

        localGrievances.push(newGrievance);
        saveLocalGrievances(localGrievances); // Persist

        res.json(newGrievance);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/grievances/:id
router.put('/:id', async (req, res) => {
    try {
        const { status } = req.body;
        const id = req.params.id;

        if (isConnected()) {
            let grievance = await Grievance.findById(id);
            if (!grievance) {
                grievance = await Grievance.findOne({ trackingId: id });
                if (!grievance) return res.status(404).json({ msg: 'Grievance not found' });
            }
            grievance.status = status;
            await grievance.save();
            return res.json(grievance);
        }

        // Fallback
        const index = localGrievances.findIndex(g => g._id === id || g.trackingId === id);
        if (index === -1) return res.status(404).json({ msg: 'Grievance not found' });

        localGrievances[index].status = status;
        saveLocalGrievances(localGrievances); // Persist

        res.json(localGrievances[index]);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
