import { z } from "zod";

const requiredText = z.string().trim().min(1, "This field is required.");
const requiredNumber = z
  .string()
  .trim()
  .min(1, "This field is required.")
  .refine((value) => Number.isFinite(Number(value)) && Number(value) >= 0, "Enter a valid number.");
const optionalNumber = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || (Number.isFinite(Number(value)) && Number(value) >= 0),
    "Enter a valid amount or number.",
  );

const businessTurnoverFields = Object.fromEntries(
  [1, 2, 3].flatMap((row) =>
    [1, 2, 3, 4].map((year) => ["business-turnover-" + year + "-" + row, optionalNumber]),
  ),
);
const competitionSalesFields = Object.fromEntries(
  [1, 2, 3].map((row) => ["competition-monthly-sales-" + row, optionalNumber]),
);
const salesFields = Object.fromEntries(
  ["high-speed", "low-speed", "other"].flatMap((category) => [
    ["sales-" + category + "-model", z.string()],
    ["sales-" + category + "-fy1", optionalNumber],
    ["sales-" + category + "-fy2", optionalNumber],
    ["sales-" + category + "-fy3", optionalNumber],
  ]),
);

const schemas = [
  z
    .object({
      "applicant-structure": requiredText,
      "applicant-business-name": requiredText,
      "registered-office-street": requiredText,
      "registered-office-city": requiredText,
      "registered-office-district": requiredText,
      "registered-office-state": requiredText,
      "registered-office-pin": requiredText,
      "applicant-proprietor-name": z.string(),
      "applicant-partners": z.string(),
      "applicant-directors-shareholders": z.string(),
      "contact-email": z.string().trim().email("Enter a valid email address.").or(z.literal("")),
    })
    .superRefine((value, context) => {
      const structure = value["applicant-structure"];
      if (!structure) return;
      const field =
        structure === "Proprietorship"
          ? "applicant-proprietor-name"
          : ["Partnership firm", "LLP"].includes(structure)
            ? "applicant-partners"
            : "applicant-directors-shareholders";
      if (!value[field].trim()) {
        context.addIssue({
          code: "custom",
          path: [field],
          message: "Add the owner, partner, or director details for this applicant structure.",
        });
      }
    }),
  z.object({
    "territory-district": requiredText,
    "territory-state": requiredText,
    "product-range": z.array(z.string()).min(1, "Select at least one dealership requirement type."),
  }),
  z.object(businessTurnoverFields),
  z.object({
    "showroom-area": requiredNumber,
    "showroom-property-status": requiredText,
    "showroom-address": requiredText,
    "workshop-area": requiredNumber,
    "workshop-property-status": requiredText,
    "workshop-address": requiredText,
    "showroom-frontage": optionalNumber,
    "showroom-height": optionalNumber,
    "workshop-frontage": optionalNumber,
    "workshop-height": optionalNumber,
  }),
  z.object(
    Object.fromEntries(
      [
        "investment-showroom",
        "investment-workshop",
        "investment-working-capital",
        "investment-total",
        "source-own-resources",
        "source-bank-loan",
        "source-other",
        "source-total",
      ].map((field) => [field, optionalNumber]),
    ),
  ),
  z.object(competitionSalesFields),
  z.object(salesFields),
  z.object({
    "business-launch-timeline": z.string(),
    "business-reason": z.string(),
    "business-challenges": z.string(),
    "business-opportunities": z.string(),
    "business-success-plan": z.string(),
    "business-additional-info": z.string(),
  }),
  z.object({
    "location-characteristics": z
      .array(z.string())
      .min(1, "Select at least one proposed location characteristic."),
    "applicant-confirmations": z
      .array(z.string())
      .min(3, "Confirm all three facility, security, and stock requirements."),
    "compliance-available-area": requiredNumber,
  }),
  z.object({
    "document-aadhaar": z.boolean().refine(Boolean, "Attach the Aadhaar card."),
    "document-pan": z.boolean().refine(Boolean, "Attach the PAN card."),
    "document-gst": z.boolean().refine(Boolean, "Attach the GST certificate."),
    "document-site-layout": z
      .boolean()
      .refine(Boolean, "Attach the dimensioned showroom and workshop layout."),
  }),
  z.object({
    "declaration-place": requiredText,
    "declaration-date": requiredText,
    "declaration-name": requiredText,
    "declaration-designation": requiredText,
    "declaration-signature": requiredText,
  }),
];

const getText = (formData, name) => {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
};

const getValues = (formData, fields) =>
  Object.fromEntries(fields.map((field) => [field, getText(formData, field)]));

const hasFile = (formData, name) => {
  const value = formData.get(name);
  return Boolean(value && typeof value !== "string" && value.size > 0);
};

const toErrors = (issues) =>
  issues.map((issue) => ({
    field: String(issue.path[0] || "application"),
    message: issue.message,
  }));

export function validateApplicationStep(stepIndex, formElement) {
  if (!formElement || !schemas[stepIndex]) return [];

  const formData = new FormData(formElement);
  let values;
  let schema = schemas[stepIndex];

  switch (stepIndex) {
    case 0:
      values = getValues(formData, [
        "applicant-structure",
        "applicant-business-name",
        "registered-office-street",
        "registered-office-city",
        "registered-office-district",
        "registered-office-state",
        "registered-office-pin",
        "applicant-proprietor-name",
        "applicant-partners",
        "applicant-directors-shareholders",
        "contact-email",
      ]);
      break;
    case 1:
      values = {
        "territory-district": getText(formData, "territory-district"),
        "territory-state": getText(formData, "territory-state"),
        "product-range": formData.getAll("product-range"),
      };
      break;
    case 2:
      values = getValues(formData, Object.keys(businessTurnoverFields));
      break;
    case 3:
      values = getValues(formData, [
        "showroom-area",
        "showroom-property-status",
        "showroom-address",
        "workshop-area",
        "workshop-property-status",
        "workshop-address",
        "showroom-frontage",
        "showroom-height",
        "workshop-frontage",
        "workshop-height",
      ]);
      break;
    case 4:
      values = getValues(formData, [
        "investment-showroom",
        "investment-workshop",
        "investment-working-capital",
        "investment-total",
        "source-own-resources",
        "source-bank-loan",
        "source-other",
        "source-total",
      ]);
      break;
    case 5:
      values = getValues(formData, Object.keys(competitionSalesFields));
      break;
    case 6:
      values = getValues(formData, Object.keys(salesFields));
      break;
    case 7:
      values = getValues(formData, [
        "business-launch-timeline",
        "business-reason",
        "business-challenges",
        "business-opportunities",
        "business-success-plan",
        "business-additional-info",
      ]);
      break;
    case 8:
      values = {
        "location-characteristics": formData.getAll("location-characteristics"),
        "applicant-confirmations": formData.getAll("applicant-confirmations"),
        "compliance-available-area": getText(formData, "compliance-available-area"),
      };
      break;
    case 9: {
      values = {
        "document-aadhaar": hasFile(formData, "document-aadhaar"),
        "document-pan": hasFile(formData, "document-pan"),
        "document-gst": hasFile(formData, "document-gst"),
        "document-site-layout": hasFile(formData, "document-site-layout"),
      };
      const result = schemas[9].safeParse(values);
      const issues = result.success ? [] : [...result.error.issues];
      const statuses = [
        getText(formData, "showroom-property-status"),
        getText(formData, "workshop-property-status"),
      ];
      if (
        statuses.some((status) => ["owned", "purchased"].includes(status)) &&
        !hasFile(formData, "document-property-ownership")
      ) {
        issues.push({
          path: ["document-property-ownership"],
          message: "Attach the property ownership documents for an owned site.",
        });
      }
      if (
        statuses.some((status) => ["rented", "to-be-rented"].includes(status)) &&
        !hasFile(formData, "document-rent-agreement")
      ) {
        issues.push({
          path: ["document-rent-agreement"],
          message: "Attach the rent agreement or lease for a rented site.",
        });
      }
      return toErrors(issues);
    }
    case 10:
      values = getValues(formData, [
        "declaration-place",
        "declaration-date",
        "declaration-name",
        "declaration-designation",
        "declaration-signature",
      ]);
      break;
    default:
      return [];
  }

  const result = schema.safeParse(values);
  return result.success ? [] : toErrors(result.error.issues);
}
