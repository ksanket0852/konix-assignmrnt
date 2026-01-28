import '../styles/globals.css';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';

export const metadata = {
    title: 'Aikya Ventures | Premium Laptops & Electronics',
    description: 'Discover the most popular products and categories at Aikya Ventures.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <Header />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
