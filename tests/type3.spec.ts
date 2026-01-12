interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

import { test, expect } from "@playwright/test";

test("fetch the first post", async ({ page }) => {
  await page.goto("https://jsonplaceholder.typicode.com/posts/1");
  const response = await page.evaluate(async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
      method: "GET",
    });
    return res.json();
  });

  console.log(response);

  // assert the response structure

  expect(response).toHaveProperty("userId");
  expect(response).toHaveProperty("id");
  expect(response).toHaveProperty("title");
  expect(response).toHaveProperty("body");
});


test('example.com', async ({ page }) => {
  await page.goto('https://example.com');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Example Domain/);
  
  const title: string = await page.title();
  console.log(title);
  expect(title).toBe('Example Domain');



  const heading = page.locator('h1');
  await expect(heading).toContainText('Example Domain');
  await expect(page.locator('h1')).toHaveCount(1);

});


