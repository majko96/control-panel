interface ThermostatControlProps {
    value: number;
    unit: string;
    isActive: boolean;
    onIncrement: () => void;
    onDecrement: () => void;
}

export const ThermostatControl = ({
        value,
        unit,
        isActive,
        onIncrement,
        onDecrement
    }: ThermostatControlProps) => (
    <div className={`flex items-center justify-between p-2 rounded-2xl transition-all ${
        isActive ? 'bg-slate-50 opacity-100' : 'opacity-40 pointer-events-none shadow-inner'
    }`}>
    <span className="text-2xl font-black text-slate-800 tracking-tighter ml-2">
      {value}{unit}
    </span>
        <div className="flex gap-1">
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    onDecrement();
                }}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-950 text-white border
                 border-slate-200 shadow-sm hover:bg-gray-600 active:scale-90 transition-all text-xl font-bold"
            >
                −
            </button>
            <button
                onClick={(e) => { e.stopPropagation(); onIncrement(); }}
                className="w-10 h-10 flex items-center justify-center rounded-xl  bg-gray-950 text-white border
                border-slate-200 shadow-sm hover:bg-gray-600 active:scale-90 transition-all text-xl font-bold"
            >
                +
            </button>
        </div>
    </div>
);