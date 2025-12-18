"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import { Leaf, Flame, Award, MapPin } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="small"
      sizing="mediumSizeExtraSmallSpacing"
      background="aurora"
      cardStyle="elevated"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="solid"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Brew Haven"
          button={{
            text: "Reserve Now",
            href: "#contact"
          }}
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1766054204900-5s2e75yc.jpg"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCarouselLogo
          logoText="BREW HAVEN"
          description="Discover premium, single-origin coffee crafted with passion and precision"
          buttons={[
            {
              text: "Explore Menu",
              href: "#features"
            },
            {
              text: "Visit Us",
              href: "#contact"
            }
          ]}
          slides={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1766054206714-rj5lk692.jpg",
              imageAlt: "Specialty coffee with latte art"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1766054208072-6jvwye7b.jpg",
              imageAlt: "Fresh espresso shot"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1766054209425-h8t4z1k2.jpg",
              imageAlt: "Cappuccino with foam art"
            }
          ]}
          autoplayDelay={4000}
          showDimOverlay={true}
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Our Coffee Story"
          description="At Brew Haven, we believe great coffee starts with exceptional beans. We source directly from sustainable farms around the world, partnering with growers who share our commitment to quality and environmental stewardship."
          tag="Since 2015"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1766054210997-zkoojo2r.jpg"
          imageAlt="Premium single-origin coffee beans"
          imagePosition="right"
          bulletPoints={[
            {
              title: "Ethically Sourced",
              description: "Direct trade partnerships with coffee farmers ensuring fair compensation and sustainable practices",
              icon: Leaf
            },
            {
              title: "Small Batch Roasting",
              description: "Fresh-roasted in-house daily to preserve the unique flavor profile of each origin",
              icon: Flame
            },
            {
              title: "Expert Craftsmanship",
              description: "Our baristas are passionate specialists trained in multiple brewing methods and techniques",
              icon: Award
            }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardSeven
          title="Our Specialty Menu"
          description="From classic espresso to innovative seasonal drinks, discover flavors crafted to perfection"
          tag="Featured Selections"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          animationType="blur-reveal"
          features={[
            {
              id: 1,
              title: "Single Origin Espresso",
              description: "Bold, complex shots highlighting the unique terroir of each origin we source. Experience the true character of beans from Ethiopia, Colombia, and beyond.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1766054212633-ynig7mwm.jpg"
            },
            {
              id: 2,
              title: "Pour Over Perfection",
              description: "Hand-poured with precision and care. This brewing method brings out the subtle notes and delicate flavors that make specialty coffee truly special.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1766054214018-xc5d2m8c.jpg"
            },
            {
              id: 3,
              title: "Cold Brew Craft",
              description: "Smooth, sweet, and naturally caffeinated. Our cold brew is steeped for 24 hours to create a refreshing summer staple with deep coffee character.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1766054215912-eazcv2j5.jpg"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          cardTitle="Join thousands of coffee enthusiasts who have made Brew Haven their daily ritual"
          cardTag="Trusted by Our Community"
          useInvertedBackground="noInvert"
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1766054217739-eiu9u76e.jpg"
            },
            {
              id: "2",
              name: "Michael Chen",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1766054218982-mjtusu52.jpg"
            },
            {
              id: "3",
              name: "Emma Rodriguez",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1766054220310-fb65e9jg.jpg"
            },
            {
              id: "4",
              name: "David Kim",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1766054221438-i39sn4kg.jpg"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Visit Brew Haven"
          ctaDescription="Stop by for your perfect cup. Our team is ready to create your ideal coffee experience."
          ctaButton={{
            text: "Book a Table",
            href: "#contact"
          }}
          ctaIcon={MapPin}
          useInvertedBackground="noInvert"
          animationType="slide-up"
          faqs={[
            {
              id: "1",
              title: "What are your hours?",
              content: "We are open Monday to Friday 7am-7pm, Saturday 8am-6pm, and Sunday 9am-5pm. Closed on major holidays."
            },
            {
              id: "2",
              title: "Do you offer online ordering?",
              content: "Yes, you can place online orders through our website or app for pickup within 30 minutes. Orders can also be placed by phone at (555) 123-4567."
            },
            {
              id: "3",
              title: "What payment methods do you accept?",
              content: "We accept cash, all major credit cards, and digital wallets including Apple Pay and Google Pay. We also offer a loyalty card for frequent visitors."
            },
            {
              id: "4",
              title: "Do you have seating available?",
              content: "Yes, we have comfortable seating for 30+ guests with WiFi available. Perfect for working, studying, or connecting with friends over great coffee."
            },
            {
              id: "5",
              title: "Can I purchase whole bean coffee?",
              content: "Absolutely! We sell fresh-roasted whole beans in 1lb and 5lb bags. All beans come with detailed tasting notes and brewing recommendations."
            }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1766054222766-eazpvwov.jpg"
          imageAlt="Cozy Brew Haven coffee shop interior"
          logoText="Brew Haven"
          copyrightText="© 2025 Brew Haven Coffee. All rights reserved."
          columns={[
            {
              title: "About",
              items: [
                {
                  label: "Our Story",
                  href: "#about"
                },
                {
                  label: "Sourcing",
                  href: "#about"
                },
                {
                  label: "Careers",
                  href: "#"
                }
              ]
            },
            {
              title: "Menu",
              items: [
                {
                  label: "Coffee Drinks",
                  href: "#features"
                },
                {
                  label: "Whole Beans",
                  href: "#"
                },
                {
                  label: "Pastries",
                  href: "#"
                }
              ]
            },
            {
              title: "Connect",
              items: [
                {
                  label: "Contact",
                  href: "#contact"
                },
                {
                  label: "Instagram",
                  href: "#"
                },
                {
                  label: "Privacy Policy",
                  href: "#"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}