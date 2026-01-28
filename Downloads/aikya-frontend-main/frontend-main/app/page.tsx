import Hero from '../components/home/Hero';
import ProductSection from '../components/home/ProductSection';
import AboutSection from '../components/home/AboutSection';
import CategorySection from '../components/home/CategorySection';
import FAQSection from '../components/home/FAQSection';
import FeatureShowcase from '../components/home/FeatureShowcase';
import LatestOngoings from '../components/home/LatestOngoings';
import USPSection from '../components/home/USPSection';

export default function Home() {
    const popularProducts = [
        {
            brand: 'DELL',
            name: 'VICTUS',
            oldPrice: 89999,
            currentPrice: 74999,
            discount: 15,
            image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=500',
            isSpecial: true,
            isNew: true
        },
        {
            brand: 'LENOVO',
            name: 'TUF',
            oldPrice: 109999,
            currentPrice: 88999,
            discount: 15,
            image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=500'
        },
        {
            brand: 'HP 13TH GEN',
            name: 'HP 13TH GEN',
            oldPrice: 99999,
            currentPrice: 94999,
            discount: 15,
            image: '/images/hp-13th-gen.png'
        },
        {
            brand: 'APPLE MACBOOK AIR',
            name: 'APPLE MACBOOK AIR',
            oldPrice: 109999,
            currentPrice: 90999,
            discount: 15,
            image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=500'
        },
        {
            brand: 'ACER ASPIRE LITE',
            name: 'ACER ASPIRE LITE',
            oldPrice: 89999,
            currentPrice: 74999,
            discount: 15,
            image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=500'
        },
        {
            brand: 'ASUS VIVOBOOK',
            name: 'ASUS VIVOBOOK',
            oldPrice: 109999,
            currentPrice: 88999,
            discount: 15,
            image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=500'
        },
        {
            brand: 'LENOVO',
            name: 'LENOVO',
            oldPrice: 99999,
            currentPrice: 94999,
            discount: 15,
            image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=500',
            isAIPC: true
        },
        {
            brand: 'SAMSUNG GALAXY BOOKS',
            name: 'SAMSUNG GALAXY BOOKS',
            oldPrice: 109999,
            currentPrice: 90999,
            discount: 15,
            image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=500'
        }
    ];

    const featuredProducts = popularProducts.slice(0, 4);

    return (
        <div>
            <Hero />
            <AboutSection />
            <ProductSection
                title="Featured Products"
                products={featuredProducts}
            />
            <CategorySection />
            <ProductSection
                title="Most Popular Products"
                subtitle="Discover our best-selling laptops."
                description="Trusted by customers for performance and value."
                products={popularProducts}
                showViewMore={true}
            />
            <USPSection />
            <LatestOngoings />
            <FeatureShowcase />
            <FAQSection />
        </div>
    );
}
