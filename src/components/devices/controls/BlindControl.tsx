import type {BlindDevice} from '../../../types/smart-home';

interface BlindControlProps extends Pick<BlindDevice, 'value' | 'isActive'> {
    onChange: (newValue: number) => void;
}

export const BlindControl = ({ value, isActive, onChange }: BlindControlProps) => (
    <div className="w-full space-y-3">
        <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span>Pozícia</span>
            <span>{isActive ? value : 0}%</span>
        </div>

        <input
            type="range"
            min="0"
            max="100"
            value={isActive ? value : 0}
            disabled={!isActive}
            onChange={(e) => onChange(parseInt(e.target.value))}
            className={`w-full h-1.5 rounded-full appearance-none cursor-pointer transition-all ${
                isActive ? 'bg-indigo-100 accent-gray-600' : 'bg-slate-100 accent-slate-300'
            }`}
        />
    </div>
);