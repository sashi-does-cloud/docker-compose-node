import { PrismaClient } from "@prisma/client";
import express from "express"

const app = express();
const prisma = new PrismaClient()

app.listen(3000, () => {
    console.log("running at 3000");
})

app.get("/", async (req, res) => {
    await prisma.user.create({
        data: {
            username: "USER_" + (Math.random() * 5).toString(),
            password: (Math.random() * 5).toString()
        }
    })
    const users = await prisma.user.findMany({})
    res.json({
        success: true,
        users
    })
})

app.post("/", async (req, res) => {
    const user = await prisma.user.create({
        data: {
            username: "USER_" + (Math.random() * 5).toString(),
            password: (Math.random() * 5).toString()
        }
    })

    res.json({
        success: true,
        user
    })
})