export type Template = Record<string, string | number | boolean>;

export type InputOptions = {
  as?: "input" | "textarea";
  type?: string;
};

export type FormOptions = {
  method?: string;
  url?: string;
};

export type Builder = (f: FormBuilder) => void;

const capitalize = (value: string): string => value.charAt(0).toUpperCase() + value.slice(1);

export class FormBuilder {
  #template: Template;

  #lines: string[] = [];

  constructor(template: Template) {
    this.#template = template;
  }

  input(name: string, options: InputOptions = {}): void {
    const value = this.#valueFor(name);
    this.#lines.push(`<label for="${name}">${capitalize(name)}</label>`);
    if (options.as === "textarea") {
      this.#lines.push(`<textarea cols="20" rows="40" name="${name}">${value}</textarea>`);
      return;
    }
    const type = options.type ?? "text";
    this.#lines.push(`<input name="${name}" type="${type}" value="${value}">`);
  }

  submit(value: string): void {
    this.#lines.push(`<input type="submit" value="${value}">`);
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
    const attrs = [`method="${options.method ?? "post"}"`];
    if (options.url !== undefined) {
      attrs.push(`action="${options.url}"`);
    } else {
      attrs.push('action="#"');
    }
    return [`<form ${attrs.join(" ")}>`, ...f.lines(), "</form>"].join("\n");
  }
}
