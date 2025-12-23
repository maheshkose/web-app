import catchAsyncError from "../Middleware/cathAscynerror.js";
import ErrorHandler from "../Middleware/errorHandler.js";
import LogWorkout from "../Models/logWorkouts.js";

export const logWorkout = catchAsyncError(async (req, res, next) => {
    const { exercises } = req.body;
    if (!exercises) {
        return next(new ErrorHandler("Please provide exercises details", 400));
    }
    const newLogWorkout = await LogWorkout.create({
        userId: req.user._id,
        exercises
    })
    res.status(201).json({
        success: true,
        message: "Workout logged successfully",
        logWorkout: newLogWorkout
    });
});

export const getLogWorkoutsOfClient = catchAsyncError(async (req, res, next) => {
    const userId = req.user._id;
    const logWorkouts = await LogWorkout.find({ userId }).sort({ createdAt: -1 });
    if (!logWorkouts || logWorkouts.length === 0) {
        return next(new ErrorHandler("No log workouts found for this client", 404));
    }
    res.status(200).json({
        success: true,
        message: "Log Workouts fetched successfully",
        logWorkouts
    });
});
export const getAllLogWorkouts = catchAsyncError(async (req, res, next) => {
    const logWorkouts = await LogWorkout.find().sort({ createdAt: -1 });
    if (!logWorkouts || logWorkouts.length === 0) {
        return next(new ErrorHandler("No log workouts found", 404));
    }
    res.status(200).json({
        success: true,
        message: "All Log Workouts fetched successfully",
        logWorkouts
    });
});

export const getLogWorkoutByDate = catchAsyncError(async (req, res, next) => {
    const {date} = req.params;
    const userId = req.user._id;
    const logWorkout = await LogWorkout.findOne({ userId, date });
    if (!logWorkout) {
        return next(new ErrorHandler("No log workout found for this date", 404));
    }
    res.status(200).json({
        success: true,
        message: "Log Workout fetched successfully",
        logWorkout
    });
});