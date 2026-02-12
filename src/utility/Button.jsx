import React from 'react'

const Button = ({ onClick, name, colorClass, audio }) => {

    const playSound = () => {
        // Since audio files are in the public folder, we use the absolute path "/"
        const sound = new Audio(audio);

        // play() returns a promise; adding a catch prevents errors if
        // the browser blocks autoplay before a user interaction.
        sound.play().catch(err => console.log("Playback blocked:", err));
    };
    return (
        <button 
            // onClick={handleClick} 
            onClick={() => {
                playSound();
                onClick();
            }}
            className={`${colorClass} text-emerald-900 font-bold text-3xl rounded-xl bg-cyan-500 p-4 `}
        >
            {name.toUpperCase()}
        </button>
    )
}

export default Button