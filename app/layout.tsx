import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'JS Visual | Learn JavaScript visually',description:'Independent interactive study notes for JavaScript fundamentals, with execution simulations and quizzes.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" className="dark"><body>{children}</body></html>}
