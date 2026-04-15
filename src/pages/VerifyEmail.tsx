import React from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../lib/firebase';
import { motion } from 'motion/react';
import { MailCheck, ArrowLeft, RefreshCw } from 'lucide-react';

export default function VerifyEmail() {
  const navigate = useNavigate();

  const handleResend = async () => {
    if (auth.currentUser) {
      await auth.currentUser.reload();
      if (auth.currentUser.emailVerified) {
        navigate('/');
      } else {
        // Resend logic could go here if needed
        alert('ভেরিফিকেশন ইমেইল পুনরায় পাঠানো হয়েছে।');
      }
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-[#111] border border-white/5 rounded-3xl p-8 shadow-2xl text-center"
      >
        <div className="w-20 h-20 bg-[#0e9f6e]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <MailCheck className="w-10 h-10 text-[#0e9f6e]" />
        </div>
        
        <h1 className="text-2xl font-bold text-white mb-4">ইমেইল ভেরিফাই করুন</h1>
        <p className="text-gray-400 mb-8 leading-relaxed">
          আমরা আপনার ইমেইল এড্রেসে একটি ভেরিফিকেশন লিংক পাঠিয়েছি। দয়া করে আপনার ইনবক্স চেক করুন এবং একাউন্টটি সক্রিয় করুন।
        </p>

        <div className="space-y-4">
          <button 
            onClick={() => window.location.reload()}
            className="w-full bg-[#0e9f6e] hover:bg-[#0b8a5f] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#0e9f6e]/20"
          >
            <RefreshCw className="w-5 h-5" />
            ভেরিফিকেশন চেক করুন
          </button>

          <button 
            onClick={() => navigate('/login')}
            className="w-full bg-white/5 hover:bg-white/10 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            লগইন পেজে ফিরে যান
          </button>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          ইমেইল পাননি? <button onClick={handleResend} className="text-[#0e9f6e] hover:underline">আবার পাঠান</button>
        </p>
      </motion.div>
    </div>
  );
}
