
import { test, expect } from '@playwright/test';

import postComment  from './types/Coments'; // default import
import {Album} from './types/Album'; // named import
import {DogImage} from './types/DogImage';
import {CatFact} from './types/CatFact';
import {Advice} from './types/AdviceSlip';
import {Joke} from './types/Jokes';
import { RandomUser } from './types/RandomUser';
import { Quote } from './types/Quote';
import {RonSwansonQuote} from './types/RonSwansonQuote';


test('fetch the first comment', async ({ page }) => {
    const response = await page.request.get('https://jsonplaceholder.typicode.com/comments/1');
    const comment: postComment = await response.json();

    expect(comment.postId).toBe(1);
    expect(comment.id).toBe(1);
    expect(comment.name).toBeDefined();
    expect(comment.email).toBeDefined();
    expect(comment.body).toBeDefined();
});

test('fetch the first album', async ({ page }) => {
    const response = await page.request.get('https://jsonplaceholder.typicode.com/albums/1');
    const album: Album = await response.json();

    expect(album.userId).toBe(1);
    expect(album.id).toBe(1);
    expect(album.title).toBeDefined();
});

test('fetch the first dog image', async ({ page }) => {
    const response = await page.request.get('https://dog.ceo/api/breeds/image/random');
    const dogImage: DogImage = await response.json();

    expect(dogImage.message).toBeDefined();
    expect(dogImage.status).toBe('success');
});

test('fetch the first cat fact', async ({ page }) => {
    const response = await page.request.get('https://catfact.ninja/fact');
    const catFact: CatFact = await response.json();

    expect(catFact.fact).toBeDefined();
    expect(catFact.length).toBeGreaterThan(0);

})  

test('fetch the first advice', async ({ page }) => {
    const response = await page.request.get('https://api.adviceslip.com/advice');
    const advice: Advice = await response.json();

    expect(advice.slip.id).toBeGreaterThan(0);
    expect(advice.slip.advice).toBeDefined();
})

test('Jokes api', async ({ page }) => {
    const response = await page.request.get('https://api.chucknorris.io/jokes/random');
    const joke:Joke = await response.json();
    console.log(joke);
    expect(joke.value).toBeDefined();
    expect(joke.icon_url).toBeDefined();
    expect(joke.url).toBeDefined();
    expect(joke.categories).toHaveLength(0);
});

test('random user', async ({ page }) => {
    const response = await page.request.get('https://randomuser.me/api/');
    const results = await response.json();
    const user: RandomUser = results.results[0];
        expect(user.name.title).toBeDefined();
        expect(user.name.first).toBeDefined();
        expect(user.name.last).toBeDefined();    
        expect(user.email).toBeDefined();
        expect(user.phone).toBeDefined();
        expect(user.cell).toBeDefined();
        expect(user.picture.large).toBeDefined();
        expect(user.picture.medium).toBeDefined();
        expect(user.picture.thumbnail).toBeDefined();
});

test("quote", async ({ page }) => {
    const response = await page.request.get('https://api.kanye.rest/');
    const quote: Quote = await response.json();
    expect(quote.quote).toBeDefined();
})

test("Ron Swanson Quotes", async ({ page }) => {
    const response = await page.request.get('https://ron-swanson-quotes.herokuapp.com/v2/quotes');
    const results= await response.json();
    const ronSwansonQuote: RonSwansonQuote = {data:results};

    expect(ronSwansonQuote.data[0]).toBeDefined();
    expect(ronSwansonQuote.data).toHaveLength(1);

})