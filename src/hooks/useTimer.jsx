import { useState, useEffect } from "react";

export function useTimer(initialTime, onTimeUp, isActive) {
    const [timeLeft, setTimeLeft] = useState(Number(initialTime));

    useEffect(() => {
        setTimeLeft(Number(initialTime));
    }, [initialTime]);

    useEffect(() => {
        if (!isActive || Number(initialTime) === 0) return;

        if (timeLeft <= 0) {
            if (onTimeUp) onTimeUp();
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, isActive, onTimeUp, initialTime]);

    const resetTimer = (newTime) => setTimeLeft(Number(newTime));

    return { timeLeft, resetTimer };
}