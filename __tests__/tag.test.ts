import { describe, expect, it } from "vitest";
import Tag from "../src/tag.js";

describe("Tag", () => {
  it("renders a void tag without attributes", () => {
    expect(new Tag("br").toString()).toBe("<br>");
  });

  it("renders a void tag with attributes", () => {
    expect(new Tag("img", { src: "path/to/image" }).toString()).toBe('<img src="path/to/image">');
    expect(new Tag("input", { type: "submit", value: "Save" }).toString()).toBe(
      '<input type="submit" value="Save">',
    );
  });

  it("renders a paired tag without attributes", () => {
    expect(new Tag("div").toString()).toBe("<div></div>");
  });

  it("renders a paired tag with content", () => {
    expect(new Tag("label", {}, "Email").toString()).toBe("<label>Email</label>");
    expect(new Tag("label", { for: "email" }, "Email").toString()).toBe(
      '<label for="email">Email</label>',
    );
  });

  it("joins multiple attributes in order", () => {
    expect(new Tag("textarea", { cols: "20", rows: "40", name: "job" }, "hexlet").toString()).toBe(
      '<textarea cols="20" rows="40" name="job">hexlet</textarea>',
    );
  });
});
