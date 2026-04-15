import React from "react";
import { Crown, Medal, CheckCircle2, Clock, ArrowUp, MessageSquare, Eye, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface HotQuestionCardProps {
  rank: number;
  question: {
    title: string;
    author: {
      name: string;
      avatar: string;
      role: string;
      roleColor?: string;
    };
    upvotes: number;
    answers: number;
    views: number;
    isSolved: boolean;
    score: number;
  };
}

const HotQuestionCard: React.FC<HotQuestionCardProps> = ({ rank, question }) => {
  const getRankStyles = (r: number) => {
    switch (r) {
      case 1:
        return { border: "border-l-[#ff9800]", icon: <Crown className="w-5 h-5 text-[#ff9800] fill-current" />, color: "text-[#ff9800]" };
      case 2:
        return { border: "border-l-[#9e9e9e]", icon: <Medal className="w-5 h-5 text-[#9e9e9e] fill-current" />, color: "text-[#9e9e9e]" };
      case 3:
        return { border: "border-l-[#cd7f32]", icon: <Medal className="w-5 h-5 text-[#cd7f32] fill-current" />, color: "text-[#cd7f32]" };
      default:
        return { border: "border-l-gray-200", icon: null, color: "text-gray-400" };
    }
  };

  const styles = getRankStyles(rank);

  return (
    <Card className={`border-none border-l-4 ${styles.border} shadow-sm bg-white rounded-2xl overflow-hidden mb-4`}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className={`text-2xl font-black italic opacity-20 ${styles.color}`}>#{rank}</span>
            {styles.icon}
          </div>
          <div className="flex items-center gap-2">
            {question.isSolved ? (
              <Badge className="bg-[#e8f5e9] text-[#2e7d32] hover:bg-[#e8f5e9] border-none px-2 py-0.5 rounded-md text-[10px] flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                সমাধানকৃত
              </Badge>
            ) : (
              <Badge className="bg-[#fffde7] text-[#fbc02d] hover:bg-[#fffde7] border-none px-2 py-0.5 rounded-md text-[10px] flex items-center gap-1">
                <Clock className="w-3 h-3" />
                অমীমাংসিত
              </Badge>
            )}
            <Badge className="bg-[#fff3e0] text-[#e65100] hover:bg-[#fff3e0] border-none px-2 py-0.5 rounded-md text-[10px] flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {question.score}
            </Badge>
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-900 leading-tight mb-4 hover:text-primary cursor-pointer transition-colors">
          {question.title}
        </h3>

        <div className="flex items-center gap-4 text-gray-400 text-xs mb-5">
          <div className="flex items-center gap-1">
            <ArrowUp className="w-4 h-4" />
            <span>{question.upvotes}</span>
          </div>
          <div className="flex items-center gap-1">
            <MessageSquare className="w-4 h-4" />
            <span>{question.answers} উত্তর</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            <span>{question.views}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
          <Avatar className="w-8 h-8 border border-gray-100">
            <AvatarImage src={question.author.avatar} />
            <AvatarFallback>{question.author.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex items-center gap-2">
            <span className="font-bold text-xs text-gray-700">{question.author.name}</span>
            <Badge className={`${question.author.roleColor || 'bg-secondary'} text-white border-none text-[9px] px-2 py-0 h-4 rounded-md`}>
              {question.author.role}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default HotQuestionCard;
