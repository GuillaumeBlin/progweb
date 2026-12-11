import User from '../models/userModel.js';

import bcrypt from 'bcryptjs';
import jsonwebtoken from 'jsonwebtoken';

export async function registerUser(username, password) {
    try {
        if (!username || !password) {
            return { status: 400, message: 'Username and password are required' };
        }

        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return { status: 400, message: 'User already exists' };
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const newUser = new User({ username, passwordHash });
        await newUser.save();
        return { status: 200, message: 'User registered successfully' };
    } catch (err) {
        return { status: 400, message: 'Error registering user: ' + err.message };
    }
}

export async function loginUser(username, password) {
    try {
        if (!username || !password) {
            return { status: 400, message: 'Username and password are required' };
        }

        const user = await User.findOne({ username });
        if (!user) {
            return { status: 400, message: 'User not found' };
        }
        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            return { status: 400, message: 'Incorrect password' };
        }
        const token = jsonwebtoken.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return {
            status: 200,
            message: 'Login successful',
            user: { id: user._id, username: user.username },
            data: { token },
        };
    } catch (err) {
        return { status: 400, message: 'Error logging in user: ' + err.message };
    }
}
