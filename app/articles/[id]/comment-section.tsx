'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

interface Comment {
  id: string;
  userName: string;
  userEmail: string;
  content: string;
  createdAt: string;
}

interface CommentProps {
  articleId: number;
  updateCommentCount: (count: number) => void; // Add prop for updating comment count
}

const CommentSection: React.FC<CommentProps> = ({ articleId, updateCommentCount }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const response = await fetch(`/api/comments?articleId=${articleId}`);
        if (!response.ok) throw new Error('Failed to fetch comments');
        const data = await response.json();
        setComments(data.comments);
        updateCommentCount(data.comments.length); // Update comment count in parent
      } catch (error) {
        console.error('Error fetching comments:', error);
      }
    };
    fetchComments();
  }, [articleId, updateCommentCount]);

  const handleSubmit = async () => {
    try {
      const response = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ articleId, userName, userEmail, content }),
      });
      if (!response.ok) throw new Error('Failed to post comment');
      const data = await response.json();
      setComments([data.comment, ...comments]);
      updateCommentCount(comments.length + 1); // Update comment count after adding new comment
      setUserName('');
      setUserEmail('');
      setContent('');
    } catch (error) {
      alert('Error posting comment.');
    }
  };

  return (
    <div className="mt-8">
      <h2 className="text-lg font-semibold">Comments</h2>
      <div className="mt-4">
        <Input
          placeholder="Your name (optional)"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          className="mb-2"
        />
        <Input
          placeholder="Your email (optional, for Gravatar)"
          value={userEmail}
          onChange={(e) => setUserEmail(e.target.value)}
          className="mb-2"
        />
        <Textarea
          placeholder="Write your comment..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="mb-2"
        />
        <Button onClick={handleSubmit}>Post Comment</Button>
      </div>
      <div className="mt-4">
        {comments.map((comment) => (
          <div key={comment.id} className="border-b py-2">
            <p className="font-semibold">{comment.userName || 'Anonymous'}</p>
            <p>{comment.content}</p>
            <p className="text-sm text-gray-500">
              {new Date(comment.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentSection;