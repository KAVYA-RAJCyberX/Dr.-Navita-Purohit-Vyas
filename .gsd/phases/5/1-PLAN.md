---
phase: 5
plan: 1
wave: 1
depends_on: ["1.1"]
files_modified:
  - src/components/AppointmentSection.tsx
autonomous: true

must_haves:
  truths:
    - "Appointment form uses react-hook-form with useForm() — not manual useState per field"
    - "A Zod schema validates: name (min 2 chars), email (valid email), phone (min 10 digits), date, time, service"
    - "Each field shows an inline error message below the input when invalid"
    - "Form submits to import.meta.env.VITE_API_URL + '/api/book' (not localhost:5000)"
    - "Existing success/error toast behaviour is preserved"
  artifacts:
    - "src/components/AppointmentSection.tsx (updated)"
---

# Plan 5.1: Appointment Form — Zod + react-hook-form

<objective>
Replace the manual state-per-field form with react-hook-form + Zod validation,
AND fix the hardcoded localhost:5000 API URL. These are done in one plan because
both changes affect AppointmentSection.tsx and must produce a working form.

Purpose: Q1 of the SPEC success criteria — form must validate inline and submit
to VITE_API_URL. This is the most user-facing feature fix.

Output: A validated appointment form that submits to the configurable API URL.
</objective>

<context>
Load for context:
- src/components/AppointmentSection.tsx  (read in full — 367 lines)
- .env.example  (to see VITE_API_URL var name)
</context>

<tasks>

<task type="auto">
  <name>Rewrite AppointmentSection form with react-hook-form + Zod + VITE_API_URL</name>
  <files>src/components/AppointmentSection.tsx</files>
  <action>
    Rewrite the form logic in AppointmentSection.tsx. Keep all existing UI markup
    (framer-motion, shadcn Input/Select/Textarea/Button, the date picker, time slots grid).
    Only replace the state management and submission logic.

    STEP 1 — Define Zod schema at the top of the file (after imports):
    ```typescript
    import { z } from "zod";
    import { useForm, Controller } from "react-hook-form";
    import { zodResolver } from "@hookform/resolvers/zod";

    const appointmentSchema = z.object({
      name: z.string().min(2, "Please enter your full name"),
      email: z.string().email("Please enter a valid email address"),
      phone: z.string().min(10, "Please enter a valid phone number"),
      message: z.string().optional(),
      date: z.date({ required_error: "Please select a date" }),
      time: z.string().min(1, "Please select a time slot"),
      service: z.string().min(1, "Please select a service"),
    });

    type AppointmentFormData = z.infer<typeof appointmentSchema>;
    ```

    STEP 2 — Replace useState calls with useForm:
    ```typescript
    const { register, handleSubmit, control, reset, formState: { errors, isSubmitting } } = useForm<AppointmentFormData>({
      resolver: zodResolver(appointmentSchema),
    });
    ```
    Remove all individual useState for: name, email, phone, message, date, time, service, isLoading.
    Keep: isSubmitted (useState for success screen), toast.

    STEP 3 — Replace onSubmit handler:
    ```typescript
    const onSubmit = async (data: AppointmentFormData) => {
      const apiUrl = import.meta.env.VITE_API_URL || "";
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
        if (!response.ok) throw new Error(json.message || "Failed to book");
        setIsSubmitted(true);
        toast({ title: "Appointment Booked!", description: `Scheduled for ${format(data.date, "PPP")} at ${data.time}` });
      } catch (error) {
        const msg = error instanceof Error ? error.message : "Please ensure the server is running.";
        console.error("Booking Error:", error);
        toast({ title: "Booking Failed", description: msg, variant: "destructive" });
      }
    };
    ```

    STEP 4 — Update form JSX:
    - <form onSubmit={form.handleSubmit(onSubmit)} ...>
    - Text inputs: use {...register("name")} etc.
    - Date picker (Calendar): use <Controller name="date" control={control} render={({ field }) => ...} />
    - Time slots: use <Controller name="time" control={control} render={({ field }) => ...} />
    - Service Select: use <Controller name="service" control={control} render={({ field }) => ...} />
    - Below each input, add: {errors.fieldName && <p className="text-sm text-destructive mt-1">{errors.fieldName.message}</p>}
    - Submit button: disabled={isSubmitting} — replace isLoading with isSubmitting from formState
    - Success screen: for formData.name display data from a separate ref or just hardcode reset
      Actually for the success screen, store the submitted name/email/date/time in separate state vars
      set AFTER successful submission so they can be displayed in the confirmation.

    AVOID: Do not remove the date picker, time slot grid, or service Select UI — only replace the form management logic.
    AVOID: Do not use register() for the date picker, Calendar, or Select components — they need Controller because they are uncontrolled components.
    AVOID: Do not call handleSubmit without the form — ensure <form onSubmit={handleSubmit(onSubmit)}>
  </action>
  <verify>
    1. Open http://localhost:5173/#appointment
    2. Click "Confirm Appointment" without filling anything → inline errors appear under each required field
    3. Fill all fields correctly → form submits to VITE_API_URL/api/book
    4. Check Network tab in DevTools → request goes to http://localhost:5000/api/book (not hardcoded string literal in code)
  </verify>
  <done>
    Form shows inline Zod validation errors per field.
    Submission calls VITE_API_URL/api/book.
    No manual useState per field remains.
    isSubmitting replaces isLoading.
  </done>
</task>

</tasks>

<verification>
- [ ] Submitting empty form shows 5+ inline error messages
- [ ] Valid email accepted; "notanemail" rejected with "Please enter a valid email address"
- [ ] Network request goes to VITE_API_URL + /api/book
- [ ] Success screen still shows after successful booking
</verification>

<success_criteria>
- [ ] All validation errors appear inline below each field
- [ ] API URL is read from import.meta.env.VITE_API_URL (grep confirms no "localhost:5000" literal remains)
</success_criteria>
