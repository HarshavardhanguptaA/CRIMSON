const iconPaths = {
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16',
  brackets: 'M8 4H4v16h4m8-16h4v16h-4M10 12h4',
  web: 'M3 5h18v14H3zM3 9h18m-14 4h4m-4 3h7',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  pulse: 'M2 12h5l3-7 4 14 3-7h5',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3',
  layers: 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5',
  target: 'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6m-6-3a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  file: 'M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h8',
  chevron: 'm9 5 7 7-7 7',
};

export function Icon({ name, className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  );
}

export const lionIcon = import.meta.env.BASE_URL + 'cyber-lion-icon.png';
export const lionSymbol = import.meta.env.BASE_URL + 'cyber-lion-symbol.png';

export const lionSources = [512, 1024].map(width => import.meta.env.BASE_URL + 'cyber-lion-' + width + '.webp ' + width + 'w').join(', ');
