import express from "express";
import env from "@/config/env";
import connectDb from "@/config/db";
import userRouter from "@/route/user.route";

const app = express();
const PORT = env.PORT;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/api", userRouter);

app.listen(PORT, async () => {
    console.log(`server running at port ${PORT}`);
    await connectDb();
});
