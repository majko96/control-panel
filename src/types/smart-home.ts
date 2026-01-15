export type DeviceType = 'light' | 'thermostat' | 'blind' | 'lock' | 'camera';

export interface BaseDevice {
    id: number;
    type: DeviceType;
    name: string;
    room: string;
    isActive: boolean;
}

export interface LightDevice extends BaseDevice {
    type: 'light';
    brightness: number;
    color: string;
}

export interface ThermostatDevice extends BaseDevice {
    type: 'thermostat';
    value: number;
    unit: string;
}

export interface BlindDevice extends BaseDevice {
    type: 'blind';
    value: number;
}

export interface LockDevice extends BaseDevice {
    type: 'lock';
    lastActivity: string;
}

export interface CameraDevice extends BaseDevice {
    type: 'camera';
    status: 'Recording' | 'Offline';
}

export type SmartDevice =
    | LightDevice
    | ThermostatDevice
    | BlindDevice
    | LockDevice
    | CameraDevice;