import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import React from 'react';

const LoginScreen = () => {
  return (
    <div className='flex justify-center items-center h-full'>
      <div className='flex flex-col gap-4 w-64'>
        <Label className='mx-auto'>Login if you are Jervi</Label>
        <Input type="email" placeholder="Email" />
        <Input type="password" placeholder="Password" />
        <Button>Continue</Button>
      </div>
    </div>
  );
};

export default LoginScreen;