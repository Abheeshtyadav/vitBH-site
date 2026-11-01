import { useEffect, useState } from "react";

const emo = [
  ":(",
  ":-(",
  ":'(",
  "T_T",
  ";_;",
  ":c",
  "(╥﹏╥)",
  "(._.)",
  "ಥ_ಥ",
  ":<"
];

function FourOFour() {
 
  const [num, setNum] = useState(() => Math.floor(Math.random() * emo.length));

  return (
    <div className="h-screen w-full flex flex-col justify-center items-center select-none">
      <div className="text-9xl text-white mb-8 transition-transform duration-500 hover:scale-150 active:scale-150 cursor-default">
        <p>{emo[num]}</p>
      </div>

      <div className="text-center text-white">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">404</h1>
        <p className="text-xl md:text-2xl text-gray-400 mt-3">Page not found</p>
      </div>
    </div>
  );
}

export default FourOFour;