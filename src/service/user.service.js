import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();


export async function createUser(data) {
    const hash = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
        data: {
            email: data.email,
            name: data.name,
            password: hash,
        },
        omit: { password: true },
    });

    return user;
}


export async function getAllUsers() {
    const users = await prisma.user.findMany({
        omit: { password: true },
    });

    return users;
}


export async function getUserById(id) {
    const user = await prisma.user.findUnique({
        where: { id: id },
        omit: { password: true },
    });

    return user;
}


export async function updateUser(id, data) {
    const user = await prisma.user.update({
        where: { id: id },
        data: {
            email: data.email,
            name: data.name,
        },
        omit: { password: true },
    });

    return user;
}


export async function deleteUser(id) {
    const user = await prisma.user.delete({
        where: { id: id },
    });

    return user;
}
