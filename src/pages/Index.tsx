import { CheckoutWidget } from "@/components/checkout/CheckoutWidget";

const Index = () => {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4 sm:p-6">
      <div className="w-full">
        <CheckoutWidget />
      </div>
    </main>
  );
};

export default Index;
