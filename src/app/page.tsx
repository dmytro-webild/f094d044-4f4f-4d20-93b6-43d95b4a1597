"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import ContactText from '@/components/sections/contact/ContactText';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { Heart, Sparkles, Users, Award, Phone, MapPin } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="mediumSmall"
      sizing="mediumLargeSizeLargeTitles"
      background="noise"
      cardStyle="layered-gradient"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Pia's Bakery"
          navItems={[
            { name: "Menu", id: "products" },
            { name: "Our Story", id: "about" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Visit Us", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogo
          logoText="Pia's Bakery"
          description="Fresh artisan bread, golden empanadas, and traditional Venezuelan pastries baked daily with love"
          buttons={[
            { text: "Order Ahead", href: "tel:+14073334455" },
            { text: "View Menu", href: "#products" }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/delicious-products-arrangement-bakery_23-2150273132.jpg"
          imageAlt="Fresh baked Venezuelan pastries with steam from the oven"
          showDimOverlay={true}
          buttonAnimation="slide-up"
          ariaLabel="Pia's Bakery hero section with fresh baked goods"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <TestimonialCardOne
          title="Why Everyone Loves Pia's"
          description="Real stories from our Venezuelan bakery family"
          tag="Customer Love"
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",              name: "María Santos",              role: "Regular Customer",              company: "Winter Park",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-girls-buys-buns-bakery_1157-24667.jpg?_wi=1",              imageAlt: "happy customer satisfied smile portrait"
            },
            {
              id: "2",              name: "Carlos Rodríguez",              role: "Food Enthusiast",              company: "Orlando",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-girls-buys-buns-bakery_1157-24667.jpg?_wi=2",              imageAlt: "happy customer satisfied smile portrait"
            },
            {
              id: "3",              name: "Isabella Pérez",              role: "Home Chef",              company: "Winter Park",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-girls-buys-buns-bakery_1157-24667.jpg?_wi=3",              imageAlt: "happy customer satisfied smile portrait"
            },
            {
              id: "4",              name: "Diego Méndez",              role: "Business Owner",              company: "Orlando",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-girls-buys-buns-bakery_1157-24667.jpg?_wi=4",              imageAlt: "happy customer satisfied smile portrait"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="two-columns-alternating-heights"
          animationType="slide-up"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Signature Favorites"
          description="Our most loved Venezuelan pastries and breads, baked fresh daily"
          tag="Best Sellers"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          products={[
            {
              id: "1",              brand: "Pia's Bakery",              name: "Golden Empanadas",              price: "$3.50",              rating: 5,
              reviewCount: "200+",              imageSrc: "http://img.b2bpic.net/free-photo/spanish-sweet-stuffed-pastry-filled-with-angel-hair-wooden-table_123827-19969.jpg",              imageAlt: "Golden crispy Venezuelan empanadas"
            },
            {
              id: "2",              brand: "Pia's Bakery",              name: "Guava Bread",              price: "$4.25",              rating: 5,
              reviewCount: "180+",              imageSrc: "http://img.b2bpic.net/free-photo/front-view-yummy-nut-pastries-with-walnuts-brown-desk-cake-pastry-pies-sweet-nut_140725-73127.jpg",              imageAlt: "Fresh guava artisan bread"
            },
            {
              id: "3",              brand: "Pia's Bakery",              name: "Pineapple Cake",              price: "$5.50",              rating: 5,
              reviewCount: "195+",              imageSrc: "http://img.b2bpic.net/free-photo/epiphany-day-desserts-with-paper-crowns_23-2148740558.jpg",              imageAlt: "Traditional pineapple upside-down cake"
            }
          ]}
          buttons={[
            { text: "View Full Menu", href: "tel:+14073334455" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Winter Park's Hidden Gem - Where Venezuelan Tradition Meets Artisan Craft"
          useInvertedBackground={true}
          metricsAnimation="slide-up"
          metrics={[
            { icon: Heart, label: "Years of Family Recipes", value: "Generations" },
            { icon: Sparkles, label: "Baked Fresh Daily", value: "Every Morning" },
            { icon: Users, label: "Community Members", value: "500+" },
            { icon: Award, label: "Customer Satisfaction", value: "4.8★" }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardSixteen
          title="Why Pia's Stands Apart"
          description="Authentic Venezuelan flavors meet artisan American quality in every bite"
          tag="The Difference"
          negativeCard={{
            items: [
              "Mass-produced frozen pastries",              "Artificial ingredients and preservatives",              "No cultural authenticity",              "Loss of traditional recipes"
            ]
          }}
          positiveCard={{
            items: [
              "Made fresh daily with traditional recipes",              "Real ingredients, Venezuelan authenticity",              "Honors family heritage and culture",              "Every empanada has a story"
            ]
          }}
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardTwo
          title="Visit Pia's Bakery"
          description="Tucked inside Winter Park Commerce Plaza, our cozy bakery is waiting for you"
          tag="Location"
          plans={[
            {
              id: "1",              badge: "Order Ahead",              badgeIcon: Phone,
              price: "+1 (407) 333-4455",              subtitle: "Call to order your favorites",              buttons: [
                { text: "Call Now", href: "tel:+14073334455" },
                { text: "Get Directions", href: "https://maps.google.com/?q=Pias+Bakery+Winter+Park" }
              ],
              features: [
                "Open Daily 7am - 7pm",                "Fresh items bake throughout the day",                "Popular items may sell out",                "We recommend calling ahead during rush hours"
              ]
            },
            {
              id: "2",              badge: "Location",              badgeIcon: MapPin,
              price: "3580 Aloma Ave",              subtitle: "Suite 10, Winter Park, FL",              buttons: [
                { text: "View on Map", href: "https://maps.google.com/?q=3580+Aloma+Ave+Winter+Park+FL" },
                { text: "Visit Website", href: "#" }
              ],
              features: [
                "Cozy in-store experience",                "Limited seating available",                "Perfect for takeout orders",                "Part of Winter Park Commerce Plaza"
              ]
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
        />
      </div>

      <div id="metric" data-section="metric">
        <MetricCardEleven
          title="A Taste of Home"
          description="For many of our customers, walking into Pia's Bakery feels like stepping into a small corner of Venezuela"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="slide-up"
          metrics={[
            {
              id: "1",              value: "Heritage",              title: "Cultural Connection",              description: "Traditional recipes passed down through generations of family baking",              imageSrc: "http://img.b2bpic.net/free-photo/brazilian-family-enjoying-meal-together_23-2151156205.jpg",              imageAlt: "Venezuelan traditional family kitchen home"
            },
            {
              id: "2",              value: "Quality",              title: "Artisan Crafted",              description: "Every loaf, pastry, and empanada made with care and authentic ingredients",              imageSrc: "http://img.b2bpic.net/free-photo/baker-s-hand-kneading-dough_23-2147872723.jpg",              imageAlt: "baker hands kneading dough flour"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Experience the warmth of authentic Venezuelan baking. Visit Pia's Bakery and let every bite remind you why our community keeps coming back."
          animationType="reveal-blur"
          buttons={[
            { text: "Order Ahead", href: "tel:+14073334455" },
            { text: "Get Directions", href: "https://maps.google.com/?q=Pias+Bakery+Winter+Park" }
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Pia's Bakery & More"
          columns={[
            {
              title: "Quick Links",              items: [
                { label: "Menu", href: "#products" },
                { label: "Our Story", href: "#about" },
                { label: "Testimonials", href: "#social-proof" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Contact",              items: [
                { label: "Phone: +1 (407) 333-4455", href: "tel:+14073334455" },
                { label: "Address: 3580 Aloma Ave, Suite 10", href: "https://maps.google.com/?q=3580+Aloma+Ave+Winter+Park+FL" },
                { label: "Hours: 7am - 7pm Daily", href: "#" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Google Reviews", href: "https://google.com/maps" },
                { label: "Send Feedback", href: "mailto:hello@piasbakery.com" }
              ]
            }
          ]}
          copyrightText="© 2025 Pia's Bakery & More. A little piece of Venezuela in Winter Park."
        />
      </div>
    </ThemeProvider>
  );
}
