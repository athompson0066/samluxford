import { Home, Flower2, Calendar, Mail } from 'lucide-react';

interface BottomNavBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function BottomNavBar({ activeTab, setActiveTab }: BottomNavBarProps) {
  const tabs = [
    { name: 'Home', icon: Home },
    { name: 'Services', icon: Flower2 },
    { name: 'Book', icon: Calendar },
    { name: 'Contact', icon: Mail },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 py-3 bg-[#FCFCFC] border-t border-[#E5E5E5] shadow-[0_-4px_20px_rgba(0,0,0,0.05)] max-w-[480px] left-1/2 -translate-x-1/2 rounded-t-2xl">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.name;
        return (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`flex flex-col items-center justify-center transition-all ${
              isActive ? 'text-primary-container font-bold' : 'text-[#555555] hover:text-primary-container'
            }`}
          >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="font-['Manrope'] text-[11px] mt-1">{tab.name}</span>
          </button>
        );
      })}
    </nav>
  );
}
