import { Schema, model, type HydratedDocument, type InferSchemaType } from "mongoose";

const userSchema = new Schema(
    {
        pgId: {
            type: String,
            required: true,
            unique: true,
        },
        username: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            unique: true,
            required: true,
            trim: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: true,
            select: false,
        },
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user",
            required: true,
        },
        isBlocked: {
            type: Boolean,
            required: true,
            default: false,
        },
    },
    { timestamps: true },
);

export type Users = InferSchemaType<typeof userSchema>;
export type UserDocument = HydratedDocument<Users>;

const User = model("User", userSchema);
export default User;
