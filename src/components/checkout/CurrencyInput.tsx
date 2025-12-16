import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface Currency {
  id: string;
  symbol: string;
  name: string;
  icon: JSX.Element;
}

interface CurrencyInputProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  selectedCurrency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  currencies: Currency[];
  className?: string;
}

export function CurrencyInput({
  label,
  value,
  onValueChange,
  selectedCurrency,
  onCurrencyChange,
  currencies,
  className,
}: CurrencyInputProps) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCurrencies = currencies.filter(
    (currency) =>
      currency.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      currency.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={cn("rounded-2xl border border-border bg-card p-4", className)}>
      <label className="text-sm text-muted-foreground font-semibold">
        {label}
      </label>
      <div className="flex items-center justify-between mt-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          className="text-3xl font-semibold bg-transparent border-none outline-none w-full text-foreground placeholder:text-muted-foreground"
          placeholder="0.00"
        />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button className="flex items-center gap-2 px-3 py-2 rounded-full border border-border bg-card hover:bg-secondary transition-colors min-w-fit">
              <span className="flex-shrink-0">{selectedCurrency.icon}</span>
              <span className="font-medium text-foreground">
                {selectedCurrency.symbol}
              </span>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
          </PopoverTrigger>
          <PopoverContent
            className="w-64 p-2 bg-card border border-border shadow-lg rounded-xl z-50"
            align="end"
          >
            <div className="relative mb-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-border bg-secondary text-sm outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="max-h-48 overflow-y-auto space-y-1">
              {filteredCurrencies.map((currency) => (
                <button
                  key={currency.id}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-left",
                    selectedCurrency.id === currency.id
                      ? "bg-warning/20"
                      : "hover:bg-secondary"
                  )}
                  onClick={() => {
                    onCurrencyChange(currency);
                    setOpen(false);
                    setSearchQuery("");
                  }}
                >
                  <span className="flex-shrink-0">{currency.icon}</span>
                  <span className="font-medium text-foreground">
                    {currency.name}
                  </span>
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
