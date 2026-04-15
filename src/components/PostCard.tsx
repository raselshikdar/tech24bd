import React from "react";
import { Heart, MessageCircle, Eye, Star, ArrowRight } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface PostCardProps {
  post: {
    author: {
      name: string;
      avatar: string;
      role: string;
    };
    title: string;
    content: string;
    image?: string;
    category: string;
    likes: number;
    comments: number;
    views: number;
    time: string;
    isFeatured?: boolean;
    readTime?: string;
  };
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <Card className="border-none shadow-sm overflow-hidden bg-white rounded-2xl mb-6">
      <CardContent className="p-0">
        <div className="relative">
          {post.isFeatured && (
            <div className="absolute top-4 left-4 z-10">
              <Badge className="bg-secondary text-white border-none px-3 py-1 flex items-center gap-1 rounded-md text-xs font-bold">
                <Star className="w-3 h-3 fill-current" />
                ফিচার্ড
              </Badge>
            </div>
          )}
          
          {post.image && (
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
              <img 
                src={post.image} 
                alt={post.title}
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-[10px] flex items-center gap-1">
                <span className="opacity-80">🕒</span> {post.readTime || "6 mins read"}
              </div>
            </div>
          )}
        </div>

        <div className="p-5">
          <div className="mb-3">
            <Badge className="bg-secondary/10 text-secondary hover:bg-secondary/20 border-none px-3 py-1 rounded-md text-xs font-medium">
              {post.category}
            </Badge>
          </div>

          <h3 className="font-bold text-xl leading-tight text-gray-900 mb-3 hover:text-primary cursor-pointer transition-colors">
            {post.title}
          </h3>
          
          <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed mb-4">
            {post.content}
          </p>

          <div className="flex items-center gap-4 text-gray-400 text-xs mb-6">
            <div className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              <span>{post.views}</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="w-4 h-4" />
              <span>{post.likes}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="w-4 h-4" />
              <span>{post.comments}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-50">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="w-10 h-10 border-2 border-white shadow-sm">
                  <AvatarImage src={post.author.avatar} />
                  <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 bg-accent rounded-full p-0.5 border border-white">
                  <Star className="w-2 h-2 text-white fill-current" />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-gray-900">{post.author.name}</span>
                  <Badge className="bg-secondary text-white border-none text-[10px] px-2 py-0 h-4 rounded-md">
                    {post.author.role}
                  </Badge>
                </div>
                <span className="text-[10px] text-gray-400">{post.time}</span>
              </div>
            </div>
            
            <button className="flex items-center gap-1 text-secondary font-bold text-sm hover:gap-2 transition-all">
              পড়ুন <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PostCard;
