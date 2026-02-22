import { useEffect, useState } from "react";
import api from "../../api/axios";

interface Author {
  id: number;
  name: string;
  bio: string;
  bookCount: number;
  accumulatedScore: number;
}

const Author = () => {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        const res = await api.get("/authors");
        setAuthors(res.data.data.authors);
      } catch (error) {
        console.error("Failed to fetch authors:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAuthors();
  }, []);

  return (
    <section className="pt-16 flex flex-col items-center">
      <div className="w-full max-w-6xl px-6">
        <h2 className="text-2xl font-bold mb-10">Popular Authors</h2>

        {/* CARD AUTHOR */}
        {loading && <p>Loading...</p>}

        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {authors.map((author) => (
              <div
                key={author.id}
                className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition"
              >
                {/* Avatar Initial */}
                <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold mb-4">
                  {author.name.charAt(0)}
                </div>

                <h3 className="text-lg font-semibold">{author.name}</h3>

                <p className="text-sm text-gray-600 mt-2 line-clamp-4">
                  {author.bio}
                </p>

                <div className="mt-4 flex justify-between text-sm text-gray-500">
                  <span>📚 {author.bookCount} Books</span>
                  <span>⭐ {author.accumulatedScore}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Author;
