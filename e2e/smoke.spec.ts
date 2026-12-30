import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", lang: "en" },
  { path: "/fr", lang: "fr" },
  { path: "/about", lang: "en" },
  { path: "/fr/about", lang: "fr" },
  { path: "/uses", lang: "en" },
  { path: "/privacy", lang: "en" },
  { path: "/projects/zeus", lang: "en" },
  { path: "/fr/projects/helios", lang: "fr" },
  { path: "/projects/iris", lang: "en" },
  { path: "/projects/hecate", lang: "en" },
  { path: "/fr/projects/hecate", lang: "fr" },
];

for (const { path, lang } of pages) {
  test(`${path} renders in ${lang} without console errors`, async ({
    page,
  }) => {
    // CSP violations and hydration errors both surface as console errors.
    // Failed requests are checked by URL instead: their console message does
    // not include it, and the Vercel Analytics scripts only exist on Vercel.
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (
        msg.type() === "error" &&
        !msg.text().startsWith("Failed to load resource") &&
        !msg.text().includes("/_vercel/")
      ) {
        errors.push(msg.text());
      }
    });
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("response", (res) => {
      if (res.status() >= 400 && !res.url().includes("/_vercel/")) {
        errors.push(`${res.status()} ${res.url()}`);
      }
    });

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator("h1").first()).toBeVisible();
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });
}

const redirects = [
  { from: "/en", to: "/" },
  { from: "/en/about", to: "/about" },
  { from: "/contact", to: "/" },
  { from: "/fr/contact", to: "/fr" },
  // Selene was removed from the site but Google had it indexed.
  { from: "/projects/selene", to: "/" },
  { from: "/fr/projects/selene", to: "/fr" },
];

for (const { from, to } of redirects) {
  test(`${from} permanently redirects to ${to}`, async ({ request }) => {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(new URL(response.headers().location, "http://x").pathname).toBe(to);
  });
}

test("security headers are set", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("default-src 'self'");
  expect(headers["strict-transport-security"]).toBe("max-age=31536000");
  expect(headers["x-frame-options"]).toBe("DENY");
});

test("unknown page returns 404", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
});

test("an unknown project returns 404", async ({ page }) => {
  for (const path of ["/projects/nope", "/fr/projects/nope"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
  }
});

test("the sitemap is served at both addresses", async ({ request }) => {
  for (const path of ["/sitemap.xml", "/sitemap-pages.xml"]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(await response.text()).toContain(
      "<loc>https://nitroc.xyz/about</loc>",
    );
  }
});

test("English preview image is served, not redirected", async ({ request }) => {
  const response = await request.get("/en/opengraph-image", {
    maxRedirects: 0,
  });
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/png");
});
