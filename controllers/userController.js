import {
    getAllUsersService,
    getUserByIdService,
    createUserService,
    updateUserService,
    deleteUserService
} from "../services/userService.js"



export const getAllUsers = async (req, res) => {
    const result =  await  getAllUsersService();
    res.status(200).json({
        success: true,
        data: result
    });
};

export const getUserById = async  (req, res) => {
    const { id } = req.params;

    const result =  await getUserByIdService(id);

    res.status(200).json({
        success: true,
        data:result
    });
};

export const createUser = async  (req, res) => {
    const userData = req.body;

    const result = await createUserService(userData);

    res.status(201).json({
        success: true,
        data: result
    });
};

export const updateUser = async (req, res) => {
    const { id } = req.params;
    const userData = req.body;

    const result = await updateUserService(id, userData);

    res.status(200).json({
        success: true,
        data: result
    });
};

export const deleteUser = async (req, res) => {
    const { id } = req.params;

    const result =  await deleteUserService(id);

    res.status(200).json({
        success: true,
        data: result
    });
};
