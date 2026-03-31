const mongoose = require('mongoose');

const mongoConnection = async () => {
    try {
        console.log("URI:", process.env.MONGO_URI); // debug once

        await mongoose.connect(process.env.MONGO_URI);

        console.log("Successfully connected to MongoDB");
    } catch (error) {
        console.error('MongoDB Connection Error:', error.message);
        process.exit(1);
    }
}

module.exports = mongoConnection;