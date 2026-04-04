import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import { BadRequestError, UnauthorizedError } from '../utils/errors.js';
import { createUser, getUserByEmail } from "../model/userModel.js";

const JWT_SECRET = process.env.JWT_SECRET || "secretKey";

// user registration logic used in the /register route
export const registerUser = async (name: string, email: string, password: string) => {
    // checking if the user already exists
    const existingUser = await getUserByEmail(email);

    if (existingUser) {
        throw new BadRequestError('User already exists');
    }

    // Hashing the password before storing it in the database
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await createUser(name, email, hashedPassword);
    return user;
};

// user login logic used in the /login route
export const loginUser = async (email: string, password: string) => {

    try {
        const user = await getUserByEmail(email);

        if (!user) {
            throw new UnauthorizedError('Invalid email or password');
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedError('Invalid email or password');
        }

        const token = jwt.sign(
            { id: user.id, role: user.role }, 
            JWT_SECRET, 
            { expiresIn: '1h' }
        );

        return {
            token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role
            },
    };
    } catch (error) {
        throw new UnauthorizedError('Invalid email or password');
    }
};