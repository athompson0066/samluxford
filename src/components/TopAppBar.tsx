import { Menu, Share2 } from 'lucide-react';

export function TopAppBar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#FCFCFC] border-b border-[#E5E5E5] max-w-[480px] left-1/2 -translate-x-1/2">
      <div className="flex justify-between items-center px-5 py-3">
        <button className="p-2 rounded-full hover:bg-[#F4F4F4] text-primary-container">
          <Menu size={24} />
        </button>
        <h1 className="font-['Manrope'] text-sm font-semibold tracking-wide uppercase text-primary-container">
          Therapeutic Space
        </h1>
        <button className="p-2 rounded-full hover:bg-[#F4F4F4] text-primary-container">
          <Share2 size={24} />
        </button>
      </div>
    </header>
  );
}
