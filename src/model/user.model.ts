import { Schema, model, type HydratedDocument, type InferSchemaType } from "mongoose";

const userSchema = new Schema({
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
    },
    password: {
        type: String,
        required: true,
    },
}, { timestamps: true });

export type Users = InferSchemaType<typeof userSchema>;
export type UserDocument = HydratedDocument<Users>;

const User = model("User", userSchema);
export default User;
