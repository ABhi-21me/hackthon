
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';

export default function LandingPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1744&auto=format&fit=crop')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.5)'
        }}
      />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-4xl space-y-8">
          <div className="space-y-6">
            <h1 className="text-6xl md:text-7xl font-bold font-poppins text-white mb-4">
              CareerForge AI
            </h1>
            <p className="text-3xl text-white/90 italic font-light">
              "Careers don't grow on trees — they grow on CareerForge"
            </p>
          </div>

          <div className="space-y-8 mt-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl">
                <i className="ri-ai-generate text-3xl text-primary mb-4"></i>
                <h3 className="text-xl font-semibold text-white mb-2">AI-Powered Analysis</h3>
                <p className="text-white/80">Intelligent career insights using advanced AI algorithms</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl">
                <i className="ri-road-map-line text-3xl text-primary mb-4"></i>
                <h3 className="text-xl font-semibold text-white mb-2">Personalized Paths</h3>
                <p className="text-white/80">Custom career roadmaps based on your skills and goals</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl">
                <i className="ri-profile-line text-3xl text-primary mb-4"></i>
                <h3 className="text-xl font-semibold text-white mb-2">Skill Analysis</h3>
                <p className="text-white/80">Comprehensive assessment of your technical profiles</p>
              </div>
            </div>
          </div>

          <Button 
            className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-xl rounded-full mt-8"
            onClick={() => setLocation('/register')}
          >
            Get Started
            <i className="ri-arrow-right-line ml-2"></i>
          </Button>

          <div className="mt-12 text-white/80 text-sm">
            Join thousands of developers in forging their perfect career path
          </div>
        </div>
      </div>
    </div>
  );
}
