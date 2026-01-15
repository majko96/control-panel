import React from "react";

interface AppLayoutProps {
    children: React.ReactNode;
    header: React.ReactNode;
}

export const AppLayout = ({ children, header }: AppLayoutProps) => (
    <div className="flex h-screen w-screen flex-col bg-slate-50 overflow-hidden">
        <header className="border-b bg-white/80 backdrop-blur-md z-10">
            {header}
        </header>
        <main className="flex-1 overflow-y-auto p-6 md:p-10">
            <div className="mx-auto h-full w-full max-w-400">
                {children}
            </div>
        </main>
    </div>
);