import { useEffect, useState } from 'react';

function getPerPage(): number {
  if (typeof window === 'undefined') return 4;
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

export function useItemsPerPage(): number {
  const [perPage, setPerPage] = useState<number>(getPerPage);

  useEffect(() => {
    const onResize = () => setPerPage(getPerPage());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return perPage;
}
