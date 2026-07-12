import { useId, useMemo, useState, type FormEvent } from "react";
import { format } from "date-fns";
import {
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  Mail,
  MessageSquareText,
  Phone,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { BUSINESS, SERVICE_CHOICES, TIME_OPTIONS } from "@/lib/business-data";

interface Props {
  service?: string;
  title?: string;
  submitLabel?: string;
}

export function LeadForm({
  service,
  title = "Request a quote",
  submitLabel = "Send request",
}: Props) {
  const projectDetailsId = useId();
  const consentId = useId();
  const initialService = service ?? "";
  const [selectedService, setSelectedService] = useState(initialService);
  const [customService, setCustomService] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [date, setDate] = useState<Date | undefined>();
  const [dateOpen, setDateOpen] = useState(false);
  const [timeOpen, setTimeOpen] = useState(false);
  const [time, setTime] = useState("");

  const today = useMemo(() => {
    const value = new Date();
    value.setHours(0, 0, 0, 0);
    return value;
  }, []);

  const needsCustomService = selectedService === "Something else";
  const canSubmit =
    selectedService.trim().length > 0 &&
    (!needsCustomService || customService.trim().length > 0) &&
    name.trim().length > 0 &&
    phone.trim().length > 0 &&
    consent;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;
    const requestedService = needsCustomService ? customService : selectedService;
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "Not provided"}`,
      `Service: ${requestedService}`,
      `Preferred schedule: ${date ? format(date, "MMM d, yyyy") : "Flexible"}${time ? ` at ${time}` : ""}`,
      "",
      message || "No additional project details provided.",
    ].join("\n");
    window.location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(`Service request from ${name}`)}&body=${encodeURIComponent(body)}`;
    toast.info("Opening your email app", {
      description: "Review the prepared request, then send it to Newgen Engineering.",
    });
  }

  return (
    <form
      id="book"
      onSubmit={onSubmit}
      className="scroll-mt-36 rounded-lg border border-zinc-950/8 bg-white p-5 shadow-sm md:p-8"
    >
      <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
        Tell us what you need. A Newgen engineer will review the details and follow up with the
        practical next step.
      </p>

      <div className="mt-7">
        <div className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
          Service needed
        </div>
        <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Service needed">
          {SERVICE_CHOICES.map((option) => {
            const Icon = option.icon;
            const selected = selectedService === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setSelectedService(option.value)}
                className={`min-h-24 rounded-lg border p-4 text-left transition ${
                  selected
                    ? "border-brand bg-brand/8 shadow-sm"
                    : "border-zinc-950/8 bg-zinc-50 hover:border-brand/30 hover:bg-white"
                }`}
              >
                <span className="flex items-start gap-3">
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-full ${
                      selected ? "bg-brand text-white" : "bg-white text-brand"
                    }`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-zinc-950">{option.label}</span>
                    <span className="mt-1 block text-sm leading-snug text-zinc-500">
                      {option.hint}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {needsCustomService && (
        <div className="mt-4">
          <Field
            label="What do you need?"
            value={customService}
            onChange={setCustomService}
            icon={MessageSquareText}
            required
          />
        </div>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field label="Name" value={name} onChange={setName} icon={User} required />
        <Field label="Phone" value={phone} onChange={setPhone} icon={Phone} type="tel" required />
      </div>
      <div className="mt-4">
        <Field label="Email" value={email} onChange={setEmail} icon={Mail} type="email" />
      </div>

      <div className="mt-4">
        <label
          htmlFor={projectDetailsId}
          className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-zinc-500"
        >
          Project details{" "}
          <span className="font-medium normal-case tracking-normal text-zinc-400">(optional)</span>
        </label>
        <div className="relative">
          <MessageSquareText className="pointer-events-none absolute left-3 top-3.5 size-4 text-zinc-400" />
          <textarea
            id={projectDetailsId}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={4}
            className="w-full rounded-lg border border-zinc-950/10 bg-zinc-50 px-10 py-3 text-sm outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10"
            placeholder="Share your location, timeline, system size, or what is not working."
          />
        </div>
      </div>

      <div className="mt-5 rounded-lg bg-brand/6 p-4">
        <div className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-brand">
          Preferred date & time
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Popover open={dateOpen} onOpenChange={setDateOpen}>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="flex min-h-12 w-full items-center justify-between rounded-lg border border-zinc-950/10 bg-white px-4 text-left text-sm font-semibold text-zinc-800"
              >
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="size-4 text-brand" />
                  {date ? format(date, "MMM d, yyyy") : "Choose date"}
                </span>
                <ChevronDown className="size-4 text-zinc-400" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                disabled={{ before: today }}
                onSelect={(value) => {
                  setDate(value);
                  setDateOpen(false);
                }}
              />
            </PopoverContent>
          </Popover>

          <Popover open={timeOpen} onOpenChange={setTimeOpen}>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="flex min-h-12 w-full items-center justify-between rounded-lg border border-zinc-950/10 bg-white px-4 text-left text-sm font-semibold text-zinc-800"
              >
                <span className="inline-flex items-center gap-2">
                  <Clock className="size-4 text-brand" />
                  {time || "Choose time"}
                </span>
                <ChevronDown className="size-4 text-zinc-400" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-2" align="start">
              <div className="grid gap-1">
                {TIME_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setTime(option);
                      setTimeOpen(false);
                    }}
                    className={`flex min-h-10 items-center gap-2 rounded-xl px-3 text-left text-sm font-semibold ${
                      time === option ? "bg-brand text-white" : "hover:bg-zinc-100"
                    }`}
                  >
                    <Check className={`size-4 ${time === option ? "opacity-100" : "opacity-0"}`} />
                    {option}
                  </button>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-zinc-600">
        <Checkbox
          id={consentId}
          checked={consent}
          onCheckedChange={(value) => setConsent(value === true)}
          className="mt-1"
        />
        <label htmlFor={consentId}>
          I agree to be contacted by Newgen Engineering Services about this request.
        </label>
      </div>

      <button
        type="submit"
        disabled={!canSubmit}
        className="mt-6 min-h-12 w-full rounded-full bg-accent-warm px-6 text-sm font-semibold text-navy transition hover:bg-brand hover:text-white disabled:cursor-not-allowed disabled:bg-zinc-300"
      >
        {submitLabel}
      </button>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  icon: Icon,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  icon: typeof User;
  type?: string;
  required?: boolean;
}) {
  const id = useId();
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-zinc-500"
      >
        {label}
        {required && <span className="ml-1 text-accent-warm">*</span>}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
        <input
          id={id}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required={required}
          className="min-h-12 w-full rounded-lg border border-zinc-950/10 bg-zinc-50 px-10 text-sm outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10"
        />
      </div>
    </div>
  );
}
