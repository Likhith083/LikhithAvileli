
import type {Metadata} from 'next';
import {Geist, Geist_Mono} from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"; // Added for potential toast notifications

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Likhith Reddy Avileli - Portfolio',
  description: 'Undergraduate student in Information Systems with expertise in SAP modules, networking, software development, and AI. Explore my skills, projects, and professional journey.',
  keywords: [
    'Likhith Reddy Avileli',
    'Information Systems',
    'SAP',
    'Software Development',
    'Python',
    'Java',
    'AI',
    'Machine Learning',
    'Portfolio',
    'Full Stack Development',
    'Database Management',
    'Systems Analysis'
  ],
  authors: [{ name: 'Likhith Reddy Avileli' }],
  creator: 'Likhith Reddy Avileli',
  publisher: 'Likhith Reddy Avileli',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://likhith083.github.io'),
  alternates: {
    canonical: '/LikhithAvileli',
  },
  openGraph: {
    title: 'Likhith Reddy Avileli - Portfolio',
    description: 'Undergraduate student in Information Systems with expertise in SAP modules, networking, software development, and AI.',
    url: 'https://likhith083.github.io/LikhithAvileli',
    siteName: 'Likhith Reddy Avileli Portfolio',
    images: [
      {
        url: 'https://placehold.co/1200x630.png',
        width: 1200,
        height: 630,
        alt: 'Likhith Reddy Avileli - Portfolio Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Likhith Reddy Avileli - Portfolio',
    description: 'Undergraduate student in Information Systems with expertise in SAP modules, networking, software development, and AI.',
    images: ['https://placehold.co/1200x630.png'],
    creator: '@Likhith083',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code', // Add your Google Search Console verification code
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
