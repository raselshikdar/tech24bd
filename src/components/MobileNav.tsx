import { Home, MessageSquare, PlusSquare, Bell, User } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-100 flex items-center justify-around px-2 md:hidden z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
      <NavLink 
        to="/" 
        className={({ isActive }) => 
          `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-secondary' : 'text-gray-400'}`
        }
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px] font-bold">হোম</span>
      </NavLink>
      <NavLink 
        to="/questions" 
        className={({ isActive }) => 
          `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-secondary' : 'text-gray-400'}`
        }
      >
        <MessageSquare className="w-5 h-5" />
        <span className="text-[10px] font-bold">প্রশ্ন</span>
      </NavLink>
      <button className="flex flex-col items-center -mt-8">
        <div className="bg-primary text-white p-3 rounded-full shadow-lg border-4 border-[#f4f7f6]">
          <PlusSquare className="w-6 h-6" />
        </div>
      </button>
      <NavLink 
        to="/notifications" 
        className={({ isActive }) => 
          `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-secondary' : 'text-gray-400'}`
        }
      >
        <Bell className="w-5 h-5" />
        <span className="text-[10px] font-bold">এলার্ট</span>
      </NavLink>
      <NavLink 
        to="/profile" 
        className={({ isActive }) => 
          `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-secondary' : 'text-gray-400'}`
        }
      >
        <User className="w-5 h-5" />
        <span className="text-[10px] font-bold">প্রোফাইল</span>
      </NavLink>
    </nav>
  );
}
