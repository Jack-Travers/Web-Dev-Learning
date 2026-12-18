import type { Exercise } from "@/types/exercise";

interface ExerciseCardProps {
    exercise: Exercise;
    onRemove: (id: number) => void;
    onWeightChange: (id: number, newWeight: number) => void;
}

export default function ExerciseCard({ exercise, onRemove, onWeightChange }: ExerciseCardProps) {
    return (
        <div>
            <h2>{exercise.name}</h2>
            <p>Weight: {exercise.weight}</p>
            <p>Sets: {exercise.sets}</p>
            <p>Reps: {exercise.reps}</p>
            <button onClick={() => onRemove(exercise.id)}>Remove Exercise</button>
            <button onClick={() => onWeightChange(exercise.id, exercise.weight + 2.5)}>
                Add 2.5kg
            </button>
            <button onClick={() => onWeightChange(exercise.id, exercise.weight - 2.5)}>
                Remove 2.5kg
            </button>
        </div>
    );
}
