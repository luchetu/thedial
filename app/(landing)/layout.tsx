import TopNav from "../../components/landing/TopNav";
import Footer from "../../components/landing/Footer";
import CTASection from "../../components/landing/CTASection";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TopNav />
      {children}
      <CTASection />
      <Footer />
    </>
  );
}
