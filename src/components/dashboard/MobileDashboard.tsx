import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { DashboardSidebar, DashboardSection } from './DashboardSidebar';
import { Menu, GraduationCap } from 'lucide-react';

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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b border-blue-100 bg-white/80 backdrop-blur-sm shadow-soft">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-soft">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            K-Learn
          </h1>
        </div>
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="hover:bg-blue-50">
              <Menu className="h-6 w-6 text-foreground" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64 bg-gradient-to-b from-blue-50 to-white border-r border-blue-100">
            <DashboardSidebar
              activeSection={activeSection}
              onSectionChange={handleSectionChange}
            />
          </SheetContent>
        </Sheet>
      </div>

      {/* Mobile Content */}
      <main className="lg:hidden bg-gradient-to-br from-blue-50/50 via-white to-orange-50/50 min-h-screen">
        {children}
      </main>
    </div>
  );
};