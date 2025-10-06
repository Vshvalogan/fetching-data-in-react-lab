// src/services/starshipService.js

const BASE_URL = 'https://swapi.dev/api/starships/';

export async function index() {
  let url = BASE_URL;
  const all = [];
  try {
    while (url) {
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch starships.');
      const data = await res.json();
      all.push(...data.results);
      url = data.next; 
    }
    return all;
  } catch (err) {
    console.error(err);
    return [];
  }
}
