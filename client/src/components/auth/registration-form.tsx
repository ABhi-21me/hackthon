
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';

export default function RegistrationForm() {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    designation: '',
    hackerrank: '',
    leetcode: '',
    codeforces: '',
    github: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);
    setLocation('/dashboard');
  };

  return (
    <Card className="w-full max-w-lg p-6 space-y-6">
      <h2 className="text-2xl font-bold text-center">Complete Your Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Input
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
        </div>
        <div>
          <Input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
        </div>
        <div>
          <Input
            placeholder="Current Designation"
            value={formData.designation}
            onChange={(e) => setFormData({...formData, designation: e.target.value})}
            required
          />
        </div>
        <div>
          <Input
            placeholder="HackerRank Profile URL"
            value={formData.hackerrank}
            onChange={(e) => setFormData({...formData, hackerrank: e.target.value})}
          />
        </div>
        <div>
          <Input
            placeholder="LeetCode Profile URL"
            value={formData.leetcode}
            onChange={(e) => setFormData({...formData, leetcode: e.target.value})}
          />
        </div>
        <div>
          <Input
            placeholder="CodeForces Profile URL"
            value={formData.codeforces}
            onChange={(e) => setFormData({...formData, codeforces: e.target.value})}
          />
        </div>
        <div>
          <Input
            placeholder="GitHub Profile URL"
            value={formData.github}
            onChange={(e) => setFormData({...formData, github: e.target.value})}
          />
        </div>
        <Button type="submit" className="w-full">Complete Registration</Button>
      </form>
    </Card>
  );
}
