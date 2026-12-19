import { describe, expect, it } from "vitest";
import HexletCode from "@hexlet/code";

describe("package @hexlet/code", () => {
  it("is importable by name and builds the demo form", () => {
    const template = { name: "rob", job: "hexlet", gender: "m" };
    const form = HexletCode.formFor(template, { method: "post", url: "/users" }, (f) => {
      f.input("name");
      f.input("job", { as: "textarea" });
      f.submit("Wow");
    });
    expect(form).toContain('<form method="post" action="/users">');
    expect(form).toContain('<textarea cols="20" rows="40" name="job">hexlet</textarea>');
  });
});
