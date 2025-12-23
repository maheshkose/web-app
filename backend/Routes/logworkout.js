import express from 'express';
import { getAllLogWorkouts, getLogWorkoutByDate, getLogWorkoutsOfClient, logWorkout } from '../Controllers/logWorkoutCont.js';
import {isClientAuthenticated} from '../Middleware/Authenticate.js';

const logWorkoutRouter = express.Router();

logWorkoutRouter.post('/logworkout',isClientAuthenticated, logWorkout);
logWorkoutRouter.get('/getLogWorkoutsOfClient',isClientAuthenticated, getLogWorkoutsOfClient);
logWorkoutRouter.get('/getAllLogWorkouts', getAllLogWorkouts);
logWorkoutRouter.get('/getLogWorkoutByDate/:date',isClientAuthenticated, getLogWorkoutByDate);

export default logWorkoutRouter;