import { useState } from "react"

export default function Counter() {

    const [score, setScore] = useState(0);

    const handleIncreaseScore = () => {
        const finalScore = score + 1;
        setScore(finalScore);
    }

    const handleDecreaseScore = () => {
        if (score != 0) {
            const finalScore = score - 1;
            setScore(finalScore);
        }

    }

    const handleResetCount = () => {
        const finalScore = 0;
        setScore(finalScore);
    }

    return (
        <div style={{ border: "3px solid gold", borderRadius: "20px", margin: "auto", padding: "50px" }}>
            <h3>Score: {score}</h3>
            <div style={{ justifyContent: "space-between", alignItems: "center" }}>
                <button onClick={handleIncreaseScore} style={{ backgroundColor: "black", color: "white", width: "100px", height: "50px" }}>+ 1</button>

                <button onClick={handleDecreaseScore} style={{ backgroundColor: "black", color: "white", width: "100px", height: "50px" }}>- 1</button>

                <button onClick={handleResetCount} style={{ backgroundColor: "black", color: "white", width: "100px", height: "50px" }}>Reset</button>
            </div>
        </div>
    )
}