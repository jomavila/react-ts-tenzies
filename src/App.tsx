import { useEffect, useRef, useState, type JSX,  } from "react";
import { nanoid } from "nanoid";
import ReactConfetti from "react-confetti";
import Die from "./Die";

type DieType = {
    value: number;
    isHeld: boolean;
    id: string;
};

export default function App(): JSX.Element {
    const [dice, setDice] = useState<DieType[]>(() => generateAllNewDice());
    const buttonRef = useRef<HTMLButtonElement>(null);

    const gameWon: boolean =
        dice.every((die) => die.isHeld) &&
        dice.every((die) => die.value === dice[0].value);

    useEffect(() => {
        if (gameWon && buttonRef.current) {
            buttonRef.current.focus();
        }
    }, [gameWon]);

    function generateAllNewDice(): DieType[] {
        return Array.from({ length: 10 }, () => ({
            value: Math.ceil(Math.random() * 6),
            isHeld: false,
            id: nanoid(),
        }));
    }

    function rollDice(): void {
        if (gameWon) {
            setDice(generateAllNewDice());
        } else {
            setDice((oldDice) =>
                oldDice.map((die) =>
                    die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
                )
            );
        }
    }

    function hold(id: string): void {
        setDice((oldDice) =>
            oldDice.map((die) =>
                die.id === id ? { ...die, isHeld: !die.isHeld } : die
            )
        );
    }

    const diceElements: JSX.Element[] = dice.map((dieObj) => (
        <Die
            key={dieObj.id}
            value={dieObj.value}
            isHeld={dieObj.isHeld}
            hold={() => hold(dieObj.id)}
        />
    ));

    return (
        <main>
            {gameWon && <ReactConfetti />}

            <h1 className="title">Tenzies</h1>
            <p className="instructions">
                Roll until all dice are the same. Click each die to freeze it at its current value between rolls.
            </p>

            <div className="dice-container">{diceElements}</div>

            <button ref={buttonRef} className="roll-dice" onClick={rollDice}>
                {gameWon ? "New Game" : "Roll"}
            </button>
        </main>
    );
}