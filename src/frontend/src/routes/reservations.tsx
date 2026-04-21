import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  Search,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { ReservationRequest } from "../backend";
import { useMakeReservation, useReservation } from "../hooks/useReservation";

// ─── Constants ────────────────────────────────────────────────────────────────

const TIME_SLOTS = [
  { value: "12:00", label: "12:00 PM" },
  { value: "12:30", label: "12:30 PM" },
  { value: "13:00", label: "1:00 PM" },
  { value: "13:30", label: "1:30 PM" },
  { value: "14:00", label: "2:00 PM" },
  { value: "14:30", label: "2:30 PM" },
  { value: "19:00", label: "7:00 PM" },
  { value: "19:30", label: "7:30 PM" },
  { value: "20:00", label: "8:00 PM" },
  { value: "20:30", label: "8:30 PM" },
  { value: "21:00", label: "9:00 PM" },
  { value: "21:30", label: "9:30 PM" },
  { value: "22:00", label: "10:00 PM" },
];

const PARTY_SIZES = Array.from({ length: 12 }, (_, i) => i + 1);

// Formats "2026-04-21" → "Tuesday, 21 April 2026"
function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const d = new Date(`${dateStr}T12:00:00`);
  return d.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Convert bigint partySize to number safely
function toNum(v: bigint | number): number {
  return typeof v === "bigint" ? Number(v) : v;
}

// Returns today's date in YYYY-MM-DD in local time
function todayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// ─── Luxury Input Wrapper ─────────────────────────────────────────────────────

function LuxuryField({
  label,
  required,
  error,
  children,
  ocid,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  ocid?: string;
}) {
  return (
    <div className="space-y-1.5" data-ocid={ocid}>
      <Label className="font-body text-xs tracking-[0.12em] text-muted-foreground uppercase">
        {label}
        {required && <span className="text-accent ml-0.5">*</span>}
      </Label>
      {children}
      {error && <p className="text-xs text-destructive font-body">{error}</p>}
    </div>
  );
}

// ─── Reservation Lookup ────────────────────────────────────────────────────────

function ReservationLookup() {
  const [searchCode, setSearchCode] = useState("");
  const [activeCode, setActiveCode] = useState<string | null>(null);
  const {
    data: reservation,
    isLoading,
    isFetched,
  } = useReservation(activeCode);

  const handleSearch = () => {
    const trimmed = searchCode.trim().toUpperCase();
    if (trimmed) setActiveCode(trimmed);
  };

  return (
    <motion.div
      className="card-elevated space-y-5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      data-ocid="reservations.lookup_section"
    >
      <div>
        <h3 className="font-display text-xl text-foreground">
          Check Your Reservation
        </h3>
        <div className="h-px w-8 bg-accent mt-2 opacity-60" />
      </div>

      <div className="flex gap-2">
        <Input
          placeholder="e.g. ABCD1234"
          value={searchCode}
          onChange={(e) => setSearchCode(e.target.value.toUpperCase())}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="font-mono tracking-[0.18em] text-sm luxury-input"
          data-ocid="reservations.lookup_input"
        />
        <button
          type="button"
          onClick={handleSearch}
          disabled={!searchCode.trim() || isLoading}
          className="button-luxury px-3.5 py-2 rounded-md shrink-0 disabled:opacity-50"
          data-ocid="reservations.lookup_button"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>

      {isLoading && activeCode && (
        <div
          className="space-y-2"
          data-ocid="reservations.lookup_loading_state"
        >
          <Skeleton className="h-4 w-3/4 bg-muted" />
          <Skeleton className="h-4 w-1/2 bg-muted" />
        </div>
      )}

      {!isLoading && isFetched && activeCode && reservation && (
        <motion.div
          className="bg-accent/10 border border-accent/30 rounded-lg p-4 space-y-3"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          data-ocid="reservations.lookup_success_state"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
            <span className="font-body text-sm font-semibold text-accent tracking-wide">
              Reservation Found
            </span>
          </div>
          <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm font-body">
            <div>
              <span className="text-muted-foreground text-xs block mb-0.5">
                Guest
              </span>
              <span className="text-foreground font-medium">
                {reservation.guestName}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground text-xs block mb-0.5">
                Guests
              </span>
              <span className="text-foreground font-medium">
                {toNum(reservation.partySize)}{" "}
                {toNum(reservation.partySize) === 1 ? "person" : "people"}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground text-xs block mb-0.5">
                Date
              </span>
              <span className="text-foreground font-medium">
                {formatDate(reservation.reservationDate)}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground text-xs block mb-0.5">
                Time
              </span>
              <span className="text-foreground font-medium">
                {TIME_SLOTS.find((s) => s.value === reservation.reservationTime)
                  ?.label ?? reservation.reservationTime}
              </span>
            </div>
          </div>
          <div className="pt-1 border-t border-accent/20">
            <span className="text-xs text-muted-foreground font-body">
              Status:{" "}
            </span>
            <span className="text-xs font-semibold text-accent font-body capitalize">
              {reservation.status}
            </span>
          </div>
        </motion.div>
      )}

      {!isLoading && isFetched && activeCode && !reservation && (
        <p
          className="text-sm text-muted-foreground font-body italic"
          data-ocid="reservations.lookup_error_state"
        >
          No reservation found for this code. Please check and try again.
        </p>
      )}
    </motion.div>
  );
}

// ─── Confirmation Card ────────────────────────────────────────────────────────

interface ConfirmedState {
  code: string;
  name: string;
  date: string;
  time: string;
  partySize: number;
}

function ConfirmationCard({
  data,
  onReset,
}: {
  data: ConfirmedState;
  onReset: () => void;
}) {
  const timeLabel =
    TIME_SLOTS.find((s) => s.value === data.time)?.label ?? data.time;

  return (
    <motion.div
      className="card-elevated p-10 space-y-8 text-center"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      data-ocid="reservations.success_state"
    >
      <motion.div
        className="w-20 h-20 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center mx-auto"
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          duration: 0.5,
          delay: 0.15,
          type: "spring",
          stiffness: 180,
        }}
      >
        <CheckCircle2 className="h-9 w-9 text-accent" />
      </motion.div>

      <div className="space-y-2">
        <h3 className="font-display text-4xl text-foreground">
          Table Reserved
        </h3>
        <p className="text-muted-foreground font-body">
          We look forward to welcoming you,{" "}
          <span className="text-foreground font-semibold">{data.name}</span>.
        </p>
      </div>

      {/* Confirmation code */}
      <div className="bg-accent/10 border border-accent/30 rounded-xl p-6 space-y-2">
        <p className="text-xs font-body tracking-[0.25em] text-muted-foreground uppercase">
          Confirmation Code
        </p>
        <p className="font-mono text-4xl font-bold text-accent tracking-[0.3em]">
          {data.code}
        </p>
        <p className="text-xs text-muted-foreground font-body">
          Save this code — use it below to look up your reservation.
        </p>
      </div>

      {/* Booking details */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="space-y-1.5">
          <CalendarDays className="h-4 w-4 text-accent mx-auto" />
          <p className="text-xs text-muted-foreground font-body tracking-wide uppercase">
            Date
          </p>
          <p className="text-sm font-body font-medium text-foreground">
            {formatDate(data.date)}
          </p>
        </div>
        <div className="space-y-1.5">
          <Clock className="h-4 w-4 text-accent mx-auto" />
          <p className="text-xs text-muted-foreground font-body tracking-wide uppercase">
            Time
          </p>
          <p className="text-sm font-body font-medium text-foreground">
            {timeLabel}
          </p>
        </div>
        <div className="space-y-1.5">
          <Users className="h-4 w-4 text-accent mx-auto" />
          <p className="text-xs text-muted-foreground font-body tracking-wide uppercase">
            Guests
          </p>
          <p className="text-sm font-body font-medium text-foreground">
            {data.partySize} {data.partySize === 1 ? "person" : "people"}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="button-luxury px-10 py-3.5 rounded-lg text-sm font-semibold"
        data-ocid="reservations.make_another_button"
      >
        Book Another Table
      </button>
    </motion.div>
  );
}

// ─── Reservation Form ─────────────────────────────────────────────────────────

function ReservationForm() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<{
    guestName: string;
    email: string;
    phone: string;
    reservationDate: string;
    specialRequests: string;
  }>();

  const [partySize, setPartySize] = useState<string>("2");
  const [timeSlot, setTimeSlot] = useState<string>("");
  const [timeError, setTimeError] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedState | null>(null);
  const mutation = useMakeReservation();

  const selectedDate = watch("reservationDate");

  // Validate selected date isn't a Monday (day 1 in JS)
  const isMonday = (dateStr: string) => {
    if (!dateStr) return false;
    return new Date(`${dateStr}T12:00:00`).getDay() === 1;
  };

  const onSubmit = (data: {
    guestName: string;
    email: string;
    phone: string;
    reservationDate: string;
    specialRequests: string;
  }) => {
    if (!timeSlot) {
      setTimeError(true);
      return;
    }
    setTimeError(false);

    const req: ReservationRequest = {
      guestName: data.guestName,
      email: data.email,
      phone: data.phone,
      partySize: BigInt(partySize),
      reservationDate: data.reservationDate,
      reservationTime: timeSlot,
      specialRequests: data.specialRequests ?? "",
    };

    mutation.mutate(req, {
      onSuccess: (res) => {
        setConfirmed({
          code: res.confirmationCode,
          name: res.guestName,
          date: res.reservationDate,
          time: res.reservationTime,
          partySize: toNum(res.partySize),
        });
        toast.success(`Confirmed! Code: ${res.confirmationCode}`);
        reset();
        setPartySize("2");
        setTimeSlot("");
      },
      onError: (err) => {
        toast.error(
          err.message ||
            "Reservation failed. Please try again or call us directly.",
        );
      },
    });
  };

  if (confirmed) {
    return (
      <ConfirmationCard data={confirmed} onReset={() => setConfirmed(null)} />
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="card-elevated p-8 md:p-10 space-y-7"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      data-ocid="reservations.form"
    >
      <div className="space-y-2">
        <h2 className="font-display text-4xl text-foreground">
          Reserve Your Table
        </h2>
        <div className="h-px w-20 bg-accent opacity-60" />
        <p className="text-sm font-body text-muted-foreground pt-1">
          Tuesday through Sunday. For private events or parties over 12, please
          call us directly.
        </p>
      </div>

      {/* Guest details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <LuxuryField
          label="Full Name"
          required
          error={errors.guestName?.message}
          ocid="reservations.name_field_error"
        >
          <Input
            placeholder="Priya Mehta"
            {...register("guestName", { required: "Full name is required" })}
            className="luxury-input"
            data-ocid="reservations.name_input"
          />
        </LuxuryField>

        <LuxuryField
          label="Phone"
          required
          error={errors.phone?.message}
          ocid="reservations.phone_field_error"
        >
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="+91 98765 43210"
              {...register("phone", { required: "Phone number is required" })}
              className="pl-9 luxury-input"
              data-ocid="reservations.phone_input"
            />
          </div>
        </LuxuryField>

        <LuxuryField
          label="Email Address"
          required
          error={errors.email?.message}
          ocid="reservations.email_field_error"
        >
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
            <Input
              type="email"
              placeholder="priya@example.com"
              {...register("email", { required: "Email address is required" })}
              className="pl-9 luxury-input"
              data-ocid="reservations.email_input"
            />
          </div>
        </LuxuryField>

        <LuxuryField
          label="Number of Guests"
          required
          ocid="reservations.party_size_field"
        >
          <Select
            value={partySize}
            onValueChange={(v) => {
              setPartySize(v);
            }}
          >
            <SelectTrigger
              className="luxury-input"
              data-ocid="reservations.party_size_select"
            >
              <Users className="h-3.5 w-3.5 text-muted-foreground mr-1" />
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              {PARTY_SIZES.map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n} {n === 1 ? "Guest" : "Guests"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </LuxuryField>
      </div>

      {/* Date & time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <LuxuryField
          label="Date"
          required
          error={
            errors.reservationDate?.message ||
            (selectedDate && isMonday(selectedDate)
              ? "We are closed on Mondays. Please select another day."
              : undefined)
          }
          ocid="reservations.date_field_error"
        >
          <div className="relative">
            <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
            <Input
              type="date"
              min={todayISO()}
              {...register("reservationDate", {
                required: "Please select a date",
                validate: (v) =>
                  !isMonday(v) ||
                  "We are closed on Mondays. Please select another day.",
              })}
              className="pl-9 luxury-input"
              data-ocid="reservations.date_input"
            />
          </div>
        </LuxuryField>

        <LuxuryField
          label="Time"
          required
          error={timeError ? "Please select a time slot" : undefined}
          ocid="reservations.time_field_error"
        >
          <Select
            value={timeSlot}
            onValueChange={(v) => {
              setTimeSlot(v);
              setTimeError(false);
            }}
          >
            <SelectTrigger
              className="luxury-input"
              data-ocid="reservations.time_select"
            >
              <Clock className="h-3.5 w-3.5 text-muted-foreground mr-1" />
              <SelectValue placeholder="Select time" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lunch_header" disabled>
                — Lunch Service —
              </SelectItem>
              {TIME_SLOTS.filter((s) => Number.parseInt(s.value) < 15).map(
                (s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ),
              )}
              <SelectItem value="dinner_header" disabled>
                — Dinner Service —
              </SelectItem>
              {TIME_SLOTS.filter((s) => Number.parseInt(s.value) >= 19).map(
                (s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ),
              )}
            </SelectContent>
          </Select>
        </LuxuryField>
      </div>

      {/* Special requests */}
      <LuxuryField
        label="Special Requests"
        ocid="reservations.special_requests_field"
      >
        <Textarea
          placeholder="Dietary preferences, occasion celebration, preferred seating…"
          rows={3}
          {...register("specialRequests")}
          className="luxury-input resize-none"
          data-ocid="reservations.special_requests_textarea"
        />
      </LuxuryField>

      {/* Submit */}
      <div className="space-y-3 pt-1">
        <button
          type="submit"
          disabled={mutation.isPending}
          className="button-luxury w-full py-4 rounded-lg text-sm font-semibold tracking-[0.1em] uppercase disabled:opacity-50 disabled:cursor-not-allowed"
          data-ocid="reservations.submit_button"
        >
          {mutation.isPending ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-accent-foreground/40 border-t-accent-foreground rounded-full animate-spin" />
              Confirming your table…
            </span>
          ) : (
            "Confirm Reservation"
          )}
        </button>

        {mutation.isPending && (
          <p
            className="text-center text-xs text-muted-foreground font-body"
            data-ocid="reservations.loading_state"
          >
            Connecting to our reservation system…
          </p>
        )}

        {mutation.isError && (
          <p
            className="text-center text-sm text-destructive font-body"
            data-ocid="reservations.error_state"
          >
            {mutation.error?.message}
          </p>
        )}
      </div>
    </motion.form>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function ReservationsPage() {
  return (
    <div data-ocid="reservations.page">
      {/* Page hero */}
      <div className="bg-card border-b border-border py-20 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(var(--accent)/0.08)_0%,transparent_70%)]" />
        <motion.div
          className="relative space-y-4 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-body tracking-[0.4em] text-accent uppercase">
            Suvarna · Ahmedabad
          </p>
          <h1 className="font-display text-6xl md:text-7xl text-foreground leading-none">
            Reservations
          </h1>
          <div className="h-px w-24 bg-accent mx-auto opacity-60" />
          <p className="text-muted-foreground font-body leading-relaxed">
            Secure your place at Ahmedabad's finest table. We recommend
            reserving at least 48 hours in advance.
          </p>
        </motion.div>
      </div>

      {/* Body */}
      <div className="bg-background max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main form — 2/3 width */}
          <div className="lg:col-span-2">
            <ReservationForm />
          </div>

          {/* Sidebar — 1/3 width */}
          <div className="space-y-6">
            <ReservationLookup />

            {/* Operating hours */}
            <motion.div
              className="card-elevated space-y-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <UtensilsCrossed className="h-4 w-4 text-accent" />
                  <h3 className="font-display text-xl text-foreground">
                    Dining Hours
                  </h3>
                </div>
                <div className="h-px w-8 bg-accent opacity-60" />
              </div>

              <div className="space-y-4 font-body text-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs tracking-[0.15em] text-muted-foreground uppercase mb-1">
                      Lunch
                    </p>
                    <p className="text-foreground font-medium">
                      12:00 PM – 3:00 PM
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Tuesday – Sunday
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs tracking-[0.15em] text-muted-foreground uppercase mb-1">
                      Dinner
                    </p>
                    <p className="text-foreground font-medium">
                      7:00 PM – 11:00 PM
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Tuesday – Sunday
                    </p>
                  </div>
                </div>

                <div className="border-t border-border pt-3">
                  <p className="text-xs tracking-[0.15em] text-muted-foreground uppercase mb-1.5">
                    Closed
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-destructive/60 shrink-0" />
                    <p className="text-foreground">Every Monday</p>
                  </div>
                </div>

                <div className="border-t border-border pt-3 space-y-1.5">
                  <p className="text-xs tracking-[0.15em] text-muted-foreground uppercase mb-1">
                    Available Slots
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {["12:00", "12:30", "1:00", "1:30", "2:00", "2:30"].map(
                      (t) => (
                        <span
                          key={t}
                          className="text-xs px-2 py-0.5 bg-accent/10 border border-accent/20 rounded text-accent font-mono"
                        >
                          {t} PM
                        </span>
                      ),
                    )}
                    {[
                      "7:00",
                      "7:30",
                      "8:00",
                      "8:30",
                      "9:00",
                      "9:30",
                      "10:00",
                    ].map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-0.5 bg-accent/10 border border-accent/20 rounded text-accent font-mono"
                      >
                        {t} PM
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact */}
            <motion.div
              className="card-elevated space-y-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div>
                <h3 className="font-display text-xl text-foreground">
                  Contact Us
                </h3>
                <div className="h-px w-8 bg-accent mt-2 opacity-60" />
              </div>
              <div className="text-sm font-body space-y-3">
                <p className="text-muted-foreground text-xs">
                  For immediate assistance or large party bookings:
                </p>
                <a
                  href="tel:+917940005678"
                  className="flex items-center gap-2 text-accent hover:underline transition-smooth"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  +91 79 4000 5678
                </a>
                <a
                  href="mailto:reservations@suvarna.in"
                  className="flex items-center gap-2 text-accent hover:underline transition-smooth"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  reservations@suvarna.in
                </a>
                <p className="text-muted-foreground text-xs pt-1 border-t border-border">
                  Walk-ins are welcome subject to availability. We recommend
                  reserving 48 hours in advance.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
