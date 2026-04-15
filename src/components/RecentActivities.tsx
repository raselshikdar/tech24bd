import React from "react";
import { Rss, User, HelpCircle, BookOpen, ArrowRight, Leaf } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const ACTIVITIES = [
  {
    id: 1,
    user: { name: "Ramisa", avatar: "https://picsum.photos/seed/user4/40/40" },
    type: "profile_update",
    content: "প্রোফাইল আপডেট করেছেন",
    time: "1 day আগে"
  },
  {
    id: 2,
    user: { name: "SA Samim", avatar: "https://picsum.photos/seed/user1/40/40" },
    type: "profile_update",
    content: "প্রোফাইল আপডেট করেছেন",
    time: "2 days আগে"
  },
  {
    id: 3,
    user: { name: "Rifat", avatar: "https://picsum.photos/seed/user3/40/40" },
    type: "question",
    content: "একটি নতুন প্রশ্ন করেছেন: \"সোশ্যাল মিডিয়ার অতিরিক্ত ব্যবহার মানুষের মানসিক অবস্থাকে কীভাবে পরিবর্তন করে?\"",
    time: "2 days আগে",
    hasLink: true
  },
  {
    id: 4,
    user: { name: "Rifat", avatar: "https://picsum.photos/seed/user3/40/40" },
    type: "question",
    content: "একটি নতুন প্রশ্ন করেছেন: \"কেন একই গান বারবার শুনতে ভালো লাগে, কিন্তু কিছুদিন পর আর সহ্য হয় না?\"",
    time: "2 days আগে",
    hasLink: true
  },
  {
    id: 5,
    user: { name: "Rifat", avatar: "https://picsum.photos/seed/user3/40/40" },
    type: "question",
    content: "একটি নতুন প্রশ্ন করেছেন: \"কেন একই কাজ বারবার করতে গেলে মানুষ বিরক্ত হয়ে যায়?\"",
    time: "2 days আগে",
    hasLink: true
  },
  {
    id: 6,
    user: { name: "Ramisa", avatar: "https://picsum.photos/seed/user4/40/40" },
    type: "question",
    content: "একটি নতুন প্রশ্ন করেছেন: \"কেন বেশি সময় স্ক্রিনে থাকলে চোখে জ্বালা ও মাথাব্যথা হয়?\"",
    time: "2 days আগে",
    hasLink: true
  },
  {
    id: 7,
    user: { name: "Ramisa", avatar: "https://picsum.photos/seed/user4/40/40" },
    type: "question",
    content: "একটি নতুন প্রশ্ন করেছেন: \"মানুষ কি সত্যিই স্বাধীন, নাকি সে তার পরিবেশ ও পরিস্থিতির দাস?\"",
    time: "2 days আগে",
    hasLink: true
  },
  {
    id: 8,
    user: { name: "Ramisa", avatar: "https://picsum.photos/seed/user4/40/40" },
    type: "question",
    content: "একটি নতুন প্রশ্ন করেছেন: \"কেন মানুষ সত্য জানার পরেও সেটিকে অস্বীকার করতে চায়?\"",
    time: "2 days আগে",
    hasLink: true
  },
  {
    id: 9,
    user: { name: "SA Samim", avatar: "https://picsum.photos/seed/user1/40/40" },
    type: "blog",
    content: "একটি নতুন ব্লগ পোস্ট করেছেন: \"সেবা এনজিও (SEBA) নিয়োগ বিজ্ঞপ্তি ২০২৬ – ১০১২ পদে বিশাল নিয়োগ\"",
    time: "2 days আগে",
    hasLink: true
  },
  {
    id: 10,
    user: { name: "SA Samim", avatar: "https://picsum.photos/seed/user1/40/40" },
    type: "question",
    content: "একটি নতুন প্রশ্ন করেছেন: \"প্রশ্ন করার নিয়মাবলী স্পষ্ট এবং সংক্ষিপ্ত শিরোনাম দিন\"",
    time: "4 days আগে",
    hasLink: true
  }
];

export default function RecentActivities() {
  return (
    <section className="mb-8">
      <div className="flex items-center gap-2 py-2 mb-4">
        <div className="w-1 h-6 bg-primary rounded-full"></div>
        <Rss className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-bold text-gray-900">সাম্প্রতিক কার্যকলাপ</h2>
      </div>

      <Card className="border-none shadow-sm bg-white rounded-2xl overflow-hidden">
        <CardContent className="p-0">
          <div className="divide-y divide-gray-50">
            {ACTIVITIES.map((activity) => (
              <div key={activity.id} className="p-4 flex items-start gap-4">
                <div className="relative shrink-0">
                  <Avatar className="w-12 h-12 border border-gray-100">
                    <AvatarImage src={activity.user.avatar} />
                    <AvatarFallback>{activity.user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm border border-gray-100">
                    {activity.type === 'profile_update' && <User className="w-3 h-3 text-primary" />}
                    {activity.type === 'question' && <HelpCircle className="w-3 h-3 text-primary" />}
                    {activity.type === 'blog' && <BookOpen className="w-3 h-3 text-primary" />}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-sm text-gray-900">{activity.user.name}</span>
                    <Badge className="bg-[#333] text-white border-none text-[10px] px-2 py-0 h-4 rounded-md flex items-center gap-1">
                      <Leaf className="w-2.5 h-2.5" />
                      নবাগত
                    </Badge>
                    <span className="text-[10px] text-gray-400 ml-auto">{activity.time}</span>
                  </div>
                  
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {activity.type === 'profile_update' && (
                      <span className="flex items-center gap-2">
                        <User className="w-4 h-4 text-primary" />
                        {activity.content}
                      </span>
                    )}
                    {activity.type === 'question' && (
                      <span className="flex flex-wrap items-center gap-x-2">
                        <HelpCircle className="w-4 h-4 text-primary shrink-0" />
                        {activity.content}
                        <span className="text-primary font-bold inline-flex items-center gap-1 cursor-pointer hover:underline">
                          বিস্তারিত <ArrowRight className="w-3 h-3" />
                        </span>
                      </span>
                    )}
                    {activity.type === 'blog' && (
                      <span className="flex flex-wrap items-center gap-x-2">
                        <BookOpen className="w-4 h-4 text-primary shrink-0" />
                        {activity.content}
                        <span className="text-primary font-bold inline-flex items-center gap-1 cursor-pointer hover:underline">
                          বিস্তারিত <ArrowRight className="w-3 h-3" />
                        </span>
                      </span>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full py-4 text-primary font-bold text-sm flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors border-t border-gray-50">
            সব কার্যকলাপ দেখুন <ArrowRight className="w-4 h-4" />
          </button>
        </CardContent>
      </Card>
    </section>
  );
}
