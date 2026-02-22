import { useEffect, useState } from "react";
import api from "../../api/axios";

interface Book {
  id: number;
  title: string;
  coverImage: string;
  rating: number;
  author: {
    name: string;
  };
}

const Recommendation = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await api.get("/books?page=1&limit=12");

        // ✅ SESUAI RESPONSE BACKEND KAMU
        setBooks(res.data.data.books);
      } catch (error) {
        console.error("Failed to fetch books:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return (
    <section className="flex flex-col items-center pt-16">
      {/* TITLE */}
      <div className="w-full max-w-6xl px-6">
        <h2 className="text-2xl font-bold mb-8">Recommendation</h2>
      </div>

      {/* CARD GRID */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full max-w-6xl px-6">
        {loading && <p>Loading...</p>}

        {!loading &&
          books.map((book) => (
            <div
              key={book.id}
              className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition"
            >
              <img
                src={
                  book.coverImage !== "data"
                    ? book.coverImage
                    : "https://via.placeholder.com/200x300"
                }
                alt={book.title}
                className="w-full h-48 object-cover rounded-md"
              />

              <h3 className="mt-4 font-semibold line-clamp-2">{book.title}</h3>

              <p className="text-sm text-gray-500 mt-1">{book.author?.name}</p>

              <div className="mt-2 text-yellow-500 text-sm">
                ⭐ {book.rating}
              </div>
            </div>
          ))}
      </div>
    </section>
  );
};

export default Recommendation;
