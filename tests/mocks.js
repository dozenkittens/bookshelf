async function mockBooksList(page, books) {
  await page.route("**/api/books", async (route) => {
    if (route.request().method() === "GET") {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(books),
      });
    } else {
      await route.continue();
    }
  });
}

async function mockBooksListError(page, status = 500) {
  await page.route("**/api/books", async (route) => {
    if (route.request().method() === "GET") {
      await route.fulfill({
        status,
        contentType: "application/json",
        body: JSON.stringify({ error: "Server error" }),
      });
    } else {
      await route.continue();
    }
  });
}

async function mockBook(page, book) {
  await page.route("**/api/books/*", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(book),
    });
  });
}

async function mockCreateBookSuccess(page, book) {
  await page.route("**/api/books", async (route) => {
    if (route.request().method() === "POST") {
      await route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify(book),
      });
    } else {
      await route.continue();
    }
  });
}

module.exports = {
  mockBooksList,
  mockBooksListError,
  mockBook,
  mockCreateBookSuccess,
};
