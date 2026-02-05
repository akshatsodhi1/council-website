const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Connection options are no longer needed/deprecated in newer Mongoose versions, 
        // but timeouts are good. 
        // However, standard connect is fine.
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000
        });
        console.log('MongoDB Connected...');
    } catch (err) {
        console.warn('MongoDB Connection Failed:', err.message);
        // In production, you might want to exit: process.exit(1);
        // But for this hybrid setup, keeping fallback log is fine, 
        // just ensuring it tries to connect properly.
    }
};

module.exports = connectDB;
