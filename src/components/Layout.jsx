import React from 'react';

const Layout = ({ children, headerActions }) => {
    return (
        <div className="min-h-screen text-white/90 font-sans selection:bg-football-accent selection:text-football-dark">
            {/* Header */}
            <header className="pt-8 pb-4 text-center relative">
                <div className="absolute top-4 right-4 flex gap-3">
                    {headerActions}
                </div>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-r from-football-light to-football-accent drop-shadow-sm">
                    FUTBOL ARENA
                </h1>
                <p className="text-white/60 text-sm tracking-widest uppercase opacity-80">
                    Avrupa'nın Zirvesi
                </p>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-6 max-w-5xl">
                {children}
            </main>

            {/* Footer */}
            <footer className="text-center py-8 text-white/30 text-sm">
                <p>&copy; {new Date().getFullYear()} Futbol Arena. Tüm hakları saklıdır.</p>
                <div className="mt-2 text-xs opacity-50">

                </div>
            </footer>
        </div>
    );
};

export default Layout;
