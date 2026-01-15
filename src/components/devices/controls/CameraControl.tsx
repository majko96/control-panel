import type { CameraDevice } from '../../../types/smart-home';

type CameraControlProps = Pick<CameraDevice, 'status' | 'isActive'>

export const CameraControl = ({ status, isActive }: CameraControlProps) => (
    <div className="flex items-center gap-2">
        {isActive && (
            <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
      </span>
        )}
        <span className="text-sm font-medium text-slate-600">
      {isActive ? status : 'Offline'}
    </span>
    </div>
);