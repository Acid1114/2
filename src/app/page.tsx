"use client";
import { useState } from "react";

export default function Calculator() {
  const [display, setDisplay] = useState<string>("0");

  const tekan = (val: string) => {
    setDisplay((prev) => (prev === "0" ? val : prev + val));
  };

  const clear = () => {
    setDisplay("0");
  };

  const hitung = () => {
    try {
      const result = eval(display);
      // batasi desimal biar gak kepanjangan
      setDisplay(Number(result.toFixed(8)).toString());
    } catch {
      setDisplay("Error");
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-red-200 gap-4">
      <h1 className="text-2xl font-bold text-black">
        Kalkulator Sederhana By.Acid
      </h1>

      <div className="bg-white p-5 rounded-2xl shadow-xl w-[300px]">
        {/* DISPLAY */}
        <div className="bg-gray-100 text-black rounded-xl p-4 text-right text-3xl font-semibold mb-4 overflow-x-auto whitespace-nowrap">
          {display}
        </div>

        {/* BUTTONS */}
        <div className="grid grid-cols-4 gap-3">
          <Btn label="(" onClick={() => tekan("(")} />
          <Btn label=")" onClick={() => tekan(")")} />
          <Btn label="%" onClick={() => tekan("%")} />
          <Btn label="AC" onClick={clear} variant="danger" />

          <Btn label="7" onClick={() => tekan("7")} />
          <Btn label="8" onClick={() => tekan("8")} />
          <Btn label="9" onClick={() => tekan("9")} />
          <Btn label="÷" onClick={() => tekan("/")} variant="operator" />

          <Btn label="4" onClick={() => tekan("4")} />
          <Btn label="5" onClick={() => tekan("5")} />
          <Btn label="6" onClick={() => tekan("6")} />
          <Btn label="×" onClick={() => tekan("*")} variant="operator" />

          <Btn label="1" onClick={() => tekan("1")} />
          <Btn label="2" onClick={() => tekan("2")} />
          <Btn label="3" onClick={() => tekan("3")} />
          <Btn label="−" onClick={() => tekan("-")} variant="operator" />

          <Btn label="0" onClick={() => tekan("0")} />
          <Btn label="." onClick={() => tekan(".")} />
          <Btn label="=" onClick={hitung} variant="equal" />
          <Btn label="+" onClick={() => tekan("+")} variant="operator" />
        </div>
      </div>
    </main>
  );
}

type BtnProps = {
  label: string;
  onClick: () => void;
  variant?: "default" | "operator" | "equal" | "danger";
};

function Btn({ label, onClick, variant = "default" }: BtnProps) {
  const base =
    "h-12 rounded-xl font-semibold transition active:scale-95";

  const variants = {
    default: "bg-blue-300 hover:bg-blue-400 text-black",
    operator: "bg-blue-500 hover:bg-blue-600 text-white",
    equal: "bg-green-500 hover:bg-green-600 text-white",
    danger: "bg-red-400 hover:bg-red-500 text-white",
  };

  return (
    <button onClick={onClick} className={`${base} ${variants[variant]}`}>
      {label}
    </button>
  );
}