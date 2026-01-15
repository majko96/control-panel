import type {SmartDevice} from '../../types/smart-home';
import {Switch} from '../ui/Switch';
import {LightControl} from './controls/LightControl';
import {ThermostatControl} from './controls/ThermostatControl';
import {BlindControl} from './controls/BlindControl';
import {LockControl} from './controls/LockControl';
import {CameraControl} from './controls/CameraControl';

interface DeviceCardProps {
    device: SmartDevice;
    onToggle: () => void;
    onTempChange: (step: number) => void;
    onValueChange: (newValue: number) => void;
}

export const DeviceCard = ({
       device,
       onToggle,
       onTempChange,
       onValueChange
    }: DeviceCardProps) => {
    return (
        <div
            className={`flex flex-col min-h-60 p-6 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm
             transition-all duration-300 hover:shadow-md ${!device.isActive && 'bg-slate-50/50 opacity-80'}`}>

            <div className="flex justify-between items-start mb-6">
                <div className="space-y-1">
                    <h3 className="text-lg font-bold text-slate-800 leading-tight">
                        {device.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                        {device.room}
                    </p>
                </div>
                <Switch checked={device.isActive} onChange={onToggle}/>
            </div>

            <div className="mt-auto pt-4 border-t border-slate-50">
                {(() => {
                    switch (device.type) {
                        case 'light':
                            return (
                                <LightControl
                                    brightness={device.brightness}
                                    color={device.color}
                                    isActive={device.isActive}
                                />
                            );

                        case 'thermostat':
                            return (
                                <ThermostatControl
                                    value={device.value}
                                    unit={device.unit}
                                    isActive={device.isActive}
                                    onIncrement={() => onTempChange(0.5)}
                                    onDecrement={() => onTempChange(-0.5)}
                                />
                            );

                        case 'blind':
                            return (
                                <BlindControl
                                    value={device.value}
                                    isActive={device.isActive}
                                    onChange={(val) => onValueChange(val)}
                                />
                            );

                        case 'lock':
                            return (
                                <LockControl
                                    lastActivity={device.lastActivity}
                                    isActive={device.isActive}
                                />
                            );

                        case 'camera':
                            return (
                                <CameraControl
                                    status={device.status}
                                    isActive={device.isActive}
                                />
                            );

                        default:
                            return null;
                    }
                })()}
            </div>
        </div>
    );
};