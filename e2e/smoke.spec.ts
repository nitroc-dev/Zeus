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
];

for (const { path, lang } of pages) {
  test(`${path} renders in ${lang} without console errors`, async ({
    page,
  }) => {
    // CSP violations and hydration errors both surface as console errors.
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(err.message));

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator("h1").first()).toBeVisible();
    // Vercel Analytics scripts only exist on Vercel; ignore their 404s.
    expect(errors.filter((e) => !e.includes("/_vercel/"))).toEqual([]);
  });
}

const redirects = [
  { from: "/en", to: "/" },
  { from: "/en/about", to: "/about" },
  { from: "/contact", to: "/" },
  { from: "/fr/contact", to: "/fr" },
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

test("English preview image is served, not redirected", async ({ request }) => {
  const response = await request.get("/en/opengraph-image", {
    maxRedirects: 0,
  });
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/png");
});
