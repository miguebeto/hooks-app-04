import { useEffect, useState } from "react";

const colors = {
    red: 'bg-red-500 animate-pulse',
    yellow: 'bg-yellow-500 animate-pulse',
    green: 'bg-green-500 animate-pulse'
}

type TraffictLightColor = keyof typeof colors;
export const useTraffictLightWithHook = () => {
    const [color, setColor] = useState<TraffictLightColor>('red');
    const [time, setTime] = useState<number>(5);
    const greenColor = color === 'red' ? colors[color] : "bg-gray-500";
    const yellowColor = color === 'green' ? colors[color] : "bg-gray-500";
    const redColor = color === 'yellow' ? colors[color] : "bg-gray-500";

    const colorsStyle = [
        redColor,
        yellowColor,
        greenColor
    ]


    //Countdown Effect
    useEffect(() => {
        if (time === 0) return;

        const intervalId = setInterval(() => {
            setTime(prev => prev - 1)
        }, 1000)

        return () => {
            clearInterval(intervalId)
        }
    }, [time])


    //Change Color Effect
    useEffect(() => {
        if (time > 0) return
        if (time === 0) {
            if (color === 'red') {
                setColor('green')
            } else if (color === 'green') {
                setColor('yellow')
            } else if (color === 'yellow') {
                setColor('red')
            }
        }
        setTime(5)
    }, [time, color])


    return (
        {
            time,
            colorsStyle,
            percentage: `${(time / 5) * 100}%`
        }
    )
}
