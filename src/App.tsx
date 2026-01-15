import { AppLayout } from './components/layout/AppLayout';
import { DeviceGrid } from './components/layout/DeviceGrid';
import { DeviceCard } from './components/devices/DeviceCard';
import { FilterBar } from './components/ui/FilterBar';
import { useSmartHome } from './hooks/useSmartHome';
import type {SmartDevice} from "./types/smart-home.ts";

export default function App() {
    const { devices, filter, actions } = useSmartHome();

    return (
        <AppLayout
            header={
                <div className="flex w-full items-center justify-between px-6 py-4">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 text-[1800px]">
                        Control Panel
                    </h1>
                </div>
            }
        >
            <FilterBar current={filter} onChange={actions.setFilter} />
            <DeviceGrid>
                {devices.map((device: SmartDevice) => (
                    <DeviceCard
                        key={device.id}
                        device={device}
                        onToggle={() => actions.toggle(device.id)}
                        onTempChange={(delta) => actions.stepValue(device.id, delta)}
                        onValueChange={(newValue) => actions.updateValue(device.id, newValue)}
                    />
                ))}
            </DeviceGrid>
        </AppLayout>
    );
}