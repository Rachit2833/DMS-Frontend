"use client";

import { useState } from "react";
import { FileUp, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const inputClassName =
  "h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-slate-700 focus:ring-4 focus:ring-slate-100";
const selectClassName = `${inputClassName} appearance-none`;
const textareaClassName =
  "min-h-28 w-full resize-y rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-slate-700 focus:ring-4 focus:ring-slate-100";

function Field({ label, htmlFor, hint, children, className = "" }) {
  return (
    <div className={`min-w-0 space-y-2 ${className}`}>
      <label className="block text-sm font-medium text-slate-700" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {hint ? <p className="text-xs leading-5 text-slate-500">{hint}</p> : null}
    </div>
  );
}

function TextField({ id, label, placeholder, hint, type = "text", className = "" }) {
  return (
    <Field className={className} hint={hint} htmlFor={id} label={label}>
      <input className={inputClassName} id={id} name={id} placeholder={placeholder} type={type} />
    </Field>
  );
}

function SelectField({ id, label, options, className = "" }) {
  return (
    <Field className={className} htmlFor={id} label={label}>
      <select className={selectClassName} defaultValue="" id={id} name={id}>
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option.value || option} value={option.value || option}>
            {option.label || option}
          </option>
        ))}
      </select>
    </Field>
  );
}

function TextAreaField({ id, label, placeholder, rows = 4, hint }) {
  return (
    <Field hint={hint} htmlFor={id} label={label}>
      <textarea
        className={textareaClassName}
        id={id}
        name={id}
        placeholder={placeholder}
        rows={rows}
      />
    </Field>
  );
}

function Section({ number, title, description, children, className = "" }) {
  return (
    <Card
      className={`gap-0 rounded-2xl border border-slate-200 bg-white py-0 shadow-sm ${className}`}
    >
      <CardHeader className="gap-1.5 border-b border-slate-100 px-5 py-5 sm:px-7">
        <div className="flex items-start gap-3.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-sm font-bold text-slate-800">
            {number}
          </span>
          <div className="min-w-0">
            <CardTitle className="text-base font-semibold text-slate-950 sm:text-lg">
              {title}
            </CardTitle>
            {description ? (
              <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>
            ) : null}
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid gap-5 px-5 py-5 sm:px-7 sm:py-6">{children}</CardContent>
    </Card>
  );
}

function Choice({ name, value, label, type = "checkbox" }) {
  const id = `${name}-${value.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <label
      className="inline-flex cursor-pointer items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
      htmlFor={id}
    >
      <input className="size-4 accent-amber-500" id={id} name={name} type={type} value={value} />
      {label}
    </label>
  );
}

function ChoiceGroup({ label, name, options, type = "checkbox" }) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium text-slate-700">{label}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => (
          <Choice
            key={option.value || option}
            label={option.label || option}
            name={name}
            type={type}
            value={option.value || option}
          />
        ))}
      </div>
    </fieldset>
  );
}

function FileUpload({ id, label, hint, multiple = false, requirement }) {
  return (
    <Field
      hint={hint}
      htmlFor={id}
      label={
        <span className="flex items-center justify-between gap-2">
          <span>{label}</span>
          {requirement ? (
            <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              {requirement}
            </span>
          ) : null}
        </span>
      }
    >
      <label
        className="group flex min-h-24 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-4 text-center transition hover:border-amber-400 hover:bg-amber-50/50"
        htmlFor={id}
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm ring-1 ring-slate-200 transition group-hover:text-amber-700">
          <FileUp aria-hidden="true" className="size-4" />
        </span>
        <span className="text-xs font-medium text-slate-700">Choose file{multiple ? "s" : ""}</span>
        <input className="sr-only" id={id} multiple={multiple} name={id} type="file" />
      </label>
    </Field>
  );
}

function AddressFields({ prefix, title }) {
  return (
    <div className="space-y-4">
      {title ? <h3 className="text-sm font-semibold text-slate-900">{title}</h3> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField className="sm:col-span-2" id={`${prefix}-street`} label="Street / address" />
        <TextField id={`${prefix}-city`} label="City / town" />
        <TextField id={`${prefix}-district`} label="District" />
        <TextField id={`${prefix}-state`} label="State" />
        <TextField id={`${prefix}-pin`} label="PIN code" />
        <TextField id={`${prefix}-country`} label="Country" />
      </div>
    </div>
  );
}

function BusinessHistoryTable() {
  const years = ["Year 1", "Year 2", "Year 3", "Year 4"];
  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">Existing business details</h3>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          Add present business details and annual turnover for up to four financial years.
        </p>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[900px] border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              {[
                "Nature of business",
                "Business name",
                "Constitution",
                "Starting year",
                "Managed by",
                ...years.map((year) => `Turnover ${year}`),
              ].map((heading) => (
                <th className="px-3 py-3" key={heading} scope="col">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[0, 1, 2].map((row) => (
              <tr className="border-t border-slate-200" key={row}>
                {[
                  "business-nature",
                  "business-name",
                  "business-constitution",
                  "business-start-year",
                  "business-manager",
                  ...years.map((_, index) => `business-turnover-${index + 1}`),
                ].map((field) => (
                  <td className="min-w-32 px-2 py-2" key={field}>
                    <input
                      aria-label={`${field} row ${row + 1}`}
                      className={inputClassName}
                      name={`${field}-${row + 1}`}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SiteDetails({ title, prefix, propertyStatus, onPropertyStatusChange }) {
  const propertyOptions = [
    { value: "owned", label: "Owned" },
    { value: "rented", label: "Rented / on lease" },
    { value: "purchased", label: "Purchased" },
    { value: "to-be-rented", label: "To be taken on rent" },
    { value: "to-be-constructed", label: "To be constructed" },
  ];

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 p-4 sm:p-5">
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <TextField id={`${prefix}-area`} label="Area (sq. ft.)" />
        <TextField id={`${prefix}-frontage`} label="Frontage (ft.)" />
        <TextField id={`${prefix}-height`} label="Height (ft.)" />
        <Field htmlFor={`${prefix}-property-status`} label="Ownership status">
          <select
            className={selectClassName}
            id={`${prefix}-property-status`}
            name={`${prefix}-property-status`}
            onChange={(event) => onPropertyStatusChange(event.target.value)}
            value={propertyStatus}
          >
            <option value="">Select an option</option>
            {propertyOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
        <SelectField
          id={`${prefix}-facility-status`}
          label="Facility status"
          options={["Open land", "Ready structure"]}
        />
        <TextField id={`${prefix}-address`} label="Proposed site address" />
      </div>
    </div>
  );
}

function InvestmentFields() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="space-y-4 rounded-xl border border-slate-200 p-4 sm:p-5">
        <h3 className="text-sm font-semibold text-slate-900">Proposed investment</h3>
        <TextField id="investment-showroom" label="Showroom investment" />
        <TextField id="investment-workshop" label="Workshop investment" />
        <TextField id="investment-working-capital" label="Working capital" />
        <TextField id="investment-total" label="Total proposed investment" />
      </div>
      <div className="space-y-4 rounded-xl border border-slate-200 p-4 sm:p-5">
        <h3 className="text-sm font-semibold text-slate-900">Source of investment</h3>
        <TextField id="source-own-resources" label="Own resources" />
        <TextField id="source-bank-loan" label="Bank loan" />
        <TextField id="source-other" label="Other source (please specify)" />
        <TextField id="source-total" label="Total sources" />
      </div>
    </div>
  );
}

function CompetitionTable() {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-[580px] border-collapse text-left text-sm">
        <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <tr>
            {["Company", "Dealership name", "Average monthly sales (units)"].map((heading) => (
              <th className="px-3 py-3" key={heading} scope="col">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[0, 1, 2].map((row) => (
            <tr className="border-t border-slate-200" key={row}>
              {["company", "dealership", "monthly-sales"].map((field) => (
                <td className="min-w-40 px-2 py-2" key={field}>
                  <input
                    aria-label={`${field} row ${row + 1}`}
                    className={inputClassName}
                    name={`competition-${field}-${row + 1}`}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SalesTable() {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-[580px] border-collapse text-left text-sm">
        <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <tr>
            {["Product category", "Model", "FY 1 (units)", "FY 2 (units)", "FY 3 (units)"].map(
              (heading) => (
                <th className="px-3 py-3" key={heading} scope="col">
                  {heading}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {["High-speed", "Low-speed", "Other"].map((category) => (
            <tr className="border-t border-slate-200" key={category}>
              <th className="px-3 py-2 text-left text-sm font-medium text-slate-700" scope="row">
                {category}
              </th>
              {["model", "fy1", "fy2", "fy3"].map((field) => (
                <td className="min-w-36 px-2 py-2" key={field}>
                  <input
                    aria-label={`${category} ${field}`}
                    className={inputClassName}
                    name={`sales-${category.toLowerCase()}-${field}`}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DocumentsSection({ showroomStatus, workshopStatus }) {
  const statuses = [showroomStatus, workshopStatus];
  const hasOwnedSite = statuses.some((status) => ["owned", "purchased"].includes(status));
  const hasRentedSite = statuses.some((status) => ["rented", "to-be-rented"].includes(status));

  return (
    <Section
      description="Add the supporting documents for the applicant and proposed dealership site."
      number="10"
      title="Documents"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <FileUpload id="document-aadhaar" label="Aadhaar card" requirement="Required" />
        <FileUpload id="document-pan" label="PAN card" requirement="Required" />
        <FileUpload
          id="document-gst"
          label="GST certificate"
          hint="GSTIN is also captured in applicant details."
          requirement="Required"
        />
        {hasOwnedSite ? (
          <FileUpload
            id="document-property-ownership"
            label="Property ownership documents"
            requirement="Owned site"
          />
        ) : null}
        {hasRentedSite ? (
          <FileUpload
            id="document-rent-agreement"
            label="Rent agreement / lease"
            requirement="Required"
          />
        ) : null}
        {hasRentedSite ? (
          <FileUpload
            id="document-owner-consent"
            label="Owner consent letter"
            hint="Optional for rented / leased premises."
            requirement="Optional"
          />
        ) : null}
        <FileUpload
          id="document-balance-sheets"
          label="Financial statements"
          hint="Last two years, if the applicant has an existing business."
          multiple
          requirement="Optional"
        />
        <FileUpload
          id="document-site-layout"
          label="Showroom and workshop layout"
          hint="Provide dimensioned plans for both proposed facilities."
          multiple
          requirement="Required"
        />
        <FileUpload
          id="document-additional-site-layout"
          label="Additional layout documents"
          hint="Supplementary or revised layout files."
          multiple
          requirement="Optional"
        />
        <FileUpload
          id="document-dealership-list"
          label="Nearby EV dealership list"
          hint="Include dealership names and distances from the proposed site."
          multiple
          requirement="Optional"
        />
        <FileUpload
          id="document-bank-creditworthiness"
          label="Bank creditworthiness letter"
          requirement="Optional"
        />
      </div>
      <p className="flex items-start gap-2 rounded-lg bg-slate-50 px-3.5 py-3 text-xs leading-5 text-slate-600">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-slate-500" />
        File selection is shown for the application form UI. Upload processing will be connected
        later.
      </p>
    </Section>
  );
}

export function DealerApplicationForm() {
  const [showroomStatus, setShowroomStatus] = useState("");
  const [workshopStatus, setWorkshopStatus] = useState("");

  return (
    <form className="space-y-5" noValidate onSubmit={(event) => event.preventDefault()}>
      <Section
        description="Tell us about the applicant business and the people behind it."
        number="01"
        title="Applicant details"
      >
        <ChoiceGroup
          label="Structure of applicant"
          name="applicant-structure"
          options={[
            "Proprietorship",
            "Partnership firm",
            "LLP",
            "Private limited company",
            "Public limited company",
          ]}
          type="radio"
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField id="applicant-business-name" label="Applicant / business name" />
          <TextField id="applicant-proprietor-name" label="Proprietor name" />
          <TextField id="applicant-partners" label="Partner names and profit-sharing ratios" />
          <TextField
            id="applicant-directors-shareholders"
            label="Directors / shareholders and shareholding"
          />
        </div>
        <AddressFields prefix="registered-office" title="Registered office address" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <TextField id="contact-telephone" label="Telephone" />
          <TextField id="contact-mobile" label="Mobile" />
          <TextField id="contact-email" label="Email address" />
          <TextField id="applicant-gstin" label="GSTIN" />
        </div>
      </Section>

      <Section
        description="Select the product range and territory for which dealership is sought."
        number="02"
        title="Dealership requirements"
      >
        <ChoiceGroup
          label="Dealership requirement type"
          name="product-range"
          options={["3-wheeler · E-rickshaw", "2-wheeler · E-scooter"]}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField id="territory-district" label="Territory district" />
          <TextField id="territory-state" label="Territory state" />
        </div>
      </Section>

      <Section
        description="Add current and previous business experience, including annual turnover."
        number="03"
        title="Existing business details"
      >
        <BusinessHistoryTable />
      </Section>

      <Section
        description="Provide the dimensions, facility readiness, and property status for both sites."
        number="04"
        title="Proposed dealership infrastructure"
      >
        <SiteDetails
          onPropertyStatusChange={setShowroomStatus}
          prefix="showroom"
          propertyStatus={showroomStatus}
          title="Proposed showroom site"
        />
        <SiteDetails
          onPropertyStatusChange={setWorkshopStatus}
          prefix="workshop"
          propertyStatus={workshopStatus}
          title="Proposed workshop site"
        />
      </Section>

      <Section
        description="Estimate the proposed investment and where the investment will come from."
        number="05"
        title="Investment plan"
      >
        <InvestmentFields />
      </Section>

      <Section
        description="List nearby competing dealerships and their estimated monthly sales."
        number="06"
        title="Competition information"
      >
        <CompetitionTable />
      </Section>

      <Section
        description="Estimate annual unit sales for the first three financial years."
        number="07"
        title="Expected sales"
      >
        <SalesTable />
      </Section>

      <Section
        description="Share your planned launch timeline and view of the local market."
        number="08"
        title="Business plan"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <TextAreaField
            id="business-launch-timeline"
            label="Time required to establish and start operations"
          />
          <TextAreaField id="business-reason" label="Why do you want to take a Zelio dealership?" />
          <TextAreaField id="business-challenges" label="Major challenges in your market" />
          <TextAreaField id="business-opportunities" label="Major opportunities in your market" />
          <TextAreaField
            id="business-success-plan"
            label="How will you make your dealership successful?"
          />
          <TextAreaField id="business-additional-info" label="Additional information" />
        </div>
      </Section>

      <Section
        description="Confirm the facilities and operating commitments you can meet."
        number="09"
        title="Compliance and proposed location"
      >
        <ChoiceGroup
          label="Proposed location characteristics"
          name="location-characteristics"
          options={[
            "Near an automobile / EV showroom cluster (within 300 metres)",
            "Front row / prime main road location",
            "Approach road / secondary main road location",
            "Middle city / residential-commercial mixed zone",
            "Outer city / peripheral area location",
          ]}
        />
        <ChoiceGroup
          label="Applicant confirmations"
          name="applicant-confirmations"
          options={[
            "Sufficient space and infrastructure are available at the proposed site.",
            "Willing to deposit the mutually agreed security amount.",
            "Willing to meet minimum order and stock requirements.",
          ]}
        />
        <TextField id="compliance-available-area" label="Available site area (sq. ft.)" />
      </Section>

      <DocumentsSection showroomStatus={showroomStatus} workshopStatus={workshopStatus} />

      <Section
        description="Confirm the declaration details for this dealership application."
        number="11"
        title="Declaration"
      >
        <p className="rounded-xl bg-slate-50 px-4 py-4 text-sm leading-6 text-slate-600">
          I / We declare that the information provided in this application is true and complete to
          the best of my / our knowledge, and acknowledge that supporting documents may be requested
          during the review.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <TextField id="declaration-place" label="Place" />
          <TextField id="declaration-date" label="Date" type="date" />
          <TextField id="declaration-name" label="Name of applicant / signatory" />
          <TextField id="declaration-designation" label="Designation" />
        </div>
        <TextField id="declaration-signature" label="Signature and seal (signatory name)" />
      </Section>

      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <p className="max-w-2xl text-xs leading-5 text-slate-500">
          This is a UI-only application form. Saving, validation, file uploads, and submission will
          be connected in a later step.
        </p>
        <Button
          className="h-11 shrink-0 rounded-lg bg-slate-300 px-5 text-slate-600"
          disabled
          type="button"
        >
          Submit application
        </Button>
      </div>
    </form>
  );
}
