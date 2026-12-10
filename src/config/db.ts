import env from "@/config/env";
import mongoose from "mongoose";
import { prisma } from "./prisma";

async function connectDbs() {
    try {
        await prisma.$connect();
        console.log("PostgreSQL successfully connected");
        const response = await mongoose.connect(env.MONGODB_URI);
        console.log(`Mongodb successfully connected to ${response.connection.name} DB`);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

export default connectDbs;
