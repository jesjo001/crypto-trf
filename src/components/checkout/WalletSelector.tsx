import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface Wallet {
  id: string;
  name: string;
  icon: JSX.Element;
}

interface WalletSelectorProps {
  label: string;
  selectedWallet: Wallet | null;
  onWalletChange: (wallet: Wallet) => void;
  wallets: Wallet[];
  placeholder?: string;
}

export function WalletSelector({
  label,
  selectedWallet,
  onWalletChange,
  wallets,
  placeholder = "Select an option",
}: WalletSelectorProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-primary">{label}</label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button className="w-full flex items-center justify-between px-4 py-3.5 rounded-full border border-border bg-card hover:bg-secondary/50 transition-colors text-left text-sm">
            {selectedWallet ? (
              <div className="flex items-center gap-3">
                <span className="flex-shrink-0">{selectedWallet.icon}</span>
                <span className="font-semibold text-foreground text-sm">
                  {selectedWallet.name}
                </span>
              </div>
            ) : (
              <span className="text-muted-foreground text-sm">{placeholder}</span>
            )}
            <ChevronDown className="h-5 w-5 text-muted-foreground" />
          </button>
        </PopoverTrigger>
        <PopoverContent
          className="w-[var(--radix-popover-trigger-width)] p-2 bg-card border border-border shadow-lg rounded-xl z-50"
          align="start"
        >
          <div className="space-y-1 text-xs">
            {wallets.map((wallet) => (
              <button
                key={wallet.id}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left",
                  selectedWallet?.id === wallet.id
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-secondary"
                )}
                onClick={() => {
                  onWalletChange(wallet);
                  setOpen(false);
                }}
              >
                <span className="flex-shrink-0">{wallet.icon}</span>
                <span className="font-medium">{wallet.name}</span>
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
