import React from "react";
import { Trophy, Star, TrendingUp, Award, ArrowRight, Leaf, HelpCircle, HandHelping } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const CONTRIBUTORS = [
  {
    rank: 1,
    name: "SA Samim",
    avatar: "https://picsum.photos/seed/user1/64/64",
    badges: [
      { text: "নবাগত", color: "bg-[#333]", icon: <Leaf className="w-3 h-3" /> },
      { text: "জিজ্ঞাসু", color: "bg-secondary", icon: <HelpCircle className="w-3 h-3" /> }
    ],
    points: 158,
    score: 411,
    badgeCount: 5
  },
  {
    rank: 2,
    name: "Rifat",
    avatar: "https://picsum.photos/seed/user3/64/64",
    badges: [
      { text: "নবাগত", color: "bg-[#333]", icon: <Leaf className="w-3 h-3" /> },
      { text: "সহায়ক", color: "bg-[#00bcd4]", icon: <HandHelping className="w-3 h-3" /> }
    ],
    points: 176,
    score: 82,
    badgeCount: 7
  },
  {
    rank: 3,
    name: "Ramisa",
    avatar: "https://picsum.photos/seed/user4/64/64",
    badges: [
      { text: "নবাগত", color: "bg-[#333]", icon: <Leaf className="w-3 h-3" /> }
    ],
    points: 44,
    score: 81,
    badgeCount: 1
  }
];

export default function TopContributors() {
  return (
    <section className="mb-8">
      <div className="flex items-center justify-between py-2 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-1 h-6 bg-[#ff9800] rounded-full"></div>
          <Trophy className="w-6 h-6 text-[#ff9800] fill-current" />
          <h2 className="text-xl font-bold text-gray-900">শীর্ষ অবদানকারী</h2>
        </div>
        <button className="text-primary font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
          সব দেখুন <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <Card className="border-none shadow-sm bg-[#fffdf0] rounded-2xl overflow-hidden">
        <CardContent className="p-0">
          <div className="divide-y divide-orange-100/50">
            {CONTRIBUTORS.map((user) => (
              <div key={user.rank} className="p-6 flex items-center gap-6">
                <div className="shrink-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-black italic text-sm ${
                    user.rank === 1 ? 'bg-[#ffc107]' : user.rank === 2 ? 'bg-[#adb5bd]' : 'bg-[#fd7e14]'
                  }`}>
                    {user.rank}
                  </div>
                </div>
                
                <div className="relative">
                  <Avatar className="w-16 h-16 border-4 border-white shadow-sm">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="absolute bottom-0 right-0 bg-accent rounded-full p-1 border-2 border-white">
                    <Star className="w-2 h-2 text-white fill-current" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="font-bold text-lg text-gray-900">{user.name}</span>
                    {user.badges.map((badge, idx) => (
                      <Badge key={idx} className={`${badge.color} text-white border-none text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1`}>
                        {badge.icon}
                        {badge.text}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-bold text-gray-500">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-accent fill-current" />
                      <span>{user.points} পয়েন্ট</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-gray-400" />
                      <span>{user.score} স্কোর</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Award className="w-3 h-3 text-secondary" />
                      <span>{user.badgeCount} ব্যাজ</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
