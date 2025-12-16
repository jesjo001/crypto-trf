import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import NCBlackTransIcons from '@/assets/NC BlackTrans BG.svg?react';

interface TransactionSuccessProps {
  onBackToHome: () => void;
}

export function TransactionSuccess({ onBackToHome }: TransactionSuccessProps) {
  const [copied, setCopied] = useState(false);
  const transactionId = "NC123456789";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(transactionId);
      setCopied(true);
      toast.success("Transaction ID copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-card rounded-3xl widget-shadow p-8 text-center animate-fade-in">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-14">
          <span className="text-xl font-bold text-primary tracking-tight">
            <NCBlackTransIcons />
          </span>
        </div>

        {/* Success Icon */}
        <div className="flex justify-center my-10 ">
          <div className="w-16 h-16 rounded-full bg-success flex items-center justify-center animate-scale-in">
            <Check className="w-8 h-8 text-success-foreground stroke-[3]" />
          </div>
        </div>

        {/* Message */}
        <h2 className="text-lg font-bold text-foreground mb-1">
          Your transaction is processing.
        </h2>
        <p className="text-muted-foreground mb-8">
          The recipient will receive it shortly.
        </p>

        {/* Transaction ID */}
        <div className="flex items-center justify-between px-4 py-3 bg-secondary rounded-sm mb-8">
          <span className="text-sm text-muted-foreground">Transaction ID</span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 text-primary font-medium hover:opacity-80 transition-opacity"
          >
            <span>{transactionId}</span>
            {copied ? (
              <Check className="w-4 h-4 text-success" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Back to Home */}
        <button
          onClick={onBackToHome}
          className="text-primary font-semibold hover:opacity-80 transition-opacity"
        >
          Go back to home
        </button>
      </div>
    </div>
  );
}
