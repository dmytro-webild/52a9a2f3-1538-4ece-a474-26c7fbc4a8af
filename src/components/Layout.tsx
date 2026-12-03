import { Outlet } from "react-router-dom";
import NavbarGlidePill from "@/components/navbars/NavbarGlidePill";
import FooterRingHorizon from "@/components/sections/footer/FooterRingHorizon";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="sky">
      <header data-webild-section="Header">
        <NavbarGlidePill
          brand="ApexFin"
          navItems={[
            {
              name: "Features",
              href: "#features"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Security",
              href: "#metrics"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Open Account",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Sign In",
            href: "#"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="sky">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterRingHorizon
          brand="ApexFin"
          titleMuted="Your capital in motion,"
          title="secured for the future"
          note="Manage spending, automated savings, and smart portfolio growth in one unified platform."
          primaryButton={{
            text: "Open Account",
            href: "#contact"
          }}
          columns={[
            {
              title: "Platform",
              links: [
                {
                  text: "Features",
                  href: "#features"
                },
                {
                  text: "Security & Scale",
                  href: "#metrics"
                },
                {
                  text: "Pricing Tiers",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About ApexFin",
                  href: "#metrics"
                },
                {
                  text: "User Reviews",
                  href: "#testimonial"
                },
                {
                  text: "App Download",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "Help & FAQ",
                  href: "#faq"
                },
                {
                  text: "24/7 Operations",
                  href: "#contact"
                },
                {
                  text: "Security Standard",
                  href: "#metrics"
                }
              ]
            }
          ]}
          copyright="© 2026 ApexFin Inc. All rights reserved."
          legal={[
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
