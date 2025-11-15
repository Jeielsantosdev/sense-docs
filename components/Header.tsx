
import React from 'react';
import { FileScan } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center">
        <FileScan className="h-8 w-8 text-brand-primary" />
        <h1 className="ml-3 text-2xl font-bold text-brand-secondary">
          SenseDoc
        </h1>
      </div>
    </header>
  );
};
