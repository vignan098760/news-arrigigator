const API_URL = import.meta.env.VITE_API_URL;


export async function getTopHeadlines() {
const res = await fetch(`${API_URL}/news/top-headlines`);
return res.json();
}


export async function getNewsByCategory(category) {
const res = await fetch(`${API_URL}/news/category/${category}`);
return res.json();
}