import React from 'react'
import SEO from '@/Components/SEO'
import Contactform from '../Components/contact/Contactform'

const Contact = () => {
    return (
        <>
            <SEO
                title="Contact JK Sons | Wholesale Diamond Inquiries"
                description="Connect with JK Sons for natural diamond wholesale inquiries, tailored diamond assortments, product requirements and global business partnerships."
                keywords={[
                    "Contact JK Sons",
                    "JK Sons email",
                    "Wholesale diamond inquiries",
                    "Diamond supplier contact",
                    "Diamond business partnership",
                    "Natural diamond inquiries",
                ]}
                url="https://www.jk-son.com/contact"
                image="https://www.jk-son.com/images/seo/contact.webp"
            />
            <div className="min-h-screen bg-[#f8f5ee] font-sans antialiased mt-10" >
                <Contactform />
            </div>

        </>
    )
}

export default Contact