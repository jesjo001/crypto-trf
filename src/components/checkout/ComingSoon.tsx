import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface ComingSoonProps {
  title: string;
}

export function ComingSoon({ title }: ComingSoonProps) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast.success("You're on the list! We'll notify you when it's live.");
    setEmail("");
    setIsSubmitting(false);
  };

  return (
    <div className="text-center py-8 px-2 animate-fade-in">
      <h2 className="text-3xl font-medium text-primary mb-4">Coming Soon!</h2>
      <p className="text-muted-foreground text-sm mb-1">{title} is almost here.</p>
      <p className="text-muted-foreground text-sm mb-8">
        Enter your email and we'll let you know the moment it's live.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6 text-left">
        <div>
          <label className="text-sm font-semibold text-primary mb-2 block">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full px-4 py-3.5 mb-8 rounded-full border border-border bg-card text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        <Button
          type="submit"
          variant="checkout"
          size="checkout"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Subscribing..." : "Update me"}
        </Button>
      </form>
    </div>
  );
}
