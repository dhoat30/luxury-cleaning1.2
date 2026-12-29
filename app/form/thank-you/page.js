import Footer from '@/components/UI/Footer/Footer';
import Header from '@/components/UI/Header/Header';
import TestimonialsSection from '@/components/UI/Layout/Sections/TestimonialsSection/TestimonialsSection';
import ThankYou from '@/components/UI/ThankYou/ThankYou';
import { getGoogleReviews } from '@/utlis/googleReviews';

export const metadata = {
    metadataBase: new URL('https://luxurycleaning.nz'),
    title: 'Thank You | Luxury Cleaning',
    robots: {
        index: false,
        follow: true,
        nocache: true,
        googleBot: {
            index: false,
            follow: true,
            noimageindex: false,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
};

export default async function Page() {
    const phoneDisplay = process.env.PHONE || '07 572 2255';
    const phoneHref = `tel:${phoneDisplay.replace(/[^\d+]/g, '')}`;

    return (
        <>
            <Header showBackgroundColor={1} />
            <main>
                <ThankYou phoneDisplay={phoneDisplay} phoneHref={phoneHref} />
                <TestimonialsSection
                    htmlId="testimonials"
                    headline="You're in good hands."
                    reviews={getGoogleReviews(3)}
                    flushTop
                />
            </main>
            <Footer showCTA={false} />
        </>

    )
}
