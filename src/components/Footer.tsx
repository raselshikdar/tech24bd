export default function Footer() {
  return (
    <footer className="bg-[#101828] text-gray-300 pt-16 pb-0">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-6">
              <div className="bg-primary p-1 rounded-full mr-2">
                <div className="w-5 h-5 text-white flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-2xl tracking-tight text-white leading-none">
                  FORUM<span className="text-primary">BD24</span>
                </span>
                <span className="text-[7px] font-bold text-gray-400 tracking-widest uppercase mt-1">
                  "প্রশ্নে শুরু, জ্ঞানে সমাধান" .COM
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed font-medium text-gray-400">
              একটি উন্মুক্ত জ্ঞানভিত্তিক কমিউনিটি। প্রশ্ন করুন, উত্তর দিন, এবং অভিজ্ঞতা বিনিময় করুন।
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-8 text-white">দ্রুত লিংক</h4>
            <ul className="space-y-4 text-[15px] font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">গ্রুপ তৈরি করুন</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">সাম্প্রতিক কার্যক্রম</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">ব্যাজ সমূহ</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">ব্লগ সমূহ</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">প্রশ্নাবলী</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">বিষয় শ্রেণী সমূহ</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">জনপ্রিয় প্রশ্নাবলী</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">লিডারবোর্ড</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">স্পন্সর প্রশ্ন</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">অনুর উত্তর প্রশ্নাবলী</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Buy Limits</a></li>
            </ul>
          </div>

          {/* Legal and Support */}
          <div>
            <h4 className="text-xl font-bold mb-8 text-white">আইনি ও সহায়তা</h4>
            <ul className="space-y-4 text-[15px] font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">কমিউনিটি গাইডলাইন</a></li>
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h4 className="text-xl font-bold mb-8 text-white">গুরুত্বপূর্ণ লিংক</h4>
            <ul className="space-y-4 text-[15px] font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">আমাদের সম্পর্কে</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">শর্তাবলী</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">গোপনীয়তা নীতিমালা</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">ডিসক্লেইমার</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">যোগাযোগ</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#0b0f19] py-6 border-t border-white/5">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <p className="text-sm text-gray-500 font-medium">
            ©2026Forumbd24 | প্রশ্ন করুন, উত্তর দিন, ব্লগ পড়ুন—সর্বস্বত্ব সংরক্ষিত
          </p>
        </div>
      </div>
    </footer>
  );
}
