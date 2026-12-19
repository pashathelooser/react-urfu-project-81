import type { Attributes } from "./tag.js";
import type { InputOptions, Template } from "./types.js";

export type { InputOptions, Template } from "./types.js";

export type LabelPart = {
  labelText: string;
  labelAttrs: Attributes;
};

export type InputField = LabelPart & {
  type: "input";
  name: string;
  inputType: string;
  value: string;
  attrs: Attributes;
};

export type TextareaField = LabelPart & {
  type: "textarea";
  name: string;
  value: string;
  cols: number;
  rows: number;
  attrs: Attributes;
};

export type SubmitField = {
  type: "submit";
  value: string;
};

export type Field = InputField | TextareaField | SubmitField;

const KNOWN_OPTIONS = ["as", "type", "cols", "rows", "label", "labelHtml"];

const capitalize = (value: string): string => value.charAt(0).toUpperCase() + value.slice(1);

const extraAttrs = (options: InputOptions): Attributes =>
  Object.fromEntries(
    Object.entries(options)
      .filter(([key]) => !KNOWN_OPTIONS.includes(key))
      .map(([key, value]) => [key, String(value)]),
  );

const labelPart = (name: string, options: InputOptions): LabelPart => ({
  labelText: options.label ?? capitalize(name),
  labelAttrs: { for: name, ...options.labelHtml },
});

const valueFor = (template: Template, name: string): string => {
  if (!Object.hasOwn(template, name)) {
    throw new Error(`Field ${name} does not exist in the template.`);
  }
  return String(template[name]);
};

export const inputField = (name: string, template: Template, options: InputOptions = {}): Field => {
  const value = valueFor(template, name);
  const part = labelPart(name, options);
  if (options.as === "textarea") {
    return {
      ...part,
      type: "textarea",
      name,
      value,
      cols: options.cols ?? 20,
      rows: options.rows ?? 40,
      attrs: extraAttrs(options),
    };
  }
  return {
    ...part,
    type: "input",
    name,
    inputType: options.type ?? "text",
    value,
    attrs: extraAttrs(options),
  };
};

export const submitField = (value = "Save"): SubmitField => ({
  type: "submit",
  value,
});
