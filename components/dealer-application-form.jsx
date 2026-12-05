"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, FileUp, Info, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  CompletionScreen,
  TransitionScreen,
  WelcomeScreen,
} from "@/components/dealer-application/screens";
import { validateApplicationStep } from "@/lib/dealer-application-validation";

const inputClassName =
  "h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-slate-700 focus:ring-4 focus:ring-slate-100";
const selectClassName = `${inputClassName} appearance-none`;
const textareaClassName =
  "min-h-28 w-full resize-y rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-slate-700 focus:ring-4 focus:ring-slate-100";
const draftStorageKey = "zelio-dealer-application-draft-v1";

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

function BusinessHistoryCard({ index, canRemove, onRemove }) {
  const businessNumber = index + 1;

  return (
    <div className="flex items-center gap-2">
      <Card className="min-w-0 flex-1 gap-0 rounded-xl border border-slate-200 bg-white py-0 shadow-none">
        <CardHeader className="flex-row items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-5">
          <div>
            <CardTitle className="text-sm font-semibold text-slate-900">
              Business {businessNumber}
            </CardTitle>
            <p className="mt-1 text-xs text-slate-500">Business details and turnover history</p>
          </div>
          <span className="flex size-8 items-center justify-center rounded-full bg-amber-50 text-xs font-semibold text-amber-800">
            {String(businessNumber).padStart(2, "0")}
          </span>
        </CardHeader>
        <CardContent className="space-y-5 px-4 py-4 sm:px-5 sm:py-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="min-w-0 space-y-2">
              <Label htmlFor={"business-nature-" + businessNumber}>Nature of business</Label>
              <Input
                id={"business-nature-" + businessNumber}
                name={"business-nature-" + businessNumber}
              />
            </div>
            <div className="min-w-0 space-y-2">
              <Label htmlFor={"business-name-" + businessNumber}>Business name</Label>
              <Input
                id={"business-name-" + businessNumber}
                name={"business-name-" + businessNumber}
              />
            </div>
            <div className="min-w-0 space-y-2">
              <Label htmlFor={"business-constitution-" + businessNumber}>Constitution</Label>
              <Input
                id={"business-constitution-" + businessNumber}
                name={"business-constitution-" + businessNumber}
              />
            </div>
            <div className="min-w-0 space-y-2">
              <Label htmlFor={"business-start-year-" + businessNumber}>Year established</Label>
              <Input
                id={"business-start-year-" + businessNumber}
                name={"business-start-year-" + businessNumber}
              />
            </div>
            <div className="min-w-0 space-y-2">
              <Label htmlFor={"business-manager-" + businessNumber}>Managed by</Label>
              <Input
                id={"business-manager-" + businessNumber}
                name={"business-manager-" + businessNumber}
              />
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-slate-700">Annual turnover</h4>
            <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((year) => (
                <div className="min-w-0 space-y-2" key={year}>
                  <Label htmlFor={"business-turnover-" + year + "-" + businessNumber}>
                    {"Financial year " + year}
                  </Label>
                  <Input
                    id={"business-turnover-" + year + "-" + businessNumber}
                    name={"business-turnover-" + year + "-" + businessNumber}
                    placeholder="Amount"
                  />
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
      {canRemove ? (
        <Button
          aria-label={"Remove business " + businessNumber}
          className="size-9 shrink-0 self-center border border-slate-200 bg-white text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
          onClick={onRemove}
          size="icon"
          title="Remove this business"
          type="button"
          variant="outline"
        >
          <Trash2 aria-hidden="true" />
        </Button>
      ) : null}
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

function CompetitionTable({ rowCount, onAddRow, onRemoveRow }) {
  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              {["Company", "Dealership name", "Average monthly sales (units)"].map((heading) => (
                <th className="px-3 py-3" key={heading} scope="col">
                  {heading}
                </th>
              ))}
              <th className="w-12 px-2 py-3">
                <span className="sr-only">Remove row</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rowCount }, (_, row) => (
              <tr className="border-t border-slate-200" key={row}>
                {["company", "dealership", "monthly-sales"].map((field) => (
                  <td className="min-w-40 px-2 py-2" key={field}>
                    <input
                      aria-label={field.replaceAll("-", " ") + " row " + (row + 1)}
                      className={inputClassName}
                      name={"competition-" + field + "-" + (row + 1)}
                    />
                  </td>
                ))}
                <td className="px-2 py-2">
                  {rowCount > 1 ? (
                    <Button
                      aria-label={"Remove competition row " + (row + 1)}
                      className="size-9 text-slate-500 hover:bg-rose-50 hover:text-rose-700"
                      onClick={() => onRemoveRow(row)}
                      size="icon"
                      title="Remove this dealership"
                      type="button"
                      variant="ghost"
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Button
        className="h-10 border-slate-300 bg-white text-slate-700"
        onClick={onAddRow}
        type="button"
        variant="outline"
      >
        <Plus aria-hidden="true" />
        Add row
      </Button>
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

export function ApplicantDetailsStep() {
  return (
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
  );
}

export function DealershipRequirementsStep() {
  return (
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
  );
}

export function ExistingBusinessStep({
  businessCount,
  newBusinessOwner,
  onAddBusiness,
  onNewBusinessOwnerChange,
  onRemoveBusiness,
}) {
  return (
    <Section
      description="Add current and previous business experience, including annual turnover."
      number="03"
      title="Existing business details"
    >
      <div className="space-y-4">
        <p className="text-xs leading-5 text-slate-500">
          If you are a new business owner, leave these details blank. Add a separate card for each
          current or previous business you want to include.
        </p>
        <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
          <input
            checked={newBusinessOwner}
            className="mt-0.5 size-4 accent-amber-500"
            id="new-business-owner"
            name="new-business-owner"
            onChange={(event) => onNewBusinessOwnerChange(event.target.checked)}
            type="checkbox"
            value="true"
          />
          <Label
            className="cursor-pointer text-sm leading-5 text-slate-700"
            htmlFor="new-business-owner"
          >
            I am a new business owner and do not have previous business details to add.
          </Label>
        </div>
        <div className="space-y-4" hidden={newBusinessOwner}>
          {Array.from({ length: businessCount }, (_, index) => (
            <BusinessHistoryCard
              canRemove={businessCount > 1}
              index={index}
              key={index}
              onRemove={() => onRemoveBusiness(index)}
            />
          ))}
          <Button
            className="h-10 border-slate-300 bg-white text-slate-700"
            onClick={onAddBusiness}
            type="button"
            variant="outline"
          >
            <Plus aria-hidden="true" />
            Add another business
          </Button>
        </div>
      </div>
    </Section>
  );
}
export function InfrastructureStep({
  showroomStatus,
  setShowroomStatus,
  workshopStatus,
  setWorkshopStatus,
}) {
  return (
    <Section
      description="Provide dimensions, facility readiness, and property status for both sites."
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
  );
}

export function InvestmentStep() {
  return (
    <Section
      description="Estimate the proposed investment and where the investment will come from."
      number="05"
      title="Investment plan"
    >
      <InvestmentFields />
    </Section>
  );
}

export function CompetitionStep({
  competitionRowCount,
  onAddCompetitionRow,
  onRemoveCompetitionRow,
}) {
  return (
    <Section
      description="List nearby competing dealerships and their estimated monthly sales."
      number="06"
      title="Competition information"
    >
      <CompetitionTable
        onAddRow={onAddCompetitionRow}
        onRemoveRow={onRemoveCompetitionRow}
        rowCount={competitionRowCount}
      />
    </Section>
  );
}
export function ExpectedSalesStep() {
  return (
    <Section
      description="Estimate annual unit sales for the first three financial years."
      number="07"
      title="Expected sales"
    >
      <SalesTable />
    </Section>
  );
}

export function BusinessPlanStep() {
  return (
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
  );
}

export function ComplianceStep() {
  return (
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
  );
}

export function DocumentsStep({ showroomStatus, workshopStatus }) {
  return <DocumentsSection showroomStatus={showroomStatus} workshopStatus={workshopStatus} />;
}

export function DeclarationStep() {
  return (
    <Section
      description="Confirm the declaration details for this dealership application."
      number="11"
      title="Declaration"
    >
      <p className="border-l-2 border-amber-400 bg-amber-50/70 px-4 py-4 text-sm leading-6 text-slate-600">
        I / We declare that the information provided in this application is true and complete to the
        best of my / our knowledge, and acknowledge that supporting documents may be requested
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
  );
}

const steps = [
  {
    id: "applicant",
    title: "Applicant details",
    shortTitle: "Applicant",
    description: "Tell us about the applicant business and the people behind it.",
    transitionMessage: "Moving to applicant details...",
    help: "Enter the legal business name and registered office details. Add partner or director details when they apply to your business structure.",
    Component: ApplicantDetailsStep,
  },
  {
    id: "requirements",
    title: "Dealership requirements",
    shortTitle: "Requirements",
    description: "Choose the product range and territory for your dealership.",
    transitionMessage: "Moving to your dealership requirements...",
    help: "Choose the vehicle category you want to represent and the district and state where you plan to operate.",
    Component: DealershipRequirementsStep,
  },
  {
    id: "business",
    title: "Existing business details",
    shortTitle: "Business",
    description: "Share your current business history and annual turnover.",
    transitionMessage: "Moving to your business profile...",
    help: "If you already run a business, share its details and turnover history. Leave rows blank if they do not apply.",
    Component: ExistingBusinessStep,
  },
  {
    id: "infrastructure",
    title: "Proposed dealership infrastructure",
    shortTitle: "Sites",
    description: "Describe the proposed showroom and workshop sites.",
    transitionMessage: "Moving to your showroom and workshop details...",
    help: "Describe the proposed showroom and workshop. Select whether each property is owned, rented, or planned.",
    Component: InfrastructureStep,
  },
  {
    id: "investment",
    title: "Investment plan",
    shortTitle: "Investment",
    description: "Estimate the investment and how it will be funded.",
    transitionMessage: "Moving to your investment plan...",
    help: "Provide your best estimate of setup costs and how you expect to fund them. These are planning figures.",
    Component: InvestmentStep,
  },
  {
    id: "competition",
    title: "Competition information",
    shortTitle: "Competition",
    description: "Tell us about nearby competing dealerships.",
    transitionMessage: "Moving to competition information...",
    help: "List nearby electric vehicle dealerships if you know of any. This helps explain the local market.",
    Component: CompetitionStep,
  },
  {
    id: "sales",
    title: "Expected sales",
    shortTitle: "Sales",
    description: "Estimate annual sales for the first three financial years.",
    transitionMessage: "Moving to your expected sales...",
    help: "Estimate how many units you expect to sell in each financial year. Use your local market knowledge.",
    Component: ExpectedSalesStep,
  },
  {
    id: "plan",
    title: "Business plan",
    shortTitle: "Business plan",
    description: "Describe your launch timeline and market opportunity.",
    transitionMessage: "Moving to your business plan...",
    help: "Tell us how you plan to open and serve customers in your area. Use simple, practical answers.",
    Component: BusinessPlanStep,
  },
  {
    id: "compliance",
    title: "Compliance and proposed location",
    shortTitle: "Location",
    description: "Review the proposed location and operating commitments.",
    transitionMessage: "Moving to location and compliance details...",
    help: "Choose the description that best fits your site and confirm the commitments you can meet.",
    Component: ComplianceStep,
  },
  {
    id: "documents",
    title: "Documents",
    shortTitle: "Documents",
    description: "Attach identity, business, and proposed-site documents.",
    transitionMessage: "Moving to your supporting documents...",
    help: "Upload clear copies of required documents. Optional documents can provide more context for your application.",
    Component: DocumentsStep,
  },
  {
    id: "declaration",
    title: "Declaration",
    shortTitle: "Declaration",
    description: "Confirm the applicant details for this application preview.",
    transitionMessage: "Moving to the declaration...",
    help: "Enter the signatory details and review the declaration carefully before finishing this preview.",
    Component: DeclarationStep,
  },
];

const fieldLabels = {
  "applicant-structure": "Applicant structure",
  "applicant-business-name": "Applicant / business name",
  "applicant-proprietor-name": "Proprietor name",
  "applicant-partners": "Partner names and profit-sharing ratios",
  "applicant-directors-shareholders": "Directors / shareholders",
  "registered-office-street": "Registered office street / address",
  "registered-office-city": "Registered office city / town",
  "registered-office-district": "Registered office district",
  "registered-office-state": "Registered office state",
  "registered-office-pin": "Registered office PIN code",
  "product-range": "Dealership requirement type",
  "territory-district": "Territory district",
  "territory-state": "Territory state",
  "showroom-area": "Showroom area",
  "showroom-property-status": "Showroom ownership status",
  "showroom-address": "Showroom site address",
  "workshop-area": "Workshop area",
  "workshop-property-status": "Workshop ownership status",
  "workshop-address": "Workshop site address",
  "location-characteristics": "Proposed location",
  "applicant-confirmations": "Applicant confirmations",
  "compliance-available-area": "Available site area",
  "document-aadhaar": "Aadhaar card",
  "document-pan": "PAN card",
  "document-gst": "GST certificate",
  "document-site-layout": "Dimensioned showroom and workshop layout",
  "document-property-ownership": "Property ownership documents",
  "document-rent-agreement": "Rent agreement / lease",
  "declaration-place": "Place",
  "declaration-date": "Date",
  "declaration-name": "Applicant / signatory name",
  "declaration-designation": "Designation",
  "declaration-signature": "Signature and seal",
};

export function DealerApplicationForm() {
  const [screen, setScreen] = useState("loading");
  const [currentStep, setCurrentStep] = useState(0);
  const [transitionMessage, setTransitionMessage] = useState("");
  const [validationErrors, setValidationErrors] = useState([]);
  const [showroomStatus, setShowroomStatus] = useState("");
  const [workshopStatus, setWorkshopStatus] = useState("");
  const [businessCount, setBusinessCount] = useState(1);
  const [competitionRowCount, setCompetitionRowCount] = useState(1);
  const [newBusinessOwner, setNewBusinessOwner] = useState(false);
  const formRef = useRef(null);
  const transitionTimerRef = useRef(null);

  useEffect(() => {
    let savedDraft = null;
    let hasSavedValues = false;
    let savedBusinessCount = 1;
    let savedCompetitionRowCount = 1;

    try {
      savedDraft = JSON.parse(window.localStorage.getItem(draftStorageKey) || "null");
      const values = savedDraft?.values;
      hasSavedValues =
        values &&
        Object.values(values).some((value) =>
          Array.isArray(value) ? value.length > 0 : String(value || "").trim().length > 0,
        );

      if (hasSavedValues) {
        const savedBusinessIndexes = Object.entries(values).flatMap(([name, value]) => {
          const index = name.match(
            /^business-(?:nature|name|constitution|start-year|manager)-([0-9]+)$/,
          )?.[1];
          return index && String(value || "").trim() ? [Number(index)] : [];
        });
        const savedTurnoverIndexes = Object.entries(values).flatMap(([name, value]) => {
          const index = name.match(/^business-turnover-[0-9]+-([0-9]+)$/)?.[1];
          return index && String(value || "").trim() ? [Number(index)] : [];
        });
        const savedCompetitionIndexes = Object.entries(values).flatMap(([name, value]) => {
          const row = name.match(
            /^competition-(?:company|dealership|monthly-sales)-([0-9]+)$/,
          )?.[1];
          return row && String(value || "").trim() ? [Number(row)] : [];
        });
        savedCompetitionRowCount = Math.max(
          1,
          Number(savedDraft.competitionRowCount || 1),
          ...savedCompetitionIndexes,
        );
        savedBusinessCount = Math.max(
          1,
          Number(savedDraft.businessCount || 1),
          ...savedBusinessIndexes,
          ...savedTurnoverIndexes,
        );
      }
    } catch {
      savedDraft = null;
      hasSavedValues = false;
    }

    let valuesRestoreFrame;
    const restoreFrame = window.requestAnimationFrame(() => {
      if (hasSavedValues) {
        setBusinessCount(savedBusinessCount);
        setCompetitionRowCount(savedCompetitionRowCount);
        valuesRestoreFrame = window.requestAnimationFrame(() => {
          const values = savedDraft.values;
          const elements = formRef.current?.elements;
          if (elements) {
            for (const element of elements) {
              if (!element.name || element.type === "file" || !(element.name in values)) continue;
              const savedValue = values[element.name];
              if (element.type === "checkbox" || element.type === "radio") {
                element.checked = Array.isArray(savedValue) && savedValue.includes(element.value);
              } else {
                element.value = savedValue;
              }
            }
          }
          setCurrentStep(Math.min(Math.max(savedDraft.currentStep || 0, 0), steps.length - 1));
          setShowroomStatus(values["showroom-property-status"] || "");
          setWorkshopStatus(values["workshop-property-status"] || "");
          setNewBusinessOwner(values["new-business-owner"]?.includes("true") || false);
          setScreen("form");
        });
      } else {
        setScreen("welcome");
      }
    });

    return () => {
      window.cancelAnimationFrame(restoreFrame);
      if (valuesRestoreFrame) window.cancelAnimationFrame(valuesRestoreFrame);
      window.clearTimeout(transitionTimerRef.current);
    };
  }, []);

  const storeDraft = (
    stepIndex = currentStep,
    businessCountToSave = businessCount,
    competitionCountToSave = competitionRowCount,
  ) => {
    const elements = formRef.current?.elements;
    if (!elements) return;

    const values = {};
    for (const element of elements) {
      if (
        !element.name ||
        element.type === "file" ||
        element.type === "button" ||
        element.type === "submit"
      ) {
        continue;
      }
      if (element.type === "checkbox" || element.type === "radio") {
        if (!values[element.name]) values[element.name] = [];
        if (element.checked) values[element.name].push(element.value);
      } else {
        values[element.name] = element.value;
      }
    }

    const hasSavedValues = Object.values(values).some((value) =>
      Array.isArray(value) ? value.length > 0 : String(value || "").trim().length > 0,
    );

    try {
      if (!hasSavedValues) {
        window.localStorage.removeItem(draftStorageKey);
        return;
      }
      window.localStorage.setItem(
        draftStorageKey,
        JSON.stringify({
          currentStep: stepIndex,
          businessCount: businessCountToSave,
          competitionRowCount: competitionCountToSave,
          values,
        }),
      );
    } catch {
      // The form remains usable when browser storage is unavailable or full.
    }
  };

  const addBusiness = () => {
    const nextCount = businessCount + 1;
    setBusinessCount(nextCount);
    storeDraft(currentStep, nextCount);
  };

  const addCompetitionRow = () => {
    const nextCount = competitionRowCount + 1;
    setCompetitionRowCount(nextCount);
    storeDraft(currentStep, businessCount, nextCount);
  };

  const removeCompetitionRow = (removedIndex) => {
    if (competitionRowCount <= 1) return;

    const elements = formRef.current?.elements;
    if (!elements) return;

    const currentValues = {};
    for (const element of elements) {
      if (
        !element.name ||
        element.type === "file" ||
        element.type === "button" ||
        element.type === "submit"
      )
        continue;
      if (element.type === "checkbox" || element.type === "radio") {
        if (!currentValues[element.name]) currentValues[element.name] = [];
        if (element.checked) currentValues[element.name].push(element.value);
      } else {
        currentValues[element.name] = element.value;
      }
    }

    const nextValues = {};
    for (const [name, value] of Object.entries(currentValues)) {
      const match = name.match(/^(competition-(?:company|dealership|monthly-sales))-([0-9]+)$/);
      if (!match) {
        nextValues[name] = value;
        continue;
      }
      const rowNumber = Number(match[2]);
      if (rowNumber === removedIndex + 1) continue;
      nextValues[rowNumber > removedIndex + 1 ? match[1] + "-" + (rowNumber - 1) : name] = value;
    }

    const nextCount = competitionRowCount - 1;
    setCompetitionRowCount(nextCount);
    try {
      window.localStorage.setItem(
        draftStorageKey,
        JSON.stringify({
          currentStep,
          businessCount,
          competitionRowCount: nextCount,
          values: nextValues,
        }),
      );
    } catch {
      // The form remains usable when browser storage is unavailable or full.
    }

    window.requestAnimationFrame(() => {
      const nextElements = formRef.current?.elements;
      if (!nextElements) return;
      for (const element of nextElements) {
        if (!element.name || element.type === "file" || !(element.name in nextValues)) continue;
        const savedValue = nextValues[element.name];
        if (element.type === "checkbox" || element.type === "radio") {
          element.checked = Array.isArray(savedValue) && savedValue.includes(element.value);
        } else {
          element.value = savedValue;
        }
      }
    });
  };
  const removeBusiness = (removedIndex) => {
    if (businessCount <= 1) return;

    const elements = formRef.current?.elements;
    if (!elements) return;

    const currentValues = {};
    for (const element of elements) {
      if (
        !element.name ||
        element.type === "file" ||
        element.type === "button" ||
        element.type === "submit"
      )
        continue;
      if (element.type === "checkbox" || element.type === "radio") {
        if (!currentValues[element.name]) currentValues[element.name] = [];
        if (element.checked) currentValues[element.name].push(element.value);
      } else {
        currentValues[element.name] = element.value;
      }
    }

    const nextValues = {};
    for (const [name, value] of Object.entries(currentValues)) {
      const match = name.match(
        /^(business-(?:nature|name|constitution|start-year|manager)|business-turnover-[0-9]+)-([0-9]+)$/,
      );
      if (!match) {
        nextValues[name] = value;
        continue;
      }
      const cardNumber = Number(match[2]);
      if (cardNumber === removedIndex + 1) continue;
      nextValues[cardNumber > removedIndex + 1 ? match[1] + "-" + (cardNumber - 1) : name] = value;
    }

    const nextCount = businessCount - 1;
    setBusinessCount(nextCount);
    try {
      window.localStorage.setItem(
        draftStorageKey,
        JSON.stringify({
          currentStep,
          businessCount: nextCount,
          competitionRowCount,
          values: nextValues,
        }),
      );
    } catch {
      // The form remains usable when browser storage is unavailable or full.
    }

    window.requestAnimationFrame(() => {
      const nextElements = formRef.current?.elements;
      if (!nextElements) return;
      for (const element of nextElements) {
        if (!element.name || element.type === "file" || !(element.name in nextValues)) continue;
        const savedValue = nextValues[element.name];
        if (element.type === "checkbox" || element.type === "radio") {
          element.checked = Array.isArray(savedValue) && savedValue.includes(element.value);
        } else {
          element.value = savedValue;
        }
      }
    });
  };
  const transitionTo = (stepIndex, nextScreen, message) => {
    window.clearTimeout(transitionTimerRef.current);
    setValidationErrors([]);
    setTransitionMessage(message);
    setScreen("transition");

    transitionTimerRef.current = window.setTimeout(() => {
      setCurrentStep(stepIndex);
      setScreen(nextScreen);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1050);
  };

  const startApplication = () => {
    transitionTo(0, "form", "Let’s get your application underway...");
  };

  const focusError = (field) => {
    const target = formRef.current?.elements.namedItem(field);
    if (!target) return;
    const focusable = typeof target.focus === "function" ? target : target[0];
    focusable?.focus?.();
    focusable?.scrollIntoView?.({ behavior: "smooth", block: "center" });
  };

  const continueApplication = () => {
    const errors = validateApplicationStep(currentStep, formRef.current);
    if (errors.length > 0) {
      setValidationErrors(errors);
      focusError(errors[0].field);
      return;
    }

    if (currentStep === steps.length - 1) {
      storeDraft(currentStep);
      transitionTo(currentStep, "complete", "Preparing your application completion...");
      return;
    }

    const nextIndex = currentStep + 1;
    storeDraft(nextIndex);
    transitionTo(nextIndex, "form", steps[nextIndex].transitionMessage);
  };

  const goBack = () => {
    setValidationErrors([]);
    if (currentStep === 0) {
      transitionTo(0, "welcome", "Returning to the welcome page...");
      return;
    }

    const previousIndex = currentStep - 1;
    storeDraft(previousIndex);
    transitionTo(
      previousIndex,
      "form",
      "Returning to " + steps[previousIndex].title.toLowerCase() + "...",
    );
  };

  const reviewDeclaration = () => {
    transitionTo(steps.length - 1, "form", "Returning to your declaration...");
  };

  return (
    <div aria-busy={screen === "transition"} className="w-full">
      {screen === "loading" ? (
        <p className="py-16 text-center text-sm text-slate-500" role="status">
          Restoring your saved application…
        </p>
      ) : null}
      {screen === "welcome" ? <WelcomeScreen onStart={startApplication} /> : null}
      {screen === "transition" ? <TransitionScreen message={transitionMessage} /> : null}
      {screen === "complete" ? <CompletionScreen onReview={reviewDeclaration} /> : null}

      <form
        className="space-y-5"
        hidden={screen !== "form"}
        noValidate
        onChange={() => storeDraft(currentStep)}
        onSubmit={(event) => event.preventDefault()}
        ref={formRef}
      >
        <section className="border border-slate-200 bg-white px-4 py-4 shadow-sm sm:px-7 sm:py-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Zelio Dealer Partner Program
              </p>
              <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
                {steps[currentStep].title}
              </h1>
              <p className="mt-1 text-sm leading-5 text-slate-600">
                {steps[currentStep].description}
              </p>
            </div>
          </div>

          <div
            aria-label="Application progress"
            aria-valuemax={steps.length}
            aria-valuemin={1}
            aria-valuenow={currentStep + 1}
            className="mt-5 h-1.5 overflow-hidden bg-slate-100"
            role="progressbar"
          >
            <span
              className="block h-full bg-[#f4c400] transition-[width] duration-500 ease-out"
              style={{ width: ((currentStep + 1) / steps.length) * 100 + "%" }}
            />
          </div>
        </section>

        {validationErrors.length > 0 ? (
          <section
            aria-live="assertive"
            className="border-l-4 border-red-500 bg-red-50 px-4 py-3 text-sm text-red-900"
            role="alert"
          >
            <h2 className="font-semibold">Please review this step</h2>
            <ul className="mt-1 list-inside list-disc space-y-1">
              {validationErrors.map((error, index) => (
                <li key={error.field + "-" + index}>
                  <button
                    className="text-left underline decoration-red-300 underline-offset-2 hover:decoration-red-700"
                    onClick={() => focusError(error.field)}
                    type="button"
                  >
                    {fieldLabels[error.field] || error.field.replaceAll("-", " ")}: {error.message}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="space-y-5">
          {steps.map((step, index) => (
            <div hidden={index !== currentStep} key={step.id}>
              <div className="mt-5">
                <step.Component
                  businessCount={businessCount}
                  competitionRowCount={competitionRowCount}
                  onAddCompetitionRow={addCompetitionRow}
                  onRemoveCompetitionRow={removeCompetitionRow}
                  newBusinessOwner={newBusinessOwner}
                  onAddBusiness={addBusiness}
                  onNewBusinessOwnerChange={setNewBusinessOwner}
                  onRemoveBusiness={removeBusiness}
                  setShowroomStatus={setShowroomStatus}
                  setWorkshopStatus={setWorkshopStatus}
                  showroomStatus={showroomStatus}
                  workshopStatus={workshopStatus}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          {currentStep > 0 ? (
            <Button
              className="h-11 w-full rounded-lg border-slate-300 bg-white px-5 text-slate-800 hover:bg-slate-50 sm:w-auto"
              onClick={goBack}
              type="button"
              variant="outline"
            >
              <ArrowLeft aria-hidden="true" />
              Back
            </Button>
          ) : (
            <span />
          )}
          <Button
            className="h-11 w-full rounded-lg bg-[#f4c400] px-5 font-semibold text-slate-950 hover:bg-[#e8ba00] sm:w-auto"
            onClick={continueApplication}
            type="button"
          >
            {currentStep === steps.length - 1 ? "Finish application" : "Save & continue"}
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
        <p className="text-center text-xs leading-5 text-slate-500">
          Your draft is saved in this browser on this device. Uploaded files are not saved; your
          application has not been submitted to Zelio.
        </p>
      </form>
    </div>
  );
}
