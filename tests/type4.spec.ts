import { expect, test } from "@playwright/test";
import { User } from "./types/User";
import { Product } from "./types/Product";
import { Todo } from "./types/Todo/Todo";


test("users", async ({ page }) => {
  await page.goto("https://jsonplaceholder.typicode.com/users");
  const response: User[] = await page.evaluate(async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    return res.json();
  });

  const body: User = response[0];

  // assertions
  expect(body).toHaveProperty("id");
  expect(body).toHaveProperty("name");
  expect(body).toHaveProperty("username");
  expect(body).toHaveProperty("email");
  expect(body.address.street).toBeDefined();
  expect(body.address.suite).toBeDefined();
  expect(body.address.city).toBeDefined();
  expect(body.address.zipcode).toBeDefined();

  expect(body.address.geo).toBeDefined();
  expect(body.address.geo.lat).toBeDefined();
  expect(body.address.geo.lng).toBeDefined();

  expect(body).toHaveProperty("phone");
  expect(body).toHaveProperty("website");
  expect(body).toHaveProperty("company");

  expect(body.company.name).toBeDefined();
  expect(body.company.catchPhrase).toBeDefined();
  expect(body.company.bs).toBeDefined();
});

test("products", async ({ page }) => {
  await page.goto("https://fakestoreapi.com/products/1");
  const response: Product = await page.evaluate(async () => {
    const res = await fetch("https://fakestoreapi.com/products/1");
    return res.json();
  });

  expect (response.id).toBe(1);
  expect (response.title).toBeDefined();
  expect (response.price).toBeDefined();
  expect (response.description).toBeDefined();
  expect (response.category).toBeDefined();
  expect (response.rating).toBeDefined();
  expect (response.rating.rate).toBeDefined();
  expect(response.image).toBeDefined();
  expect(response.rating.count).toBeDefined();
});

test("todos", async ({ page }) => {
  await page.goto("https://jsonplaceholder.typicode.com/todos/1");
  const todo: Todo = await page.evaluate(async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    return res.json();
  });

  expect(todo.userId).toBe(1);
  expect(todo.id).toBe(1);
  expect(todo.title).toBeDefined();
  expect(todo.completed).toBe(false)
});
//106