import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { DashboardSidebar, DashboardSection } from './DashboardSidebar';
import { Menu } from 'lucide-react';

interface MobileDashboardProps {
  activeSection: DashboardSection;
  onSectionChange: (section: DashboardSection) => void;
  children: React.ReactNode;
}

export const MobileDashboard: React.FC<MobileDashboardProps> = ({
  activeSection,
  onSectionChange,
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSectionChange = (section: DashboardSection) => {
    onSectionChange(section);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b bg-card">
        <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          K-Learn
        </h1>
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64">
            <DashboardSidebar
              activeSection={activeSection}
              onSectionChange={handleSectionChange}
            />
          </SheetContent>
        </Sheet>
      </div>

      {/* Mobile Content */}
      <main className="lg:hidden p-4">
        {children}
      </main>
    </div>
  );
};