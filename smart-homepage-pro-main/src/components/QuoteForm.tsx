import { useState, FormEvent } from "react";
import { toast } from "sonner";
import { buildWhatsAppLink } from "@/lib/contact";

export const QuoteForm = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [requirement, setRequirement] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !requirement.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    const text = `New Quote Request%0A%0AName: ${name}%0APhone: ${phone}%0ARequirement: ${requirement}`
      .replace(/%0A/g, "\n");
    window.open(buildWhatsAppLink(text), "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp to send your request");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-secondary/60 p-5 sm:p-7 shadow-sm"
    >
      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Smith"
            className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="98978xxxxx"
            className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">Requirement</label>
          <textarea
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            placeholder="5 tons of Jindal TMX"
            rows={3}
            className="w-full resize-none rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-md bg-foreground px-4 py-3 text-sm font-semibold text-background transition hover:opacity-90"
        >
          Submit
        </button>
      </div>
    </form>
  );
};
