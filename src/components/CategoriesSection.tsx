import React, { useState } from "react";
import { Tag, Folder, HelpCircle, BookOpen, ChevronRight, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const QUESTION_CATEGORIES = [
  { id: 1, title: "সাধারণ প্রশ্ন", subtitle: "এই বিষয়ে প্রশ্ন ও উত্তর", count: 4, type: "প্রশ্ন" },
  { id: 2, title: "শিক্ষা", subtitle: "এই বিষয়ে প্রশ্ন ও উত্তর", count: 2, type: "প্রশ্ন" },
  { id: 3, title: "ইন্টারনেট", subtitle: "এই বিষয়ে প্রশ্ন ও উত্তর", count: 2, type: "প্রশ্ন" },
  { id: 4, title: "মানসিক স্বাস্থ্য", subtitle: "এই বিষয়ে প্রশ্ন ও উত্তর", count: 1, type: "প্রশ্ন" },
  { id: 5, title: "অনলাইন ইনকাম", subtitle: "এই বিষয়ে প্রশ্ন ও উত্তর", count: 1, type: "প্রশ্ন" },
  { id: 6, title: "মোবাইল", subtitle: "এই বিষয়ে প্রশ্ন ও উত্তর", count: 1, type: "প্রশ্ন" },
  { id: 7, title: "প্রযুক্তি", subtitle: "এই বিষয়ে প্রশ্ন ও উত্তর", count: 1, type: "প্রশ্ন" },
  { id: 8, title: "স্বাস্থ্য", subtitle: "এই বিষয়ে প্রশ্ন ও উত্তর", count: 1, type: "প্রশ্ন" },
];

const BLOG_CATEGORIES = [
  { id: 1, title: "চাকরির খবর", subtitle: "এই বিষয়ে ব্লগ পোস্ট", count: 4, type: "ব্লগ" },
  { id: 2, title: "Uncategorized", subtitle: "এই বিষয়ে ব্লগ পোস্ট", count: 2, type: "ব্লগ" },
  { id: 3, title: "পিএইচপি স্ক্রীপ্ট", subtitle: "এই বিষয়ে ব্লগ পোস্ট", count: 2, type: "ব্লগ" },
  { id: 4, title: "ইসলামিক", subtitle: "এই বিষয়ে ব্লগ পোস্ট", count: 2, type: "ব্লগ" },
  { id: 5, title: "ব্লগার", subtitle: "এই বিষয়ে ব্লগ পোস্ট", count: 2, type: "ব্লগ" },
  { id: 6, title: "আইসিটি", subtitle: "এই বিষয়ে ব্লগ পোস্ট", count: 1, type: "ব্লগ" },
  { id: 7, title: "স্বাস্থ্য টিপস", subtitle: "এই বিষয়ে ব্লগ পোস্ট", count: 1, type: "ব্লগ" },
  { id: 8, title: "ইনভেস্টমেন্ট", subtitle: "এই বিষয়ে ব্লগ পোস্ট", count: 1, type: "ব্লগ" },
];

export default function CategoriesSection() {
  const [activeTab, setActiveTab] = useState<"question" | "blog">("question");

  const categories = activeTab === "question" ? QUESTION_CATEGORIES : BLOG_CATEGORIES;

  return (
    <section className="mb-8">
      <Card className="border-none shadow-sm bg-white rounded-2xl overflow-hidden">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#e8f5e9] rounded-lg flex items-center justify-center">
                <Tag className="w-5 h-5 text-[#2ecc71]" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">বিষয়শ্রেণী</h2>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-gray-100 p-1 rounded-full flex items-center">
                <button
                  onClick={() => setActiveTab("question")}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all",
                    activeTab === "question"
                      ? "bg-[#2ecc71] text-white shadow-md"
                      : "text-gray-500 hover:text-gray-700"
                  )}
                >
                  <HelpCircle className="w-4 h-4" />
                  প্রশ্ন
                </button>
                <button
                  onClick={() => setActiveTab("blog")}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all",
                    activeTab === "blog"
                      ? "bg-[#2ecc71] text-white shadow-md"
                      : "text-gray-500 hover:text-gray-700"
                  )}
                >
                  <BookOpen className="w-4 h-4" />
                  ব্লগ
                </button>
              </div>

              <button className="flex items-center gap-2 px-4 py-2 bg-[#e8f5e9] text-[#2ecc71] rounded-full text-sm font-bold hover:bg-[#c8e6c9] transition-colors">
                সকল বিষয়
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="text-sm text-gray-500 mb-8 font-medium">
            {activeTab === "question"
              ? "আপনার পছন্দের বিষয়ে প্রশ্ন ও উত্তর খুঁজুন"
              : "ব্লগের বিষয়শ্রেণী থেকে পছন্দের বিষয় বেছে নিন"}
          </p>

          <div className="space-y-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#546e7a] rounded-xl flex items-center justify-center shadow-sm">
                    {activeTab === "question" ? (
                      <Tag className="w-6 h-6 text-white" />
                    ) : (
                      <Folder className="w-6 h-6 text-white" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">{cat.title}</h3>
                    <p className="text-sm text-gray-400 font-medium">{cat.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-lg font-bold text-[#2ecc71]">{cat.count}</div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      {cat.type}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-gray-500 transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
