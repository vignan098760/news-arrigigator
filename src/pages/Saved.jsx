import { useState, useEffect } from "react";
import NewsCard from "../components/NewsCard";


export default function Saved() {
const [savedArticles, setSavedArticles] = useState([]);


useEffect(() => {
const saved = JSON.parse(localStorage.getItem("savedNews")) || [];
setSavedArticles(saved);
}, []);


return (
<div>
<h1 className="text-3xl font-bold mb-6">Saved Articles</h1>
{savedArticles.length === 0 ? (
<p className="text-gray-600">No saved articles yet.</p>
) : (
<div className="grid md:grid-cols-3 gap-6">
{savedArticles.map((article, idx) => (
<NewsCard key={idx} article={article} />
))}
</div>
)}
</div>
);
}