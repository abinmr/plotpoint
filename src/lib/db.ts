import env from "@/schema/env";
import mongoose from "mongoose";

async function connectDb() {
    try {
        const response = await mongoose.connect(env.MONGODB_URI);
        console.log(`Mongodb successfully connected to ${response.connection.name} DB`);
    } catch (err) {
        console.error(err);
    }
}

export default connectDb;
