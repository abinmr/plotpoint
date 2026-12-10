import { Schema } from "mongoose";

const reviewSchema = new Schema({
    movieId: {
        type: String,
        trim: true,
    }
})

