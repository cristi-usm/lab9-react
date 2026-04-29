import { useState, useEffect, useRef } from 'react';
import styles from './Timer.module.css';

export default function Timer({ duration, onExpire, questionKey }) {
    const [remaining, setRemaining] = useState(duration);
    const intervalRef = useRef(null);
    const expiredRef = useRef(false);

    useEffect(() => {
        setRemaining(duration);
        expiredRef.current = false;
    }, [questionKey, duration]);

    useEffect(() => {
        if (duration === 0) return;
        intervalRef.current = setInterval(() => {
            setRemaining(prev => {
                if (prev <= 1) {
                    clearInterval(intervalRef.current);
                    if (!expiredRef.current) {
                        expiredRef.current = true;
                        setTimeout(onExpire, 0);
                    }
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(intervalRef.current);
    }, [questionKey, duration]);

    if (duration === 0) return null;

    const pct = (remaining / duration) * 100;
    const isWarning = pct <= 40;
    const isDanger = pct <= 20;
    const circumference = 2 * Math.PI * 22;

    return (
        <div className={`${styles.timer} ${isWarning ? styles.warning : ''} ${isDanger ? styles.danger : ''}`}>
            <svg width="56" height="56" viewBox="0 0 56 56">
                <circle cx="28" cy="28" r="22" fill="none" stroke="var(--border)" strokeWidth="3" />
                <circle
                    cx="28" cy="28" r="22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * (1 - pct / 100)}
                    strokeLinecap="round"
                    transform="rotate(-90 28 28)"
                    style={{ transition: 'stroke-dashoffset 0.9s linear' }}
                />
            </svg>
            <span className={styles.number}>{remaining}</span>
        </div>
    );
}
