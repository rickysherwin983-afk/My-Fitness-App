import React, { useState } from 'react';
import { X, Plus, Trash2, Check } from 'lucide-react';

export default function FitnessTracker() {
  const [activeTab, setActiveTab] = useState('workout');
  const [workouts, setWorkouts] = useState([]);
  const [meals, setMeals] = useState([]);
  const [dailyCalories, setDailyCalories] = useState(0);
  const [calorieGoal, setCalorieGoal] = useState(2500);

  // Workout form state
  const [workoutForm, setWorkoutForm] = useState({
    exercise: '',
    sets: '',
    reps: '',
    weight: '',
    notes: ''
  });
  const [showWorkoutForm, setShowWorkoutForm] = useState(false);

  // Meal form state
  const [mealForm, setMealForm] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: ''
  });
  const [showMealForm, setShowMealForm] = useState(false);

  // Add workout
  const addWorkout = () => {
    if (workoutForm.exercise && workoutForm.sets && workoutForm.reps) {
      setWorkouts([
        ...workouts,
        {
          id: Date.now(),
          ...workoutForm,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setWorkoutForm({ exercise: '', sets: '', reps: '', weight: '', notes: '' });
      setShowWorkoutForm(false);
    }
  };

  // Add meal
  const addMeal = () => {
    if (mealForm.name && mealForm.calories) {
      const mealCalories = parseInt(mealForm.calories);
      setMeals([
        ...meals,
        {
          id: Date.now(),
          ...mealForm,
          calories: mealCalories,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setDailyCalories(dailyCalories + mealCalories);
      setMealForm({ name: '', calories: '', protein: '', carbs: '', fat: '' });
      setShowMealForm(false);
    }
  };

  // Delete workout
  const deleteWorkout = (id) => {
    setWorkouts(workouts.filter(w => w.id !== id));
  };

  // Delete meal
  const deleteMeal = (id, calories) => {
    setMeals(meals.filter(m => m.id !== id));
    setDailyCalories(dailyCalories - parseInt(calories));
  };

  // Calculate calorie progress
  const calorieProgress = (dailyCalories / calorieGoal) * 100;
  const calorieRemaining = calorieGoal - dailyCalories;

  return (
    <div className="min-h-screen bg-black text-white font-['Inter']">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-black border-b border-gray-900 px-4 py-4">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl font-semibold tracking-tight">Fitness Log</h1>
          <p className="text-gray-500 text-sm mt-1">
            {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-4 pb-24">
        {/* Workout Tab */}
        {activeTab === 'workout' && (
          <div className="py-6">
            <div className="space-y-3">
              {workouts.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-sm">No workouts logged yet</p>
                  <p className="text-gray-600 text-xs mt-1">Start tracking your session</p>
                </div>
              ) : (
                workouts.map((w) => (
                  <div key={w.id} className="bg-gray-950 rounded-lg p-4 border border-gray-900 hover:border-gray-800 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-white capitalize">{w.exercise}</h3>
                        <p className="text-xs text-gray-500 mt-1">{w.timestamp}</p>
                      </div>
                      <button
                        onClick={() => deleteWorkout(w.id)}
                        className="text-gray-600 hover:text-red-400 transition-colors p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs mt-3">
                      <div className="bg-gray-900 rounded px-2 py-1.5">
                        <p className="text-gray-500">Sets</p>
                        <p className="text-lg font-semibold text-cyan-400 mt-0.5">{w.sets}</p>
                      </div>
                      <div className="bg-gray-900 rounded px-2 py-1.5">
                        <p className="text-gray-500">Reps</p>
                        <p className="text-lg font-semibold text-cyan-400 mt-0.5">{w.reps}</p>
                      </div>
                      <div className="bg-gray-900 rounded px-2 py-1.5">
                        <p className="text-gray-500">Weight</p>
                        <p className="text-lg font-semibold text-cyan-400 mt-0.5">{w.weight || '—'}</p>
                      </div>
                    </div>
                    {w.notes && <p className="text-xs text-gray-400 mt-2">{w.notes}</p>}
                  </div>
                ))
              )}
            </div>

            {/* Workout Form */}
            {showWorkoutForm && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-50">
                <div className="w-full bg-gray-950 rounded-t-lg border-t border-gray-900 p-6 animate-slide-up">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold">Log Exercise</h2>
                    <button onClick={() => setShowWorkoutForm(false)} className="text-gray-500 hover:text-white">
                      <X size={20} />
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Exercise name"
                      value={workoutForm.exercise}
                      onChange={(e) => setWorkoutForm({ ...workoutForm, exercise: e.target.value })}
                      className="w-full bg-gray-900 border border-gray-800 rounded px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="number"
                        placeholder="Sets"
                        value={workoutForm.sets}
                        onChange={(e) => setWorkoutForm({ ...workoutForm, sets: e.target.value })}
                        className="bg-gray-900 border border-gray-800 rounded px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                      <input
                        type="number"
                        placeholder="Reps"
                        value={workoutForm.reps}
                        onChange={(e) => setWorkoutForm({ ...workoutForm, reps: e.target.value })}
                        className="bg-gray-900 border border-gray-800 rounded px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                      <input
                        type="text"
                        placeholder="Weight"
                        value={workoutForm.weight}
                        onChange={(e) => setWorkoutForm({ ...workoutForm, weight: e.target.value })}
                        className="bg-gray-900 border border-gray-800 rounded px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                    </div>
                    <textarea
                      placeholder="Notes (optional)"
                      value={workoutForm.notes}
                      onChange={(e) => setWorkoutForm({ ...workoutForm, notes: e.target.value })}
                      className="w-full bg-gray-900 border border-gray-800 rounded px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-colors resize-none h-20"
                    />
                    <button
                      onClick={addWorkout}
                      className="w-full bg-cyan-500 text-black font-semibold py-2.5 rounded hover:bg-cyan-400 transition-colors"
                    >
                      Log Exercise
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Calories Tab */}
        {activeTab === 'calories' && (
          <div className="py-6">
            {/* Calorie Progress */}
            <div className="bg-gray-950 rounded-lg p-6 border border-gray-900 mb-6">
              <p className="text-gray-500 text-sm mb-4">Daily Intake</p>
              
              {/* Progress bar */}
              <div className="mb-4">
                <div className="h-2 bg-gray-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-cyan-500 transition-all duration-300"
                    style={{ width: `${Math.min(calorieProgress, 100)}%` }}
                  />
                </div>
              </div>

              {/* Numbers */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Consumed</p>
                  <p className="text-2xl font-semibold text-white">{dailyCalories}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Goal</p>
                  <p className="text-2xl font-semibold text-cyan-400">{calorieGoal}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Remaining</p>
                  <p className={`text-2xl font-semibold ${calorieRemaining >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {Math.max(0, calorieRemaining)}
                  </p>
                </div>
              </div>
            </div>

            {/* Goal Settings */}
            <div className="bg-gray-950 rounded-lg p-4 border border-gray-900 mb-6">
              <label className="text-xs text-gray-500 block mb-2">Daily Goal</label>
              <input
                type="number"
                value={calorieGoal}
                onChange={(e) => setCalorieGoal(parseInt(e.target.value))}
                className="w-full bg-gray-900 border border-gray-800 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            {/* Logged Meals in Calories Tab */}
            <div className="space-y-3">
              {meals.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500 text-sm">No meals logged yet</p>
                </div>
              ) : (
                meals.map((m) => (
                  <div key={m.id} className="bg-gray-950 rounded-lg p-3 border border-gray-900 flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{m.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{m.timestamp}</p>
                    </div>
                    <div className="text-right mr-3">
                      <p className="font-semibold text-cyan-400">{m.calories}</p>
                      <p className="text-xs text-gray-500">kcal</p>
                    </div>
                    <button
                      onClick={() => deleteMeal(m.id, m.calories)}
                      className="text-gray-600 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Diet Tab */}
        {activeTab === 'diet' && (
          <div className="py-6">
            <div className="space-y-3">
              {meals.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-sm">No meals logged yet</p>
                  <p className="text-gray-600 text-xs mt-1">Start tracking your diet</p>
                </div>
              ) : (
                meals.map((m) => (
                  <div key={m.id} className="bg-gray-950 rounded-lg p-4 border border-gray-900 hover:border-gray-800 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-white">{m.name}</h3>
                        <p className="text-xs text-gray-500 mt-1">{m.timestamp}</p>
                      </div>
                      <button
                        onClick={() => deleteMeal(m.id, m.calories)}
                        className="text-gray-600 hover:text-red-400 transition-colors p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-xs mt-3">
                      <div className="bg-gray-900 rounded px-2 py-1.5">
                        <p className="text-gray-500">Calories</p>
                        <p className="text-base font-semibold text-cyan-400 mt-0.5">{m.calories}</p>
                      </div>
                      <div className="bg-gray-900 rounded px-2 py-1.5">
                        <p className="text-gray-500">Protein</p>
                        <p className="text-base font-semibold text-yellow-400 mt-0.5">{m.protein || '—'}</p>
                      </div>
                      <div className="bg-gray-900 rounded px-2 py-1.5">
                        <p className="text-gray-500">Carbs</p>
                        <p className="text-base font-semibold text-orange-400 mt-0.5">{m.carbs || '—'}</p>
                      </div>
                      <div className="bg-gray-900 rounded px-2 py-1.5">
                        <p className="text-gray-500">Fat</p>
                        <p className="text-base font-semibold text-red-400 mt-0.5">{m.fat || '—'}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Diet Form */}
            {showMealForm && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-50">
                <div className="w-full bg-gray-950 rounded-t-lg border-t border-gray-900 p-6 animate-slide-up">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold">Log Meal</h2>
                    <button onClick={() => setShowMealForm(false)} className="text-gray-500 hover:text-white">
                      <X size={20} />
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Meal name"
                      value={mealForm.name}
                      onChange={(e) => setMealForm({ ...mealForm, name: e.target.value })}
                      className="w-full bg-gray-900 border border-gray-800 rounded px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        placeholder="Calories"
                        value={mealForm.calories}
                        onChange={(e) => setMealForm({ ...mealForm, calories: e.target.value })}
                        className="bg-gray-900 border border-gray-800 rounded px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                      <input
                        type="text"
                        placeholder="Protein (g)"
                        value={mealForm.protein}
                        onChange={(e) => setMealForm({ ...mealForm, protein: e.target.value })}
                        className="bg-gray-900 border border-gray-800 rounded px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Carbs (g)"
                        value={mealForm.carbs}
                        onChange={(e) => setMealForm({ ...mealForm, carbs: e.target.value })}
                        className="bg-gray-900 border border-gray-800 rounded px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                      <input
                        type="text"
                        placeholder="Fat (g)"
                        value={mealForm.fat}
                        onChange={(e) => setMealForm({ ...mealForm, fat: e.target.value })}
                        className="bg-gray-900 border border-gray-800 rounded px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                    </div>
                    <button
                      onClick={addMeal}
                      className="w-full bg-cyan-500 text-black font-semibold py-2.5 rounded hover:bg-cyan-400 transition-colors"
                    >
                      Log Meal
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-900">
        <div className="max-w-lg mx-auto flex">
          {/* Workout Tab Button */}
          <button
            onClick={() => {
              setActiveTab('workout');
              setShowWorkoutForm(false);
              setShowMealForm(false);
            }}
            className="flex-1 py-3 px-4 flex flex-col items-center justify-center gap-1 border-b-2 transition-colors"
            style={{
              borderColor: activeTab === 'workout' ? '#00D9FF' : 'transparent',
              color: activeTab === 'workout' ? '#00D9FF' : '#666666'
            }}
          >
            <div className="text-lg">💪</div>
            <span className="text-xs font-medium">Workouts</span>
          </button>

          {/* Add Workout Button */}
          <button
            onClick={() => {
              setActiveTab('workout');
              setShowWorkoutForm(true);
            }}
            className="flex-1 py-3 px-4 flex flex-col items-center justify-center gap-1 hover:text-cyan-400 transition-colors border-b-2 border-transparent"
          >
            <Plus size={20} />
            <span className="text-xs font-medium">Add</span>
          </button>

          {/* Calories Tab Button */}
          <button
            onClick={() => {
              setActiveTab('calories');
              setShowWorkoutForm(false);
              setShowMealForm(false);
            }}
            className="flex-1 py-3 px-4 flex flex-col items-center justify-center gap-1 border-b-2 transition-colors"
            style={{
              borderColor: activeTab === 'calories' ? '#00D9FF' : 'transparent',
              color: activeTab === 'calories' ? '#00D9FF' : '#666666'
            }}
          >
            <div className="text-lg">🔥</div>
            <span className="text-xs font-medium">Calories</span>
          </button>

          {/* Diet Tab Button */}
          <button
            onClick={() => {
              setActiveTab('diet');
              setShowWorkoutForm(false);
              setShowMealForm(false);
            }}
            className="flex-1 py-3 px-4 flex flex-col items-center justify-center gap-1 border-b-2 transition-colors"
            style={{
              borderColor: activeTab === 'diet' ? '#00D9FF' : 'transparent',
              color: activeTab === 'diet' ? '#00D9FF' : '#666666'
            }}
          >
            <div className="text-lg">🍽️</div>
            <span className="text-xs font-medium">Diet</span>
          </button>

          {/* Add Diet Button */}
          <button
            onClick={() => {
              setActiveTab('diet');
              setShowMealForm(true);
            }}
            className="flex-1 py-3 px-4 flex flex-col items-center justify-center gap-1 hover:text-cyan-400 transition-colors border-b-2 border-transparent"
          >
            <Plus size={20} />
            <span className="text-xs font-medium">Add</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}