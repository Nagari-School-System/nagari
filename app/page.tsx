import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductPreview from "@/components/ProductPreview";
import FeatureSection from "@/components/FeatureSection";
import HowItWorks from "@/components/HowItWorks";
import About from "@/components/About";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
const features = [
  {
    title: "Student Management",
    description:
      "Keep student profiles, records, classes and important information organized in one secure place.",
  },
  {
    title: "Attendance",
    description:
      "Track student and staff attendance and make daily attendance management easier.",
  },
  {
    title: "Academics & Results",
    description:
      "Manage assessments, examinations, grades and report cards with less manual work.",
  },
  {
    title: "Fees Management",
    description:
      "Track school fees, payments, balances and receipts from a centralized system.",
  },
  {
    title: "Staff Management",
    description:
      "Manage staff profiles, roles and essential administrative information efficiently.",
  },
  {
    title: "Communication",
    description:
      "Create a better communication channel between schools, parents, teachers and students.",
  },
];

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProductPreview />
      <FeatureSection />
      <HowItWorks />  
      <About />
      <CTA />
      <Footer />
    </main>
  );
}