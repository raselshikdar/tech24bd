import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users } from "lucide-react";

const TOP_CONTRIBUTORS = [
  { name: "SA Samim", points: 1250, avatar: "https://picsum.photos/seed/c1/32/32" },
  { name: "Ariful Islam", points: 980, avatar: "https://picsum.photos/seed/c2/32/32" },
  { name: "Sabbir Ahmed", points: 850, avatar: "https://picsum.photos/seed/c3/32/32" },
];

const TRENDING_TAGS = ["গাইডলাইন", "আয় ও ক্যারিয়ার", "টেকনোলজি", "শিক্ষা", "ফ্রিল্যান্সিং"];

export default function Sidebar() {
  return (
    <div className="space-y-6 sticky top-20">
      <Card className="border-none shadow-sm bg-white rounded-xl">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-bold flex items-center gap-2">
            <Users className="w-4 h-4 text-secondary" />
            সেরা কন্ট্রিবিউটর
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {TOP_CONTRIBUTORS.map((user, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>{user.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-900">{user.name}</span>
                  <span className="text-[10px] text-gray-500">{user.points} পয়েন্ট</span>
                </div>
              </div>
              <div className="text-[10px] font-bold text-gray-300">#{i + 1}</div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm bg-white rounded-xl">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-bold flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-secondary" />
            জনপ্রিয় ট্যাগ
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {TRENDING_TAGS.map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-gray-50 text-secondary hover:bg-secondary hover:text-white cursor-pointer transition-colors border-none font-bold text-[10px]">
                #{tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="px-4 text-[11px] text-gray-400 flex flex-wrap gap-x-3 gap-y-1 font-bold">
        <a href="#" className="hover:underline">আমাদের সম্পর্কে</a>
        <a href="#" className="hover:underline">গোপনীয়তা</a>
        <a href="#" className="hover:underline">শর্তাবলী</a>
        <a href="#" className="hover:underline">কুকি</a>
        <span>ForumBD24 © 2026</span>
      </div>
    </div>
  );
}
