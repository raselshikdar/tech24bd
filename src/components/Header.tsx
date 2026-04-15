import { Menu, Search, Bell, PenLine, X, HelpCircle, Book, Trophy, BookOpen, Users, LayoutDashboard, User, UserCog, Mail, Banknote, Rss, Bug, Heart, Sword, Briefcase, LogOut } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/AuthContext";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";

export default function Header() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const menuItems = [
    "গ্রুপ তৈরি করুন",
    "সাম্প্রতিক কার্যক্রম",
    "ব্যাজ সমূহ",
    "ব্লগ সমূহ",
    "প্রশ্নাবলী",
    "বিষয় শ্রেণী সমূহ",
    "জনপ্রিয় প্রশ্নাবলী",
    "লিডারবোর্ড",
    "স্পন্সর প্রশ্ন",
    "অনুর উত্তর প্রশ্নাবলী",
    "Buy Limits"
  ];

  // Close profile menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setIsProfileOpen(false);
    navigate('/');
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-[60px] bg-black text-white z-50 shadow-md border-b border-white/5">
        <div className="container mx-auto h-full px-4 flex items-center justify-between">
          {/* Left Section: Menu & Logo Icon Only */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="p-1 hover:bg-white/10 rounded-md transition-colors"
            >
              <Menu className="w-6 h-6 text-white" strokeWidth={2} />
            </button>
            
            <Link to="/" className="flex items-center cursor-pointer">
              <div className="w-9 h-9 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <rect x="3" y="3" width="18" height="14" rx="4" stroke="white" strokeWidth="2" />
                  <path d="M7 17L3 21V17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 8H16M8 11H14M8 14H11" stroke="#2ecc71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </Link>
          </div>

          {/* Right Section: Actions */}
          <div className="flex items-center gap-4">
            <button className="p-1 hover:bg-white/10 rounded-full transition-colors">
              <Search className="w-6 h-6 text-white" strokeWidth={2} />
            </button>

            {!user ? (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-sm font-bold hover:text-[#2ecc71] transition-colors">
                  লগইন
                </Link>
                <Link to="/register" className="bg-[#0e9f6e] hover:bg-[#0b8a5f] text-white rounded-full px-5 py-1.5 text-sm font-bold transition-all shadow-lg">
                  রেজিস্ট্রার
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-4 relative" ref={profileRef}>
                <div className="relative cursor-pointer">
                  <Bell className="w-6 h-6 text-white" strokeWidth={2} />
                  <span className="absolute -top-1 -right-1 bg-[#f05252] text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-black">
                    1
                  </span>
                </div>
                
                <div 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="w-9 h-9 rounded-full border-2 border-[#2ecc71] p-0.5 shadow-[0_0_10px_rgba(46,204,113,0.3)] cursor-pointer relative"
                >
                  <img 
                    src={user.photoURL || `https://picsum.photos/seed/${user.uid}/100/100`} 
                    alt="User" 
                    className="w-full h-full rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <button className="bg-[#0e9f6e] hover:bg-[#0b8a5f] text-white rounded-[15px] w-12 h-9 flex items-center justify-center transition-all shadow-lg">
                  <PenLine className="w-5 h-5" strokeWidth={2.5} />
                </button>

                {/* Profile Dropdown Menu */}
                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-[50px] right-0 w-[320px] bg-white rounded-2xl shadow-2xl z-[100] overflow-hidden border border-gray-100"
                    >
                      {/* User Info Header */}
                      <div className="p-5 flex items-center gap-4 border-b border-gray-50">
                        <div className="relative">
                          <div className="w-14 h-14 rounded-full border-2 border-[#2ecc71] p-0.5">
                            <img 
                              src={user.photoURL || `https://picsum.photos/seed/${user.uid}/100/100`} 
                              alt="User" 
                              className="w-full h-full rounded-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="absolute -bottom-1 -right-1 bg-[#0e9f6e] w-5 h-5 rounded-full border-2 border-white flex items-center justify-center">
                            <div className="w-2.5 h-2.5 bg-white rounded-full" />
                          </div>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-lg font-bold text-gray-900 leading-tight">{user.displayName || user.email?.split('@')[0]}</span>
                          <span className="text-xs text-gray-500 font-medium">{user.email}</span>
                        </div>
                      </div>

                      {/* Grid Menu */}
                      <div className="p-4 grid grid-cols-3 gap-y-6 gap-x-2 border-b border-gray-50">
                        {[
                          { icon: PenLine, label: "প্রশ্ন করুন" },
                          { icon: BookOpen, label: "ব্লগ লিখুন" },
                          { icon: Users, label: "গ্রুপ তৈরি" },
                          { icon: LayoutDashboard, label: "ড্যাশবোর্ড" },
                          { icon: User, label: "প্রোফাইল" },
                          { icon: UserCog, label: "প্রোফাইল এডিট" },
                          { icon: Trophy, label: "লিডারবোর্ড" },
                          { icon: Mail, label: "মেসেজ" },
                          { icon: Banknote, label: "উইথড্র" },
                        ].map((item, idx) => (
                          <button key={idx} className="flex flex-col items-center gap-2 group">
                            <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                              <item.icon className={cn("w-5 h-5", idx === 0 || idx === 8 ? "text-[#0e9f6e]" : "text-gray-600")} />
                            </div>
                            <span className="text-[11px] font-bold text-gray-700 text-center leading-tight">{item.label}</span>
                          </button>
                        ))}
                      </div>

                      {/* List Menu */}
                      <div className="p-4 grid grid-cols-2 gap-x-4 gap-y-4 border-b border-gray-50">
                        {[
                          { icon: Rss, label: "সাম্প্রতিক কার্যক্রম", color: "text-blue-500" },
                          { icon: Bug, label: "রিপোর্ট তালিকা", color: "text-red-500" },
                          { icon: Heart, label: "আমার প্রিয় সমূহ", color: "text-pink-500" },
                          { icon: Sword, label: "সাপ্তাহিক চ্যালেঞ্জ", color: "text-purple-500" },
                          { icon: Briefcase, label: "লিমিট প্যাকেজ সমূহ", color: "text-orange-500" },
                        ].map((item, idx) => (
                          <button key={idx} className={cn("flex items-center gap-3 text-left group", idx === 4 ? "col-span-2" : "")}>
                            <item.icon className={cn("w-4 h-4", item.color)} />
                            <span className="text-[12px] font-bold text-gray-700 group-hover:text-primary transition-colors">{item.label}</span>
                          </button>
                        ))}
                      </div>

                      {/* Logout */}
                      <button 
                        onClick={handleLogout}
                        className="w-full p-4 flex items-center justify-center gap-2 text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-5 h-5" />
                        <span className="text-sm font-bold">লগআউট</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
            />
            
            {/* Sidebar */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[280px] bg-white z-[70] shadow-2xl overflow-y-auto"
            >
              {/* Sidebar Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-900">মেনু</h2>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              {/* Sidebar Links */}
              <div className="py-4">
                <ul className="space-y-1">
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <a 
                        href="#" 
                        className="flex items-center gap-3 px-6 py-3 text-[15px] font-bold text-gray-700 hover:bg-gray-50 transition-colors group"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-400 group-hover:bg-primary transition-colors" />
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>

                {/* Bottom Icon Links */}
                <div className="mt-6 pt-6 border-t border-gray-100 space-y-2">
                  <a href="#" className="flex items-center gap-4 px-6 py-3 text-[15px] font-bold text-gray-700 hover:bg-gray-50 transition-colors">
                    <HelpCircle className="w-5 h-5 text-gray-600" />
                    <span>প্রশ্নসমূহ</span>
                  </a>
                  <a href="#" className="flex items-center gap-4 px-6 py-3 text-[15px] font-bold text-gray-700 hover:bg-gray-50 transition-colors">
                    <Book className="w-5 h-5 text-gray-600" />
                    <span>ব্লগ</span>
                  </a>
                  <a href="#" className="flex items-center gap-4 px-6 py-3 text-[15px] font-bold text-gray-700 hover:bg-gray-50 transition-colors">
                    <Trophy className="w-5 h-5 text-gray-600" />
                    <span>লিডারবোর্ড</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
