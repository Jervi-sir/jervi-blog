'use client';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import React, { useState } from 'react';
import TagInput from './tag-input';
import WYSIWYGEditor from './wysiwyg-editor';
import { Button } from '@/components/ui/button';

const PostNewArticleScreen = () => {
  const [image, setImage] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [recap, setRecap] = useState('');
  const [content, setContent] = useState('');
  const [isGeneratingRecap, setIsGeneratingRecap] = useState(false);
  const tagSuggestions = ['nextjs', 'diy', 'web', 'coding', 'hardware', 'projects'];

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
      const response = await fetch('/api/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl, title, tags, recap, content }),
      });

      if (!response.ok) {
        const { error } = await response.json();
        throw new Error(error || 'Failed to publish article');
      }

      alert('Article published successfully!');
      // Reset form
      setTitle('');
      setTags([]);
      setRecap('');
      setContent('');
      setImage(null);
      setImageUrl('');
    } catch (error) {
      // @ts-ignore
      alert(`Error publishing article: ${error.message}`);
    }
  };

  return (
    <div>
      <div className="flex space-x-4 border px-4">
        <div className="border-r-1 py-4">
          {isUploading && <p className="text-sm text-gray-500 mt-2">Uploading...</p>}
          {image && !isUploading && (
            <div className='flex'>
              <img
                src={URL.createObjectURL(image)}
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
          <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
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
            className="text-sm  text-white rounded px-3 hover:bg-purple-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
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
          onChange={e => setRecap(e.target.value)}
        />
      </div>
      <div className="border border-t-0 py-4">
        <WYSIWYGEditor content={content} setContent={setContent} />
      </div>
      <div className="pt-4 flex justify-end">
        <Button
          className=" text-white rounded px-6 py-2 font-semibold transition-colors"
          onClick={handleSubmit}
        >
          Publish
        </Button>
      </div>
    </div>
  );
};

export default PostNewArticleScreen;
