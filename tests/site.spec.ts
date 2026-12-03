import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function waitForImages(page: Page) {
  // Make deferred images start loading, then step through the page so the
  // browser evaluates every lazy image at a realistic pace.
  await page.locator("img").evaluateAll((images) => {
    images.forEach((image) => {
      (image as HTMLImageElement).loading = "eager";
    });
  });

  await page.evaluate(async () => {
    const step = 500;
    const total = document.documentElement.scrollHeight;

    for (let y = 0; y <= total; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => window.setTimeout(resolve, 60));
    }

    window.scrollTo(0, total);
    await new Promise((resolve) => window.setTimeout(resolve, 300));
    window.scrollTo(0, 0);
  });

  await expect
    .poll(
      async () =>
        page.locator("img").evaluateAll((images) =>
          images.every((image) => {
            const element = image as HTMLImageElement;
            return element.complete && element.naturalWidth > 0;
          })
        ),
      { timeout: 15_000 }
    )
    .toBe(true);
}

test.describe("Thermal imaging website", () => {
  test("renders all required sections, images and console-clean page", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "See the conditions behind the surface"
    );

    for (const heading of [
      "Damp is rarely just a stain.",
      "A clearer picture before you open up a wall.",
      "Start with the concern, not the camera.",
      "A measured process, from first question to next step.",
      "Clarity is part of the service.",
      "What thermal imaging can look like.",
      "Straight answers, including the limitations.",
      "If the concern is real, it is worth looking closer.",
      "Tell us what you are seeing.",
    ]) {
      await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    }

    await waitForImages(page);

    const imageFailures = await page.locator("img").evaluateAll((images) =>
      images
        .filter((image) => {
          const element = image as HTMLImageElement;
          return !element.complete || element.naturalWidth === 0;
        })
        .map((image) => (image as HTMLImageElement).currentSrc || image.outerHTML)
    );
    expect(imageFailures).toEqual([]);

    await expect(page.locator('header a[href="/"] img').first()).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);

    await page.screenshot({
      path: "test-results/home-desktop-full.png",
      fullPage: true,
    });
  });

  test("navigation anchors and core call-to-action links work", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Services" }).click();
    await expect(page).toHaveURL(/#services$/);
    await expect(
      page.getByRole("heading", { name: "Start with the concern, not the camera." })
    ).toBeInViewport();

    await page.getByRole("link", { name: "Contact" }).first().click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(
      page.getByRole("heading", { name: "Tell us what you are seeing." })
    ).toBeInViewport();

    await page.getByRole("link", { name: "Request a survey" }).first().click();
    await expect(page).toHaveURL(/#contact$/);
  });

  test("mobile navigation opens, navigates and closes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const mobileMenuButton = page.locator(
      'button[aria-controls="mobile-navigation"]'
    );
    await mobileMenuButton.click();
    await expect(mobileMenuButton).toHaveAttribute("aria-expanded", "true");
    const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
    await expect(mobileNav).toBeVisible();
    await expect(mobileNav.getByRole("link", { name: "About" })).toBeFocused();

    await mobileNav.getByRole("link", { name: "FAQ" }).click();
    await expect(page).toHaveURL(/#faq$/);
    await expect(
      page.getByRole("heading", {
        name: "Straight answers, including the limitations.",
      })
    ).toBeInViewport();

    await mobileMenuButton.click();
    await expect(mobileNav).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(mobileNav).toHaveCount(0);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(hasHorizontalOverflow).toBe(false);

    await page.screenshot({
      path: "test-results/home-mobile-top.png",
    });
  });

  test("service dialog opens, traps keyboard use and closes with Escape", async ({
    page,
  }) => {
    await page.goto("/");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeHidden();

    await page.getByRole("button", { name: "View scope and limits" }).first().click();
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("heading", { name: "Water leak investigation" })
    ).toBeVisible();
    await expect(
      dialog.getByRole("button", { name: "Close survey details" })
    ).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    await page.getByRole("button", { name: "View scope and limits" }).nth(1).click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole("link", { name: "Discuss this survey" }).click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.getByLabel("Survey of interest")).toHaveValue("wall-dampness");
  });

  test("video library loads YouTube only after a play action", async ({
    page,
  }) => {
    await page.goto("/");

    const playButtons = page.getByRole("button", { name: /^Play video:/ });
    await expect(playButtons).toHaveCount(3);
    await expect(
      page.locator('iframe[src*="youtube-nocookie.com"]')
    ).toHaveCount(0);

    await page.route("https://www.youtube-nocookie.com/**", (route) =>
      route.abort()
    );
    await playButtons.first().click();

    const frame = page.locator(
      'iframe[src*="youtube-nocookie.com/embed/liYy4SOHa6o"]'
    );
    await expect(frame).toBeVisible();
    await expect(frame).toHaveAttribute("title", "Thermal camera in use");
  });

  test("FAQ disclosures expose their answers", async ({ page }) => {
    await page.goto("/");
    const summary = page
      .getByRole("group")
      .filter({ hasText: "Can thermal imaging find a hidden water leak?" })
      .getByText("Can thermal imaging find a hidden water leak?");
    await summary.click();
    await expect(
      page.getByText(/It cannot confirm that water is present/)
    ).toBeVisible();
  });

  test("supplied contact details and social links render correctly", async ({
    page,
  }) => {
    await page.goto("/");

    const telLinks = page.locator('a[href="tel:+918296630159"]');
    expect(await telLinks.count()).toBeGreaterThan(0);
    await expect(telLinks.first()).toBeVisible();
    await expect(page.getByText("+91 82966 30159").first()).toBeVisible();

    const whatsappLinks = page.locator(
      'a[href^="https://wa.me/918296630159?text="]'
    );
    expect(await whatsappLinks.count()).toBeGreaterThan(0);
    await expect(whatsappLinks.first()).toBeVisible();
    const whatsappHref = await whatsappLinks.first().getAttribute("href");
    expect(decodeURIComponent(whatsappHref ?? "")).toContain(
      "Hello ThermoScan"
    );

    const emailLinks = page.locator('a[href="mailto:thermoscan999@gmail.com"]');
    expect(await emailLinks.count()).toBeGreaterThan(0);
    await expect(emailLinks.first()).toBeVisible();
    await expect(page.getByText("thermoscan999@gmail.com").first()).toBeVisible();

    const instagramLinks = page.locator(
      'a[href="https://www.instagram.com/thermoscan_official"]'
    );
    expect(await instagramLinks.count()).toBeGreaterThan(0);
    await expect(instagramLinks.first()).toBeVisible();
    await expect(instagramLinks.first()).toHaveAttribute("target", "_blank");

    const youtubeLinks = page.locator(
      'a[href="https://www.youtube.com/@thermoscan_official"]'
    );
    expect(await youtubeLinks.count()).toBeGreaterThan(0);
    await expect(youtubeLinks.first()).toBeVisible();
    await expect(youtubeLinks.first()).toHaveAttribute("target", "_blank");

    await expect(
      page.getByText(/\[Add business (phone number|WhatsApp number|email address)\]/)
    ).toHaveCount(0);
  });

  test("form validates required fields and accessible error links", async ({
    page,
  }) => {
    await page.goto("/#contact");
    await page.getByRole("button", { name: "Send enquiry" }).click();

    await expect(page.getByText("Please enter your full name.")).toBeVisible();
    await expect(page.getByText("Please enter a valid email address.")).toBeVisible();
    await expect(
      page.getByText("Please confirm that you agree to the privacy notice.")
    ).toBeVisible();

    const fullName = page.getByLabel("Full name");
    await expect(fullName).toHaveAttribute("aria-invalid", "true");
    await expect(fullName).toHaveAttribute("aria-describedby", "fullName-error");

    await page.getByLabel("I agree that my details").check();
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByText("Please enter your full name.")).toBeVisible();
  });

  test("form reports delivery success only after the server stores it", async ({
    page,
  }) => {
    await page.goto("/#contact");

    await page.getByLabel("Full name").fill("E2E Test Person");
    await page.getByLabel("Phone number").fill("+15550100999");
    await page.getByLabel("Email address").fill("e2e@example.com");
    await page.getByLabel("Property type").selectOption("House");
    await page
      .getByLabel("Survey of interest")
      .selectOption("water-leakage");
    await page.getByLabel("Town, postcode or area").fill("Test area");
    await page
      .getByLabel("What are you seeing?")
      .fill("A persistent damp patch for automated testing.");
    await page.getByLabel("I agree that my details").check();

    const responsePromise = page.waitForResponse(
      (response) =>
        response.url().includes("/api/enquiries") &&
        response.request().method() === "POST"
    );
    await page.getByRole("button", { name: "Send enquiry" }).click();
    const response = await responsePromise;
    expect(response.status()).toBe(200);

    const success = page.getByRole("status");
    await expect(success).toContainText("delivered successfully");
    await expect(success).toContainText("ENQ-");

    const storePath = path.resolve(process.cwd(), ".e2e-data", "enquiries.jsonl");
    expect(existsSync(storePath)).toBe(true);
    const stored = readFileSync(storePath, "utf8");
    expect(stored).toContain("E2E Test Person");
    expect(stored).toContain("e2e@example.com");
  });

  test("supporting pages render and legal links work", async ({ page }) => {
    await page.goto("/privacy");
    await expect(
      page.getByRole("heading", { name: "Privacy notice" })
    ).toBeVisible();
    await expect(page.getByText("Template notice — action required")).toBeVisible();

    await page.goto("/terms");
    await expect(
      page.getByRole("heading", { name: "Inspection terms" })
    ).toBeVisible();

    await page.goto("/image-credits");
    await expect(page.getByRole("heading", { name: "Image credits" })).toBeVisible();
    await expect(page.getByText("Jim D'Aloisio")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Video assets" })
    ).toBeVisible();
  });

  test("SEO routes and generated social assets respond", async ({ page }) => {
    const homepage = await page.request.get("/");
    expect(homepage.status()).toBe(200);
    const html = await homepage.text();
    expect(html).toContain('rel="canonical"');
    expect(html).toContain('property="og:image"');
    expect(html).toContain('name="twitter:card"');

    const sitemap = await page.request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain("<urlset");

    const robots = await page.request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain("Sitemap:");

    const socialImage = await page.request.get("/opengraph-image");
    expect(socialImage.status()).toBe(200);
    expect(socialImage.headers()["content-type"]).toContain("image/png");
    expect((await socialImage.body()).byteLength).toBeGreaterThan(10_000);

    const icon = await page.request.get("/icon");
    expect(icon.status()).toBe(200);
    expect(icon.headers()["content-type"]).toContain("image/png");

    const health = await page.request.get("/api/health");
    expect(health.status()).toBe(200);
    const healthJson = await health.json();
    expect(healthJson.status).toBe("ok");
    expect(healthJson.enquiryDeliveryConfigured).toBe(true);

    const notFoundResponse = await page.goto("/missing-route-check");
    expect(notFoundResponse?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "That page could not be found." })
    ).toBeVisible();
  });

  test("homepage has no critical or serious axe violations", async ({ page }) => {
    await page.goto("/");
    await waitForImages(page);
    // Allow in-view reveal transitions to settle before measuring contrast.
    await page.waitForTimeout(1_200);

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    const serious = accessibilityScanResults.violations.filter((violation) =>
      ["critical", "serious"].includes(violation.impact ?? "")
    );

    expect(serious).toEqual([]);
  });
});
