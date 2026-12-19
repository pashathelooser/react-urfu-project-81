import { inputField, submitField, type Field, type Template } from "./fields.js";
import { renderForm } from "./render.js";
import type { FormOptions, InputOptions } from "./types.js";

export type { Field, InputOptions, Template } from "./fields.js";
export type { FormOptions } from "./types.js";
export { default as Tag } from "./tag.js";

export type Builder = (f: FormBuilder) => void;

export class FormBuilder {
  #template: Template;

  #fields: Field[];

  constructor(template: Template, fields: Field[] = []) {
    this.#template = template;
    this.#fields = fields;
  }

  input(name: string, options: InputOptions = {}): void {
    this.#fields = [...this.#fields, inputField(name, this.#template, options)];
  }

  submit(value = "Save"): void {
    this.#fields = [...this.#fields, submitField(value)];
  }

  fields(): Field[] {
    return [...this.#fields];
  }
}

export default class HexletCode {
  static formFor(template: Template, options: FormOptions, builder: Builder): string {
    const f = new FormBuilder(template);
    builder(f);
    return renderForm(f.fields(), options);
  }
}
