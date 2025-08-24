import { Home, GraduationCap, TrendingUp, Heart } from 'lucide-react';
import { Link, useLocation } from 'wouter';

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { path: '/', label: 'Главная', icon: Home, testId: 'nav-home' },
    { path: '/courses', label: 'Курсы', icon: GraduationCap, testId: 'nav-courses' },
    { path: '/forecast', label: 'Прогноз', icon: TrendingUp, testId: 'nav-forecast' },
    { path: '/practices', label: 'Практики', icon: Heart, testId: 'nav-practices' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-purple-900 to-purple-800 backdrop-blur-lg border-t border-white/20 px-4 py-2 z-30">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          
          return (
            <Link key={item.path} href={item.path}>
              <div 
                className={`flex flex-col items-center py-2 px-3 transition-colors cursor-pointer ${
                  isActive 
                    ? 'text-yellow-300' 
                    : 'text-white/70 hover:text-white'
                }`}
                data-testid={item.testId}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-xs font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}