import type { JSX, CSSProperties } from "react";

interface DieProps {
    isHeld: boolean;
    hold: (id: string) => void;
    value: number;
}

export default function Die({ isHeld, hold, value }: DieProps): JSX.Element {
    const styles: CSSProperties = {
        backgroundColor: isHeld ? "#59E391" : "white"
    };

    return (
        <button
            style={styles}
            onClick={() => hold(String(value))}
            aria-pressed={isHeld}
            aria-label={`Die with value ${value}, ${isHeld ? "held" : "not held"}`}
        >
            {value}
        </button>
    );
}