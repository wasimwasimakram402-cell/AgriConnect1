import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from 'bcrypt';
import { User, typeOfUser } from "./models.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    console.error("❌ MONGO_URI is missing in .env file");
    process.exit(1);
}

async function createDefaultAdmin() {
    try {
        const existingAdmin = await User.findOne({ user_type: typeOfUser.ADMIN });

        if (existingAdmin) {
            return;
        }

        const hashedPassword = await bcrypt.hash('admin123', 10);
        await User.create({
            first_name: 'Admin',
            middle_name: '',
            last_name: 'User',
            email: 'AdminFarmer@gmail.com',
            password: hashedPassword,
            user_type: typeOfUser.ADMIN
        });

        console.log('Default admin created successfully');
    } catch (err) {
        console.error('Error creating default admin:', err);
    }
}

mongoose.connect(MONGO_URI)

.then(() => {
    console.log("✅ Connected to MongoDB");
    createDefaultAdmin();
})
.catch(err => console.error("❌ MongoDB connection error:", err));

export default mongoose;

