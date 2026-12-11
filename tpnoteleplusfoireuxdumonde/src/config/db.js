import mongoose from 'mongoose';

export async function connectDB() {
    await mongoose.connect(process.env.MONGO_URL || 'mongodb://mongodb:27017/todo_exam');
    console.log('MongoDB connected');
}
