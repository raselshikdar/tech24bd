import React from "react";
import { TrendingUp, Star, HelpCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const CONTRIBUTORS = [
  {
    rank: 1,
    name: "SA Samim",
    avatar: "https://picsum.photos/seed/user1/40/40",
    points: 158,
    questions: 7,
    rankColor: "bg-[#2ecc71]"
  },
  {
    rank: 2,
    name: "Rifat",
    avatar: "https://picsum.photos/seed/user3/40/40",
    points: 176,
    questions: 4,
    rankColor: "bg-[#3498db]"
  },
  {
    rank: 3,
    name: "Ramisa",
    avatar: "https://picsum.photos/seed/user4/40/40",
    points: 44,
    questions: 3,
    rankColor: "bg-[#2ecc71]"
  }
];

export default function CompactTopContributors() {
  return (
    <Card className="border-none shadow-sm bg-white rounded-2xl overflow-hidden mb-6">
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-5 h-5 text-[#2ecc71]" />
          <h2 className="text-lg font-bold text-gray-900">শীর্ষ অবদানকারী</h2>
        </div>

        <div className="space-y-6">
          {CONTRIBUTORS.map((user) => (
            <div key={user.rank} className="flex items-center gap-4">
              <div className="relative">
                <Avatar className="w-12 h-12 border-2 border-white shadow-sm">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>{user.name[0]}</AvatarFallback>
                </Avatar>
                <div className={`absolute -top-1 -left-1 ${user.rankColor} text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white`}>
                  {user.rank}
                </div>
                <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 border border-gray-100 shadow-sm">
                  <TrendingUp className="w-2.5 h-2.5 text-accent" />
                </div>
              </div>

              <div className="flex-1">
                <div className="font-bold text-gray-900 mb-1">{user.name}</div>
                <div className="flex items-center gap-3 text-xs font-bold text-gray-500">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-accent fill-current" />
                    <span>{user.points}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                    <span>{user.questions}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
