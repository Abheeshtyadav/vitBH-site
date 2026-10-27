import { useState } from "react";

function Lay(props) {
  // Tracks image load state
  const [load, setLoad] = useState(true);

  // Helper to color-code yes/no values
  const getStatusColor = (val) => {
    if (!val) return "text-gray-300";
    return val.toLowerCase().includes("yes") || val.toLowerCase().includes("available")
      ? "text-emerald-400 font-semibold"
      : "text-rose-400 font-semibold";
  };

  return (
    <div className="w-full">
      <div className="grid grid-flow-col grid-rows-10 md:grid-rows-5 gap-3">
        {/* Image Box with Loading Skeleton */}
        <div className="row-span-4 relative flex justify-center max-h-[500px] overflow-hidden rounded-2xl bg-gray-900 border border-gray-950">
          {load && (
            <div className="w-full h-full min-h-[260px] bg-gray-800 animate-pulse flex items-center justify-center text-gray-500 text-sm">
              Loading image...
            </div>
          )}
          <img
            src={props.img}
            alt="Hostel preview"
            onLoad={() => setLoad(false)}
            onError={() => setLoad(false)}
            className={`w-full h-full object-cover rounded-2xl transition-opacity duration-300 ${
              load ? "opacity-0 absolute inset-0" : "opacity-100"
            }`}
          />
        </div>

        {/* Rooms Card */}
        <div className="bg-gray-900 border border-gray-950 rounded-2xl break-words text-white p-4 shadow-sm">
          <h2 className="text-2xl font-bold mb-1">Rooms</h2>
          <p className="text-gray-300 leading-relaxed">{props.rooms}</p>
        </div>

        {/* Mess Card */}
        <div className="bg-gray-800 border border-gray-950 rounded-2xl text-white p-4 shadow-sm">
          <h3 className="text-xl font-bold mb-1">Mess</h3>
          <p className="text-gray-300 leading-relaxed">{props.mess}</p>
        </div>

        {/* Air Conditioning Card (Conditional green/red) */}
        <div className="bg-gray-800 border border-gray-950 rounded-2xl text-white p-4 shadow-sm">
          <h3 className="text-xl font-bold mb-1">Air Conditioning</h3>
          <p className={getStatusColor(props.air)}>{props.air}</p>
        </div>

        {/* Connectivity Card */}
        <div className="bg-gray-800 border border-gray-950 rounded-2xl text-white p-4 shadow-sm">
          <h3 className="text-xl font-bold mb-1">Connectivity</h3>
          <p className="text-gray-300 leading-relaxed">{props.wifi}</p>
        </div>

        {/* Laundry Card */}
        <div className="bg-gray-800 border border-gray-950 rounded-2xl text-white p-4 shadow-sm">
          <h3 className="text-xl font-bold mb-1">Laundry</h3>
          <p className="text-gray-300 leading-relaxed">{props.laundry}</p>
        </div>

        {/* Extra Card */}
        <div className="bg-gray-800 border border-gray-950 rounded-2xl text-white p-4 shadow-sm">
          <h3 className="text-xl font-bold mb-1">Extra</h3>
          <p className="text-gray-300 leading-relaxed">{props.extra}</p>
        </div>
      </div>
    </div>
  );
}

export default Lay;