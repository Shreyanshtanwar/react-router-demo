import { useState } from "react";
import Button from "../utility/Button";

const bgColors = {
  red: "bg-red-500",
  blue: "bg-blue-500",
  green: "bg-green-500",
  white: "bg-white",
  yellow: "bg-yellow-500",
  black: "bg-black",
};

export const Color = () => {
  const [color, setColor] = useState("white");

  return (
    <section
      className={`h-screen ${bgColors[color]} flex justify-center items-center`}
    >
      <div className="flex gap-10">
        <Button name="red" onClick={() => setColor("red")} />
        <Button name="blue" onClick={() => setColor("blue")} />
        <Button name="green" onClick={() => setColor("green")} />
        <Button name="white" onClick={() => setColor("white")} />
        <Button name="yellow" onClick={() => setColor("yellow")} />
        <Button name="black" onClick={() => setColor("black")} />
      </div>
    </section>
  );
};