import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { EyeIcon } from 'lucide-react';
import React from 'react';

const HomeScreen = () => {
  return (
    <>
      {/* Categories */}
      <div>
        <Label>Categories</Label>
        <div className='space-x-3'>
          <Badge>Everything</Badge>
          <Badge>Ebooks</Badge>
          <Badge>DIYs</Badge>
          <Badge>Coding</Badge>
        </div>
      </div>
      {/* Articles */}
      <div className='flex justify-between border-2 '>
        <div className='flex flex-row gap-2 p-4'>
          {/* image */}
          <div className='flex justify-center items-center'>
            <div className="bg-amber-100 w-40 h-40"></div>
          </div>
          <div className='mx-4 w-0.5 h-44 bg-black'></div>
          {/* data */}
          <div className='flex flex-col space-x-3'>
            <h3 className=''>Title</h3>
            <h5 className=''>date</h5>
            <h4 className=''>reacp</h4>
            <div className='mt-auto space-x-3'>
              <Badge>Everything</Badge>
              <Badge>Ebooks</Badge>
              <Badge>DIYs</Badge>
              <Badge>Coding</Badge>
            </div>
          </div>
        </div>
        {/* action button */}
        <div className='bg-amber-600 flex justify-between items-center p-2'>
          <EyeIcon className='text-white' />
        </div>
      </div>
    </>
  );
};

export default HomeScreen;