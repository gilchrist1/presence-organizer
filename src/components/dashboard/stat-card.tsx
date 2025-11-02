import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  titre: string;
  valeur: string | number;
  variation?: string;
  description?: string;
  variant?: 'default' | 'dark';
}

export function StatCard({ titre, valeur, variation, description, variant = 'default' }: StatCardProps) {
  const isNegative = variation?.startsWith('-');
  const isPositive = variation?.startsWith('+');

  return (
    <Card className={cn(
      'p-6',
      variant === 'dark' && 'bg-black text-white border-black'
    )}>
      <p className={cn(
        'text-sm font-medium mb-3',
        variant === 'dark' ? 'text-gray-300' : 'text-muted-foreground'
      )}>
        {titre}
      </p>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-4xl font-bold mb-1">{valeur}</p>
          {variation && (
            <p className={cn(
              'text-sm',
              variant === 'dark' ? 'text-gray-400' : 'text-muted-foreground'
            )}>
              {variation}
            </p>
          )}
          {description && (
            <p className={cn(
              'text-sm',
              variant === 'dark' ? 'text-gray-400' : 'text-muted-foreground'
            )}>
              {description}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}
