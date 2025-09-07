import { useEffect, useRef, useState } from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer"
import { DESKTOP_BREAKPOINT } from "@/lib/constants"
import { Link } from "@tanstack/react-router"

type NavigationProps = {
    children: React.ReactNode,
    routes: { name: string, path: string, icon: React.ReactNode }[]
}

const Navigation = ({ children, routes }: NavigationProps) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [wasDrawerOpenBeforeDesktop, setWasDrawerOpenBeforeDesktop] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!containerRef.current) return;

        const resizeObserver = new ResizeObserver((entries) => {
            for (const entry of entries) {
                const width = entry.contentRect.width;

                if (width >= DESKTOP_BREAKPOINT) {
                    // Going to desktop - remember if drawer was open and close it
                    if (isMobileMenuOpen) {
                        setWasDrawerOpenBeforeDesktop(true);
                        setIsMobileMenuOpen(false);
                    }
                } else {
                    // Going to mobile - restore drawer state if it was open before
                    if (wasDrawerOpenBeforeDesktop) {
                        setIsMobileMenuOpen(true);
                        setWasDrawerOpenBeforeDesktop(false);
                    }
                }
            }
        });

        resizeObserver.observe(containerRef.current);

        return () => {
            resizeObserver.disconnect();
        };
    }, [isMobileMenuOpen, wasDrawerOpenBeforeDesktop]);

    return (
        <div ref={containerRef} className="flex h-screen bg-background">
            {/* Desktop Sidebar - hidden on mobile */}
            <aside className="hidden md:flex w-16 bg-sidebar border-r border-sidebar-border flex-col items-center py-4 space-y-6">
                <nav className="flex flex-col space-y-4">
                    {
                        routes.map((route) => (
                            <Link key={route.path} to={route.path} className="[&.active>button]:bg-sidebar-accent">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="flex flex-col items-center space-y-1 text-sidebar-primary rounded-lg h-12 w-12 hover:text-sidebar-primary hover:bg-sidebar-accent hover:cursor-pointer"
                                >
                                    {route.icon}
                                    <span className="text-xs font-medium">{route.name}</span>
                                </Button>
                            </Link>
                        ))
                    }
                </nav>
            </aside>
            <Drawer direction="left" open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <DrawerTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden fixed top-4 left-4 z-50 bg-white shadow-md hover:bg-gray-50"
                    >
                        <Menu className="h-5 w-5" />
                    </Button>
                </DrawerTrigger>

                <DrawerContent className="w-80 h-full">
                    <div className="p-4">
                        <div className="mb-6">
                            <h2 className="text-lg font-semibold">Menu</h2>
                        </div>
                        <nav className="space-y-2">
                            {
                                routes.map((route) => (
                                    <Link key={route.path} to={route.path} className="[&.active>button]:bg-sidebar-accent" onClick={() => setIsMobileMenuOpen(false)}>
                                        <Button
                                            variant="ghost"
                                            className="w-full justify-start text-sidebar-primary bg-sidebar-accent hover:bg-sidebar-accent/80 rounded-lg h-12"
                                        >
                                            {route.icon}
                                            <span className="font-medium">{route.name}</span>
                                        </Button>
                                    </Link>
                                ))
                            }
                        </nav>
                    </div>
                </DrawerContent>
            </Drawer>
            <main className="flex w-screen">
                {
                    children
                }
            </main>
        </div>
    );
};

export default Navigation;