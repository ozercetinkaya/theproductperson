export default function ProductDoodle({ kind }) {
  return <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === 'growth' && <><path d="M18 15h64a7 7 0 0 1 7 7v48a7 7 0 0 1-7 7H69l9 14-28-14H18a7 7 0 0 1-7-7V22a7 7 0 0 1 7-7Z" /><path d="M25 28v35h50M32 56h8v7h-8zM47 47h8v16h-8zM62 37h8v26h-8zM32 43c12-4 23-12 34-21m-11 0h11v11" /></>}
    {kind === 'roadmap' && <><rect x="12" y="12" width="76" height="76" rx="10" /><path d="M12 29h76M23 21h1m7 0h1m7 0h1M25 43h28v10H25zM42 59h29v10H42zM29 80h32M73 39v9m0 9v3" /><circle cx="25" cy="79" r="3" /></>}
    {kind === 'discovery' && <><circle cx="45" cy="43" r="29" /><circle cx="45" cy="43" r="15" /><path d="m67 66 19 20m-12-17 14 14M45 28v30M30 43h30" /><path d="M80 14v12m-6-6h12" /></>}
    {kind === 'experiments' && <><path d="M35 13h30M40 13v27L19 76a7 7 0 0 0 6 11h50a7 7 0 0 0 6-11L60 40V13M31 58h38" /><circle cx="44" cy="70" r="4" /><circle cx="61" cy="78" r="3" /><path d="m76 24 4-9 4 9 9 4-9 4-4 9-4-9-9-4Z" /></>}
  </svg>
}
