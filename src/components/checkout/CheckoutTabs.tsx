import { Button } from "@/components/ui/button";

type TabType = "crypto-to-cash" | "cash-to-crypto" | "crypto-to-fiat-loan";

interface CheckoutTabsProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const tabs = [
  { id: "crypto-to-cash" as const, label: "Crypto to cash" },
  { id: "cash-to-crypto" as const, label: "Cash to crypto" },
  { id: "crypto-to-fiat-loan" as const, label: "Crypto to fiat loan" },
];

export function CheckoutTabs({ activeTab, onTabChange }: CheckoutTabsProps) {
  return (
    <div className="flex items-center gap-1 p-1 bg-secondary rounded-full">
      {tabs.map((tab) => (
        <Button
          key={tab.id}
          variant={activeTab === tab.id ? "pillActive" : "pill"}
          size="pill"
          onClick={() => onTabChange(tab.id)}
          className="transition-all duration-200"
        >
          {tab.label}
        </Button>
      ))}
    </div>
  );
}
