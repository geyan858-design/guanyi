import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { RecipeWorkshopSection } from '../components/RecipeWorkshopSection';

const RecipeLibrary: React.FC = () => {
  return (
    <main className="pt-24 pb-32 px-6 max-w-screen-md mx-auto min-h-screen space-y-6">
      <Link
        to="/discovery"
        className="inline-flex items-center gap-1 text-xs text-outline font-serif hover:text-primary"
      >
        <Icons.ChevronLeft size={14} /> 返回探索
      </Link>
      <RecipeWorkshopSection variant="full" />
    </main>
  );
};

export default RecipeLibrary;
