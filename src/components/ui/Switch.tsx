interface SwitchProps {
    checked: boolean;
    onChange: () => void;
}

export const Switch = ({ checked, onChange }: SwitchProps) => (
    <button
        onClick={(e) => {
            e.stopPropagation();
            onChange();
        }}
        className={`relative h-6 w-12 rounded-full transition-all duration-300 ease-in-out ${
            checked ? 'bg-gray-900' : 'bg-gray-400'
        }`}
    >
        <div
            className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all duration-300 ease-in-out ${
                checked ? 'left-7' : 'left-1'
            }`}
        />
    </button>
);