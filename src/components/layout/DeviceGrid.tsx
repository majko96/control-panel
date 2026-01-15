import * as React from "react";

export const DeviceGrid = ({ children }: { children: React.ReactNode }) => (
    <div className="grid grid-cols-1 pb-10 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 auto-rows-fr">
        {children}
    </div>
);