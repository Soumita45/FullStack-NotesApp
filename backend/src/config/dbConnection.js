import mongoose from "mongoose";

const url = process.env.url

export async function dbConnection(params) {
    try {
        await mongoose.connect(url)
        console.log("mongodb Connected")
    } catch (error) {
        console.log("mongodb not connected")
    }
}