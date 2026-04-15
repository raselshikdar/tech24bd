import React from "react";
import { Flame } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const TAGS = [
  "অনলাইন আয়", "ব্যক্তিগত বিশ্বাস", "মানসিক নিরাপত্তা", "freedom", "স্বাধীনতা",
  "blinking rate", "screen light", "মস্তিষ্ক", "brain", "music"
];

export default function TrendingTagsSection() {
  return (
    <section className="mb-8">
      <div className="flex items-center gap-2 py-2 mb-4">
        <div className="w-1 h-6 bg-orange-500 rounded-full"></div>
        <Flame className="w-6 h-6 text-orange-500 fill-current" />
        <h2 className="text-xl font-bold text-gray-900">ট্রেন্ডিং ট্যাগ</h2>
      </div>

      <Card className="border-none shadow-sm bg-white rounded-2xl overflow-hidden">
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-2">
            {TAGS.map((tag) => (
              <Badge 
                key={tag} 
                variant="secondary" 
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 border-none px-4 py-1.5 rounded-lg text-sm font-medium cursor-pointer transition-colors"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
