
import * as userModel from "../models/userModel.js";
import { createError } from "../utils/createError.js";

// Get all users
export const getAllUsersService = async () => {
    return await userModel.getAllUsers();
};

// Get user by ID
export const getUserByIdService = async (id) => {
    const user = await userModel.getUserById(id);

    if (!user) {
        throw createError("User not found", 404);
    }

    return user;
};

// Create user
export const createUserService = async (userData) => {
    const users = await userModel.getAllUsers();

    const existingUser = users.find(
        (user) => user.email === userData.email
    );

    if (existingUser) {
        throw createError("Email already exists", 409);
    }

    return await userModel.createUser(userData);
};

// Update user
export const updateUserService = async (id, userData) => {
    const existingUser = await userModel.getUserById(id);

    if (!existingUser) {
        throw createError("User not found", 404);
    }

    if (userData.email) {
        const users = await userModel.getAllUsers();

        const duplicateEmail = users.find(
            (user) => user.email === userData.email && user.id !== id
        );

        if (duplicateEmail) {
            throw createError("Email already exists", 409);
        }
    }

    return await userModel.updateUser(id, userData);
};

// Delete user
export const deleteUserService = async (id) => {
    const deletedUser = await userModel.deleteUser(id);

    if (!deletedUser) {
        throw createError("User not found", 404);
    }

    return deletedUser;
};
