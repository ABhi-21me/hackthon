
import { Button } from '@/components/ui/button';
import { useNavigate } from 'wouter';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
      <div className="text-center max-w-2xl px-4">
        <h1 className="text-4xl md:text-5xl font-bold font-poppins text-primary mb-4">
          Welcome to Elevana AI
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Your AI-powered career guidance platform to help you navigate and excel in your professional journey
        </p>
        <Button 
          className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-full"
          onClick={() => navigate('/dashboard')}
        >
          Get Started
          <i className="ri-arrow-right-line ml-2"></i>
        </Button>
      </div>
    </div>
  );
}
