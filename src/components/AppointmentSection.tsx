import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, CheckCircle, Clock, Mail, MessageSquare, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { SERVICE_LIST } from "@/data/services";

// ─── Zod Schema ───────────────────────────────────────────────────────────────

const appointmentSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^[0-9+\-\s()]+$/, "Please enter a valid phone number"),
  message: z.string().optional(),
  date: z.date({ required_error: "Please select a date" }),
  time: z.string().min(1, "Please select a time slot"),
  service: z.string().min(1, "Please select a service"),
});

type AppointmentFormData = z.infer<typeof appointmentSchema>;

// ─── Constants ────────────────────────────────────────────────────────────────

const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
  "05:00 PM", "05:30 PM", "06:00 PM",
];

// Use service names from the central data layer + "Other"
const serviceNames = [...SERVICE_LIST.map((s) => s.name), "Other"];

// ─── Field Error Helper ───────────────────────────────────────────────────────

const FieldError = ({ message }: { message?: string }) =>
  message ? <p className="text-xs text-destructive mt-1">{message}</p> : null;

// ─── Component ───────────────────────────────────────────────────────────────

export const AppointmentSection = () => {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    date: Date;
    time: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
  });

  const onSubmit = async (data: AppointmentFormData) => {
    const apiUrl = import.meta.env.VITE_API_URL ?? "";
    const mysqlDate = format(data.date, "yyyy-MM-dd");
    const combinedReason = `Service: ${data.service} | Time: ${data.time} | Notes: ${data.message || "None"}`;

    try {
      const response = await fetch(`${apiUrl}/api/book`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          date: mysqlDate,
          reason: combinedReason,
        }),
      });

      const json = await response.json();
      if (!response.ok) throw new Error(json.message || "Failed to book appointment");

      setSubmittedData({ name: data.name, email: data.email, date: data.date, time: data.time });
      setIsSubmitted(true);
      toast({
        title: "Appointment Booked!",
        description: `Scheduled for ${format(data.date, "PPP")} at ${data.time}.`,
      });
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Please ensure the backend server is running.";
      console.error("Booking Error:", error);
      toast({ title: "Booking Failed", description: msg, variant: "destructive" });
    }
  };

  // ── Success screen ──────────────────────────────────────────────────────────

  if (isSubmitted && submittedData) {
    return (
      <section id="appointment" className="py-20 bg-gradient-to-br from-teal-light via-background to-mint">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center bg-card rounded-3xl p-12 shadow-card"
          >
            <div className="w-20 h-20 rounded-full bg-teal-light flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-teal" />
            </div>
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Appointment Confirmed!
            </h2>
            <p className="text-muted-foreground mb-6">
              Thank you, {submittedData.name}! Your appointment has been scheduled for{" "}
              <strong className="text-foreground">{format(submittedData.date, "PPP")}</strong> at{" "}
              <strong className="text-foreground">{submittedData.time}</strong>.
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              A confirmation email has been sent to <strong>{submittedData.email}</strong>.
              Our team will contact you shortly to confirm the details.
            </p>
            <Button
              variant="hero"
              size="lg"
              onClick={() => {
                setIsSubmitted(false);
                setSubmittedData(null);
                reset();
              }}
            >
              Book Another Appointment
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  // ── Form ────────────────────────────────────────────────────────────────────

  return (
    <section id="appointment" className="py-20 bg-gradient-to-br from-teal-light via-background to-mint">
      <div className="container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-card text-teal text-sm font-medium rounded-full mb-4 shadow-card">
            Book Online
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Schedule Your Appointment
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Book your consultation with Dr. Navita Purohit Vyas online. Choose your preferred date and time.
          </p>
        </motion.div>

        {/* Booking form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="bg-card rounded-3xl p-8 md:p-12 shadow-card">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left column — Personal info */}
              <div className="space-y-6">
                <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                  Personal Information
                </h3>

                {/* Name */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <User className="w-4 h-4 text-teal" />
                    Full Name *
                  </label>
                  <Input
                    {...register("name")}
                    placeholder="Enter your full name"
                    className={cn(
                      "h-12 rounded-xl border-border focus:border-teal focus:ring-teal",
                      errors.name && "border-destructive"
                    )}
                  />
                  <FieldError message={errors.name?.message} />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <Mail className="w-4 h-4 text-teal" />
                    Email Address *
                  </label>
                  <Input
                    {...register("email")}
                    type="email"
                    placeholder="Enter your email"
                    className={cn(
                      "h-12 rounded-xl border-border focus:border-teal focus:ring-teal",
                      errors.email && "border-destructive"
                    )}
                  />
                  <FieldError message={errors.email?.message} />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <Phone className="w-4 h-4 text-teal" />
                    Phone Number *
                  </label>
                  <Input
                    {...register("phone")}
                    type="tel"
                    placeholder="Enter your phone number"
                    className={cn(
                      "h-12 rounded-xl border-border focus:border-teal focus:ring-teal",
                      errors.phone && "border-destructive"
                    )}
                  />
                  <FieldError message={errors.phone?.message} />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-teal" />
                    Additional Notes
                  </label>
                  <Textarea
                    {...register("message")}
                    placeholder="Describe your symptoms or any specific concerns..."
                    className="min-h-[120px] rounded-xl border-border focus:border-teal focus:ring-teal resize-none"
                  />
                </div>
              </div>

              {/* Right column — Appointment details */}
              <div className="space-y-6">
                <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                  Appointment Details
                </h3>

                {/* Service selection */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Select Service *
                  </label>
                  <Controller
                    name="service"
                    control={control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger
                          className={cn(
                            "h-12 rounded-xl border-border focus:border-teal focus:ring-teal",
                            errors.service && "border-destructive"
                          )}
                        >
                          <SelectValue placeholder="Choose a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {serviceNames.map((s) => (
                            <SelectItem key={s} value={s}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <FieldError message={errors.service?.message} />
                </div>

                {/* Date picker */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-teal" />
                    Select Date *
                  </label>
                  <Controller
                    name="date"
                    control={control}
                    render={({ field }) => (
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            type="button"
                            variant="outline"
                            className={cn(
                              "w-full h-12 justify-start text-left font-normal rounded-xl border-border hover:border-teal",
                              !field.value && "text-muted-foreground",
                              errors.date && "border-destructive"
                            )}
                          >
                            <Calendar className="mr-2 h-4 w-4" />
                            {field.value ? format(field.value, "PPP") : "Pick a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <CalendarComponent
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(d) => d < new Date() || d.getDay() === 0}
                            initialFocus
                            className="pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    )}
                  />
                  <FieldError message={errors.date?.message} />
                </div>

                {/* Time slot selection */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <Clock className="w-4 h-4 text-teal" />
                    Select Time *
                  </label>
                  <Controller
                    name="time"
                    control={control}
                    render={({ field }) => (
                      <div className="grid grid-cols-3 gap-2">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => field.onChange(slot)}
                            className={cn(
                              "py-2 px-3 text-sm rounded-lg border transition-all duration-200",
                              field.value === slot
                                ? "bg-teal text-primary-foreground border-teal"
                                : "bg-background border-border hover:border-teal hover:bg-teal-light"
                            )}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    )}
                  />
                  <FieldError message={errors.time?.message} />
                </div>

                {/* Submit button */}
                <Button
                  type="submit"
                  variant="hero"
                  size="xl"
                  className="w-full mt-4"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Booking...</span>
                  ) : (
                    <>
                      Confirm Appointment
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};