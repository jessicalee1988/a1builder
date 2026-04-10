import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (pathnames.length === 0) return null;

  const labels: Record<string, string> = {
    vocabulary: 'Từ vựng',
    pronunciation: 'Phát âm',
    grammar: 'Ngữ pháp',
    quiz: 'Luyện tập',
  };

  return (
    <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-2 text-sm font-black text-pink-300">
      <Link to="/" className="hover:text-deep-pink transition-colors flex items-center gap-1">
        <Home size={14} />
        Trang chủ
      </Link>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        const label = labels[name] || name;

        return (
          <div key={name} className="flex items-center gap-2">
            <ChevronRight size={14} />
            {isLast ? (
              <span className="text-deep-pink">{label}</span>
            ) : (
              <Link to={routeTo} className="hover:text-deep-pink transition-colors">
                {label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
};
