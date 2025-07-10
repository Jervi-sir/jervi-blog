'use client';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import React, { useState, useEffect } from 'react';
import TagInput from './tag-input';
import WYSIWYGEditor from './wysiwyg-editor';
import { Button } from '@/components/ui/button';
// import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface Article {
  id: string;
  title: string;
  tags: string[] | null;
  recap: string;
  content: string;
  coverImage: string | null;
}

interface ArticleFormScreenProps {
  articleId?: number | null;
}

const ArticleFormScreen: React.FC<ArticleFormScreenProps> = ({ articleId = null }) => {
  // const { data: session, status } = useSession();
  const router = useRouter();
  const [image, setImage] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [recap, setRecap] = useState('');
  const [content, setContent] = useState('');
  const [isGeneratingRecap, setIsGeneratingRecap] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const tagSuggestions = ['nextjs', 'diy', 'web', 'coding', 'hardware', 'projects'];

  // Fetch article data for editing
  useEffect(() => {
    if (articleId) {
      setIsLoading(true);
      const fetchArticle = async () => {
        try {
          const response = await fetch(`/api/articles/${articleId}`);
          if (!response.ok) throw new Error('Failed to fetch article');
          const { article }: { article: Article } = await response.json();
          setTitle(article.title);
          // @ts-ignore
          setTags(article.tags ? JSON.parse(article.tags) : []);
          setRecap(article.recap || '');
          setContent(article.content.replace(article.recap || '', '').trim());
          setImageUrl(article.coverImage || '');
        } catch (error) {
          alert('Error fetching article');
        } finally {
          setIsLoading(false);
        }
      };
      fetchArticle();
    }
  }, [articleId]);

  const handleImageSelectAndUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImage(file);
    setIsUploading(true);
    const body = new FormData();
    body.append('file', file);

    try {
      const response = await fetch('/api/upload', { method: 'POST', body });
      if (!response.ok) throw new Error('Image upload failed');
      const data = await response.json();
      setImageUrl(data.url);
    } catch (error) {
      alert('There was an error uploading the image.');
      setImage(null);
      setImageUrl('');
    } finally {
      setIsUploading(false);
    }
  };

  const handleGenerateRecap = async () => {
    if (!content) {
      alert('Please write some article content first.');
      return;
    }
    setIsGeneratingRecap(true);
    try {
      const response = await fetch('/api/generate-recap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });
      if (!response.ok) throw new Error('Failed to generate recap.');
      const data = await response.json();
      setRecap(data.recap);
    } catch (error) {
      alert('There was an error generating the recap.');
    } finally {
      setIsGeneratingRecap(false);
    }
  };

  const handleSubmit = async () => {
    if (!imageUrl) {
      alert('Please select and upload a thumbnail image.');
      return;
    }
    if (!title.trim() || !content.trim() || !recap.trim()) {
      alert('Please fill in all fields (title, content, recap).');
      return;
    }

    try {
      const url = articleId ? `/api/articles/${articleId}` : '/api/articles';
      const method = articleId ? 'PUT' : 'POST';
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl, title, tags, recap, content }),
      });

      if (!response.ok) {
        const { error } = await response.json();
        throw new Error(error || `Failed to ${articleId ? 'update' : 'publish'} article`);
      }

      alert(`Article ${articleId ? 'updated' : 'published'} successfully!`);
      if (!articleId) {
        // Reset form for new article
        setTitle('');
        setTags([]);
        setRecap('');
        setContent('');
        setImage(null);
        setImageUrl('');
      }
      router.push('/articles');
    } catch (error) {
      alert(`Error ${articleId ? 'updating' : 'publishing'} article: ${(error as Error).message}`);
    }
  };

  // if (status === 'loading' || isLoading) return <p>Loading...</p>;
  // if (!session || session.user.role !== 'admin') {
  //   return <p>Access denied. Admins only.</p>;
  // }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{articleId ? 'Edit Article' : 'Create New Article'}</h1>
      <div className="flex space-x-4 border px-4">
        <div className="border-r-1 py-4">
          {isUploading && <p className="text-sm text-gray-500 mt-2">Uploading...</p>}
          {(image || imageUrl) && !isUploading && (
            <div className="flex">
              <img
                src={image ? URL.createObjectURL(image) : imageUrl}
                alt="thumbnail"
                className="rounded w-32 h-32 object-cover"
              />
            </div>
          )}
          <input
            id="thumbnail-upload"
            type="file"
            accept="image/*"
            onChange={handleImageSelectAndUpload}
            disabled={isUploading}
            className="text-sm"
          />
        </div>
        <div className="flex flex-col space-y-2 flex-grow py-4">
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
          <TagInput tags={tags} setTags={setTags} suggestions={tagSuggestions} />
        </div>
      </div>
      <div className="border border-t-0">
        <div className="flex justify-between items-center p-4">
          <label htmlFor="recap" className="font-semibold text-sm">
            Recap
          </label>
          <Button
            onClick={handleGenerateRecap}
            className="text-sm text-white rounded px-3 hover:bg-purple-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            disabled={isGeneratingRecap}
          >
            {isGeneratingRecap ? 'Generating...' : '✨ Generate with Gemini'}
          </Button>
        </div>
        <Textarea
          id="recap"
          className="border-none focus-visible:ring-0 !outline-none px-4"
          placeholder="A short summary of the article..."
          value={recap}
          onChange={(e) => setRecap(e.target.value)}
        />
      </div>
   
      <div className="border border-t-0 py-4">
        <WYSIWYGEditor content={content} setContent={setContent} />
      </div>
      <div className="pt-4 flex justify-end">
        <Button
          className="text-white rounded px-6 py-2 font-semibold transition-colors"
          onClick={handleSubmit}
        >
          {articleId ? 'Update' : 'Publish'}
        </Button>
      </div>
    </div>
  );
};

export default ArticleFormScreen;