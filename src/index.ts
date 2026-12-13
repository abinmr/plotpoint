import express, { type Request, type Response } from "express";
import env from "@/config/env";
import connectDbs from "@/config/db";
import userRouter from "@/route/user.route";
import blogRouter from "@/route/blog.route";
import adminRouter from "@/route/admin.route";

const app = express();
const PORT = env.PORT;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/api", userRouter);
app.use("/api", blogRouter);
app.use("/api", adminRouter);

app.use((req: Request, res: Response) => {
    return res.status(404).json({
        success: false,
        error: `Route not found: ${req.method} ${req.originalUrl}`,
    });
});

await connectDbs();
app.listen(PORT, () => {
    console.log(`server running at port ${PORT}`);
});
