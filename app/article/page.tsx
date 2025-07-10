import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { EyeIcon, MessageSquareText, SaveIcon, ThumbsUp } from 'lucide-react';
import React from 'react';

const ArticleScreen = () => {
  return (
    <>
      {/* important info */}
      <div className='flex flex-row gap-5'>
        {/* Image */}
        <div className='w-40 h-40 bg-amber-200'></div>
        {/* details */}
        <div>
          {/* title */}
          <h1>Title</h1>
          {/* date */}
          <h5>date</h5>
          {/* recap */}
          <h4>Recap</h4>
          {/* stats */}
          <div className='flex flex-row gap-4'>
            {[
              { stat: 12, icon: EyeIcon },
              { stat: 12, icon: MessageSquareText },
              { stat: 12, icon: ThumbsUp },
              { stat: 12, icon: SaveIcon },
            ].map((item, index) => (
              <div className='flex items-center gap-2'>
                <item.icon size={20} />
                <span>{item.stat}</span>
              </div>
            ))}
          </div>
          {/* categories */}
          <div className='mt-auto space-x-3'>
            <Badge>Everything</Badge>
            <Badge>Ebooks</Badge>
            <Badge>DIYs</Badge>
            <Badge>Coding</Badge>
          </div>
        </div>

      </div>
      {/* text */}
      <div>
        Content
      </div>
    </>
  );
};

export default ArticleScreen;