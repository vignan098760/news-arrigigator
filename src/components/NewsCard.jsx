export default function NewsCard({ article }) {
  const handleSave = () => {
    const saved = JSON.parse(localStorage.getItem("savedNews")) || [];
    saved.push(article);
    localStorage.setItem("savedNews", JSON.stringify(saved));
    alert("Article saved!");
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 flex flex-col overflow-hidden">
      {article.urlToImage && (
        <img
          src={article.urlToImage}
          alt={article.title}
          className="h-52 w-full object-cover"
        />
      )}
      <div className="p-5 flex flex-col flex-grow">
        <h2 className="text-lg font-semibold mb-2 line-clamp-2">{article.title}</h2>
        <p className="text-sm text-gray-600 flex-grow line-clamp-3">{article.description}</p>
        <div className="mt-4 flex justify-between items-center">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Read more
          </a>
          <button
            onClick={handleSave}
            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
