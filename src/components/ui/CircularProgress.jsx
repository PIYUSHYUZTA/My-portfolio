import React, { useEffect, useState } from 'react';


export const CircularProgress = ({ value, label, color = "#3b82f6", icon: Icon }) => {
    const [progress, setProgress] = useState(0);
    const radius = 40;
    const circumference = 2 * Math.PI * radius;

    useEffect(() => {
        const timeout = setTimeout(() => {
            setProgress(value);
        }, 500);
        return () => clearTimeout(timeout);
    }, [value]);

    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <div className="flex flex-col items-center justify-center p-4">
            <div className="relative w-32 h-32">
                {/* Background Circle */}
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="64"
                        cy="64"
                        r={radius}
                        stroke="rgba(255, 255, 255, 0.1)"
                        strokeWidth="8"
                        fill="transparent"
                    />
                    {/* Progress Circle */}
                    <circle
                        cx="64"
                        cy="64"
                        r={radius}
                        stroke={color}
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                    />
                </svg>
                {/* Inner Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    {Icon && <div className="text-white mb-1"><Icon size={24} /></div>}
                    <span className="text-xl font-bold text-white">{progress}%</span>
                </div>
            </div>
            <span className="mt-3 font-medium text-slate-300">{label}</span>
        </div>
    );
};
