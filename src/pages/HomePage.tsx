import PostCard from "../components/PostCard";
import Sidebar from "../components/Sidebar";
import QuestionCard from "../components/QuestionCard";
import HotQuestionCard from "../components/HotQuestionCard";
import RecentQuestionCard from "../components/RecentQuestionCard";
import TopContributors from "../components/TopContributors";
import RecentActivities from "../components/RecentActivities";
import TrendingTagsSection from "../components/TrendingTagsSection";
import CompactTopContributors from "../components/CompactTopContributors";
import PopularGroups from "../components/PopularGroups";
import CategoriesSection from "../components/CategoriesSection";
import { Star, ArrowRight, Flame, Clock, BookOpen, ChevronRight } from "lucide-react";

const DUMMY_POSTS = [
  {
    id: 1,
    author: {
      name: "SA Samim",
      avatar: "https://picsum.photos/seed/user1/40/40",
      role: "জিজ্ঞাসু"
    },
    title: "কিভাবে আমাদের সাইটে ব্লগ, প্রশ্ন ও উত্তর তৈরি করবেন – সম্পূর্ণ গাইড",
    content: "আসসালামু আলাইকুম! প্রিয় পাঠক, আমাদের প্রাণপ্রিয় কমিউনিটি Forumbd24.com-এ...",
    image: "https://picsum.photos/seed/blog1/800/450",
    category: "গাইডলাইন",
    likes: 2,
    comments: 1,
    views: 58,
    time: "12 Apr 2026",
    isFeatured: true,
    readTime: "6 mins read"
  },
  {
    id: 2,
    author: {
      name: "SA Samim",
      avatar: "https://picsum.photos/seed/user1/40/40",
      role: "জিজ্ঞাসু"
    },
    title: "কীভাবে আমাদের ForumBD24 সাইট থেকে টাকা ইনকাম করবেন? সম্পূর্ণ...",
    content: "আপনার জ্ঞান শেয়ার করুন এবং ঘরে বসেই আয় করুন! আসসালামু আলাইকুম! আপনারা যারা...",
    image: "https://picsum.photos/seed/blog2/800/450",
    category: "আয় ও ক্যারিয়ার",
    likes: 0,
    comments: 1,
    views: 52,
    time: "14 Apr 2026",
    isFeatured: true,
    readTime: "6 mins read"
  }
];

const RECENT_BLOGS = [
  {
    id: 3,
    author: {
      name: "SA Samim",
      avatar: "https://picsum.photos/seed/user1/40/40",
      role: "জিজ্ঞাসু"
    },
    title: "Btcl sim কোথায় পাবো? বিটিসিএল আলাপ সিম কেনার নিয়ম",
    content: "২০২৬ সালে Btcl sim কোথায় পাবো এবং কীভাবে নিবন্ধন করবেন তা নিয়ে বিস্তারিত জানুন। বিটিসিএ...",
    image: "https://picsum.photos/seed/blog3/800/450",
    category: "টিপস ও ট্রিকস",
    likes: 0,
    comments: 0,
    views: 15,
    time: "April 14, 2026",
    readTime: "5 mins read"
  },
  {
    id: 4,
    author: {
      name: "SA Samim",
      avatar: "https://picsum.photos/seed/user1/40/40",
      role: "জিজ্ঞাসু"
    },
    title: "কীভাবে আমাদের ForumBD24 সাইট থেকে টাকা ইনকাম করবেন? সম্পূর্ণ গাইডলাইন",
    content: "ফোরামবিডি২৪ (forumbd24.com) এ জ্ঞান শেয়ার করে ঘরে বসে আয় করুন! প্রশ্ন-উত্তর, ব্লগ লেখা এ...",
    image: "https://picsum.photos/seed/blog4/800/450",
    category: "আয় ও ক্যারিয়ার",
    likes: 0,
    comments: 0,
    views: 22,
    time: "April 14, 2026",
    readTime: "6 mins read"
  }
];

const FEATURED_QUESTION = {
  title: "পড়াশোনায় মনোযোগ বাড়ানোর সহজ উপায় কী?",
  content: "আমি পড়তে বসলে মনোযোগ ধরে রাখতে পারি না। কেউ কি এমন কিছু টিপস দিতে পারেন যা আমাকে পড়াশোনায় আরও মনোযোগী হতে সাহায্য করবে?",
  author: {
    name: "SA Samim",
    avatar: "https://picsum.photos/seed/user1/40/40",
    role: "জিজ্ঞাসু"
  },
  upvotes: 1,
  downvotes: 0,
  answers: 1,
  views: 66,
  isSolved: true
};

const HOT_QUESTIONS = [
  {
    id: 1,
    title: "মনোযোগ বাড়াতে কি শুধু ইচ্ছাশক্তিই যথেষ্ট, নাকি নির্দিষ্ট কিছু কৌশল ফলো করা দরকার?",
    author: {
      name: "Rifat",
      avatar: "https://picsum.photos/seed/user3/40/40",
      role: "অভিযাত্রী",
      roleColor: "bg-blue-600"
    },
    upvotes: 0,
    answers: 1,
    views: 97,
    isSolved: false,
    score: 28.05
  },
  {
    id: 2,
    title: "পড়াশোনায় মনোযোগ বাড়ানোর সহজ উপায় কী?",
    author: {
      name: "SA Samim",
      avatar: "https://picsum.photos/seed/user1/40/40",
      role: "জিজ্ঞাসু"
    },
    upvotes: 1,
    answers: 1,
    views: 66,
    isSolved: true,
    score: 18.5
  },
  {
    id: 3,
    title: "অনলাইনে আয় শুরু করতে গেলে প্রথমে কী শেখা উচিত?",
    author: {
      name: "SA Samim",
      avatar: "https://picsum.photos/seed/user1/40/40",
      role: "জিজ্ঞাসু"
    },
    upvotes: 0,
    answers: 1,
    views: 67,
    isSolved: false,
    score: 18
  }
];

const RECENT_QUESTIONS = [
  {
    id: 1,
    title: "সোশ্যাল মিডিয়ার অতিরিক্ত ব্যবহার মানুষের মানসিক অবস্থাকে কীভাবে পরিবর্তন করে?",
    content: "প্রতিদিন দীর্ঘ সময় সোশ্যাল মিডিয়া ব্যবহার করার ফলে মানুষের চিন্তাভাবনা, আত্মবিশ্বাস ও আবেগে...",
    tags: ["দীর্ঘমেয়াদি"],
    upvotes: 0,
    downvotes: 0,
    answers: 0,
    author: {
      name: "Rifat",
      avatar: "https://picsum.photos/seed/user3/40/40",
      role: "অভিযাত্রী",
      roleColor: "bg-blue-600"
    },
    time: "2 days আগে"
  },
  {
    id: 2,
    title: "কেন একই গান বারবার শুনতে ভালো লাগে, কিন্তু কিছুদিন পর আর সহ্য হয় না?",
    content: "আমরা অনেক সময় একটি গান repeat-এ শুনতে থাকি, কিন্তু কিছুদিন পর সেটি একেবারেই ভালো...",
    tags: ["brain", "music"],
    upvotes: 0,
    downvotes: 0,
    answers: 0,
    author: {
      name: "Rifat",
      avatar: "https://picsum.photos/seed/user3/40/40",
      role: "অভিযাত্রী",
      roleColor: "bg-blue-600"
    },
    time: "2 days আগে"
  },
  {
    id: 3,
    title: "কেন একই কাজ বারবার করতে গেলে মানুষ বিরক্ত হয়ে যায়?",
    content: "একই কাজ দীর্ঘ সময় করতে গেলে আগ্রহ কমে যায় —এটা খুব সাধারণ। কিন্তু কেন মস্তিষ্ক নতুনত্ব খোঁ...",
    tags: ["মস্তিষ্ক"],
    upvotes: 0,
    downvotes: 0,
    answers: 0,
    author: {
      name: "Rifat",
      avatar: "https://picsum.photos/seed/user3/40/40",
      role: "অভিযাত্রী",
      roleColor: "bg-blue-600"
    },
    time: "2 days আগে"
  }
];

export default function HomePage() {
  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="w-full rounded-xl overflow-hidden shadow-sm">
        <div className="bg-[#4a148c] p-6 text-white flex flex-col md:flex-row items-center justify-between gap-6 relative">
          <div className="z-10 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">প্রশ্ন করুন, উত্তর দিন, ব্লগ লিখুন, আয় করুন</h2>
            <p className="text-sm opacity-80 mb-4">প্রশ্ন করে অথবা উত্তর দিয়ে, ব্লগ লিখে আয় করুন বিকাশ/রকেট/নগদে উত্তোলন করুন</p>
            <button className="bg-white text-[#4a148c] px-6 py-2 rounded-full font-bold text-sm hover:bg-gray-100 transition-colors">
              ক্লিক করুন
            </button>
          </div>
          <div className="w-full md:w-1/3 aspect-video bg-white/10 rounded-lg flex items-center justify-center overflow-hidden">
             <img src="https://picsum.photos/seed/banner/400/225" alt="Banner" className="w-full h-full object-cover opacity-80" />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-8">
          {/* Featured Blogs Section */}
          <section>
            <div className="flex items-center justify-between py-2 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-secondary rounded-full"></div>
                <Star className="w-6 h-6 text-secondary fill-current" />
                <h2 className="text-xl font-bold text-gray-900">ফিচার্ড ব্লগ</h2>
              </div>
              <button className="text-primary font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                সব ব্লগ দেখুন <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-6">
              {DUMMY_POSTS.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>

          {/* Featured Questions Section */}
          <section>
            <div className="flex items-center gap-2 py-2 mb-4">
              <div className="w-1 h-6 bg-primary rounded-full"></div>
              <Star className="w-6 h-6 text-primary fill-current" />
              <h2 className="text-xl font-bold text-gray-900">ফিচার্ড প্রশ্ন</h2>
            </div>
            <QuestionCard question={FEATURED_QUESTION} />
          </section>

          {/* Hot Questions Section */}
          <section>
            <div className="flex items-center justify-between py-2 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-orange-500 rounded-full"></div>
                <Flame className="w-6 h-6 text-orange-500 fill-current" />
                <h2 className="text-xl font-bold text-gray-900">হট প্রশ্ন</h2>
                <span className="text-xs text-gray-400 font-medium ml-2">সর্বোচ্চ স্কোর</span>
              </div>
            </div>
            <div className="space-y-4">
              {HOT_QUESTIONS.map((q, idx) => (
                <HotQuestionCard key={q.id} rank={idx + 1} question={q} />
              ))}
            </div>
          </section>

          {/* Recent Questions Section */}
          <section>
            <div className="flex items-center gap-2 py-2 mb-4">
              <div className="w-1 h-6 bg-blue-600 rounded-full"></div>
              <Clock className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">সাম্প্রতিক প্রশ্ন</h2>
            </div>
            <div className="space-y-2">
              {RECENT_QUESTIONS.map((q) => (
                <RecentQuestionCard key={q.id} question={q} />
              ))}
            </div>
          </section>

          {/* Top Contributors Section */}
          <TopContributors />

          {/* Recent Blogs Section */}
          <section>
            <div className="flex items-center justify-between py-2 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-secondary rounded-full"></div>
                <BookOpen className="w-6 h-6 text-secondary fill-current" />
                <h2 className="text-xl font-bold text-gray-900">সাম্প্রতিক ব্লগ</h2>
              </div>
              <button className="text-primary font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                সব ব্লগ দেখুন <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-6">
              {RECENT_BLOGS.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-4 py-8">
            <button className="w-10 h-10 rounded-lg bg-primary text-white font-bold flex items-center justify-center">1</button>
            <button className="w-10 h-10 rounded-lg bg-white text-gray-600 font-bold flex items-center justify-center hover:bg-gray-50 border border-gray-100">2</button>
            <button className="flex items-center gap-1 text-gray-600 font-bold hover:text-primary transition-colors ml-2">
              পরবর্তী <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Recent Activities Section */}
          <RecentActivities />

          {/* Trending Tags Section */}
          <TrendingTagsSection />

          {/* Screenshot Content (Trending Tags, Compact Contributors, Popular Groups, Categories) */}
          <div className="mt-12 space-y-8">
            <TrendingTagsSection />
            <CompactTopContributors />
            <PopularGroups />
            <CategoriesSection />
          </div>
        </div>

        <aside className="hidden lg:block w-80 shrink-0">
          <Sidebar />
        </aside>
      </div>
    </div>
  );
}
