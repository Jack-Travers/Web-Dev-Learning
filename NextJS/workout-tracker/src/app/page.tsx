"use client";

import ExerciseCard from "@/components/ExerciseCard";
import type { Exercise } from "@/types/exercise";
import { useState, useEffect } from "react";

export default function Home() {
    const username = "Jack";
    const [workoutCount, setWorkoutCount] = useState<number>(0);

    const [exerciseArray, setExerciseArray] = useState<Exercise[]>([
        { id: 1, name: "Bench Press", weight: 80, sets: 3, reps: 10 },
        { id: 2, name: "Barbell Squat", weight: 120, sets: 3, reps: 8 },
    ]);

    const [exerciseName, setExerciseName] = useState<string>("");
    const [exerciseReps, setExerciseReps] = useState<number>(0);
    const [exerciseSets, setExerciseSets] = useState<number>(0);
    const [exerciseWeight, setExerciseWeight] = useState<number>(0);

    const [hasLoaded, setHasLoaded] = useState(false);

    function removeExercise(id: number) {
        setExerciseArray((previous) => {
            return previous.filter((exercise) => exercise.id !== id);
        });
    }

    function updateWeight(id: number, newWeight: number): void {
        setExerciseArray((previous) => {
            return previous.map((exercise) => {
                if (exercise.id === id) {
                    return {
                        ...exercise,
                        weight: newWeight,
                    };
                }
                return exercise;
            });
        });
    }

    function addExercise() {
        const newExercise: Exercise = {
            id: Date.now(),
            name: exerciseName,
            weight: exerciseWeight,
            sets: exerciseSets,
            reps: exerciseReps,
        };
        setExerciseArray((previous) => [...previous, newExercise]);
        setExerciseName("");
        setExerciseWeight(0);
        setExerciseSets(0);
        setExerciseReps(0);
    }

    useEffect(() => {
        const savedExercises = localStorage.getItem("Exercises");

        if (savedExercises !== null) {
            setExerciseArray(JSON.parse(savedExercises));
        }

        setHasLoaded(true);
    }, []);

    useEffect(() => {
        if (hasLoaded) {
            localStorage.setItem("Exercises", JSON.stringify(exerciseArray));
        }
    }, [exerciseArray, hasLoaded]);

    return (
        <main>
            <h1>Welcome {username}</h1>
            <p>Completed Workouts: {workoutCount}</p>
            <p>Total Exercises: {exerciseArray.length}</p>
            <p>
                Total Sets:{" "}
                {exerciseArray.reduce((total, exercise) => {
                    return total + exercise.sets;
                }, 0)}
            </p>
            <p>
                Total Training Volume:{" "}
                {exerciseArray.reduce((total, exercise) => {
                    return total + exercise.weight * exercise.sets * exercise.reps;
                }, 0)}
            </p>
            {exerciseArray.map((exercise) => (
                <ExerciseCard
                    key={exercise.id}
                    exercise={exercise}
                    onRemove={removeExercise}
                    onWeightChange={updateWeight}
                />
            ))}
            <button onClick={() => setWorkoutCount((previous) => previous + 1)}>
                Complete Workout
            </button>
            <button onClick={() => setWorkoutCount(0)}>Reset Workout count</button>
            <form>
                <input
                    type="text"
                    value={exerciseName}
                    onChange={(event) => setExerciseName(event.target.value)}
                    placeholder="Exercise Name"
                />
                <input
                    type="number"
                    value={exerciseWeight}
                    onChange={(event) => setExerciseWeight(Number(event.target.value))}
                    placeholder="Exercise Weight"
                />
                <input
                    type="number"
                    value={exerciseSets}
                    onChange={(event) => setExerciseSets(Number(event.target.value))}
                    placeholder="Exercise Sets"
                />
                <input
                    type="number"
                    value={exerciseReps}
                    onChange={(event) => setExerciseReps(Number(event.target.value))}
                    placeholder="Exercise Reps"
                />
                <button type="button" onClick={() => addExercise()}>
                    Add Exercise
                </button>
            </form>
        </main>
    );
}
