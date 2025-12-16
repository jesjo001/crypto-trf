import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckoutTabs } from "./CheckoutTabs";
import { CurrencyInput } from "./CurrencyInput";
import { WalletSelector } from "./WalletSelector";
import { ComingSoon } from "./ComingSoon";
import { TransactionSuccess } from "./TransactionSuccess";
import { RecipientBankForm } from "./RecipientBankForm";
import { RecipientEmailForm } from "./RecipientEmailForm";
import { SendCryptoPage } from "./SendCryptoPage";
import EthIcons from '@/assets/eth.svg?react';
import NgNIcon from '@/assets/ngn.svg?react';
import UsdTBnbIcons from '@/assets/usdt-bnb.svg?react';
import UsdTCeloIcons from '@/assets/usdt-celo.svg?react';
import UsdTTonIcons from '@/assets/usdt-ton.svg?react';
import WalletConnectIcons from '@/assets/walletconnect.svg?react';
import WalletsIcons from '@/assets/Wallet.svg?react';
import MetamaskIcons from '@/assets/metamask.svg?react';
import RainbowIcons from '@/assets/rainbow.svg?react';

// Currency icons
const EthIcon = () => (
  <div className="w-6 h-6 rounded-full flex items-center justify-center">
    <span className="text-white text-xs font-bold"><EthIcons /></span>
  </div>
);

const NgnIcon = () => (
  <div className="w-6 h-6 rounded-full flex items-center justify-center gap-0.5">
    <NgNIcon />
  </div>
);

const UsdtCeloIcon = () => (
  <div className="w-6 h-6 rounded-full bg-[#50AF95] flex items-center justify-center">
    <span className="text-white text-xs font-bold"><UsdTCeloIcons /></span>
  </div>
);

const UsdtTonIcon = () => (
  <div className="w-6 h-6 rounded-full bg-[#0098EA] flex items-center justify-center">
    <span className="text-white text-xs font-bold"><UsdTTonIcons /></span>
  </div>
);

const UsdtBnbIcon = () => (
  <div className="w-6 h-6 rounded-full bg-[#F3BA2F] flex items-center justify-center">
    <span className="text-white text-xs font-bold"><UsdTBnbIcons /></span>
  </div>
);

// Wallet icons
const MetamaskIcon = () => (
  <div className="w-6 h-6 rounded-lg flex items-center justify-center">
    <span className="text-white text-xs"><MetamaskIcons /></span>
  </div>
);

const RainbowIcon = () => (
  <div className="w-6 h-6 rounded-lg bg-gradient-to-r from-[#FF6B6B] via-[#4ECDC4] to-[#45B7D1] flex items-center justify-center">
    <span className="text-white text-xs"><RainbowIcons /></span>
  </div>
);

const WalletConnectIcon = () => (
  <div className="w-6 h-6 rounded-lg bg-[#3B99FC] flex items-center justify-center">
    <span className="text-white text-xs font-bold"><WalletConnectIcons /></span>
  </div>
);

const OtherWalletIcon = () => (
  <div className="w-6 h-6 rounded-lg bg-primary flex items-center justify-center">
    <span className="text-primary-foreground text-xs"><WalletsIcons /></span>
  </div>
);

const payCurrencies = [
  { id: "eth", symbol: "ETH", name: "Ethereum", icon: <EthIcon /> },
  { id: "usdt-celo", symbol: "USDT", name: "USDT - CELO", icon: <UsdtCeloIcon /> },
  { id: "usdt-ton", symbol: "USDT", name: "USDT - TON", icon: <UsdtTonIcon /> },
  { id: "usdt-bnb", symbol: "USDT", name: "USDT - BNB", icon: <UsdtBnbIcon /> },
];

const receiveCurrencies = [
  { id: "ngn", symbol: "NGN", name: "Nigerian Naira", icon: <NgnIcon /> },
];

const wallets = [
  { id: "metamask", name: "Metamask", icon: <MetamaskIcon /> },
  { id: "rainbow", name: "Rainbow", icon: <RainbowIcon /> },
  { id: "walletconnect", name: "WalletConnect", icon: <WalletConnectIcon /> },
  { id: "other", name: "Other Crypto Wallets (Binance, Coinbase, Bybit etc)", icon: <OtherWalletIcon /> },
];

type TabType = "crypto-to-cash" | "cash-to-crypto" | "crypto-to-fiat-loan";
type Step = "main" | "recipient-bank" | "recipient-email" | "send-crypto" | "success";

export function CheckoutWidget() {
  const [activeTab, setActiveTab] = useState<TabType>("crypto-to-cash");
  const [currentStep, setCurrentStep] = useState<Step>("main");
  const [payAmount, setPayAmount] = useState("1.00");
  const [receiveAmount, setReceiveAmount] = useState("1.00");
  const [selectedPayCurrency, setSelectedPayCurrency] = useState(payCurrencies[0]);
  const [selectedReceiveCurrency, setSelectedReceiveCurrency] = useState(receiveCurrencies[0]);
  const [payFromWallet, setPayFromWallet] = useState<typeof wallets[0] | null>(null);
  const [payToWallet, setPayToWallet] = useState<typeof wallets[0] | null>(null);

  const handleConvert = () => {
    // Determine which recipient form to show based on payTo selection
    if (payToWallet?.id === "metamask" || payToWallet?.id === "rainbow") {
      setCurrentStep("recipient-bank");
    } else {
      setCurrentStep("recipient-email");
    }
  };

  const handleRecipientNext = () => {
    setCurrentStep("send-crypto");
  };

  const handleSendConfirm = () => {
    setCurrentStep("success");
  };

  const handleBackToHome = () => {
    setCurrentStep("main");
    setPayAmount("1.00");
    setReceiveAmount("1.00");
    setPayFromWallet(null);
    setPayToWallet(null);
  };

  const handleBack = () => {
    if (currentStep === "recipient-bank" || currentStep === "recipient-email") {
      setCurrentStep("main");
    } else if (currentStep === "send-crypto") {
      if (payToWallet?.id === "metamask" || payToWallet?.id === "rainbow") {
        setCurrentStep("recipient-bank");
      } else {
        setCurrentStep("recipient-email");
      }
    }
  };

  // Render based on current step
  if (currentStep === "success") {
    return <TransactionSuccess onBackToHome={handleBackToHome} />;
  }

  if (currentStep === "recipient-bank") {
    return <RecipientBankForm onBack={handleBack} onNext={handleRecipientNext} />;
  }

  if (currentStep === "recipient-email") {
    return <RecipientEmailForm onBack={handleBack} onNext={handleRecipientNext} />;
  }

  if (currentStep === "send-crypto") {
    return (
      <SendCryptoPage
        amount={payAmount}
        currency={selectedPayCurrency.symbol}
        network={selectedPayCurrency.name.includes("CELO") ? "CELO" : selectedPayCurrency.symbol}
        wallet={payFromWallet?.name || "Other"}
        onBack={handleBack}
        onConfirm={handleSendConfirm}
      />
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="bg-card rounded-3xl widget-shadow p-6 px-8 animate-fade-in">
        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <CheckoutTabs activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Content based on tab */}
        {activeTab === "crypto-to-cash" ? (
          <div className="space-y-4">
            {/* Pay Input */}
            <CurrencyInput
              label="You pay"
              value={payAmount}
              onValueChange={setPayAmount}
              selectedCurrency={selectedPayCurrency}
              onCurrencyChange={setSelectedPayCurrency}
              currencies={payCurrencies}
            />

            {/* Receive Input */}
            <CurrencyInput
              label="You receive"
              value={receiveAmount}
              onValueChange={setReceiveAmount}
              selectedCurrency={selectedReceiveCurrency}
              onCurrencyChange={setSelectedReceiveCurrency}
              currencies={receiveCurrencies}
            />

            {/* Wallet Selectors */}
            <div className="space-y-4 pt-2">
              <WalletSelector
                label="Pay from"
                selectedWallet={payFromWallet}
                onWalletChange={setPayFromWallet}
                wallets={wallets}
              />

              <WalletSelector
                label="Pay to"
                selectedWallet={payToWallet}
                onWalletChange={setPayToWallet}
                wallets={wallets}
              />
            </div>

            {/* Convert Button */}
            <div className="pt-4">
              <Button
                variant="checkout"
                size="checkout"
                onClick={handleConvert}
                disabled={!payFromWallet || !payToWallet}
              >
                Convert now
              </Button>
            </div>
          </div>
        ) : (
          <ComingSoon
            title={activeTab === "cash-to-crypto" ? "Cash to Crypto" : "Crypto to Fiat Loan"}
          />
        )}
      </div>
    </div>
  );
}