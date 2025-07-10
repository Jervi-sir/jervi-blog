import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import React from 'react';

const ProfileScreen = () => {
  return (
    <>
    <div className='flex flex-col border-1 p-4 gap-4'>
      <div className='flex flex-row justify-between gap-4'>
        {/* details */}
        <div className='space-y-3 flex-1'>
          <Label>Details</Label>
          <div className='bg-amber-200 w-30 h-30'></div>
          {/* email */}
          <Input type="email" placeholder="Email" />
          {/* description */}
          <Textarea placeholder="Recap." />
        </div>
        <div className='w-0.5 h-full bg-black'></div>
        {/* password */}
        <div className='flex-1 space-y-4'>
          <Label>Password</Label>
          {/* old password */}
          <Input type="email" placeholder="Old Password" />
          {/* new password */}
          <Input type="email" placeholder="New Password" />
          {/* confirm password */}
          <Input type="email" placeholder="Confirm Password" />
        </div>
      </div>
      <Button>Save</Button>
    </div>
    </>
  );
};

export default ProfileScreen;