import ProductCatalog from '../components/shopComponents/productCatalog'
import MainCarouselSection from '../components/shopComponents/mainCarousel'
import DealsAndPromoSection from '../components/shopComponents/dealsAndPromos'

export default function ShopSection() {
    return (
        <section id="shop" className="page-section">
            <div className="section-intro">
                <h2>Your favorites, all in one place</h2>
                <p>Explore everyday essentials, from electronics and home goods to fashion and beauty.</p>
            </div>
            <MainCarouselSection />
            <ProductCatalog />
            <div className="section-intro subsection">
                <h2>What’s hot right now</h2>
                <p>Discover fresh arrivals, trending picks, and customer favorites.</p>
            </div>
            <DealsAndPromoSection />
        </section>
    )
}
