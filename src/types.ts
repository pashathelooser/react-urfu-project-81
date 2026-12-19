export type Template = Record<string, string | number | boolean>;

export type FormOptions = {
  method?: string;
  url?: string;
};

export type InputOptions = {
  as?: "input" | "textarea";
  type?: string;
  cols?: number;
  rows?: number;
  label?: string;
  labelHtml?: Record<string, string | number>;
  [attr: string]: unknown;
};
