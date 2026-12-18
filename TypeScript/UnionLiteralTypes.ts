type MuscleGroup = "chest" | "back" | "legs" | "shoulders" | "arms";
type WorkoutStatus = "Planned" | "In-Progress" | "Completed";

interface Exercise {
    id: number;
    name: string;
    muscleGroup: MuscleGroup;
    weight: number;
    sets: number;
    reps: number;
}

interface Workout {
    id: number;
    name: string;
    status: WorkoutStatus;
    exercises: Exercise[];
}

const exercises: Exercise[] = [
    { id: 1, name: "Bench Press", muscleGroup: "chest", weight: 80, sets: 3, reps: 6 },
    { id: 2, name: "Barbell Squat", muscleGroup: "legs", weight: 120, sets: 3, reps: 8 },
    { id: 3, name: "Bicep Curl", muscleGroup: "arms", weight: 20, sets: 3, reps: 6 },
];

const workout: Workout = {
    id: 1,
    name: "Push",
    status: "Completed",
    exercises: [exercises[0]!, exercises[2]!],
};

function getExercisesByMuscleGroup(workout: Workout, muscleGroup: MuscleGroup): Exercise[] {
    return workout.exercises.filter((exercise) => exercise.muscleGroup === muscleGroup);
}

console.log(getExercisesByMuscleGroup(workout, "chest"));
