import { useState, useMemo, useCallback } from 'react';
import { initialDevices } from '../mocks/devices';
import type { SmartDevice } from '../types/smart-home';

export const useSmartHome = () => {
    const [devices, setDevices] = useState<SmartDevice[]>(initialDevices);
    const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all');

    const toggle = useCallback((id: number) => {
        setDevices(prev => prev.map(d =>
            d.id === id ? { ...d, isActive: !d.isActive } : d
        ));
    }, []);

    const stepValue = useCallback((id: number, delta: number) => {
        setDevices(prev => prev.map(d => {
            if (d.id === id && 'value' in d) {
                const newValue = Math.round((d.value + delta) * 10) / 10;
                return { ...d, value: newValue };
            }
            return d;
        }));
    }, []);

    const updateValue = useCallback((id: number, newValue: number) => {
        setDevices(prev => prev.map(d => {
            if (d.id === id) {
                if ('value' in d) return { ...d, value: newValue };
                if ('brightness' in d) return { ...d, brightness: newValue };
            }
            return d;
        }));
    }, []);

    const filteredDevices = useMemo(() => {
        return devices.filter(d => {
            if (filter === 'active') return d.isActive;
            if (filter === 'inactive') return !d.isActive;
            return true;
        });
    }, [devices, filter]);

    return {
        devices: filteredDevices,
        filter,
        actions: {
            toggle,
            stepValue,
            updateValue,
            setFilter
        }
    };
};