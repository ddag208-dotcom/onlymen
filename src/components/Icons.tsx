const base = { viewBox: "0 0 24 24", "aria-hidden": true } as const;

export const IconSearch = () => (<svg {...base}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>);
export const IconUser = () => (<svg {...base}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>);
export const IconHeart = () => (<svg {...base}><path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z" /></svg>);
export const IconBag = () => (<svg {...base}><path d="M5 8h14l-1.2 12H6.2z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>);
export const IconMenu = () => (<svg {...base}><path d="M3 7h18M3 12h18M3 17h12" /></svg>);
export const IconClose = () => (<svg {...base}><path d="M6 6l12 12M18 6 6 18" /></svg>);
export const IconChevron = () => (
  <svg className="chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5l3 3 3-3" /></svg>
);
