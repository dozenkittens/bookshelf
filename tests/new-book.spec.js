const { test, expect } = require("@playwright/test");
const { NewBookPage } = require("../pages/NewBookPage");
const { mockCreateBookSuccess, mockBooksList } = require("./mocks");

test.describe("NewBookPage", () => {
  test("1. Успешное создание → редирект на /books.html", async ({ page }) => {
    await mockCreateBookSuccess(page, {
      id: 3,
      title: "DDD",
      author: "Eric Evans",
      year: 2003,
    });
    await mockBooksList(page, []);

    const newBookPage = new NewBookPage(page);
    await newBookPage.goto();
    await newBookPage.fill({ title: "DDD", author: "Eric Evans", year: 2003 });
    await newBookPage.submitForm();

    await expect(page).toHaveURL(/\/books\.html$/);
  });

  test("2. POST уходит с правильным телом, year — число", async ({ page }) => {
    await mockCreateBookSuccess(page, {
      id: 3,
      title: "DDD",
      author: "Eric Evans",
      year: 2003,
    });

    const newBookPage = new NewBookPage(page);
    await newBookPage.goto();
    await newBookPage.fill({ title: "DDD", author: "Eric Evans", year: 2003 });

    const requestPromise = page.waitForRequest(
      (req) => req.url().includes("/api/books") && req.method() === "POST",
    );
    await newBookPage.submitForm();
    const request = await requestPromise;

    expect(request.postDataJSON()).toEqual({
      title: "DDD",
      author: "Eric Evans",
      year: 2003,
    });
  });
});
