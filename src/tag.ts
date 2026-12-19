export type Attributes = Record<string, string | number>;

const VOID_TAGS = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "source",
  "track",
  "wbr",
]);

export default class Tag {
  #name: string;

  #attrs: Attributes;

  #content?: string;

  constructor(name: string, attrs: Attributes = {}, content?: string) {
    this.#name = name;
    this.#attrs = attrs;
    this.#content = content;
  }

  toString(): string {
    const attrs = Object.entries(this.#attrs)
      .map(([name, value]) => `${name}="${String(value)}"`)
      .join(" ");
    const open = attrs === "" ? `<${this.#name}>` : `<${this.#name} ${attrs}>`;
    if (VOID_TAGS.has(this.#name)) {
      return open;
    }
    return `${open}${this.#content ?? ""}</${this.#name}>`;
  }
}
