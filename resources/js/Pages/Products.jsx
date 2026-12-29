import React from 'react'
import SEO from '@/Components/SEO';
import ProductDetails from '../Components/Products/ProductDetails';

const Product = () => {
  return (
     <>
            <SEO
                title="Natural Polished & Fancy Shape Diamonds | JK Sons"
                description="Explore JK Sons' natural polished diamond collection, featuring round brilliant, oval, pear, emerald, cushion, radiant and other fancy diamond shapes."
                keywords={[
                    "Natural polished diamonds",
                    "Fancy shape diamonds",
                    "Wholesale loose diamonds",
                    "Round brilliant diamonds",
                    "Oval cut diamonds",
                    "Pear cut diamonds",
                    "Emerald cut diamonds",
                    "Cushion cut diamonds",
                    "Radiant cut diamonds",
                    "Princess cut diamonds",
                    "Heart cut diamonds",
                    "Marquise diamonds",
                ]}
                url="https://www.jk-son.com/products"
                image="https://www.jk-son.com/images/seo/products.webp"
            />
            <div className="min-h-screen font-sans antialiased bg-gradient-to-br from-[#faf8f2] via-[#f5f0e6] to-[#e9dfcc]">
                <ProductDetails/>
            </div>
        </>
  )
}

export default Product