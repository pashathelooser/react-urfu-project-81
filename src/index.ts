import Tag from "./tag.js";

export type Template = Record<string, string | number | boolean>;

export type InputOptions = {
  as?: "input" | "textarea";
  type?: string;
  cols?: number;
  rows?: number;
  label?: string;
  labelHtml?: Record<string, string | number>;
  [attr: string]: unknown;
};

export type FormOptions = {
  method?: string;
  url?: string;
};

export type Builder = (f: FormBuilder) => void;

export { default as Tag } from "./tag.js";

const capitalize = (value: string): string => value.charAt(0).toUpperCase() + value.slice(1);

export class FormBuilder {
  #template: Template;

  #lines: string[] = [];

  constructor(template: Template) {
    this.#template = template;
  }

  input(name: string, options: InputOptions = {}): void {
    const value = this.#valueFor(name);
    const { as, type, cols, rows, label, labelHtml, ...rest } = options;
    const labelAttrs = { for: name, ...labelHtml };
    this.#lines.push(new Tag("label", labelAttrs, label ?? capitalize(name)).toString());
    const extra = Object.fromEntries(Object.entries(rest).map(([key, val]) => [key, String(val)]));
    if (as === "textarea") {
      this.#lines.push(
        new Tag(
          "textarea",
          { cols: cols ?? 20, rows: rows ?? 40, name, ...extra },
          value,
        ).toString(),
      );
      return;
    }
    this.#lines.push(new Tag("input", { name, type: type ?? "text", value, ...extra }).toString());
  }

  submit(value = "Save"): void {
    this.#lines.push(new Tag("input", { type: "submit", value }).toString());
  }

  #valueFor(name: string): string {
    if (!Object.hasOwn(this.#template, name)) {
      throw new Error(`Field ${name} does not exist in the template.`);
    }
    return String(this.#template[name]);
  }

  lines(): string[] {
    return [...this.#lines];
  }
}

export default class HexletCode {
  static formFor(template: Template, options: FormOptions, builder: Builder): string {
    const f = new FormBuilder(template);
    builder(f);
    const lines = f.lines();
    const content = lines.length > 0 ? `\n${lines.join("\n")}\n` : "";
    return new Tag("form", formAttrs(options), content).toString();
  }
}

const formAttrs = (options: FormOptions): Record<string, string> => {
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
