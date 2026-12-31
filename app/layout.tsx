import './globals.css';
import type { Metadata } from 'next';
export const metadata:Metadata={title:'MAZAJNUTS | Premium Nuts & Dates in Qatar',description:'Shop premium nuts, dates and snacks online in Qatar.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
