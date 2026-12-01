import express from "express";
import "dotenv/config";
import userRouter from "./user.router.js";

const app = express();

const port = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(express.static("public"));

app.use("/users", userRouter);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})