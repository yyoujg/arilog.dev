import { expect, test } from "@playwright/test";

const featured = [
  "/projects/multitenant-booking-saas",
  "/projects/ops-backoffice-concurrency",
  "/projects/design-system",
  "/projects/moneytermi",
  "/projects/fqa",
];

test("홈과 프로젝트 목록의 대표 5개 순서가 같고 목록에 중복이 없다", async ({
  page,
}) => {
  for (const path of ["/", "/projects"]) {
    await page.goto(path);
    const cards = page.locator('article > a[href^="/projects/"]');
    const links = await cards.evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("href")),
    );
    expect(links.slice(0, 5)).toEqual(featured);
    expect(new Set(links).size).toBe(links.length);
    if (path === "/") expect(links).toHaveLength(5);
    else {
      await expect(
        page
          .getByRole("region", { name: "대표 프로젝트" })
          .getByRole("article"),
      ).toHaveCount(5);
      expect(links).toContain("/projects/sse-streaming");
    }
  }
});

test("모바일은 필터를 접고 선택한 기술을 표시하며 데스크톱은 항상 펼친다", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects");
  const toggle = page.getByRole("button", { name: /기술 스택 필터/ });
  const filter = page.getByRole("navigation", { name: "스택 필터" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(filter).toBeHidden();
  await expect(
    page.getByRole("heading", { name: "숙박·레저 예약 플랫폼" }),
  ).toBeInViewport();
  await toggle.press("Enter");
  await expect(filter).toBeVisible();
  await filter.getByRole("link", { name: /^React \(/ }).click();
  await expect(page).toHaveURL(/\/projects\/stack\/React$/);
  await expect(toggle).toContainText("React");
  await expect(filter).toBeHidden();
  await toggle.click();
  await expect(filter.locator('[aria-current="page"]')).toHaveText(/^React \(/);
  await filter.getByRole("link", { name: "전체" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(filter).toBeHidden();
  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(toggle).toBeHidden();
  await expect(filter).toBeVisible();
});
