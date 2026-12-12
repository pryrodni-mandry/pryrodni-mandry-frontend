import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import 'modern-normalize/modern-normalize.css';
import './globals.css';
import Providers from '@/components/Providers/Providers';

const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Природні мандри',
    template: '%s | Природні мандри',
  },
  description:
    'Історії мандрівників про еко-подорожі Україною: природні парки, стежки та натхнення для нових мандрів.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk" className={montserrat.variable}>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
