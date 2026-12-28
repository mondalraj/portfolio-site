import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = ["/", "/work", "/projects", "/blogs", "/contact"];

for (const path of pages) {
  test(`${path} loads cleanly, fits the screen and is accessible`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type())) problems.push(message.text());
    });
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("response", (response) => {
      if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
    });

    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    for (const image of await page.locator("img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
        .toBeGreaterThan(0);
    }
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0].html}`)).toEqual([]);
    expect(problems).toEqual([]);
  });
}

test("every internal link works", async ({ page, request }) => {
  const links = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href")!)))
      links.add(href);
  }
  for (const href of [...links, "/sitemap.xml", "/robots.txt", "/opengraph-image", "/favicon.ico"])
    expect((await request.get(href)).status(), href).toBe(200);
  expect((await request.get("/missing")).status()).toBe(404);
});

test("cabin seats switch outcomes by click and keyboard without moving the page", async ({ page }) => {
  await page.goto("/");
  const seats = page.getByRole("tab");
  await expect(seats).toHaveCount(8);
  const height = () => page.evaluate(() => document.documentElement.scrollHeight);
  const before = await height();
  for (const seat of await seats.all()) {
    await seat.click();
    await expect(seat).toHaveAttribute("aria-selected", "true");
    const panel = page.getByRole("tabpanel");
    await expect(panel).toHaveCount(1);
    await expect(panel).toHaveAttribute("aria-labelledby", (await seat.getAttribute("id"))!);
    expect(await height()).toBe(before);
  }
  await page.keyboard.press("ArrowRight");
  await expect(seats.nth(0)).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(seats.nth(4)).toHaveAttribute("aria-selected", "true");
});

test("outcomes are all readable without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("tabpanel")).toHaveCount(8);
  await context.close();
});

test("contact form sends, and keeps the message when sending fails", async ({ page }) => {
  let status = 500;
  let sent: Record<string, unknown> = {};
  await page.route("https://api.emailjs.com/**", async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({
      status,
      body: "x",
      headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" },
    });
  });
  await page.goto("/contact");
  const button = page.getByRole("button", { name: "Send message" });
  await button.click();
  expect(sent).toEqual({});

  await page.getByLabel("Your name").fill("Ada");
  await page.getByLabel("Your email").fill("ada@example.com");
  await page.getByLabel("Message").fill("Hello");
  await button.click();
  await expect(page.locator(".form-status")).toContainText("didn’t send");
  await expect(page.getByLabel("Message")).toHaveValue("Hello");

  status = 200;
  await button.click();
  await expect(page.locator(".form-status")).toContainText("Message sent");
  await expect(page.getByLabel("Message")).toHaveValue("");
  expect(sent.template_params).toEqual({ name: "Ada", email: "ada@example.com", message: "Hello" });
});

test("tagged links are tracked once, plain visits are not", async ({ page }) => {
  const bodies: unknown[] = [];
  await page.route("**/api/track-pagevisit", async (route) => {
    bodies.push(route.request().postDataJSON());
    await route.fulfill({ json: {} });
  });
  await page.goto("/work", { waitUntil: "networkidle" });
  expect(bodies).toEqual([]);
  await page.goto("/?source=linkedin", { waitUntil: "networkidle" });
  expect(bodies).toEqual([{ source: "linkedin" }]);
});

test("tracking endpoint rejects foreign and malformed requests", async ({ request }) => {
  const post = (data: unknown, site = "same-origin") =>
    request.post("/api/track-pagevisit", { data, headers: { "sec-fetch-site": site } });
  expect((await post({ source: "x" }, "cross-site")).status()).toBe(403);
  expect((await post({ source: "=IMPORTXML(1)" })).status()).toBe(400);
  expect((await post({})).status()).toBe(400);
  expect((await request.get("/api/track-pagevisit")).status()).toBe(405);
});
