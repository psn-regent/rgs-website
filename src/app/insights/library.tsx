"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { PostGrid } from "@/components/chapters";
import type { Article } from "@/content/articles";
export function Library({ posts }: { posts: Omit<Article, "body">[] }) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const results = posts.filter((post) =>
    [post.title, post.description, post.category]
      .join(" ")
      .toLowerCase()
      .includes(term),
  );
  return (
    <div className="wrap section" id="library">
      <div className="library-bar">
        <label>
          <Search size={22} />
          <input
            type="search"
            aria-label="Search insights"
            placeholder="Search by topic or title"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <p aria-live="polite">
          {results.length} {results.length === 1 ? "article" : "articles"}{" "}
          {term ? "found" : "to explore"}
        </p>
        {query && (
          <button className="text-link" onClick={() => setQuery("")}>
            Clear search
          </button>
        )}
      </div>
      {results.length ? (
        <PostGrid posts={results} />
      ) : (
        <p>
          Try a shorter search, such as “support”, “website” or “admissions”.
        </p>
      )}
    </div>
  );
}
