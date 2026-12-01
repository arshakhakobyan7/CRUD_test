import * as userService from "../service/user.service.js";


export async function createUser(req, res) {
    try {
        const user = await userService.createUser(req.body);
        res.status(201).json(user);
    } catch (error) {
        if (error.code === "P2002") {
            res.status(409).json({ message: "Email already exists" });
        } else {
            res.status(400).json({ message: "Could not create user. Check email and password." });
        }
    }
}


export async function getAllUsers(req, res) {
    try {
        const users = await userService.getAllUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}


export async function getUserById(req, res) {
    try {
        const id = Number(req.params.id);
        const user = await userService.getUserById(id);

        if (user === null) {
            res.status(404).json({ message: "User not found" });
        } else {
            res.json(user);
        }
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}


export async function updateUser(req, res) {
    try {
        const id = Number(req.params.id);
        const user = await userService.updateUser(id, req.body);
        res.json(user);
    } catch (error) {
        if (error.code === "P2025") {
            res.status(404).json({ message: "User not found" });
        } else if (error.code === "P2002") {
            res.status(409).json({ message: "Email already exists" });
        } else {
            res.status(400).json({ message: "Could not update user" });
        }
    }
}


export async function deleteUser(req, res) {
    try {
        const id = Number(req.params.id);
        await userService.deleteUser(id);
        res.json({ message: "User deleted" });
    } catch (error) {
        if (error.code === "P2025") {
            res.status(404).json({ message: "User not found" });
        } else {
            res.status(500).json({ message: "Server error" });
        }
    }
}
