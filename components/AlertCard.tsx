import React from 'react';
import type { Alert } from '../types';
import { Calendar } from 'lucide-react';

interface AlertCardProps {
  alert: Alert;
}

export const AlertCard: React.FC<AlertCardProps> = ({ alert }) => {
  const dueDate = new Date(alert.dueDate);
  // Adjust for timezone to show correct date
  const utcDate = new Date(dueDate.getUTCFullYear(), dueDate.getUTCMonth(), dueDate.getUTCDate());

  return (
    <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-md flex items-start space-x-4">
      <div className="flex-shrink-0">
        <Calendar className="h-6 w-6 text-red-500" />
      </div>
      <div>
        <p className="font-bold text-red-800">
          Vencimento: {utcDate.toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
        <p className="text-sm text-red-700">{alert.description}</p>
      </div>
    </div>
  );
};
