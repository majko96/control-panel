import type {LockDevice} from '../../../types/smart-home';

type LockControlProps = Pick<LockDevice, 'lastActivity' | 'isActive'>

export const LockControl = ({ lastActivity, isActive }: LockControlProps) => (
    <div className="flex flex-col gap-1">
    <span className={`text-sm font-bold ${isActive ? 'text-emerald-600' : 'text-amber-600'}`}>
      {isActive ? 'Uzamknuté' : 'Odomknuté'}
    </span>
        <span className="text-[10px] text-slate-400 tracking-tight">
      Aktivita: {lastActivity}
    </span>
    </div>
);