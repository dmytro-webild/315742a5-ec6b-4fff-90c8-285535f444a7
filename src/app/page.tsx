"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import TextAbout from "@/components/sections/about/TextAbout";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import { Sparkles, Users, Globe, Zap, Star, Layers, Twitter, Instagram, Linkedin, MessageSquare, CalendarCheck, Target, Bot, PhoneIncoming, Clock } from "lucide-react";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import TestimonialCardFive from "@/components/sections/testimonial/TestimonialCardFive";
import FeatureCardNineteen from "@/components/sections/feature/FeatureCardNineteen";
import FeatureCardTen from "@/components/sections/feature/FeatureCardTen";
import { Check, Code, Palette, TrendingUp } from "lucide-react";
import ContactText from "@/components/sections/contact/ContactText";
import FooterCard from "@/components/sections/footer/FooterCard";

export default function WebAgencyThemePage() {
    const navItems = [
        { name: "Home", id: "home" },
        { name: "Services", id: "services" },
        { name: "Process", id: "process" },
        { name: "Contact", id: "contact" },
    ];

    return (
        <ThemeProvider
            defaultButtonVariant="icon-arrow"
            defaultTextAnimation="entrance-slide"
            borderRadius="pill"
            contentWidth="medium"
            sizing="medium"
            background="aurora"
            cardStyle="layered-gradient"
            primaryButtonStyle="gradient"
            secondaryButtonStyle="glass"
            headingFontWeight="medium"
        >
            <ReactLenis root>
                <NavbarLayoutFloatingInline
                    navItems={navItems}
                    brandName="Naptime AI"
                    button={{ text: "Book a Discovery Call", href: "#contact" }}
                />
                <HeroSplitKpi
                    background={{ variant: "radial-gradient" }}
                    tag="AI Automation Agency"
                    tagIcon={Sparkles}
                    title="Automate Your Operations, Capture More Revenue."
                    description="We build custom AI voice agents, lead qualification systems, and booking workflows for dental clinics and home services businesses. Stop losing leads and reclaim your team's time."
                    enableKpiAnimation={true}
                    kpis={[
                        { value: "24/7", label: "Lead Response" },
                        { value: "0", label: "Missed Leads" },
                        { value: "100%", label: "Custom Systems" },
                    ]}
                    buttons={[
                        { text: "Get a Custom AI Audit", href: "#contact" },
                        { text: "See What We Automate", href: "#services" },
                    ]}
                    imageSrc="http://img.b2bpic.net/free-photo/smartwatch-with-different-types-graphics_1134-417.jpg"
                    imageAlt="Custom AI automation systems for business"
                    mediaAnimation="slide-up"
                />
                <TextAbout
                    title="We don't build generic templates. We build practical AI automations that integrate directly into your existing business workflows."
                    buttons={[
                        { text: "Our Process", href: "#process" },
                    ]}
                    useInvertedBackground={false}
                />
                <FeatureCardNineteen
                    title="High-Impact Automations"
                    description="Purpose-built systems designed to solve real operational bottlenecks in dental and home services."
                    tag="What We Build"
                    tagIcon={Layers}
                    features={[
                        {
                            tag: "Voice",                            title: "01",                            subtitle: "AI Voice Agents",                            description: "Intelligent voice assistants that handle inbound calls, qualify leads, and schedule appointments 24/7, ensuring you never miss a revenue opportunity.",                            imageSrc: "http://img.b2bpic.net/free-photo/incoming-call-screen-from-sale-close-up_169016-41512.jpg",                            imageAlt: "AI voice agent interface"
                        },
                        {
                            tag: "Leads",                            title: "02",                            subtitle: "Missed-Call Recovery",                            description: "Automatically trigger personalized text-back workflows the second a call is missed, keeping your leads warm and ready for a follow-up conversation.",                            imageSrc: "http://img.b2bpic.net/free-photo/financial-broker-analyzing-stock-trade-market-computer-using-exchange-hedge-fund-statistics-create-investment-profit-entrepreneur-working-with-forex-real-time-sales-trend-handheld-shot_482257-40951.jpg",                            imageAlt: "Automated lead follow-up"
                        },
                        {
                            tag: "Operations",                            title: "03",                            subtitle: "Booking & Scheduling",                            description: "Smart booking workflows that sync directly with your CRM or calendar, reducing administrative friction and streamlining your daily operations.",                            imageSrc: "http://img.b2bpic.net/free-photo/businessman-discussing-annual-report-with-investors-via-videocall_482257-90979.jpg",                            imageAlt: "Automated calendar scheduling"
                        },
                        {
                            tag: "Growth",                            title: "04",                            subtitle: "LLM-Powered Assistants",                            description: "Custom internal assistants that help your team answer routine questions, update documentation, and perform tasks faster than ever before.",                            imageSrc: "http://img.b2bpic.net/free-photo/photovoltaics-factory-expert-designs-production-lines-cad-app-using-tablet_482257-124379.jpg",                            imageAlt: "Custom LLM business assistant"
                        },
                    ]}
                    textboxLayout="default"
                    useInvertedBackground={false}
                />
                <MetricCardOne
                    title="Why Naptime AI?"
                    description="We focus on measurable business outcomes, helping you save hours on repetitive manual tasks."
                    tag="Our Impact"
                    tagIcon={Bot}
                    metrics={[
                        { id: "time", value: "40%", title: "Time Saved", description: "Reduce manual admin load on your staff", icon: Clock },
                        { id: "leads", value: "2x", title: "Response Speed", description: "Instantly follow up with every new lead", icon: PhoneIncoming },
                        { id: "rev", value: "15%", title: "Revenue Lift", description: "Capture more bookings automatically", icon: Target },
                    ]}
                    gridVariant="uniform-all-items-equal"
                    animationType="depth-3d"
                    textboxLayout="default"
                    useInvertedBackground={false}
                />
                <TestimonialCardFive
                    title="Partnering for Results"
                    description="See how we've helped dental and home services teams modernize their workflows."
                    tag="Client Results"
                    tagIcon={Star}
                    testimonials={[
                        {
                            id: "1",                            name: "Dr. Aris Thorne",                            date: "Owner, Dental Care Group",                            title: "Zero Missed Calls",                            quote: "Naptime AI completely transformed our front desk. The AI voice agent handles our after-hours calls perfectly, and our bookings have increased by 20% in just two months.",                            tag: "Dental",                            avatarSrc: "http://img.b2bpic.net/free-photo/smiling-female-dentist-dental-clinic_107420-74193.jpg",                            avatarAlt: "Dr. Aris Thorne",                            imageSrc: "http://img.b2bpic.net/free-photo/smiling-female-dentist-dental-clinic_107420-74193.jpg",                            imageAlt: "Dental clinic automation result"
                        },
                        {
                            id: "2",                            name: "Sarah Jenkins",                            date: "Ops Manager, CleanPros",                            title: "Streamlined Operations",                            quote: "The lead qualification system is incredible. We no longer chase dead leads; the automated follow-up nurtures them until they're ready to book. It's a game changer.",                            tag: "Home Services",                            avatarSrc: "http://img.b2bpic.net/free-photo/architect-with-safety-helmet-posing_23-2148242939.jpg",                            avatarAlt: "Sarah Jenkins",                            imageSrc: "http://img.b2bpic.net/free-photo/architect-with-safety-helmet-posing_23-2148242939.jpg",                            imageAlt: "Home services automation result"
                        }
                    ]}
                    textboxLayout="default"
                    useInvertedBackground={false}
                />
                <FeatureCardTen
                    tag="The Naptime Method"
                    tagIcon={Layers}
                    title="Our Implementation Process"
                    description="We don't believe in long-term 'consulting'. We build, deploy, and let you get back to your business."
                    textboxLayout="default"
                    animationType="slide-up"
                    useInvertedBackground={false}
                    features={[
                        {
                            title: "Discovery Audit",                            description: "We audit your current workflow to find exactly where automation will drive the highest impact for your team.",                            media: { imageSrc: "http://img.b2bpic.net/free-photo/person-presenting-information-meeting-white-board_23-2149085957.jpg", imageAlt: "Discovery and audit" },
                            reverse: false,
                            items: [
                                { icon: Code, text: "Current process analysis" },
                                { icon: Zap, text: "Revenue leak identification" },
                                { icon: Check, text: "High-ROI automation plan" },
                            ],
                        },
                        {
                            title: "Custom Build",                            description: "We build the AI agent, connect your APIs, and customize the logic so it reflects your specific business operations.",                            media: { imageSrc: "http://img.b2bpic.net/free-photo/computer-scientist-using-laptop-data-center-updating-ai_482257-106236.jpg", imageAlt: "Building AI systems" },
                            reverse: true,
                            items: [
                                { icon: Bot, text: "Custom LLM voice flows" },
                                { icon: CalendarCheck, text: "CRM/Booking integration" },
                                { icon: Check, text: "Secure, production-ready" },
                            ],
                        },
                        {
                            title: "Deployment & Training",                            description: "We launch the system, monitor the performance, and ensure your team is trained to handle new automated workflows.",                            media: { imageSrc: "http://img.b2bpic.net/free-photo/businessman-handing-his-boarding-pass-female-staff_107420-85131.jpg", imageAlt: "Deployment and training" },
                            reverse: false,
                            items: [
                                { icon: TrendingUp, text: "Live launch optimization" },
                                { icon: MessageSquare, text: "Team training & handoff" },
                                { icon: Check, text: "Ongoing performance metrics" },
                            ],
                        },
                    ]}
                />
                <ContactText
                    text="Ready to automate your lead capture and booking? Let's discuss your custom AI audit."
                    buttons={[
                        { text: "Book a Discovery Call", href: "#contact" },
                    ]}
                    background={{ variant: "canvas-reveal" }}
                    useInvertedBackground={false}
                />
                <FooterCard
                    logoText="Naptime AI"
                    copyrightText="© 2025 Naptime AI. All rights reserved."
                    socialLinks={[
                        { icon: Twitter, href: "#", ariaLabel: "Twitter" },
                        { icon: Instagram, href: "#", ariaLabel: "Instagram" },
                        { icon: Linkedin, href: "#", ariaLabel: "LinkedIn" },
                    ]}
                />
            </ReactLenis>
        </ThemeProvider>
    );
}
