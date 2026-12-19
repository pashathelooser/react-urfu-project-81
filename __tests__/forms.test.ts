import { describe, expect, it } from "vitest";
import HexletCode from "../src/index.js";

describe("HexletCode.formFor", () => {
  const template = { name: "rob", job: "hexlet", gender: "m" };

  it("builds a form with input, textarea and submit", () => {
    const form = HexletCode.formFor(template, { method: "post", url: "/users" }, (f) => {
      f.input("name");
      f.input("job", { as: "textarea" });
      f.submit("Wow");
    });
    expect(form).toBe(
      [
        '<form method="post" action="/users">',
        '<label for="name">Name</label>',
        '<input name="name" type="text" value="rob">',
        '<label for="job">Job</label>',
        '<textarea cols="20" rows="40" name="job">hexlet</textarea>',
        '<input type="submit" value="Wow">',
        "</form>",
      ].join("\n"),
    );
  });

  it("uses default action when url is not provided", () => {
    const form = HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name");
    });
    expect(form).toBe(
      [
        '<form method="post" action="#">',
        '<label for="name">Name</label>',
        '<input name="name" type="text" value="rob">',
        "</form>",
      ].join("\n"),
    );
  });

  it("capitalizes the first letter of the field name in label", () => {
    const form = HexletCode.formFor({ first_name: "rob" }, { url: "/users" }, (f) => {
      f.input("first_name");
    });
    expect(form).toContain('<label for="first_name">First_name</label>');
  });

  it("throws when the field does not exist in the template", () => {
    expect(() =>
      HexletCode.formFor(template, { url: "/users" }, (f) => {
        f.input("age");
      }),
    ).toThrow("Field age does not exist in the template.");
  });

  it("submit uses Save by default", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.submit();
    });
    expect(form).toContain('<input type="submit" value="Save">');
  });

  it("supports label and labelHtml options", () => {
    const form = HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("job", { label: "Profession", labelHtml: { class: "label-lg" } });
      f.submit();
    });
    expect(form).toBe(
      [
        '<form method="post" action="#">',
        '<label for="job" class="label-lg">Profession</label>',
        '<input name="job" type="text" value="hexlet">',
        '<input type="submit" value="Save">',
        "</form>",
      ].join("\n"),
    );
  });

  it("appends extra attributes to input", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input("name", { class: "user-input" });
    });
    expect(form).toContain('<input name="name" type="text" value="rob" class="user-input">');
  });

  it("overrides textarea rows and cols", () => {
    const form = HexletCode.formFor(template, { url: "#" }, (f) => {
      f.input("job", { as: "textarea", rows: 50, cols: 50 });
    });
    expect(form).toContain('<textarea cols="50" rows="50" name="job">hexlet</textarea>');
  });

  it("builds an empty form with default attrs", () => {
    const form = HexletCode.formFor(template, {}, () => {});
    expect(form).toBe('<form action="#" method="post"></form>');
  });

  it("builds an empty form with url", () => {
    const form = HexletCode.formFor(template, { url: "/users" }, () => {});
    expect(form).toBe('<form action="/users" method="post"></form>');
  });

  it("allows reusing the same template data in several places", () => {
    const data = { name: "rob" };
    const first = HexletCode.formFor(data, { url: "/a" }, (f) => {
      f.input("name");
    });
    const second = HexletCode.formFor(data, { url: "/b" }, (f) => {
      f.input("name");
    });
    expect(first).not.toBe(second);
    expect(first).toContain('action="/a"');
    expect(second).toContain('action="/b"');
  });
});
