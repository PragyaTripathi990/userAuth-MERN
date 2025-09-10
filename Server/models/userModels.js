import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name: { type : String, required: true },
    email: { type : String, required: true, unique: true},
    password: { type : String, required: true },
    verifyOtp: { type : String, default: '' },
    verifyOtpExpireAt: { type : Number, default: 0 },
    isVerified: { type: Boolean, default: false },
    resetOtp: { type : Number, default: 0 }
})

// Model = class linked to a MongoDB collection (e.g., 'users'); 
// it’s used to insert, read, update, and delete documents in that collection.
// mongoose.models checks if the model already exists to avoid recompilation errors in development.
// A model = blueprint + interface for a MongoDB collection.
// All user documents go into the same 'users' collection.
// Queries (find, insert, update, delete) run on the collection, 
// and return only the matching documents you ask for.

    const userModels = mongoose.models.user || mongoose.model('user', userSchema);

    export default userModels;