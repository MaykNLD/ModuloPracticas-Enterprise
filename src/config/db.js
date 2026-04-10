const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`[DB] MongoDB conectado: ${conn.connection.host}`);
        return true;
    } catch (error) {
        console.warn(`[DB] Sin conexión a MongoDB: ${error.message}`);
        return false;
    }
};

module.exports = connectDB;
