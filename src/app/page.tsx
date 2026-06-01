"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Award, CheckCircle, Headphones, Rocket, Sparkles, Trophy, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSmall"
        background="floatingGradient"
        cardStyle="layered-gradient"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Statistics",
          id: "#statistics",
        },
        {
          name: "Partners",
          id: "#partners",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Results",
          id: "#results",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Telegram",
          id: "#telegram",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-photo/3d-rendering-neon-triangle_23-2151293846.jpg"
      logoAlt="BETMASTER Logo"
      brandName="BETMASTER"
      button={{
        text: "GET INSTANT ACCESS",
        href: "https://t.me/betmaster_official",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      title="BETMASTER: The Legends of the Balkans in Sports Analytics"
      description="56 Experts • Top 3 Tipsters in Europe • N°1 in the Balkans • Respected Worldwide"
      testimonials={[
        {
          name: "Alexandar D.",
          handle: "@BalkanKing",
          testimonial: "BETMASTER's analysis is unmatched. My profits have soared since joining. A true game-changer for serious bettors!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-brunet-young-dark-skinned-man-sport-black-t-shirt-looks-straight_197531-23723.jpg",
          imageAlt: "Avatar of Alexandar D.",
        },
        {
          name: "Sofia R.",
          handle: "@GoldenBet",
          testimonial: "The precision of their predictions is incredible. I highly recommend BETMASTER to anyone seeking consistent wins.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/brunette-woman-wearing-sport-clothes_329181-13203.jpg",
          imageAlt: "Avatar of Sofia R.",
        },
        {
          name: "Nikola P.",
          handle: "@EliteGambler",
          testimonial: "With BETMASTER, I've gained insights I couldn't find anywhere else. Elite service and phenomenal results.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-muscular-male-athlete-looking-camera_23-2148162169.jpg",
          imageAlt: "Avatar of Nikola P.",
        },
        {
          name: "Isidora M.",
          handle: "@ProTipster",
          testimonial: "Their expert team is truly phenomenal. BETMASTER delivers on every promise, making every bet count.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-blonde-charming-female-isolated_176474-79286.jpg",
          imageAlt: "Avatar of Isidora M.",
        },
        {
          name: "Dusan K.",
          handle: "@WinStreak",
          testimonial: "Joined the Telegram channel and haven't looked back. Consistent wins and professional guidance. 5 stars!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-handsome-sportsman-holds-hand-chin-dark-background_613910-5321.jpg",
          imageAlt: "Avatar of Dusan K.",
        },
      ]}
      buttons={[
        {
          text: "GET INSTANT ACCESS TO TELEGRAM",
          href: "https://t.me/betmaster_official",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/golden-sky-cloud-background_1017-3389.jpg"
      imageAlt="Abstract golden crown and fire accents on a black background"
      mediaAnimation="opacity"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/serious-afro-american-sports-man-looking-camera_171337-8256.jpg",
          alt: "Community Member 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-smiley-woman-portrait_23-2149005396.jpg",
          alt: "Community Member 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/businessman-with-crossed-arms-darkness_1098-3707.jpg",
          alt: "Community Member 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/adult-businesswoman-with-eyeglasses-posing_23-2148452674.jpg",
          alt: "Community Member 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-bearded-black-man-wool-suit_613910-1886.jpg",
          alt: "Community Member 5",
        },
      ]}
      avatarText="Join 5000+ Elite Bettors"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Daily VIP Predictions",
          icon: Rocket,
        },
        {
          type: "text",
          text: "Exclusive Fixed Matches",
        },
        {
          type: "text-icon",
          text: "24/7 Expert Support",
          icon: Headphones,
        },
        {
          type: "text",
          text: "Advanced Analytics",
        },
        {
          type: "text-icon",
          text: "Proven Track Record",
          icon: CheckCircle,
        },
      ]}
    />
  </div>

  <div id="statistics" data-section="statistics">
      <MetricCardThree
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "experts",
          icon: Users,
          title: "Professional Experts",
          value: "56",
        },
        {
          id: "europe-rank",
          icon: Award,
          title: "Top 3 in Europe",
          value: "Top 3",
        },
        {
          id: "balkans-rank",
          icon: Trophy,
          title: "Brand in the Balkans",
          value: "#1",
        },
      ]}
      title="Unrivaled Performance & Expertise"
      description="Our statistics speak for themselves, showcasing our dominant position in the sports analytics landscape."
    />
  </div>

  <div id="partners" data-section="partners">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "SportTech Innovations",
        "Global Betting Insights",
        "ProTip Alliance",
        "DataDriven Sports",
        "Elite Odds Group",
        "Analytica Bet",
        "Champion Forecast",
      ]}
      title="Trusted by Elite Platforms"
      description="Our strategic partnerships solidify our position as a leader in sports analytics, working with the best in the industry."
      speed={40}
      showCard={true}
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "weekly",
          badge: "Standard",
          price: "77€",
          subtitle: "Full Week VIP Access",
          features: [
            "7 days VIP access",
            "Daily predictions",
            "Expert analysis",
            "Telegram support",
          ],
          buttons: [
            {
              text: "Get Weekly VIP",
              href: "https://t.me/betmaster_official",
            },
          ],
        },
        {
          id: "weekly-premium",
          badge: "Premium",
          price: "103€",
          subtitle: "Full Week VIP + Fixed Matches",
          features: [
            "7 days VIP access",
            "Daily predictions",
            "Expert analysis",
            "Telegram support",
            "FIXED / EXACT MATCH (15+ Odds)",
          ],
          buttons: [
            {
              text: "Get Weekly Premium",
              href: "https://t.me/betmaster_official",
            },
          ],
        },
        {
          id: "monthly",
          badge: "Professional",
          price: "154€",
          subtitle: "Full Month VIP Access",
          features: [
            "30 days VIP access",
            "Daily predictions",
            "In-depth analysis",
            "Priority Telegram support",
          ],
          buttons: [
            {
              text: "Get Monthly VIP",
              href: "https://t.me/betmaster_official",
            },
          ],
        },
        {
          id: "monthly-elite",
          badge: "Best Value",
          badgeIcon: Sparkles,
          price: "205€",
          subtitle: "GOLD Full Month VIP",
          features: [
            "30 days GOLD VIP access",
            "Daily premium predictions",
            "Advanced analytics",
            "24/7 Elite Telegram support",
            "+3 FIXED / EXACT MATCH (15+ Odds)",
            "+Special Betting Book - TOP 1 in Europe",
          ],
          buttons: [
            {
              text: "Go GOLD Elite",
              href: "https://t.me/betmaster_official",
            },
          ],
        },
      ]}
      title="Access Elite Betting Insights"
      description="Choose the BETMASTER plan that suits your ambitions and elevate your betting strategy to a professional level."
    />
  </div>

  <div id="results" data-section="results">
      <ProductCardThree
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "slip-1",
          name: "Winning Slip 1",
          price: "WIN",
          imageSrc: "http://img.b2bpic.net/free-photo/angry-young-traveler-man-with-headphones-around-his-neck-holding-air-ticket-isolated-purple-wall-with-copy-space_141793-119750.jpg",
          imageAlt: "Winning sports betting slip screenshot 1",
        },
        {
          id: "slip-2",
          name: "Winning Slip 2",
          price: "WIN",
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-young-blonde-guy-wearing-yellow-t-shirt-holding-points-tickets-isolated-pink_141793-87177.jpg",
          imageAlt: "Winning sports betting slip screenshot 2",
        },
        {
          id: "slip-3",
          name: "Winning Slip 3",
          price: "WIN",
          imageSrc: "http://img.b2bpic.net/free-photo/dumbbell-barbell-smartphone-blank-screen-template-abstract-trendy-fashionable-mockup-3d-rendering-blank-phone-mobile-app_460848-8264.jpg",
          imageAlt: "Winning sports betting slip screenshot 3",
        },
        {
          id: "slip-4",
          name: "Winning Slip 4",
          price: "WIN",
          imageSrc: "http://img.b2bpic.net/free-photo/gambling-football-game-bet-concept_53876-123864.jpg",
          imageAlt: "Winning sports betting slip screenshot 4",
        },
        {
          id: "slip-5",
          name: "Winning Slip 5",
          price: "WIN",
          imageSrc: "http://img.b2bpic.net/free-photo/social-media-concept-with-device_23-2150149032.jpg",
          imageAlt: "Winning sports betting slip screenshot 5",
        },
        {
          id: "slip-6",
          name: "Winning Slip 6",
          price: "WIN",
          imageSrc: "http://img.b2bpic.net/free-photo/young-crazy-sports-man-happy-expression_1194-1261.jpg",
          imageAlt: "Winning sports betting slip screenshot 6",
        },
      ]}
      title="Latest Winning Slips & Community Proof"
      description="Witness the consistent success of our expert predictions and the thriving community of BETMASTER winners."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Marko Petrovic",
          handle: "@PetrovicWins",
          testimonial: "BETMASTER transformed my betting strategy. The insights are unparalleled, leading to consistent wins. Truly the best in the Balkans!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-concept-portrait-handsome-serious-business-man-suit-looking-work-laptop-white-background_1258-103931.jpg",
          imageAlt: "Marko Petrovic avatar",
        },
        {
          id: "2",
          name: "Elena Kovac",
          handle: "@KovacSuccess",
          testimonial: "Professional, precise, and highly profitable. Joining BETMASTER's Telegram was the best decision for my sports betting portfolio.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/transgender-wearing-cool-jacket-medium-shot_23-2149105398.jpg",
          imageAlt: "Elena Kovac avatar",
        },
        {
          id: "3",
          name: "Dragan Jovanovic",
          handle: "@JovanoKing",
          testimonial: "The FIXED matches are game-changers! BETMASTER delivers on its promises and provides truly exclusive, high-odds tips.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-confident-adult-business-leader_1262-4819.jpg",
          imageAlt: "Dragan Jovanovic avatar",
        },
        {
          id: "4",
          name: "Ana Markovic",
          handle: "@AnaBetPro",
          testimonial: "I've tried many tipsters, but none compare to BETMASTER. Their experts are phenomenal, and the community support is fantastic.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-smiling-woman-dressed-black-sweater-posing_114579-81856.jpg",
          imageAlt: "Ana Markovic avatar",
        },
        {
          id: "5",
          name: "Nikola Lazic",
          handle: "@NikolaWinsBig",
          testimonial: "The GOLD VIP package is worth every penny. The Special Betting Book is an incredible resource. BETMASTER is elite!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-cartoon-style_23-2151134201.jpg",
          imageAlt: "Nikola Lazic avatar",
        },
      ]}
      showRating={true}
      title="Hear From Our Champions"
      description="Our clients consistently achieve elite results and trust BETMASTER for their most critical sports betting decisions."
    />
  </div>

  <div id="telegram" data-section="telegram">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      text="Ready to take your betting to the elite level? Join the exclusive BETMASTER Telegram channel for instant access to premium predictions, expert analysis, and winning slips. Don't just bet, master your game."
      buttons={[
        {
          text: "Join Our Telegram Channel Now",
          href: "https://t.me/betmaster_official",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoSrc="http://img.b2bpic.net/free-photo/3d-rendering-neon-triangle_23-2151293846.jpg"
      logoAlt="BETMASTER Logo"
      logoText="BETMASTER"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#hero",
            },
            {
              label: "Experts",
              href: "#statistics",
            },
            {
              label: "Partners",
              href: "#partners",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Pricing Plans",
              href: "#pricing",
            },
            {
              label: "Winning Slips",
              href: "#results",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Join Telegram",
              href: "https://t.me/betmaster_official",
            },
            {
              label: "Contact Support",
              href: "#telegram",
            },
          ],
        },
      ]}
      copyrightText="© 2024 BETMASTER. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
