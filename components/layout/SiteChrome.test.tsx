import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SiteChrome } from "./SiteChrome";

let pathname = "/";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));

const render = () => renderToStaticMarkup(<SiteChrome>site header</SiteChrome>);

describe("SiteChrome", () => {
  beforeEach(() => {
    pathname = "/";
  });

  it("shows the CanCraft header and footer, unwrapped, on other pages", () => {
    for (pathname of ["/", "/contact", "/start-your-project", "/infinity-other"]) {
      expect(render()).toBe("site header");
    }
  });

  it("is hidden on the INFINITY brand page", () => {
    pathname = "/infinity";
    expect(render()).toBe("");
  });
});
