import express from "express";
import env from "@/schema/env";
import connectDb from "@/lib/db";

const app = express();
const PORT = env.PORT;

app.listen(PORT, async () => {
    console.log(`server running at port ${PORT}`);
    await connectDb();
});
