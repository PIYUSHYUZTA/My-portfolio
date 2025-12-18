import React, { useState, useEffect } from 'react';

export const Typewriter = ({ words, typeSpeed = 100, deleteSpeed = 50, pause = 1500 }) => {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);
    const [blink, setBlink] = useState(true);

    // Blinking cursor
    useEffect(() => {
        const timeout2 = setInterval(() => {
            setBlink((prev) => !prev);
        }, 500);
        return () => clearInterval(timeout2);
    }, []);

    useEffect(() => {
        if (index === words.length) return;

        if (subIndex === words[index].length + 1 && !reverse) {
            setReverse(true);
            return;
        }

        if (subIndex === 0 && reverse) {
            setReverse(false);
            setIndex((prev) => (prev + 1) % words.length);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1));
        }, Math.max(reverse ? deleteSpeed : typeSpeed, parseInt(Math.random() * 30))); // Randomize typing speed slightly for realism

        return () => clearTimeout(timeout);
    }, [subIndex, index, reverse, words, typeSpeed, deleteSpeed]);

    // Pause before deleting
    useEffect(() => {
        if (!reverse && subIndex === words[index].length) {
            const timeout = setTimeout(() => {
                setReverse(true);
            }, pause);
            return () => clearTimeout(timeout);
        }
    }, [subIndex, reverse, pause, words, index]);

    return (
        <span className="font-mono">
            {`${words[index].substring(0, subIndex)}${blink ? "|" : " "}`}
        </span>
    );
};
