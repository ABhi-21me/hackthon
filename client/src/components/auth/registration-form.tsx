
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function RegistrationForm() {
  const [, setLocation] = useLocation();
  const [customPlatform, setCustomPlatform] = useState({ name: '', url: '' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    designation: '',
    hackerrank: '',
    leetcode: '',
    codeforces: '',
    codechef: '',
    geeksforgeeks: '',
    kaggle: '',
    github: '',
    customPlatforms: [] as { name: string; url: string }[]
  });

  const designations = [
    "Software Engineer",
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Data Scientist",
    "DevOps Engineer",
    "ML Engineer",
    "Product Manager",
    "UI/UX Designer",
    "Other"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setLocation('/dashboard');
  };

  const addCustomPlatform = () => {
    if (customPlatform.name && customPlatform.url) {
      setFormData({
        ...formData,
        customPlatforms: [...formData.customPlatforms, customPlatform]
      });
      setCustomPlatform({ name: '', url: '' });
    }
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
          <Select 
            value={formData.designation} 
            onValueChange={(value) => setFormData({...formData, designation: value})}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select Designation" />
            </SelectTrigger>
            <SelectContent>
              {designations.map((designation) => (
                <SelectItem key={designation} value={designation.toLowerCase()}>
                  {designation}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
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
            placeholder="CodeChef Profile URL"
            value={formData.codechef}
            onChange={(e) => setFormData({...formData, codechef: e.target.value})}
          />
        </div>
        <div>
          <Input
            placeholder="GeeksForGeeks Profile URL"
            value={formData.geeksforgeeks}
            onChange={(e) => setFormData({...formData, geeksforgeeks: e.target.value})}
          />
        </div>
        <div>
          <Input
            placeholder="Kaggle Profile URL"
            value={formData.kaggle}
            onChange={(e) => setFormData({...formData, kaggle: e.target.value})}
          />
        </div>
        <div>
          <Input
            placeholder="GitHub Profile URL"
            value={formData.github}
            onChange={(e) => setFormData({...formData, github: e.target.value})}
          />
        </div>
        
        <div className="space-y-2">
          <h3 className="text-sm font-medium">Add Another Platform</h3>
          <div className="flex gap-2">
            <Input
              placeholder="Platform Name"
              value={customPlatform.name}
              onChange={(e) => setCustomPlatform({...customPlatform, name: e.target.value})}
            />
            <Input
              placeholder="Profile URL"
              value={customPlatform.url}
              onChange={(e) => setCustomPlatform({...customPlatform, url: e.target.value})}
            />
            <Button type="button" onClick={addCustomPlatform}>Add</Button>
          </div>
        </div>

        {formData.customPlatforms.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Added Platforms</h3>
            {formData.customPlatforms.map((platform, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="font-medium">{platform.name}:</span>
                <span className="text-sm text-gray-600">{platform.url}</span>
              </div>
            ))}
          </div>
        )}

        <Button type="submit" className="w-full">Complete Registration</Button>
      </form>
    </Card>
  );
}
