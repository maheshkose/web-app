import React, { useContext, useState } from 'react'
import {Line} from 'react-chartjs-2';
import {Chart as Chartjs} from 'chart.js/auto';
import { useNavigate } from 'react-router-dom';
import './ProgressTracker.css';
import App_context from '../../../Context/App_context';
const ProgressTracker = ({client}) => {
  const {editProgressTracker} = useContext(App_context);
  const [weight, setWeight] = useState('');
 const navigate = useNavigate();
  const progressParam = {
  weightTrend: [
    { weight: 180, date: "2023-01-01" },
    { weight: 24, date: "2023-02-01" },
    { weight: 76, date: "2023-03-01" },
    { weight: 74, date: "2023-04-01" }
  ],

  strengthtrends: {
    squat: [
      { rep: 1, resistance: 100, date: "2023-01-01" },
      { rep: 1, resistance: 110, date: "2023-02-01" },
      { rep: 1, resistance: 115, date: "2023-03-01" }
    ],
    benchPress: [
      { rep: 1, resistance: 70, date: "2023-02-01" },
      { rep: 1, resistance: 80, date: "2023-06-01" },
      { rep: 1, resistance: 90, date: "2023-08-01" },
      { rep: 1, resistance: 100, date: "2023-21-01" },
      { rep: 1, resistance: 120, date: "2023-25-01" },
      { rep: 1, resistance: 120, date: "2023-25-02" },
      { rep: 1, resistance: 140, date: "2023-25-03" },
      { rep: 1, resistance: 120, date: "2023-25-04" },
      { rep: 1, resistance: 160, date: "2023-25-05" },
      { rep: 1, resistance: 120, date: "2023-25-06" },
      { rep: 1, resistance: 180, date: "2023-25-07" },
    ],
    deadlift: [
      { rep: 1, resistance: "120kg", date: "2023-01-01" },
      { rep: 1, resistance: "135kg", date: "2023-03-01" }
    ]
  },

  bodyFat: [
    { percentage: 20, date: "2023-01-01" },
    { percentage: 18, date: "2023-03-01" },
    { percentage: 16, date: "2023-04-01" }
  ],

  Girth: {
    waist: [
      { measurement: 32, date: "2023-01-01" },
      { measurement: 30.5, date: "2023-04-01" }
    ],
     neck: [
      { measurement: 13, date: "2023-01-01" },
      { measurement: 14, date: "2023-04-01" }
    ],
    chest: [
      { measurement: 38, date: "2023-01-01" },
      { measurement: 40, date: "2023-04-01" }
    ],
    upperArm: [
      { measurement: 12, date: "2023-01-01" },
      { measurement: 13, date: "2023-04-01" }
    ],
    thighs: [
      { measurement: 20, date: "2023-01-01" },
      { measurement: 21, date: "2023-04-01" }
    ]
  },

  BMI: [
    { bmi: 26, date: "2023-01-01" },
    { bmi: 25, date: "2023-04-01" }
  ],

  nutrition: [
    {
      calories: 2300,
      protein: 150,
      carbs: 250,
      fats: 70,
      date: "2023-01-01"
    },
    {
      calories: 2000,
      protein: 170,
      carbs: 180,
      fats: 60,
      date: "2023-03-01"
    }
  ],

  cardio: [
    {
      activity: "Running",
      distanceKm: 3,
      durationMin: 22,
      date: "2023-02-01"
    },
    {
      activity: "Cycling",
      distanceKm: 10,
      durationMin: 30,
      date: "2023-03-01"
    }
  ],

  trainingVolume: [
    { exercise: "Squat", totalVolume: 8000, date: "2023-01-01" },
    { exercise: "Bench Press", totalVolume: 4500, date: "2023-03-01" }
  ],

  progressPhotos: [
    {
      url: "/progress/jan-front.jpg",
      date: "2023-01-01",
      angle: "front"
    },
    {
      url: "/progress/apr-side.jpg",
      date: "2023-04-01",
      angle: "side"
    }
  ],

  recovery: [
    {
      sleepHours: 7,
      stressLevel: 4,
      energyLevel: 6,
      date: "2023-01-01"
    },
    {
      sleepHours: 8,
      stressLevel: 2,
      energyLevel: 9,
      date: "2023-04-01"
    }
  ],

  mood: [
    {
      mood: "Motivated",
      note: "Seeing good fat loss progress",
      date: "2023-03-01"
    },
    {
      mood: "Tired",
      note: "Busy work schedule",
      date: "2023-04-01"
    }
  ],

  goals: {
    targetWeight: 70,
    targetBodyFat: 15,
    targetDate: "2023-06-01",
    goalType: "Fat Loss"
  },

  injuries: [
    {
      type: "Shoulder strain",
      severity: "mild",
      date: "2023-02-14",
      resolved: false
    }
  ]
};

const weightTrendData = () => {
  const data = {
  labels: progressParam.weightTrend.map(entry => entry.date),
  datasets: [
    {
      label: 'Weight (kg)',
      data: progressParam.weightTrend.map(entry => entry.weight),
      fill: false,
      backgroundColor: 'rgb(75, 192, 192)',
      borderColor: 'rgba(75, 192, 192, 0.2)',
      resposive: true,
      tension: 0.4
    }
  ]
    
  
  }
  return <Line data={data} />;
}
const strengthTrendData = () => {
  const data = {
    labels:progressParam.strengthtrends.squat.map(entry => entry.date),
    datasets:[
      {
        label:'Squat Resistance',
        data:progressParam.strengthtrends.squat.map(entry => entry.resistance),
        fill:false,
        backgroundColor:'rgb(153,102,255)',
        borderColor:'rgba(153,102,255,0.2)',
        resposive:true,
        tension:0.4
      },
      {
        label:'Bench Press Resistance',
        data:progressParam.strengthtrends.benchPress.map(entry => entry.resistance),
        fill:false,
        backgroundColor:'rgb(255,159,64)',
        borderColor:'rgba(255,159,64,0.2)',
        resposive:true,
        tension:0.4
      }
    ]
  }
  return <Line data={data} />;
}

const squat = () => {
  const data = {
    labels:progressParam.strengthtrends.squat.map(entry => entry.date),
    datasets:[
      {
        label:'Squat ',
        data:progressParam.strengthtrends.squat.map(entry => entry.resistance),
        fill:false,
        backgroundColor:'rgb(53,162,235)',  
        borderColor:'rgba(53,162,235,0.2)',
        resposive:true,
        tension:0.4
      }
    ]
  }
  return <Line data={data}/>;
}
const benchPress = () => {
  const data = {
    labels:progressParam.strengthtrends.benchPress.map(entry => new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
    datasets:[
      {
        label:'benchPress ',
        data:progressParam.strengthtrends.benchPress.map(entry => entry.resistance),
        fill:false,
        backgroundColor:'rgb(53,162,235)',  
        borderColor:'rgba(53,162,235,0.2)',
        resposive:true,
        tension:0.4
      }
    ]
  }
  return <Line data={data}/>;
}
const bmi = ()=>{
  const data = {
    labels:progressParam.BMI.map(entry => entry.date),
    datasets:[
      {
        label:'BMI ',
        data:progressParam.BMI.map(entry => entry.bmi),
        fill:false,
        backgroundColor:'rgb(255,99,132)',  
        borderColor:'rgba(255,99,132,0.2)',
        resposive:true,
        tension:0.4
      },
      {
        label:'bodyFat ',
        data:progressParam.bodyFat.map(entry => entry.percentage),
        fill:false,
        backgroundColor:'rgb(54,162,235)',
        borderColor:'rgba(54,162,235,0.2)',
        resposive:true,
        tension:0.4
      }
    ]
  }
  return <Line data={data}/>;
}
const fatlose = () =>{
  const data = {
    labels:progressParam.Girth.waist.map(entry => entry.date),
    datasets:[
      {
        label:'waist ',
        data:progressParam.Girth.waist.map(entry => entry.measurement),
        fill:false,
        backgroundColor:'rgb(255,206,86)',  
        borderColor:'rgba(255,206,86,0.2)',
        resposive:true,
        tension:0.4
      },
      {label:'neck',
        data:progressParam.Girth.neck.map(entry => entry.measurement),
        fill:false,
        backgroundColor:'rgb(75,192,192)',  
        borderColor:'rgba(75,192,192,0.2)',
        resposive:true,
        tension:0.4

      }
    ]
  }
  return <Line data={data}/>;
}
const musclegain = () =>{
  const data = {
    labels:progressParam.Girth.chest.map(entry => entry.date),
    datasets:[
      {
        label:'chest ',
        data:progressParam.Girth.chest.map(entry => entry.measurement),
        fill:false,
        backgroundColor:'rgb(153,102,255)',  
        borderColor:'rgba(153,102,255,0.2)',
        resposive:true,
        tension:0.4
      },
      {label:'upperArm',
        data:progressParam.Girth.upperArm.map(entry => entry.measurement),
        fill:false,
        backgroundColor:'rgb(255,159,64)',  
        borderColor:'rgba(255,159,64,0.2)',
        resposive:true,
        tension:0.4
      }
    ]
  }
  return <Line data={data}/>;
}


  
  return (
    <div className='progeress-tracker'>
     {/* //Progress Tracker  */}
      <section className="profile-section">
        <h3>Progress</h3>
        <p><strong>Weight Trend:</strong> {client.weightTrend}</p>
        <p><strong>Workouts Completed:</strong> {client.workouts}</p>
        {client.beforeAfter && (
          <div className="before-after">
            <img src={client.beforeAfter.before} alt="Before" />
            <img src={client.beforeAfter.after} alt="After" />
          </div>
        )}
      </section>
      <div className="workout-nav-but" style={{display:'flex', gap:'10px', marginBottom:'20px',justifyContent:'space-around', alignItems:'center'}}>

        <button onClick={()=>{navigate('/logworkout')}}>Log Workout</button>
        <button onClick={()=>{navigate('/workouts')}}>Your Workouts</button>
      </div>
      <div className="classic-ui">
        <div className="slider-container">
          <div className="weightTrend slider-item">
            <h3>Weight Trend</h3>
            <div className="chart-placeholder">
              {/* Weight Trend Chart would be rendered here */}
              {weightTrendData()}
              <div className="add-weight">
                <input type='number' placeholder='Enter your weight' value={weight} onChange={(e)=>{setWeight(e.target.value)}} />
              <button onClick={()=>editProgressTracker(`updateWeightTrend`,{weight:weight})}> Add </button>
              </div>
            </div>
            <div className="chart-placeholder">
              {bmi()}
              <div className="add-bmi">
                <input type='number' placeholder='Enter your weight' />
                <input type='number' placeholder='Enter your height' />
              <button> Add </button>
              </div>
            </div>
            </div>
            <div className="strengthtrends slider-item">
              <h3>Strength Trends</h3>
              <div className="squat">
                <h4>Squat</h4>
                <div className="chart-placeholder">

                {squat()}
                <button> Add </button>
                </div>
              </div>
              <div className="benchpress">
                <h4>Bench Press</h4>
                <div className="chart-placeholder">
                  {/* Bench Press Chart would be rendered here */}
                  {benchPress()}
                  <button> Add </button>
                </div>
              </div>
              <div className="benchpress">
                <h4>Bench Press</h4>
                <div className="chart-placeholder">
                  {/* Bench Press Chart would be rendered here */}
                  {benchPress()}
                  <button> Add </button>
                </div>
              </div>
              
            </div>
            <div className="slider-item girthTrends">
              <h3>Girth Trends</h3>
              <div className="chart-placeholder">
                {/* Girth Trends Chart would be rendered here */}
                {fatlose()}
                {musclegain()}
                <button> Add </button>
              </div>
            </div>
           
        
        </div>
      </div>

    
    </div>
  )

}

export default ProgressTracker