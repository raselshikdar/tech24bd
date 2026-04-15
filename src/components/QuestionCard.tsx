import React from "react";
import { Star, CheckCircle2, ArrowUp, ArrowDown, MessageSquare, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface QuestionCardProps {
  question: {
    title: string;
    content: string;
    author: {
      name: string;
      avatar: string;
      role: string;
    };
    upvotes: number;
    downvotes: number;
    answers: number;
    views: number;
    isSolved: boolean;
  };
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question }) => {
  return (
    <Card className="border-none shadow-sm bg-[#f1fcf4] rounded-2xl overflow-hidden mb-6">
      <CardContent className="p-6">
        <div className="flex gap-4">
          <div className="shrink-0">
            <div className="w-12 h-12 bg-[#c8e6c9] rounded-full flex items-center justify-center">
              <Star className="w-6 h-6 text-[#2e7d32] fill-current" />
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-[#2e7d32] leading-tight mb-3 hover:underline cursor-pointer">
              {question.title}
            </h3>
            
            {question.isSolved && (
              <div className="mb-3">
                <Badge className="bg-[#4caf50] text-white border-none px-2 py-0.5 rounded-md text-[10px] flex items-center gap-1 w-fit">
                  <CheckCircle2 className="w-3 h-3" />
                  সমাধানকৃত
                </Badge>
              </div>
            )}

            <p className="text-sm text-gray-600 line-clamp-2 mb-4">
              {question.content}
            </p>

            <div className="flex items-center gap-4 text-gray-400 text-xs mb-4">
              <div className="flex items-center gap-1 text-primary">
                <ArrowUp className="w-4 h-4" />
                <span>{question.upvotes}</span>
              </div>
              <div className="flex items-center gap-1 text-red-400">
                <ArrowDown className="w-4 h-4" />
                <span>{question.downvotes}</span>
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

            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10 border-2 border-white shadow-sm">
                <AvatarImage src={question.author.avatar} />
                <AvatarFallback>{question.author.name[0]}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-gray-900">{question.author.name}</span>
                  <Badge className="bg-secondary text-white border-none text-[10px] px-2 py-0 h-4 rounded-md">
                    {question.author.role}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default QuestionCard;
