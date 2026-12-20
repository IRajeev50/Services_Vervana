"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import {
  BUYER_TYPES,
  FIELD_LABELS,
  NEED_MAX,
  VOLUMES,
  enquirySchema,
  type Enquiry,
  type EnquiryInput,
} from "@/lib/schema";
import { track } from "@/lib/analytics";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Notice } from "@/components/ui/notice";
import { CONTACT } from "@/content/site";
import { cn } from "@/lib/utils";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-small font-medium text-rust-deep">
      {message}
    </p>
  );
}

export function EnquiryForm({ idPrefix = "enq" }: { idPrefix?: string }) {
  const router = useRouter();
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [showSummary, setShowSummary] = React.useState(false);
  const started = React.useRef(false);
  const summaryRef = React.useRef<HTMLDivElement>(null);
  const [, setSummaryFocusKey] = React.useState(0);
  const focusPending = React.useRef(false);

  // Move focus to the error summary after each failed submit. The errors can
  // arrive a render after onInvalid, so focus once the summary is in the DOM.
  React.useEffect(() => {
    if (focusPending.current && summaryRef.current) {
      focusPending.current = false;
      summaryRef.current.focus();
    }
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    mode: "onBlur",
    // The error summary takes focus (GOV.UK pattern), not the first field.
    shouldFocusError: false,
    reValidateMode: "onChange",
    defaultValues: {
      name: "",
      company: "",
      role: "",
      email: "",
      phone: "",
      cities: "",
      volume: "",
      need: "",
      website: "",
    },
  });

  const needLen = (useWatch({ control, name: "need" }) || "").length;
  const id = (f: string) => `${idPrefix}-${f}`;
  const errId = (f: string) => `${idPrefix}-${f}-error`;
  const a11y = (f: keyof EnquiryInput) => ({
    id: id(f),
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? errId(f) : undefined,
  });

  const onFocusForm = () => {
    if (!started.current) {
      started.current = true;
      track("form_start");
    }
  };

  const onValid = async (data: Enquiry) => {
    setServerError(null);
    setShowSummary(false);
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || "/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setServerError(json.error || "Something went wrong on our side.");
        return;
      }
      track("form_submit", { buyer_type: data.buyerType });
      router.push("/thank-you");
    } catch {
      setServerError("We couldn't reach the server. Check your connection and try again.");
    }
  };

  const onInvalid = () => {
    focusPending.current = true;
    setShowSummary(true);
    setSummaryFocusKey((k) => k + 1);
  };

  const errorKeys = Object.keys(errors).filter((k) => k !== "website") as (keyof EnquiryInput)[];
  const req = <span aria-hidden="true" className="text-rust-deep"> *</span>;

  return (
    <form
      noValidate
      onFocus={onFocusForm}
      onSubmit={(e) => void handleSubmit(onValid, onInvalid)(e)}
      className="grid gap-5"
      aria-label="Supply enquiry"
    >
      {showSummary && errorKeys.length > 0 && (
        <Notice
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          tone="error"
          title={`Please fix ${errorKeys.length === 1 ? "this field" : `these ${errorKeys.length} fields`}:`}
        >
          <ul className="list-disc pl-5">
            {errorKeys.map((k) => (
              <li key={k}>
                <a href={`#${id(k)}`} className="underline">
                  {k === "consent" ? "Consent" : FIELD_LABELS[k]}
                </a>
              </li>
            ))}
          </ul>
        </Notice>
      )}
      {serverError && (
        <Notice role="alert" tone="error" title="Your enquiry was not sent.">
          {serverError} Try again, or email us at{" "}
          <a href={`mailto:${CONTACT.email}`} className="underline">
            {CONTACT.email}
          </a>
          .
        </Notice>
      )}

      <p className="text-small text-ink-2">
        Fields marked <span className="text-rust-deep">*</span> are required.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor={id("name")}>Name{req}</Label>
          <Input className="mt-2" autoComplete="name" {...a11y("name")} {...register("name")} />
          <FieldError id={errId("name")} message={errors.name?.message} />
        </div>
        <div>
          <Label htmlFor={id("company")}>Company{req}</Label>
          <Input className="mt-2" autoComplete="organization" {...a11y("company")} {...register("company")} />
          <FieldError id={errId("company")} message={errors.company?.message} />
        </div>
        <div>
          <Label htmlFor={id("role")}>Role{req}</Label>
          <Input className="mt-2" autoComplete="organization-title" {...a11y("role")} {...register("role")} />
          <FieldError id={errId("role")} message={errors.role?.message} />
        </div>
        <div>
          <Label htmlFor={id("email")}>Email{req}</Label>
          <Input className="mt-2" type="email" autoComplete="email" inputMode="email" {...a11y("email")} {...register("email")} />
          <FieldError id={errId("email")} message={errors.email?.message} />
        </div>
        <div>
          <Label htmlFor={id("phone")}>Phone (WhatsApp){req}</Label>
          <Input
            className="mt-2"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 98XXX XXXXX"
            {...a11y("phone")}
            {...register("phone")}
          />
          <FieldError id={errId("phone")} message={errors.phone?.message} />
        </div>
        <div>
          <Label htmlFor={id("buyerType")}>I am a{req}</Label>
          <Select className="mt-2" defaultValue="" {...a11y("buyerType")} {...register("buyerType")}>
            <option value="" disabled>
              Choose one
            </option>
            {BUYER_TYPES.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </Select>
          <FieldError id={errId("buyerType")} message={errors.buyerType?.message} />
        </div>
        <div>
          <Label htmlFor={id("cities")}>
            Cities you buy for <span className="font-normal text-ink-2">(optional)</span>
          </Label>
          <Input className="mt-2" {...a11y("cities")} {...register("cities")} />
          <FieldError id={errId("cities")} message={errors.cities?.message} />
        </div>
        <div>
          <Label htmlFor={id("volume")}>
            Monthly volume <span className="font-normal text-ink-2">(optional)</span>
          </Label>
          <Select className="mt-2" {...a11y("volume")} {...register("volume")}>
            <option value="">Choose one</option>
            {VOLUMES.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </Select>
          <FieldError id={errId("volume")} message={errors.volume?.message} />
        </div>
      </div>

      <div>
        <Label htmlFor={id("need")}>What do you need?{req}</Label>
        <Textarea
          className="mt-2"
          maxLength={NEED_MAX}
          rows={5}
          {...a11y("need")}
          aria-describedby={cn(errors.need && errId("need"), id("need-count"))}
          {...register("need")}
        />
        <div className="flex items-start justify-between gap-4">
          <FieldError id={errId("need")} message={errors.need?.message} />
          <p id={id("need-count")} className="tabular ml-auto mt-1.5 text-label text-ink-2">
            {needLen}/{NEED_MAX}
          </p>
        </div>
      </div>

      {/* Honeypot: hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            className="mt-0.5 size-5 shrink-0 accent-[var(--olive)]"
            {...a11y("consent")}
            {...register("consent")}
          />
          <Label htmlFor={id("consent")} className="font-normal leading-snug">
            I agree to be contacted about this enquiry.{req}
          </Label>
        </div>
        <FieldError id={errId("consent")} message={errors.consent?.message} />
      </div>

      <div>
        <Button type="submit" size="lg" disabled={isSubmitting} aria-disabled={isSubmitting}>
          {isSubmitting && <Loader2 aria-hidden="true" className="animate-spin motion-reduce:animate-none" />}
          {isSubmitting ? "Sending…" : "Send enquiry"}
        </Button>
      </div>
    </form>
  );
}
