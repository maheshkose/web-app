import mongoose from "mongoose";


export const db_connection = ()=>{
    mongoose
  .connect(process.env.MONGOODB_CONNECTION_STRING, {
    dbName: "GymBeyondMuscles",
  })
  .then(() => console.log("MongooDB is connected...!"))
  .catch((err) => console.log("mongoodb error", err));
}

//SSc2ceutWgEI9u9s