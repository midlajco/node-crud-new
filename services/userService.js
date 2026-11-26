
export const getAllUsersService = () => {
    return {
        message: "All users retrieved successfully"
    };
};

export const getUserByIdService = (id) => {
    return {
        message: `User with ID ${id} retrieved successfully`
    };
};

export const createUserService = (userData) => {
    return {
        message: "User created successfully",
        user: userData
    };
};

export const updateUserService = (id, userData) => {
    return {
        message: `User with ID ${id} updated successfully`,
        user: userData
    };
};

export const deleteUserService = (id) => {
    return {
        message: `User with ID ${id} deleted successfully`
    };
};
