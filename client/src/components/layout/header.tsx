import { useState } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/lib/theme-provider';
import { useQuery } from '@tanstack/react-query';
import { User } from '@/lib/types';
import { currentUser as mockUser } from '@/lib/mock-data';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const { data: user } = useQuery<User>({
    queryKey: ['/api/users/1'],
    initialData: mockUser,
  });

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="h-10 w-10 rounded-md bg-primary flex items-center justify-center">
                <span className="text-white font-bold font-poppins">EL</span>
              </div>
              <span className="ml-2 text-xl font-poppins font-bold text-primary">Elevana</span>
              <span className="ml-1 text-sm text-[#FF6B6B] font-mono">AI</span>
            </div>
          </div>
          <nav className="hidden md:flex space-x-8 items-center">
            <Link href="/">
              <a className="text-[#2C3E50] hover:text-primary px-3 py-2 font-medium text-sm">Dashboard</a>
            </Link>
            <Link href="/ai-clone">
              <a className="text-[#2C3E50] hover:text-primary px-3 py-2 font-medium text-sm">AI Clone</a>
            </Link>
            <Link href="/opportunities">
              <a className="text-[#2C3E50] hover:text-primary px-3 py-2 font-medium text-sm">Opportunities</a>
            </Link>
            <Link href="/career-paths">
              <a className="text-[#2C3E50] hover:text-primary px-3 py-2 font-medium text-sm">Career Paths</a>
            </Link>
            <Link href="/learning">
              <a className="text-[#2C3E50] hover:text-primary px-3 py-2 font-medium text-sm">Learning</a>
            </Link>
          </nav>
          <div className="flex items-center">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  const root = window.document.documentElement;
                  const isDark = root.classList.contains('dark');
                  root.classList.remove(isDark ? 'dark' : 'light');
                  root.classList.add(isDark ? 'light' : 'dark');
                }}
                className="rounded-full"
              >
                <i className={`text-xl ${document.documentElement.classList.contains('dark') ? 'ri-sun-line' : 'ri-moon-line'}`}></i>
              </Button>
              <div className="relative">
                {/* Notifications */}
                <Button variant="ghost" size="icon" className="p-1 rounded-full text-primary hover:bg-gray-100">
                  <i className="ri-notification-3-line text-xl"></i>
                  <span className="absolute top-0 right-0 block h-4 w-4 rounded-full bg-[#FF6B6B] text-white text-xs font-mono flex items-center justify-center">3</span>
                </Button>
              </div>
            </div>
            <div className="relative">
              {/* Profile Dropdown */}
              <div className="flex items-center">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white">
                  <span className="text-sm font-medium">
                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                  </span>
                </div>
                <span className="ml-2 hidden md:block text-sm font-medium">
                  {user?.firstName} {user?.lastName}
                </span>
                <div className="ml-1 text-xs bg-[#1ED760] text-white px-2 py-0.5 rounded-full font-medium">
                  Lvl {user?.level}
                </div>
              </div>
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden ml-4">
              <Button 
                variant="ghost" 
                size="icon" 
                className="inline-flex items-center justify-center p-2 rounded-md text-primary"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <i className="ri-menu-line text-2xl"></i>
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white">
            <Link href="/">
              <a className="text-[#2C3E50] hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Dashboard</a>
            </Link>
            <Link href="/ai-clone">
              <a className="text-[#2C3E50] hover:text-primary block px-3 py-2 rounded-md text-base font-medium">AI Clone</a>
            </Link>
            <Link href="/opportunities">
              <a className="text-[#2C3E50] hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Opportunities</a>
            </Link>
            <Link href="/career-paths">
              <a className="text-[#2C3E50] hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Career Paths</a>
            </Link>
            <Link href="/learning">
              <a className="text-[#2C3E50] hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Learning</a>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
