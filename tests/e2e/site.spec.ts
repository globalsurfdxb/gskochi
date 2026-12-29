import { AxeBuilder } from "@axe-core/playwright";
import { expect, test as base, type Page } from "@playwright/test";
import * as files from "../files";

// Most tests start as a returning visitor, so the loading animation is already over.
const test = base.extend({
  page: async ({ page }, run) => {
    await page.addInitScript(() => sessionStorage.setItem("gs-intro", "1"));
    await run(page);
  },
});

let counter = 0;
const address = (name: string) => `${name}-${Date.now()}-${process.pid}-${counter++}@example.com`;
const sentFrom = async (email: string) =>
  (await (await fetch(`http://localhost:4301/?from=${encodeURIComponent(email)}`)).json()) as {
    to: string[];
    subject: string;
    text: string;
    attachments?: { filename: string; content: string }[];
  }[];

async function fillContact(page: Page, email: string) {
  await page.getByLabel("Name", { exact: true }).fill("Test Visitor");
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Message").fill("Please call me about a firewall.");
}

async function fillApplication(page: Page, email: string) {
  await page.getByLabel("Full name").fill("Test Applicant");
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Phone").fill("+91 90000 00000");
  await page.getByLabel("Current location").fill("Kochi");
  await page.getByRole("checkbox").check();
}

test("send an enquiry from a company link", async ({ page }) => {
  const email = address("visitor");
  await page.goto("/");
  await page.getByRole("link", { name: "Send an enquiry: GS IT Security" }).click();
  await expect(page).toHaveURL("/contact?topic=sec");
  await expect(page.getByLabel("I am writing about")).toHaveValue("sec");
  await fillContact(page, email);
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("heading", { name: "Message sent" })).toBeVisible();
  await expect(page.getByLabel("Message")).toHaveValue("");
  const [message] = await sentFrom(email);
  expect(message?.to).toEqual(["hello@gs-it.ae"]);
  expect(message?.subject).toBe("GS IT Security services - Test Visitor");
});

test("contact form explains mistakes and moves to the first one", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await expect(page.getByText("Write your message.")).toBeVisible();
  await expect(page.getByLabel("Name", { exact: true })).toBeFocused();
});

test("typed text stays when sending fails", async ({ page }) => {
  await page.goto("/contact");
  await fillContact(page, address("fail"));
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("heading", { name: "This did not send" })).toBeVisible();
  await expect(page.getByLabel("Message")).toHaveValue("Please call me about a firewall.");
});

test("apply for a role with a CV", async ({ page }) => {
  const email = address("applicant");
  await page.goto("/careers");
  await page.getByText("Content Writer").first().click();
  await page.getByRole("link", { name: "Apply for this role: Content Writer" }).click();
  await expect(page).toHaveURL("/careers?role=content#apply");
  await expect(page.locator("select[name=role]")).toHaveValue("content");
  await expect(page.getByRole("heading", { name: "Send us your CV" })).toBeFocused();
  await fillApplication(page, email);
  await page.getByLabel("CV file").setInputFiles({ name: "My CV.pdf", mimeType: "application/pdf", buffer: files.pdf });
  await expect(page.getByText("My CV.pdf")).toBeVisible();
  await page.getByRole("button", { name: "Submit application" }).click();
  await expect(page.getByRole("heading", { name: "Application received" })).toBeVisible();
  const [message] = await sentFrom(email);
  expect(message?.to).toEqual(["talent@globalsurf.ae"]);
  expect(message?.subject).toBe("Application: Content Writer - Test Applicant");
  expect(message?.attachments?.[0]?.filename).toBe("My CV.pdf");
  expect(Buffer.from(message!.attachments![0]!.content, "base64").equals(files.pdf)).toBe(true);
});

test("a CV of exactly 4 MB is accepted, and a larger one is refused", async ({ page }) => {
  const email = address("large");
  await page.goto("/careers?role=hr#apply");
  await fillApplication(page, email);
  const buffer = Buffer.concat([files.pdf, Buffer.alloc(4 * 1024 * 1024 - files.pdf.length)]);
  const tooLarge = Buffer.concat([buffer, Buffer.alloc(1)]);
  await page.getByLabel("CV file").setInputFiles({ name: "cv.pdf", mimeType: "application/pdf", buffer: tooLarge });
  await expect(page.getByText("This file is over 4 MB. Choose a smaller one.")).toBeVisible();
  await page.getByLabel("CV file").setInputFiles({ name: "cv.pdf", mimeType: "application/pdf", buffer });
  await page.getByRole("button", { name: "Submit application" }).click();
  await expect(page.getByRole("heading", { name: "Application received" })).toBeVisible();
  expect((await sentFrom(email))[0]?.to).toEqual(["careers@gs-it.ae"]);
});

test("a program renamed to .pdf is refused and nothing is lost", async ({ page }) => {
  const email = address("fake");
  await page.goto("/careers");
  await fillApplication(page, email);
  await page.getByLabel("CV file").setInputFiles({ name: "cv.pdf", mimeType: "application/pdf", buffer: files.exe });
  await page.getByRole("button", { name: "Submit application" }).click();
  await expect(page.getByText("Choose a PDF, DOC or DOCX file.")).toBeVisible();
  await expect(page.getByLabel("Full name")).toHaveValue("Test Applicant");
  expect(await sentFrom(email)).toHaveLength(0);
});

test("the hidden field stops bots without sending", async ({ request }) => {
  const email = address("bot");
  const response = await request.post("/api/contact", {
    multipart: { name: "Bot", email, phone: "", topic: "ask", message: "Spam", extra_info: "x" },
  });
  expect(response.ok()).toBe(true);
  expect(await sentFrom(email)).toHaveLength(0);
});

test("open an event and use the photo viewer", async ({ page }) => {
  await page.goto("/gallery");
  await page.getByRole("button", { name: "Celebrations" }).click();
  await expect(page.locator("main a h2")).toHaveText(["Onam", "Birthdays"]);
  await page.getByRole("link", { name: /Onam/ }).click();
  await expect(page).toHaveURL("/gallery/onam");
  await expect(page.getByRole("heading", { level: 1, name: "Onam" })).toBeFocused();

  await page.getByRole("button", { name: "Open photo: Pookalam at reception" }).click();
  const viewer = page.getByRole("dialog", { name: "Photo viewer" });
  await expect(viewer.getByText("Onam, 1 of 3")).toBeVisible();
  await viewer.getByRole("button", { name: "Next photo" }).click();
  await expect(viewer.getByText("Onam, 2 of 3")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(viewer.getByText("Onam, 3 of 3")).toBeVisible();
  // Wait for the photo to download, or it has no size to swipe across.
  const shown = viewer.getByRole("img", { name: "Nilavilakku" });
  await expect.poll(async () => (await shown.boundingBox())?.width ?? 0).toBeGreaterThan(100);
  const stage = (await shown.boundingBox())!;
  const y = stage.y + stage.height / 3;
  await page.mouse.move(stage.x + stage.width * 0.3, y);
  await page.mouse.down();
  await page.mouse.move(stage.x + stage.width * 0.7, y, { steps: 4 });
  await page.mouse.up();
  await expect(viewer.getByText("Onam, 2 of 3")).toBeVisible();
  await viewer.getByRole("button", { name: "Pookalam at reception" }).click();
  await expect(viewer.getByText("Onam, 1 of 3")).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(page.getByRole("button", { name: "Open photo: Nilavilakku" })).toBeFocused();
});

test("page titles sit on two lines from 320px to 1920px", async ({ page }) => {
  for (const path of ["/", "/about", "/careers"]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (let width = 320; width <= 1920; width += 80) {
      await page.setViewportSize({ width, height: 900 });
      const title = await page.evaluate(() => {
        const heading = document.querySelector("h1")!;
        const tops = [...heading.querySelectorAll("span")].flatMap((line) => {
          const range = document.createRange();
          range.selectNodeContents(line);
          return [...range.getClientRects()].map((rect) => Math.round(rect.top));
        });
        const fits = [...heading.querySelectorAll("span")].every((line) => line.scrollWidth <= line.clientWidth);
        return { lines: new Set(tops).size, fits, overflow: document.documentElement.scrollWidth > innerWidth };
      });
      expect(title, `${path} at ${width}px`).toEqual({ lines: 2, fits: true, overflow: false });
    }
  }
});

for (const path of ["/", "/gallery"]) test(`latest reels on ${path} show covers and open on Instagram`, async ({ page, request }) => {
  await page.goto(path);
  const reels = page.getByRole("link", { name: "watch this reel on Instagram" });
  await expect(reels).toHaveCount(4);
  await expect(reels.first()).toHaveAttribute("href", "https://www.instagram.com/reel/test1/");
  await expect(reels.first()).toContainText("19 August 2026");
  for (const reel of await reels.all()) {
    await reel.scrollIntoViewIfNeeded();
    await expect.poll(() => reel.locator("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  expect(await page.content()).not.toContain("test-token");
  expect((await request.get("/reels/999/cover")).status()).toBe(404);
});

test("footer links to Instagram and LinkedIn", async ({ page }) => {
  await page.goto("/careers");
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("link", { name: "Instagram" })).toHaveAttribute("href", /^https:\/\/www\.instagram\.com\//);
  await expect(footer.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", /^https:\/\/www\.linkedin\.com\/company\//);
});

test("unknown pages show the 404 page", async ({ page }) => {
  for (const path of ["/nothing-here", "/gallery/nothing-here"]) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "We can’t find that page" })).toBeVisible();
  }
});

test("no console or content policy errors on any page", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (message) => message.type() === "error" && problems.push(message.text()));
  page.on("pageerror", (error) => problems.push(error.message));
  for (const path of ["/", "/about", "/gallery", "/gallery/badminton", "/careers", "/contact"]) {
    await page.goto(path, { waitUntil: "load" });
    await page.waitForTimeout(150);
  }
  expect(problems).toEqual([]);
});

test("slide menu opens, closes and changes page on small screens", async ({ page }) => {
  for (const width of [320, 390, 760]) {
    await page.setViewportSize({ width, height: 700 });
    await page.goto("/");
    const button = page.getByRole("button", { name: "Open menu" });
    const menu = page.getByRole("dialog", { name: "Menu" });

    await button.click();
    await expect(menu.getByRole("link")).toHaveText(["Home", "About us", "Gallery", "Careers", "Contact"]);
    await expect(menu.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
    await page.waitForTimeout(400);
    const { violations } = await new AxeBuilder({ page }).include(".slide-menu").analyze();
    expect(violations.map(({ id }) => id)).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(button).toBeFocused();

    await button.click();
    await page.mouse.click(10, 400);
    await expect(menu).toBeHidden();

    await button.click();
    await menu.getByRole("link", { name: "About us" }).click();
    await expect(page).toHaveURL("/about");
    await expect(menu).toBeHidden();
    await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
  }
  await page.setViewportSize({ width: 761, height: 700 });
  await expect(page.getByRole("button", { name: "Open menu" })).toBeHidden();
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Contact" })).toBeVisible();
});

for (const path of ["/", "/about", "/gallery", "/gallery/badminton", "/careers", "/contact", "/nothing-here"]) {
  test(`accessibility: ${path}`, async ({ page }) => {
    await page.goto(path);
    if (path === "/contact" || path === "/careers") await page.locator("form button.btn").click();
    if (path === "/gallery/badminton") await page.getByRole("button", { name: /Open photo/ }).first().click();
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target).join(" ")}`)).toEqual([]);
  });
}

base.describe("loading animation", () => {
  base("plays once per session, then lifts", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#intro")).toBeVisible();
    await expect(page.locator("#intro")).toBeHidden({ timeout: 6000 });
    await page.reload();
    await expect(page.locator("#intro")).toBeHidden();
  });
  base("a key press skips it", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#intro")).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.locator("#intro")).toBeHidden({ timeout: 1500 });
  });
});

base("reduced motion: no loading animation and no autoplay", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("http://localhost:4300/");
  await expect(page.locator("#intro")).toBeHidden();
  await expect(page.getByRole("button", { name: "Play video" })).toBeVisible();
  await page.getByRole("button", { name: "Play video" }).click();
  await expect(page.getByRole("button", { name: "Pause video" })).toBeVisible();
  await context.close();
});

base("video plays by itself otherwise", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Pause video" })).toBeAttached();
});
