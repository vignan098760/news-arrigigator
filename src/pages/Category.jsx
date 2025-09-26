import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getNewsByCategory } from "../services/api";
import NewsCard from "../components/NewsCard";


export default function Category() {
const { name } = useParams();
const [articles, setArticles] = useState([]);
const [loading, setLoading] = useState(true);


useEffect(() => {
getNewsByCategory(name).then((res) => {
setArticles(res);
setLoading(false);
});
}, [name]);


if (loading) return <p className="text-center text-lg">Loading {name} news...</p>;


return (
<div>
<h1 className="text-3xl font-bold mb-6 capitalize">{name} News</h1>
<div className="grid md:grid-cols-3 gap-6">
{articles.map((article, idx) => (
<NewsCard key={idx} article={article} />
))}
</div>
</div>
);
}