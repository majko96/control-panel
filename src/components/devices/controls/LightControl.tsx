interface LightControlProps {
    isActive: boolean;
    brightness: number;
    color: string;
}

export const LightControl = ({ isActive, brightness, color }: LightControlProps) => (
    <div className="w-full space-y-2">
        <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span>Intensity</span>
            <span>{isActive ? brightness : 0}%</span>
        </div>
        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
                className="h-full transition-all duration-500 ease-out"
                style={{
                    width: `${isActive ? brightness : 0}%`,
                    backgroundColor: isActive ? color : '#cbd5e1'
                }}
            />
        </div>
    </div>
);