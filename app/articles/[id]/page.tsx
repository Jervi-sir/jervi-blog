'use client';

import { Badge } from '@/components/ui/badge';
import { EyeIcon, MessageSquareText, SaveIcon, ThumbsUp } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import CommentSection from './comment-section';
import { useCreateBlockNote } from '@blocknote/react'; // Import BlockNote hook
import '@blocknote/core/fonts/inter.css'; // BlockNote styles
import '@blocknote/mantine/style.css';
import { Article } from '@/types/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useSession } from "next-auth/react"

const ArticleScreen = () => {
  const params = useParams();
  const id = params.id as string; // Get id from dynamic route /articles/[id]
  // const { data: session, status } = useSession();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [commentCount, setCommentCount] = useState(0);
  const [htmlContent, setHtmlContent] = useState<string>(''); // Store HTML content

  // Initialize BlockNote editor (headless, for conversion only)
  const editor = useCreateBlockNote();

  useEffect(() => {
    if (id) {
      const fetchArticle = async () => {
        try {
          const response = await fetch(`/api/articles/${id}`);
          if (!response.ok) throw new Error('Failed to fetch article');
          const { article } = await response.json();
          setArticle(article);

          // Convert BlockNote content (JSON) to HTML
          if (article.content) {
            try {
              const blocks = JSON.parse(article.content); // Parse JSON content
              const html = await editor.blocksToHTMLLossy(blocks); // Convert to HTML
              setHtmlContent(html);
            } catch (error) {
              console.error('Error converting BlockNote content to HTML:', error);
              setHtmlContent('<p>Error rendering content</p>');
            }
          }
        } catch (error) {
          console.error('Error fetching article:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchArticle();
    }
  }, [id, editor]);

  // Update comment count (passed from CommentSection)
  const updateCommentCount = (count: number) => {
    setCommentCount(count);
  };

  if (loading /* || status === 'loading' */) return <p>Loading...</p>;
  if (!article) return <p>Article not found</p>;

  const tagsArray = article.tags ? JSON.parse(article.tags) : [];
  const formattedDate = new Date(article.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      <div className="border-b-1 p-3">
        <h1 className="text-2xl font-bold">{article.title}</h1>
      </div>
      <div className="max-w-4xl mx-auto p-4">

        {/* Important Info - Now Responsive */}
        <div className="flex flex-col md:flex-row gap-5">
          {/* Image */}
          <div className="w-full md:w-auto">
            {article.coverImage ? (
              <Image
                src={article.coverImage}
                alt={article.title}
                width={260}
                height={260}
                className="rounded object-cover w-full h-auto md:w-[260px] md:h-[260px]"
              />
            ) : (
              <div className="w-full h-48 md:w-[260px] md:h-[260px] bg-amber-200 rounded"></div>
            )}
          </div>
          {/* Details */}
          <div className="flex flex-col flex-grow">
            {/* Title */}
            <h1 className="text-3xl font-bold">{article.title}</h1>
            {/* Date */}
            <h5 className="text-sm text-gray-500 mt-1">{formattedDate}</h5>
            {/* Recap */}
            <h4 className="text-base text-gray-700 mt-2">{article.recap}</h4>
            {/* Stats */}
            <div className="flex flex-row flex-wrap gap-4 mt-3">
              {[
                { stat: article.views, icon: EyeIcon },
                { stat: commentCount, icon: MessageSquareText },
                { stat: article.likes, icon: ThumbsUp },
                { stat: 0, icon: SaveIcon }, // Placeholder for save/bookmark feature
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <item.icon size={20} className="text-gray-600" />
                  <span>{item.stat}</span>
                </div>
              ))}
            </div>
            {/* Categories/Tags */}
            <div className="mt-3 space-x-3">
              {tagsArray.length > 0 ? (
                tagsArray.map((tag: string, index: number) => (
                  <Badge key={index} variant="secondary">
                    {tag}
                  </Badge>
                ))
              ) : (
                <Badge variant="secondary">No tags</Badge>
              )}
            </div>
            {/* Edit Button for Admins */}
            {/* {session?.user?.role === 'admin' && (
            <div className="mt-3">
              <Link href={`/articles/edit?articleId=${article.id}`}>
                <Button variant="outline">Edit Article</Button>
              </Link>
            </div>
          )} */}
          </div>
        </div>
        {/* Content */}
        <div
          className="prose mt-8 max-w-none" // `max-w-none` allows it to take the full width of its parent
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
        {/* Comments */}
        <CommentSection articleId={article.id} updateCommentCount={updateCommentCount} />
      </div>
    </>

  );
};

export default ArticleScreen;