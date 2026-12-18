interface Exercise {
    id: number;
    name: string;
    weight: number;
    sets: number;
    reps: number;
    notes?: string;
}

const exercises: Exercise[] = [
    { id: 1, name: "Bench Press", weight: 80, sets: 3, reps: 6 },
    { id: 2, name: "Barbell Squat", weight: 120, sets: 3, reps: 8 },
    { id: 3, name: "Bicep Curl", weight: 20, sets: 3, reps: 6 },
];

function calculateVolume(exercise: Exercise): number {
    return exercise.weight * exercise.sets * exercise.reps;
}

function calculateWorkoutVolume(workout: Exercise[]): number {
    const totalVolume = workout.reduce((total, exercise) => {
        return total + calculateVolume(exercise);
    }, 0);
    return totalVolume;
}

console.log(calculateWorkoutVolume(exercises)); // 4680
