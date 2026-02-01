import React, { type ReactNode } from 'react';

interface AppLayoutProps {
    leftPanel: ReactNode;
    rightPanel: ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ leftPanel, rightPanel }) => {
    return (
        <div className="min-h-screen bg-slate-50 p-6 font-sans">
            <header className="mb-6">
                <h1 className="text-2xl font-bold text-slate-800">Log HCP Interaction</h1>
            </header>

            <main className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-120px)]">
                {/* Left Panel - Interaction Details - Takes up 2 columns */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-y-auto">
                    {leftPanel}
                </div>

                {/* Right Panel - AI Assistant - Takes up 1 column */}
                <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                    {rightPanel}
                </div>
            </main>
        </div>
    );
};
