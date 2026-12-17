const { test, expect } = require("@playwright/test");
const { BookPage } = require("../pages/BookPage");
const { mockBook, mockBooksList } = require("./mocks");

test.describe("BookPage", () => {
  test("1. Книга отображается полностью", async ({ page }) => {
    await mockBook(page, {
      id: 1,
      title: "Clean Code",
      author: "Robert Martin",
      year: 2008,
    });
    const bookPage = new BookPage(page);
    await bookPage.goto(1);

    await expect(bookPage.title).toHaveText("Clean Code");
    await expect(bookPage.author).toHaveText("Robert Martin");
    await expect(bookPage.year).toHaveText("2008");
    await expect(bookPage.content).toBeVisible();
    await expect(bookPage.loading).toBeHidden();
    await expect(bookPage.error).toBeHidden();
  });

  test('2. Год отсутствует → показываем "—"', async ({ page }) => {
    await mockBook(page, {
      id: 1,
      title: "Clean Code",
      author: "Robert Martin",
      year: null,
    });
    const bookPage = new BookPage(page);
    await bookPage.goto(1);

    await expect(bookPage.year).toHaveText("—");
  });

  test('3. Ссылка "← К списку" ведёт на /books.html', async ({ page }) => {
    await mockBook(page, {
      id: 1,
      title: "Clean Code",
      author: "Robert Martin",
      year: 2008,
    });
    await mockBooksList(page, []);

    const bookPage = new BookPage(page);
    await bookPage.goto(1);
    await bookPage.backLink.click();

    await expect(page).toHaveURL(/\/books\.html$/);
  });
});
