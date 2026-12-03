import HeroFloatingCard from "@/components/sections/hero/HeroFloatingCard";
import FeaturesGlassSheen from "@/components/sections/features/FeaturesGlassSheen";
import PricingRingPlans from "@/components/sections/pricing/PricingRingPlans";
import MetricsRingCounters from "@/components/sections/metrics/MetricsRingCounters";
import TestimonialRingQuotes from "@/components/sections/testimonial/TestimonialRingQuotes";
import FaqRippleAccordion from "@/components/sections/faq/FaqRippleAccordion";
import ContactRingForm from "@/components/sections/contact/ContactRingForm";
import LoaderRingCounter from "@/components/loaders/LoaderRingCounter";

export default function HomePage() {
  return (
    <>
      <LoaderRingCounter
        brand="ApexFin"
      />

      <div id="home" data-webild-section="HeroFloatingCard" data-webild-section-id="HeroFloatingCard-1" data-section="home">
        <HeroFloatingCard
          shape="masterCard"
          title="See your wealth in motion"
          description="Track spending, save, and invest on one platform."
          primaryButton={{
            text: "Open an account",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore plans",
            href: "#pricing"
          }}
        />
      </div>

      <div id="features" data-webild-section="FeaturesGlassSheen" data-webild-section-id="FeaturesGlassSheen-1" data-section="features">
        <FeaturesGlassSheen
          tag="Cash Flow"
          title="Spend, save, and invest"
          titleDim="without friction"
          description="Watch your money move along automated paths designed to maximize your net worth."
          items={[
            {
              title: "Ready in minutes",
              description: "Sign up and start straight away, with no setup call and no paperwork.",
              imageSrc: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&w=800",
              imageAlt: "Man squatting a loaded barbell in a dark gym"
            },
            {
              title: "Works everywhere",
              description: "On your phone, your laptop and the web, always in sync.",
              imageSrc: "https://images.pexels.com/photos/1108117/pexels-photo-1108117.jpeg?auto=compress&w=800",
              imageAlt: "Burger on a counter at night"
            },
            {
              title: "Private by default",
              description: "Your data stays yours, encrypted and never sold.",
              imageSrc: "https://images.pexels.com/photos/2050718/pexels-photo-2050718.jpeg?auto=compress&w=800",
              imageAlt: "Survey drone on a dark background"
            },
            {
              title: "Share with others",
              description: "Invite a partner, a team or a group and work from one place.",
              imageSrc: "https://images.pexels.com/photos/4349775/pexels-photo-4349775.jpeg?auto=compress&w=800",
              imageAlt: "Barista steaming milk at the bar"
            },
            {
              title: "Clear insights",
              description: "See what matters at a glance, with a weekly summary in plain words.",
              imageSrc: "https://images.pexels.com/photos/371917/pexels-photo-371917.jpeg?auto=compress&w=800",
              imageAlt: "Solar panels at sunset by the water"
            },
            {
              title: "Help that answers",
              description: "Real people reply within minutes, day and night.",
              imageSrc: "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&w=800",
              imageAlt: "Dining room with full-height windows"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingRingPlans" data-webild-section-id="PricingRingPlans-1" data-section="pricing">
        <PricingRingPlans
          tag="Plans"
          title="Clear growth tiers"
          titleDim="for every investor"
          description="Start with our core platform or unlock advanced global wealth tools."
          items={[
            {
              title: "Essential",
              price: "$0",
              period: "/mo",
              description: "Smart core tools for everyday spending and savings.",
              features: [
                "Smart metallic virtual card",
                "Automated savings vaults",
                "FDIC insured up to $250k",
                "Instant global transfers"
              ],
              button: {
                text: "Open free account",
                href: "#contact"
              }
            },
            {
              title: "Pro",
              price: "$19",
              period: "/mo",
              description: "Full access to 3D analytics and physical metallic card.",
              features: [
                "Physical metallic card",
                "3D cash flow analytics",
                "24/7 concierge support",
                "Zero international fees"
              ],
              button: {
                text: "Start Pro trial",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsRingCounters" data-webild-section-id="MetricsRingCounters-1" data-section="metrics">
        <MetricsRingCounters
          tag="Platform Scale"
          title="Regulated protection"
          titleDim="for your capital"
          items={[
            {
              value: "99.9%",
              label: "System uptime across all services"
            },
            {
              value: "$500M+",
              label: "Assets under tier-one custody"
            },
            {
              value: "256-bit",
              label: "Bank-grade encryption standard"
            },
            {
              value: "24/7",
              label: "Real-time security monitoring"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialRingQuotes" data-webild-section-id="TestimonialRingQuotes-1" data-section="testimonial">
        <TestimonialRingQuotes
          tag="User Stories"
          title="Trusted by modern"
          titleDim="investors worldwide"
          items={[
            {
              quote: "The 3D visualization makes managing company cash flow feel effortless.",
              name: "Lauren Bennett",
              role: "Founder, Studio North",
              imageSrc: "https://img.b2bpic.net/free-photo/pilates-instructor-gym_1303-23267.jpg"
            },
            {
              quote: "Finally, a financial tool that combines high design with serious security.",
              name: "Andre Walsh",
              role: "Product Designer",
              imageSrc: "https://img.b2bpic.net/free-photo/hipster-style-bearded-man-white-shirt-studio-black-background_158595-1823.jpg"
            },
            {
              quote: "The automated sweeps to savings vaults have completely changed my yield.",
              name: "Kevin Sullivan",
              role: "Private Investor",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-man-doing-buisness-home-office_329181-14600.jpg"
            },
            {
              quote: "Setting up spending limits and tracking investments takes seconds.",
              name: "Molly Henderson",
              role: "Financial Consultant",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-joyful-businesswoman-using-her-smartphone-carrying-work-folders-standing-against-sunny-blue-sky_1391-54.jpg"
            },
            {
              quote: "Instant transfers and zero foreign transaction fees when traveling.",
              name: "James Patel",
              role: "Tech Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-young-businessman-sitting-outdoors-talking-by-phone_171337-19877.jpg"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqRippleAccordion" data-webild-section-id="FaqRippleAccordion-1" data-section="faq">
        <FaqRippleAccordion
          tag="FAQ"
          title="Before you"
          titleDim="begin"
          description="Clear answers about security, coverage, and bank compatibility."
          primaryButton={{
            text: "Get in touch",
            href: "#contact"
          }}
          items={[
            {
              title: "Is my money insured?",
              description: "Yes. Eligible deposits are FDIC insured up to $250,000 through our partner bank network."
            },
            {
              title: "How do I upgrade to Pro?",
              description: "Open Account Settings in your dashboard, select Plans, and upgrade to Pro for $19 per month."
            },
            {
              title: "Can I connect existing bank accounts?",
              description: "Yes. ApexFin integrates securely with over 10,000 financial institutions globally."
            },
            {
              title: "How safe is my account data?",
              description: "We use bank-grade 256-bit encryption, biometric auth, and strict regulatory compliance controls."
            },
            {
              title: "Are there any hidden monthly fees?",
              description: "No. The core ApexFin account costs $0 per month with total pricing transparency."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactRingForm" data-webild-section-id="ContactRingForm-1" data-section="contact">
        <ContactRingForm
          title="Get ApexFin App"
          titleDim="receive direct access link via SMS"
          fields={[
            {
              name: "name",
              label: "Full Name",
              placeholder: "Enter your full name"
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: "Enter your email address"
            },
            {
              name: "phone",
              label: "Mobile Number",
              type: "tel",
              placeholder: "Enter your phone number"
            }
          ]}
          buttonText="Send App Link"
          imageSrc="https://img.b2bpic.net/free-photo/unwell-leader-taking-painkiller-ease-pain-due-overload-burnout_482257-116824.jpg"
          imageAlt="Unwell leader taking a painkiller to ease the pain due to overload and burnout"
          successText="App link sent successfully!"
          sendingText="Sending link..."
          errorText="Failed to send link."
        />
      </div>
    </>
  );
}
