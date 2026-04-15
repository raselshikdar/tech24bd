import React from "react";
import { ArrowUp, ArrowDown, MessageSquare, Bookmark, Flag, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface RecentQuestionCardProps {
  question: {
    title: string;
    content: string;
    tags: string[];
    upvotes: number;
    downvotes: number;
    answers: number;
    author: {
      name: string;
      avatar: string;
      role: string;
      roleColor?: string;
    };
    time: string;
  };
}

const RecentQuestionCard: React.FC<RecentQuestionCardProps> = ({ question }) => {
  return (
    <Card className="border-none shadow-sm bg-white rounded-2xl overflow-hidden mb-6">
      <CardContent className="p-6">
        <h3 className="text-xl font-bold text-gray-900 leading-tight mb-3 hover:text-primary cursor-pointer transition-colors">
          {question.title}
        </h3>
        
        <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed mb-4">
          {question.content}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {question.tags.map((tag) => (
            <Badge key={tag} className="bg-[#e8f5e9] text-[#2e7d32] hover:bg-[#c8e6c9] border-none px-3 py-1 rounded-md text-xs font-medium">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4 text-gray-400 text-sm">
            <div className="flex items-center gap-1 hover:text-primary cursor-pointer transition-colors">
              <ArrowUp className="w-4 h-4" />
              <span>{question.upvotes}</span>
            </div>
            <div className="flex items-center gap-1 hover:text-red-500 cursor-pointer transition-colors">
              <ArrowDown className="w-4 h-4" />
              <span>{question.downvotes}</span>
            </div>
            <div className="flex items-center gap-1 hover:text-secondary cursor-pointer transition-colors">
              <MessageSquare className="w-4 h-4" />
              <span>{question.answers}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Avatar className="w-10 h-10 border border-gray-100">
                <AvatarImage src={question.author.avatar} />
                <AvatarFallback>{question.author.name[0]}</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 bg-blue-600 rounded-full p-0.5 border border-white">
                <MapPin className="w-2 h-2 text-white fill-current" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-gray-900">{question.author.name}</span>
                <Badge className={`${question.author.roleColor || 'bg-blue-600'} text-white border-none text-[10px] px-2 py-0 h-4 rounded-md`}>
                  {question.author.role}
                </Badge>
              </div>
              <span className="text-[10px] text-gray-400">{question.time}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-gray-50 text-gray-400 text-xs font-bold">
          <button className="flex items-center gap-1 hover:text-primary transition-colors">
            <Bookmark className="w-4 h-4" />
            সংরক্ষণ
          </button>
          <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
            <Flag className="w-4 h-4" />
            রিপোর্ট
          </button>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentQuestionCard;
