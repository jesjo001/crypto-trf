import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronDown } from "lucide-react";
import NgnIcon from "@/assets/ngn.svg?react";

interface Country {
  id: string;
  code: string;
  name: string;
}

const countries: Country[] = [
  { id: "ng", code: "+234", name: "Nigeria" },
  { id: "us", code: "+1", name: "United States" },
  { id: "uk", code: "+44", name: "United Kingdom" },
  { id: "gh", code: "+233", name: "Ghana" },
];

interface RecipientEmailFormProps {
  onBack: () => void;
  onNext: (data: { email: string; phone: string; countryCode: string }) => void;
}

export function RecipientEmailForm({ onBack, onNext }: RecipientEmailFormProps) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[0]);
  const [isCountryOpen, setIsCountryOpen] = useState(false);

  const isValid = email.includes("@") && phone.length >= 10;

  const formatPhoneDisplay = (value: string) => {
    const digits = value.replace(/\D/g, "");
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 3)} - ${digits.slice(3)}`;
    return `${digits.slice(0, 3)} - ${digits.slice(3, 6)} - ${digits.slice(6, 11)}`;
  };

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
          {/* Email Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-primary">Recipient email</label>
            <input
              type="email"
              placeholder="Enter recipient email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3.5 bg-background border border-border rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {/* Phone Number Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-primary">Recipient phone number</label>
            <div className="flex border border-border rounded-full overflow-hidden bg-background">
              {/* Country Code Selector */}
              <div className="relative">
                <button
                  onClick={() => setIsCountryOpen(!isCountryOpen)}
                  className="flex items-center gap-1.5 px-4 py-3.5 border-r border-border hover:bg-muted transition-colors"
                >
                  <span className="text-sm text-foreground">{selectedCountry.code}</span>
                  <div className="w-4 h-4">
                    <NgnIcon />
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </button>

                {isCountryOpen && (
                  <div className="absolute top-full left-0 mt-2 bg-card border border-border rounded-xl shadow-lg z-50 min-w-[150px]">
                    {countries.map((country) => (
                      <button
                        key={country.id}
                        onClick={() => {
                          setSelectedCountry(country);
                          setIsCountryOpen(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-sm hover:bg-muted transition-colors ${
                          selectedCountry.id === country.id ? "bg-primary text-primary-foreground" : "text-foreground"
                        }`}
                      >
                        {country.code} {country.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Phone Input */}
              <input
                type="text"
                placeholder="000 - 000 - 00000"
                value={formatPhoneDisplay(phone)}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 11))}
                className="flex-1 px-4 py-3.5 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Next Button */}
        <div className="pt-32">
          <Button
            variant="checkout"
            size="checkout"
            onClick={() => isValid && onNext({ email, phone, countryCode: selectedCountry.code })}
            disabled={!isValid}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
