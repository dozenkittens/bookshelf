const { test, expect } = require("@playwright/test");
const { BooksPage } = require("../pages/BooksPage");
const { mockBooksList, mockBooksListError, mockBook } = require("./mocks");

test.describe("BooksPage", () => {
  test("1. Пустой список → заглушка", async ({ page }) => {
    await mockBooksList(page, []);
    const booksPage = new BooksPage(page);
    await booksPage.goto();

    await expect(booksPage.empty).toBeVisible();
    await expect(booksPage.items).toHaveCount(0);
    await expect(booksPage.error).toBeHidden();
    await expect(booksPage.loading).toBeHidden();
  });

  test("2. Две книги → правильные данные в карточках", async ({ page }) => {
    const books = [
      { id: 1, title: "Clean Code", author: "Robert Martin", year: 2008 },
      { id: 2, title: "DDD", author: "Eric Evans", year: 2003 },
    ];
    await mockBooksList(page, books);
    const booksPage = new BooksPage(page);
    await booksPage.goto();

    await expect(booksPage.items).toHaveCount(2);

    const cleanCodeCard = booksPage.itemByTitle("Clean Code");
    await expect(cleanCodeCard).toContainText("Robert Martin");
    await expect(cleanCodeCard).toContainText("2008");

    const dddCard = booksPage.itemByTitle("DDD");
    await expect(dddCard.getByTestId("book-link")).toHaveAttribute(
      "href",
      "/book.html?id=2",
    );
  });

  test("3. 500 → сообщение об ошибке", async ({ page }) => {
    await mockBooksListError(page, 500);
    const booksPage = new BooksPage(page);
    await booksPage.goto();

    await expect(booksPage.error).toBeVisible();
    await expect(booksPage.error).toContainText("Не удалось загрузить книги");
    await expect(booksPage.items).toHaveCount(0);
    await expect(booksPage.loading).toBeHidden();
  });

  test("4. Клик на книгу → переход на /book.html?id=X", async ({ page }) => {
    const books = [{ id: 42, title: "DDD", author: "Eric Evans", year: 2003 }];
    await mockBooksList(page, books);
    await mockBook(page, books[0]);

    const booksPage = new BooksPage(page);
    await booksPage.goto();
    await booksPage.openBook("DDD");

    await expect(page).toHaveURL(/\/book\.html\?id=42$/);
  });
});
