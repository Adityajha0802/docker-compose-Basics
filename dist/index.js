import express from "express";
import { PrismaClient } from "./generated/prisma/index.js";
const app = express();
const client = new PrismaClient();
app.get("/users", async (req, res) => {
    const data = await client.user.findMany();
    res.json({
        data
    });
});
app.post("/user", async (req, res) => {
    await client.user.create({
        data: {
            username: Math.random().toString(),
            password: Math.random().toString()
        }
    });
    res.json({
        "message": "User Created!"
    });
});
app.listen(3000);
//# sourceMappingURL=index.js.map