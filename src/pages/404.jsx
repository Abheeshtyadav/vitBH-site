import { useState } from "react";
import { Link } from "react-router-dom";
import er from "../assets/404.svg";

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
  const [randomEmo] = useState(() => emo[Math.floor(Math.random() * emo.length)]);

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center select-none bg-black px-4 text-center">
    
      <div className="w-64 md:w-80 mb-6">
        <img src={er} alt="404 Page Not Found" className="w-full h-auto object-contain" />
      </div>

     
      <div className="text-5xl text-gray-400 font-mono mb-4 transition-transform duration-300 hover:scale-125 cursor-default">
        {randomEmo}
      </div>

     
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
        Lost in the hostel blocks?
      </h1>
      <p className="text-gray-400 max-w-sm mb-6">
        The page you are looking for does not exist or has been moved.
      </p>

     
      <Link
        to="/"
        className="bg-green-700 hover:bg-green-600 active:scale-95 text-white font-medium py-2.5 px-6 rounded-2xl transition-all duration-200"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default FourOFour;