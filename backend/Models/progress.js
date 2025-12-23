import mongoose from 'mongoose';

export const progressSchema = new mongoose.Schema({
    
    weightTrend:[
        {
            date:{ type: Date, default: Date.now },
            weight:{ type: Number, required: true,default:0  }
        }
    ],
    strengthtrends:{
        squat:[
            {
                date:{ type: Date, default: Date.now },
                resistance:{ type: Number, required: true },
                reps:{ type: Number, default:5 }
            }
        ],
        benchPress:[
            {
                date:{ type: Date, default: Date.now },
                resistance:{ type: Number, required: true },
                reps:{ type: Number, default:5 }
            }
        ],
        deadlift:[
            {
                date:{ type: Date, default: Date.now },
                resistance:{ type: Number, required: true },
                reps:{ type: Number, default:5 }
            }
        ],

    },
    bodyFat:[
        {
            date:{ type: Date, default: Date.now },
            percentage:{ type: Number, required: true }
        }
    ],
    Girth:{
        waist:[
            {
                date:{ type: Date, default: Date.now },
                measurement:{ type: Number, required: true },
                unit:{ type: String, default: "inches" ,enum: ["inches", "cm"] }
            }
        ],
        neck:[
            {
                date:{ type: Date, default: Date.now },
                measurement:{ type: Number, required: true },
                unit:{ type: String, default: "inches" ,enum: ["inches", "cm"] }
            }
        ],
        chest:[
            {
                date:{ type: Date, default: Date.now },
                measurement:{ type: Number, required: true },
                unit:{ type: String, default: "inches" ,enum: ["inches", "cm"] }
            }
        ],
        upperArm:[
            {
                date:{ type: Date, default: Date.now },
                measurement:{ type: Number, required: true },
                unit:{ type: String, default: "inches" ,enum: ["inches", "cm"] }
            }
        ],
        thighs:[
            {
                date:{ type: Date, default: Date.now },
                measurement:{ type: Number, required: true },
                unit:{ type: String, default: "inches" ,enum: ["inches", "cm"] }
            }
        ],
        shoulders:[
            {
                date:{ type: Date, default: Date.now },
                measurement:{ type: Number, required: true },
                unit:{ type: String, default: "inches" ,enum: ["inches", "cm"] }
            }
        ],
    },
        BMI:[
            {
                date:{ type: Date, default: Date.now },
                bmi:{ type: Number, required: true}
            }
        ],
        nutrition:[
            {
                date:{ type: Date, default: Date.now },
                calories:{ type: Number, required: true },
                protein:{ type: Number, required: true },
                carbs:{ type: Number, required: true },
                fats:{ type: Number, required: true }
            }
        ],
        cardio:[
            {
                date:{ type: Date, default: Date.now },
                activity:{ type: String, required: true },
                distanceKm:{ type: Number, required: true },
                durationMin:{ type: Number, required: true }

            }
        ],
        progressPhotos:{
            sideChest:[{
                date:{ type: Date, default: Date.now },
                imageUrl:{ type: String, required: true }
            }],
            frontDoubleBiceps:[{
                date:{ type: Date, default: Date.now },
                imageUrl:{ type: String, required: true }
            }],
            backDoubleBiceps:[{
                date:{ type: Date, default: Date.now },
                imageUrl:{ type: String, required: true }
            }],
            frontLatSpread:[{
                date:{ type: Date, default: Date.now },
                imageUrl:{ type: String, required: true }
            }],
            backLatSpread:[{
                date:{ type: Date, default: Date.now },
                imageUrl:{ type: String, required: true }
            }],
            mostMuscular:[{
                date:{ type: Date, default: Date.now },
                imageUrl:{ type: String, required: true }
            }],
            abdominalAndThigh:[{
                date:{ type: Date, default: Date.now },
                imageUrl:{ type: String, required: true }
            }],
            menPhysicsPose:[{
                date:{ type: Date, default: Date.now },
                imageUrl:{ type: String, required: true }
            }],
        },
        recovery:[
            {
                date:{ type: Date, default: Date.now },
                sleepHours:{ type: Number, required: true },
                restingHeartRate:{ type: Number, required: true},
                stressLevel:{ type: Number  },
                energyLevel:{ type: Number }
            }
        ],
        mood:[
            {
                date:{ type: Date, default: Date.now },
                moodRating:{ type: String, required: true,enum: ["Motivated","Tired","Lazy","Enthuastic"] },
                notes:{ type: String }
            }
        ],
        injuries:[
            {
                date:{ type: Date, default: Date.now },
                injuryDescription:{ type: String, required: true}
            }
        ]
    
},
{
    timestamps:true    
});

 const Progress = mongoose.model('Progress', progressSchema);
 export default Progress;