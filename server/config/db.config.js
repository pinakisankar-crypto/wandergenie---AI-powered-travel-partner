import mongoose from "mongoose"


const connectDB = async () => {
    try{
        await mongoose.connect("mongodb://localhost:27017/wandergenie").then(() =>{
            console.log("MongoDB Connected!");
        }).catch((err) => {
            console.log(err)
        })
    }catch (e) {
        console.error(e);
    }
}

export default connectDB;