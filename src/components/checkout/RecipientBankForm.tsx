import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronDown } from "lucide-react";

interface Bank {
  id: string;
  name: string;
}

const banks: Bank[] = [
  { id: "access", name: "Access Bank" },
  { id: "gtb", name: "GTBank" },
  { id: "first", name: "First Bank" },
  { id: "uba", name: "UBA" },
  { id: "zenith", name: "Zenith Bank" },
];

interface RecipientBankFormProps {
  onBack: () => void;
  onNext: (data: { bank: Bank; accountNumber: string; accountName: string }) => void;
}

export function RecipientBankForm({ onBack, onNext }: RecipientBankFormProps) {
  const [selectedBank, setSelectedBank] = useState<Bank | null>(null);
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  // Mock account name lookup
  const handleAccountNumberChange = (value: string) => {
    setAccountNumber(value);
    if (value.length === 10) {
      // Mock API response
      setAccountName("ODUTUGA GBEKE");
    } else {
      setAccountName("");
    }
  };

  const isValid = selectedBank && accountNumber.length === 10 && accountName;

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="bg-card rounded-3xl widget-shadow p-6 px-8 animate-fade-in">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="p-1 hover:bg-muted rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h2 className="flex-1 text-center text-lg font-semibold text-foreground pr-6">
            Recipient details
          </h2>
        </div>

        <div className="space-y-6">
          {/* Bank Selector */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-primary">Bank</label>
            <div className="relative">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between px-4 py-3.5 bg-background border border-border rounded-full text-left hover:border-primary/50 transition-colors"
              >
                <span className={selectedBank ? "text-foreground" : "text-muted-foreground"}>
                  {selectedBank?.name || "Select an option"}
                </span>
                <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>

              {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-2xl shadow-lg z-50 overflow-hidden">
                  {banks.map((bank) => (
                    <button
                      key={bank.id}
                      onClick={() => {
                        setSelectedBank(bank);
                        setIsOpen(false);
                      }}
                      className={`w-full px-4 py-3 text-left hover:bg-muted transition-colors ${
                        selectedBank?.id === bank.id ? "bg-primary text-primary-foreground" : "text-foreground"
                      }`}
                    >
                      {bank.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Account Number Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-primary">Account number</label>
            <input
              type="text"
              placeholder="Enter your account number"
              value={accountNumber}
              onChange={(e) => handleAccountNumberChange(e.target.value.replace(/\D/g, "").slice(0, 10))}
              className="w-full px-4 py-3.5 bg-background border border-border rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {/* Account Name Display */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-primary">Account number</label>
            <div className="w-full px-4 py-3.5 bg-muted rounded-full text-foreground">
              {accountName || "—"}
            </div>
          </div>
        </div>

        {/* Next Button */}
        <div className="pt-12">
          <Button
            variant="checkout"
            size="checkout"
            onClick={() => isValid && onNext({ bank: selectedBank!, accountNumber, accountName })}
            disabled={!isValid}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
