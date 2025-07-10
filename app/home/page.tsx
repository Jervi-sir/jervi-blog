'use client'

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { EyeIcon } from 'lucide-react';
import React, { useEffect, useState } from 'react';

interface Article {
  id: number;
  title: string;
  coverImage: string | null;
  tags: string[];
  createdAt: string;
  recap?: string;
  slug?: string;
}

const HomeScreen = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      const res = await fetch('/home/api/articles');
      if (!res.ok) return;
      const { articles } = await res.json();
      setArticles(articles);
      setLoading(false);
    };
    fetchArticles();
  }, []);

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <Label>Categories</Label>
        <div className="space-x-3 mt-2">
          <Badge>Everything</Badge>
          <Badge>Ebooks</Badge>
          <Badge>DIYs</Badge>
          <Badge>Coding</Badge>
        </div>
      </div>
      {/* Articles List */}
      {articles.map((a) => (
        <div
          key={a.id}
          className="flex justify-between border-1 rounded-2xl shadow p-2 bg-white"
        >
          <div className="flex flex-row gap-2 p-4 py-2">
            {/* Image */}
            <div className="flex justify-center items-center">
              {a.coverImage ? (
                <img
                  src={a.coverImage}
                  className="bg-amber-100 w-40 h-40 object-cover rounded-xl"
                  alt={a.title}
                />
              ) : (
                <div className="bg-amber-100 w-40 h-40 rounded-xl" />
              )}
            </div>
            <div className="mx-4 w-0.5 h-44 bg-black/20"></div>
            {/* Data */}
            <div className="flex flex-col w-72">
              <h3 className="text-xl font-bold mb-1">{a.title}</h3>
              <h5 className="text-xs text-gray-400 mb-2">
                {new Date(a.createdAt).toLocaleDateString()}
              </h5>
              <div className="text-gray-700 line-clamp-4 text-sm mb-2">{a.recap}</div>
              <div className="mt-auto space-x-2">
                {a.tags?.map((tag) =>
                  tag ? (
                    <Badge key={tag}>{tag}</Badge>
                  ) : null
                )}
              </div>
            </div>
          </div>
          {/* Action Button */}
          <div className="bg-amber-600 flex justify-between items-center p-2 rounded-xl">
            <Button
              size="icon"
              className="bg-transparent hover:bg-amber-700"
              onClick={() => window.location.href = `/articles/${a.id}`}
            >
              <EyeIcon className="text-white" />
            </Button>
          </div>
        </div>
      ))}
      {!articles.length && <div className="p-8 text-gray-500">No articles found.</div>}
    </div>
  );
};

export default HomeScreen;
