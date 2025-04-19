import { Link } from 'wouter';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
                <span className="text-white font-bold font-poppins text-xs">CF</span>
              </div>
              <span className="ml-2 text-md font-poppins font-bold text-primary">CareerForge</span>
              <span className="ml-1 text-xs text-[#FF6B6B] font-mono">AI</span>
            </div>
            <p className="text-gray-500 text-xs mt-1">Guiding your career with AI-powered insights</p>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-primary">
              <i className="ri-linkedin-box-fill text-xl"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-primary">
              <i className="ri-twitter-fill text-xl"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-primary">
              <i className="ri-instagram-fill text-xl"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-primary">
              <i className="ri-facebook-circle-fill text-xl"></i>
            </a>
          </div>
        </div>
        
        <div className="mt-6 border-t border-gray-100 pt-6 flex flex-col md:flex-row text-xs text-gray-500">
          <div className="flex space-x-4 mb-3 md:mb-0">
            <Link href="/privacy">
              <a className="hover:text-primary">Privacy Policy</a>
            </Link>
            <Link href="/terms">
              <a className="hover:text-primary">Terms of Service</a>
            </Link>
            <Link href="/cookies">
              <a className="hover:text-primary">Cookie Policy</a>
            </Link>
          </div>
          <div className="md:ml-auto">
            © {new Date().getFullYear()} CareerForge AI. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
