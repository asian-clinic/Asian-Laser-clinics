import ConsultationSteps from "./components/ConsultationSteps";
import Faq from "./components/Faq";
import FinalInvitation from "./components/FinalInvitation";
import Footer from "./components/Footer";
import GoogleReviews from "./components/GoogleReviews";
import MobileBookingBar from "./components/MobileBookingBar";
import { FloatingWhatsApp } from "./components/WhatsApp";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ResultPhotos, { type PatientResult } from "./components/ResultPhotos";
import { CombingTests, PatientStories } from "./components/Testimonials";
import WhyAsianClinics from "./components/WhyAsianClinics";

const pair = (
  n: number,
  area: string,
  monthsAfter?: number,
): PatientResult => ({
  id: `client-${n}`,
  area,
  monthsAfter,
  beforeSrc: `/images/clients_images/client-before-${n}.jpeg`,
  afterSrc: `/images/clients_images/client-after-${n}.jpeg`,
});

const results: PatientResult[] = [
  pair(10, "Hairline and front"),
  pair(12, "Hairline"),
  pair(11, "Hairline and temples"),
  pair(6, "Hairline and front"),
  pair(5, "Top of the scalp"),
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <ResultPhotos results={results} />
        <ConsultationSteps />
        <CombingTests />
        <PatientStories />
        <WhyAsianClinics
          verifiedCredentials={[
            "MDS",
            "PGDC (USA)",
            "FFA (Sweden)",
            "Intensive hair transplant training in Turkey",
          ]}
        />
        <GoogleReviews />
        <Faq />
        <FinalInvitation />
      </main>
      <Footer />
      <MobileBookingBar />
      <FloatingWhatsApp />
    </div>
  );
}
