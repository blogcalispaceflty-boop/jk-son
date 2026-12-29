import React from 'react'
import SEO from '@/Components/SEO'
import ServicesContant from '../Components/ServicePage/ServicesContant'

const Services = () => {
    return (
        <>
            <SEO
                title="Diamond Manufacturing & Wholesale Services | JK Sons"
                description="Discover JK Sons' diamond manufacturing, sourcing, polishing, wholesale distribution and tailored diamond assortment services for global business partners."
                keywords={[
                    "Diamond manufacturing services",
                    "Diamond polishing",
                    "Diamond sourcing",
                    "Diamond sorting",
                    "Diamond wholesale services",
                    "Diamond distribution",
                    "Tailored diamond assortments",
                    "B2B diamond services",
                ]}
                url="https://www.jk-son.com/services"
                image="https://www.jk-son.com/images/seo/services.webp"
            />
            <div className="min-h-screen font-sans antialiased bg-[#ffffff] mt-10">
                <ServicesContant/>
            </div>
        </>
    )
}

export default Services;