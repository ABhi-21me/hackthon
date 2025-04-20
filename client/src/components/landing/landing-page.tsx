
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';

export default function LandingPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-primary/5 to-primary/10">
      <div className="text-center max-w-3xl px-4 space-y-8">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/20 blur-3xl -z-10"></div>
          <h1 className="text-5xl md:text-6xl font-bold font-poppins text-primary mb-4">
            CareerForge AI
          </h1>
          <p className="text-2xl text-gray-600 italic mb-6">
            "Forging futures with artificial intelligence"
          </p>
        </div>
        
        <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden mb-8">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1744&auto=format&fit=crop"
            alt="AI Technology" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>

        <Button 
          className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-xl rounded-full"
          onClick={() => setLocation('/dashboard')}
        >
          Get Started
          <i className="ri-arrow-right-line ml-2"></i>
        </Button>
      </div>
    </div>
  );
}
