import fs from "fs/promises";
import path from "path"
import { randomUUID } from "node:crypto";

const filepath =path.join(import.meta.dirname,"../users.json")

// Read all users
export const getAllUsers = async () => {
    const data = await fs.readFile(filepath, "utf-8");

    return JSON.parse(data);
};

// Find user by ID
export const getUserById = async (id) => {
    const users = await getAllUsers();

    return users.find((user) => user.id === id);
};

// Save all users
const saveUsers = async (users) => {
    await fs.writeFile(
        filepath,
        JSON.stringify(users, null, 2)
    );
};

// Create user
export const createUser = async (userData) => {
    const users = await getAllUsers();

    const newUser = {
        id: crypto.randomUUID(),
        ...userData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    users.push(newUser);

    await saveUsers(users);

    return newUser;
};

// Update user
export const updateUser = async (id, userData) => {
    const users = await getAllUsers();

    const index = users.findIndex((user) => user.id === id);

    if (index === -1) {
        return null;
    }

    users[index] = {
        ...users[index],
        ...userData,
        id: users[index].id,
        createdAt: users[index].createdAt,
        updatedAt: new Date().toISOString()
    };

    await saveUsers(users);

    return users[index];
};

// Delete user
export const deleteUser = async (id) => {
    const users = await getAllUsers();

    const index = users.findIndex((user) => user.id === id);

    if (index === -1) {
        return null;
    }

    const deletedUser = users[index];

    users.splice(index, 1);

    await saveUsers(users);

    return deletedUser;
};