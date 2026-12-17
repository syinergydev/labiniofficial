// Mengubah path aset relatif menjadi URL yang benar untuk base apa pun (Netlify / GitHub Pages).
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;
