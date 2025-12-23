import mongoose from "mongoose";

const logWorkoutSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    exercises: [
        {
            exerciseName: { type: String, required: true },
            sets: [{ reps: { type: Number, required: true }, weight: { type: Number, required: true }, unit: { type: String, enum: ["kg", "lbs"], required: true },
            }]
        }
    ],
    date: { type: Date, default: Date.now }    
},{timeStamps:true});

const LogWorkout = mongoose.model("LogWorkout", logWorkoutSchema);

export default LogWorkout;