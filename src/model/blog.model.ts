import { Schema, model } from "mongoose";

interface IBlog {
    pgId: string;
    title: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
}

const blogModel = new Schema<IBlog>(
    {
        pgId: {
            type: String,
            unique: true,
            required: true,
        },
        title: {
            type: String,
            unique: true,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
            trim: true,
        },
    },
    { timestamps: true },
);

const Blog = model("Blog", blogModel);
export default Blog;
