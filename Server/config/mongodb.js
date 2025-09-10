import mongoose from "mongoose";
// .on(event, callback) => attaches a listener for events on mongoose.connection.
// Example: "connected" runs when DB is connected, "error" on connection failure.

const connectDB = async () => {
    mongoose.connection.on("connected", ()=> console.log("MongoDB connected successfully"));
    const uri = process.env.MONGODB_URI;
    const fullUri = uri.replace('?', '/mern-auth?');
    await mongoose.connect(fullUri);
}

export default connectDB;
