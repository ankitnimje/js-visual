import type {Config} from 'tailwindcss';
export default {darkMode:'class',content:['./app/**/*.{ts,tsx,mdx}','./components/**/*.{ts,tsx}','./content/**/*.mdx'],theme:{extend:{colors:{background:'#101114',foreground:'#e9e9ed',border:'#303139',card:'#191a20',primary:'#facc15'}}},plugins:[]} satisfies Config;
