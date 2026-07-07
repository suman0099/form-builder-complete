export const FIELD_TYPES = [
  "text",
  "number",
  "email",
  "textarea",
  "radio",
  "checkbox",
  "select",
];

export const FIELD_TYPES_WITH_OPTIONS = ["radio", "checkbox", "select"];

export const FIELD_TYPE_LABELS = {
  text: "Text",
  number: "Number",
  email: "Email",
  textarea: "Textarea",
  radio: "Radio",
  checkbox: "Checkbox",
  select: "Select",
};

export function parseFieldOptions(fieldOptions) {
  if (!fieldOptions) return [];
  return fieldOptions
    .split(",")
    .map((option) => option.trim())
    .filter(Boolean);
}
