
export const getAllUsers = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Get all users"
    });
};

export const getUserById = (req, res) => {
    const { id } = req.params;

    res.status(200).json({
        success: true,
        message: `Get user with ID ${id}`
    });
};

export const createUser = (req, res) => {
    res.status(201).json({
        success: true,
        message: "Create user"
    });
};

export const updateUser = (req, res) => {
    const { id } = req.params;

    res.status(200).json({
        success: true,
        message: `Update user with ID ${id}`
    });
};

export const deleteUser = (req, res) => {
    const { id } = req.params;

    res.status(200).json({
        success: true,
        message: `Delete user with ID ${id}`
    });
};
