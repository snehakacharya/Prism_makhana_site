import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Makhana Empire - Best Premium Fox Nuts Online',
  description: 'Shop premium, handcrafted roasted makhana in various flavors including Peri Peri, Cheese, and Himalayan Salt. Healthy snacks delivered to your doorstep.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body id="top">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
