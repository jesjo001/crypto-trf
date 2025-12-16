import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Copy, Info, Check } from "lucide-react";
import { toast } from "sonner";

interface SendCryptoPageProps {
  amount: string;
  currency: string;
  network: string;
  wallet: string;
  onBack: () => void;
  onConfirm: () => void;
}

export function SendCryptoPage({
  amount,
  currency,
  network,
  wallet,
  onBack,
  onConfirm,
}: SendCryptoPageProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const walletAddress = "4LiV4YjbxsL6739MKghUd";

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    toast.success(`${label} copied to clipboard`);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="bg-card rounded-3xl widget-shadow p-6 px-8 animate-fade-in">
        {/* Header */}
        <div className="flex items-center mb-6">
          <button
            onClick={onBack}
            className="p-1 hover:bg-muted rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h2 className="flex-1 text-center text-lg font-semibold text-foreground pr-6">
            Send {currency} to the address below
          </h2>
        </div>

        {/* Wallet Address */}
        <div className="flex justify-center mb-6">
          <button
            onClick={() => handleCopy(walletAddress, "Address")}
            className="flex items-center gap-2 px-5 py-2.5 bg-green-100 rounded-full hover:bg-muted/80 transition-colors"
          >
            <span className="text-sm font-medium text-foreground">{walletAddress}</span>
            {copied === "Address" ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <Copy className="w-4 h-4 text-muted-foreground" />
            )}
          </button>
        </div>

        {/* Transaction Details */}
        <div className="border border-border bg-muted rounded-2xl p-4 mb-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Amount to send</span>
              <button
                onClick={() => handleCopy(`${amount} ${currency}`, "Amount")}
                className="flex items-center gap-2 text-primary font-medium hover:opacity-80 transition-opacity"
              >
                <span>{amount} {currency}</span>
                {copied === "Amount" ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Network</span>
              <span className="text-sm font-medium text-foreground">{network}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Wallet</span>
              <span className="text-sm font-medium text-foreground">{wallet}</span>
            </div>
          </div>
        </div>

        {/* Warning Box */}
        <div className="flex gap-3 p-4  border-accent rounded-xl mb-8">
          <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
          <p className="text-sm ">
            Only send {"{"}USDT{"}"} to this address. Ensure the sender is on the {"{"}CELO{"}"} network otherwise you might lose your deposit
          </p>
        </div>

        {/* Confirm Button */}
        <Button variant="checkout" size="checkout" onClick={onConfirm}>
          I have sent it
        </Button>
      </div>
    </div>
  );
}
