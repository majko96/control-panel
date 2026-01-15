type FilterType = 'all' | 'active' | 'inactive';

interface FilterBarProps {
    current: FilterType;
    onChange: (filter: FilterType) => void;
}
export const FilterBar = ({ current, onChange }: FilterBarProps) => (
    <div className="inline-flex gap-1 pb-10 rounded-xl w-full justify-center">
        {(['all', 'active', 'inactive'] as const).map((option) => {
            const isActive = current === option;
            const labels = { all: 'Všetko', active: 'Zapnuté', inactive: 'Vypnuté' };

            return (
                <button
                    key={option}
                    onClick={() => onChange(option)}
                    className={`
                        px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200
                        ${isActive
                        ? 'text-white bg-gray-900'
                        : 'text-gray-950 bg-transparent hover:text-gray-500'
                    }
                    `}
                >
                    {labels[option]}
                </button>
            );
        })}
    </div>
);