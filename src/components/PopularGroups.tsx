import React from "react";
import { Users, ArrowRight, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const GROUPS = [
  {
    id: 1,
    name: "sajedul islam2",
    members: 2,
    status: "New",
    banner: "https://picsum.photos/seed/group1/800/200",
    icon: "https://picsum.photos/seed/icon1/80/80",
    memberAvatars: [
      "https://picsum.photos/seed/m1/32/32",
      "https://picsum.photos/seed/m2/32/32"
    ]
  },
  {
    id: 2,
    name: "ForumBD Community",
    members: 2,
    description: "এখানে ForumBD24 নিয়ে আলোচনা এবং যেকোনো সমস্যার সমাধানে সাহায্য করা হয়। তাই...",
    banner: "https://picsum.photos/seed/group2/800/200",
    icon: "https://picsum.photos/seed/icon2/80/80",
    memberAvatars: [
      "https://picsum.photos/seed/m3/32/32",
      "https://picsum.photos/seed/m4/32/32"
    ]
  }
];

export default function PopularGroups() {
  return (
    <section className="mb-8">
      <div className="flex items-center justify-between py-2 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-1 h-6 bg-[#6f42c1] rounded-full"></div>
          <Users className="w-6 h-6 text-[#6f42c1]" />
          <h2 className="text-xl font-bold text-gray-900">জনপ্রিয় গ্রুপ</h2>
        </div>
        <button className="text-primary font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
          সব গ্রুপ দেখুন <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-6">
        {GROUPS.map((group) => (
          <Card key={group.id} className="border-none shadow-sm bg-white rounded-2xl overflow-hidden">
            <div className="relative h-32 w-full">
              <img src={group.banner} alt={group.name} className="w-full h-full object-cover" />
              <div className="absolute -bottom-8 left-6">
                <Avatar className="w-20 h-20 border-4 border-white shadow-md">
                  <AvatarImage src={group.icon} />
                  <AvatarFallback>{group.name[0]}</AvatarFallback>
                </Avatar>
              </div>
            </div>
            
            <CardContent className="pt-12 pb-6 px-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{group.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                    <Users className="w-4 h-4" />
                    <span>{group.members} সদস্য</span>
                  </div>
                </div>
                <Button variant="secondary" className="bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg flex items-center gap-2 h-9 px-4">
                  <Lock className="w-3.5 h-3.5" />
                  জয়েন
                </Button>
              </div>

              {group.status && (
                <div className="text-sm text-gray-600 mb-4">{group.status}</div>
              )}
              {group.description && (
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">{group.description}</p>
              )}

              <div className="flex items-center pt-4 border-t border-gray-50">
                <div className="flex -space-x-2">
                  {group.memberAvatars.map((avatar, idx) => (
                    <Avatar key={idx} className="w-8 h-8 border-2 border-white">
                      <AvatarImage src={avatar} />
                      <AvatarFallback>?</AvatarFallback>
                    </Avatar>
                  ))}
                  <div className="w-8 h-8 rounded-full bg-gray-50 border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-400">
                    +{group.members} সদস্য
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
