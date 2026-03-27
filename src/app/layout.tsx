import type { Metadata, Viewport } from 'next'; // 🔥 Viewport type add ki
import { Inter, Montserrat } from 'next/font/google';
import './globals.css';

// Providers & Components
import { AuthProvider } from '@/hooks/useAuth';
import { CartProvider } from '@/hooks/useCart';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { cn } from '@/lib/utils';

// Global Typography: Strong & Clean
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const montserrat = Montserrat({ 
  subsets: ['latin'], 
  weight: ['400', '700', '900'], 
  variable: '--font-montserrat' 
});

// 🔥 Fixed: Viewport ko metadata se nikaal kar alag export kiya
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  title: 'DRIVE SELECT | Elite Automotive Terminal',
  description: 'Bespoke procurement for rare and exotic machinery.',
  // viewport yahan se hata diya
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className={cn(
        inter.className,
        montserrat.variable,
        "bg-white text-black antialiased selection:bg-blue-600 selection:text-white"
      )}>
        {/* State Management Layer */}
        <AuthProvider>
          <CartProvider>
            
            {/* Structural UI */}
            <Navbar />
            
            <main className="min-h-screen">
              {children}
            </main>
            
            <Footer />

          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}