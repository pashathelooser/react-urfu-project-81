import Tag from "./tag.js";
import type { Field } from "./fields.js";
import type { FormOptions } from "./types.js";

const renderLabel = (field: Field): string => {
  if (field.type === "submit") {
    return "";
  }
  return new Tag("label", field.labelAttrs, field.labelText).toString();
};

export const renderField = (field: Field): string => {
  switch (field.type) {
    case "input": {
      const control = new Tag("input", {
        name: field.name,
        type: field.inputType,
        value: field.value,
        ...field.attrs,
      });
      return [renderLabel(field), control.toString()].join("\n");
    }
    case "textarea": {
      const control = new Tag(
        "textarea",
        { cols: field.cols, rows: field.rows, name: field.name, ...field.attrs },
        field.value,
      );
      return [renderLabel(field), control.toString()].join("\n");
    }
    case "submit":
      return new Tag("input", { type: "submit", value: field.value }).toString();
  }
};

export const formAttrs = (options: FormOptions): Record<string, string> => {
  const attrs: Record<string, string> = {};
  for (const [key, value] of Object.entries(options)) {
    attrs[key === "url" ? "action" : key] = String(value);
  }
  if (options.url === undefined) {
    attrs.action = "#";
  }
  if (options.method === undefined) {
    attrs.method = "post";
  }
  return attrs;
};

export const renderForm = (fields: Field[], options: FormOptions): string => {
  const inner = fields.map(renderField).join("\n");
  const content = fields.length > 0 ? `\n${inner}\n` : "";
  return new Tag("form", formAttrs(options), content).toString();
};
