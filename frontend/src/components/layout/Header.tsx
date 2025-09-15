import { BriefcaseBusiness } from 'lucide-react';

export const Header = () => (
  <header className="bg-white shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center">
          <BriefcaseBusiness className="h-8 w-8 text-blue-600" />
          <span className="ml-3 text-xl font-semibold text-gray-800">
            Ministry of Corporate Affairs
          </span>
        </div>
      </div>
    </div>
  </header>
);