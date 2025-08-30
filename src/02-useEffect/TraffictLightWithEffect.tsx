import { useTraffictLightWithHook } from "../hooks/useTraffictLight";

export const TraffictLightWithEffect = () => {

  const { time, percentage, colorsStyle } = useTraffictLightWithHook();


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
      <div className="flex flex-col items-center space-y-8">
        <h1 className="text-3xl text-white font-thin">Semáforo con useEffect</h1>
        <h2 className="text-xl text-white">Countdown {time}</h2>
        <div className="w-64 bg-gray-700 rounded-full h-2">
          <div style={{ width: `${percentage}` }} className="bg-blue-500 h-2 rounded-full duration-1000 ease-linear"></div>
        </div>
        {
          colorsStyle.map(color => (
            <div className={`w-32 h-32 ${color} rounded-full`}></div>
          ))
        }
        {/* <div className={`w-32 h-32 ${redColor} rounded-full`}></div>
            <div className={`w-32 h-32 ${yellowColor} rounded-full`}></div>
            <div className={`w-32 h-32 ${greenColor} rounded-full`}></div> */}

        {/* Botón para cambiar el estado de la luz */}
        {/* <div className="flex gap-2">
              <button
              onClick={() => setColor('red')}
                className="bg-red-500 text-white px-4 py-2 rounded-md cursor-pointer">
                Rojo
              </button>
              <button
              onClick={() => setColor('yellow')}
                className="bg-yellow-500 text-white px-4 py-2 rounded-md cursor-pointer">
                Amarillo
              </button>
              <button
              onClick={() => setColor('green')}
                className="bg-green-500 text-white px-4 py-2 rounded-md cursor-pointer">
                Verde
              </button>
            </div> */}
      </div>
    </div>
  );
}
