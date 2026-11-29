// Path: src/components/about/AboutContent.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CldImage } from "next-cloudinary";
import { BookDiscoveryButton } from "@/components/features/booking/BookDiscoveryButton";
import { Linkedin } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const scaleIn = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const values = [
  {
    icon: "🎯",
    title: "Data Before Algorithms",
    description:
      "The sexiest AI model in the world fails on bad data. We always start with the foundation. If your data isn't ready, we'll tell you—and we'll help you fix it before you waste money on AI that can't work.",
  },
  {
    icon: "🛡️",
    title: "Independence Matters",
    description:
      "We don't sell platforms. We don't resell cloud services. We don't chase implementation revenue that biases our advice. When we recommend something, it's because it's right for you—not because we make money from it.",
  },
  {
    icon: "⚡",
    title: "Earned Expertise",
    description:
      "We've built these systems, not just advised on them. Our recommendations come from doing the work—writing the code, migrating the databases, sitting in the war rooms when things broke at 2am. That experience can't be Googled.",
  },
  {
    icon: "🎭",
    title: "No Theater",
    description:
      "We don't do 200-slide decks that sit in a drawer. We don't run 'workshops' that produce sticky notes and no action. Every engagement produces something concrete: a decision, a roadmap, a working system. If we can't add real value, we'll tell you.",
  },
];

type LeadershipProfileProps = {
  name: string;
  title: string;
  bio: string;
  imageUrl: string;
  linkedInUrl: string;
  ctaText: string;
  ctaLink: string;
  isImageLeft: boolean;
  extraLink?: { text: string; url: string };
};

function LeadershipProfile({
  name,
  title,
  bio,
  imageUrl,
  linkedInUrl,
  ctaText,
  ctaLink,
  isImageLeft,
  extraLink,
}: LeadershipProfileProps) {
  const profileContent = (
    <>
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="aspect-square rounded-lg overflow-hidden relative mb-6"
      >
        <CldImage
          width={400}
          height={400}
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover"
          priority
          format="webp"
          quality={100}
          crop="fill"
          gravity="face"
          objectFit="cover"
        />
      </motion.div>
      <h3 className="text-2xl font-bold text-gray-900 mb-2">{name}</h3>
      <p className="text-primary-600 font-medium mb-4">{title}</p>
      <div className="space-y-3">
        <a
          href={linkedInUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 transition-colors"
        >
          <Linkedin size={20} />
          <span>Connect on LinkedIn</span>
        </a>
        {extraLink && (
          <a
            href={extraLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-primary-600 hover:text-primary-700 transition-colors"
          >
            {extraLink.text}
          </a>
        )}
      </div>
    </>
  );

  const bioContent = (
    <div className="prose prose-lg">
      <div className="text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: bio }}></div>
      <div className="mt-6">
        <Link href={ctaLink}>
          <Button variant="outline" className="mt-4">
            {ctaText}
          </Button>
        </Link>
      </div>
    </div>
  );

  return (
    <motion.div
      variants={fadeIn}
      className="grid md:grid-cols-12 gap-8 items-start"
    >
      {isImageLeft ? (
        <>
          <div className="md:col-span-4">{profileContent}</div>
          <div className="md:col-span-8">{bioContent}</div>
        </>
      ) : (
        <>
          <div className="md:col-span-8">{bioContent}</div>
          <div className="md:col-span-4">{profileContent}</div>
        </>
      )}
    </motion.div>
  );
}

const leadershipData = [
  {
    name: "Whit Walters",
    title: "Co-Founder & Chief Data Officer",
    bio: `<p>Whit is a Field CTO and Industry Analyst at <strong>GigaOm</strong>, where he serves as Category Lead for Data, Cloud, and AI. He authors Radar reports on cloud observability, API management, and enterprise storage—research used by Fortune 500 companies including SAP and Microsoft to make technology decisions.</p>

    <p>He holds <strong>five Google Cloud certifications</strong>:</p>
    <ul>
      <li>Professional Cloud Architect</li>
      <li>Professional Machine Learning Engineer</li>
      <li>Professional Data Engineer</li>
      <li>Professional Cloud Database Engineer</li>
      <li>TensorFlow Developer Credential</li>
    </ul>

    <p>Before becoming an analyst, Whit spent 25 years in the trenches. He's been <strong>CTO twice</strong>—building systems, not just advising on them. Career highlights include:</p>
    <ul>
      <li><strong>Automated Aetna's call center</strong> using IBM Watson, one of the earliest enterprise deployments of conversational AI</li>
      <li><strong>Shipped code running in Apple Health</strong>, used by millions of users daily</li>
      <li><strong>Sold data IP to the Department of Defense and Department of Energy</strong></li>
      <li><strong>Built systems processing billions of records</strong> at Level(3) Communications, Blue Cross/Blue Shield, and Welltok</li>
      <li><strong>Led cloud practices</strong> managing $15M+ GCP portfolios at Pythian and AWS teams at Datavail</li>
    </ul>

    <p>At Neural Nexus, Whit focuses on what he's always focused on: making data work. Data strategy. Data governance. Data architecture. The unsexy foundation that makes everything else possible.</p>`,
    imageUrl: "Full_Res-33_Master_lpbddp",
    linkedInUrl: "https://www.linkedin.com/in/whitwalters/",
    ctaText: "Learn about our Data Readiness Assessment",
    ctaLink: "/services/data-strategy",
    isImageLeft: true,
  },
  {
    name: "Jay Swartz",
    title: "Co-Founder & Chief Science Officer",
    bio: `<p>Jay is an AI/ML implementation specialist with <strong>40+ years in technology</strong>. He's not a theorist—he's a builder who has deployed AI systems at scale.</p>

    <p>As Chief Science Officer at Likely AI, he:</p>
    <ul>
      <li><strong>Scaled an ML pipeline from 10 models to 4,905 models</strong></li>
      <li><strong>Generated predictions for 80+ million residential properties</strong></li>
      <li><strong>Migrated a 15TB PostgreSQL database</strong> from AWS to Google Cloud Platform</li>
    </ul>

    <p>At Welltok, he was the company's first Data Scientist, where he:</p>
    <ul>
      <li><strong>Implemented IBM Watson</strong> for an intelligent virtual agent</li>
      <li><strong>Achieved 97% accuracy</strong> on NLP classification</li>
      <li><strong>Filed 2 machine learning patents</strong></li>
    </ul>

    <p>He's held Chief Science Officer roles at Blackbox AI (blockchain + AI) and served as a technical advisor to multiple startups including BioTrack Health and Emphasis.ai.</p>

    <p>His experience spans the giants—<strong>Apple, IBM, Seagate, Sun Microsystems</strong>—and the startups that move fast and break things. He's seen AI hype cycles come and go. He knows what actually works.</p>

    <p>Jay is a Quora Top Writer on AI/ML topics and writes about the future of artificial general intelligence at AGIish.com.</p>

    <p>At Neural Nexus, Jay focuses on AI strategy and implementation. He helps organizations figure out which AI use cases are real (vs. hype), what it will actually take to deploy them, and how to build ML systems that work in production—not just in demos.</p>`,
    imageUrl: "JaySwartz03_q4yq3v",
    linkedInUrl: "https://www.linkedin.com/in/jaywswartz/",
    ctaText: "Learn about our AI Readiness services",
    ctaLink: "/services/ai-readiness",
    isImageLeft: false,
    extraLink: {
      text: "Explore Jay's AI writing at AGIish.com",
      url: "https://agiish.com/",
    },
  },
];

export default function AboutContent() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="pt-24 pb-16 bg-gradient-to-b from-primary-50 to-white"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              variants={fadeIn}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              AI Doesn't Work Without Data. We Fix That.
            </motion.h1>
            <motion.p variants={fadeIn} className="text-xl text-gray-600 mb-8">
              Most AI initiatives fail—not because of bad models or wrong vendors, but because the underlying data is a mess. Siloed systems. Inconsistent definitions. No governance. We help organizations build the data foundation that AI actually requires.
            </motion.p>
          </div>
        </div>
      </motion.section>

      {/* The Problem We Solve Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="py-24 bg-white"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <motion.h2
              variants={fadeIn}
              className="text-3xl font-bold text-gray-900 mb-16 text-center"
            >
              Why Most AI Projects Fail
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-16">
              {/* The Pattern We See */}
              <motion.div variants={fadeIn}>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  The Pattern We See
                </h3>
                <div className="prose prose-lg">
                  <p className="text-gray-600 mb-4">
                    Every organization wants AI. Few are ready for it.
                  </p>
                  <p className="text-gray-600 mb-4">
                    The pattern is predictable: A company launches an AI pilot. It works for 50 users. They try to scale it. It breaks. Leadership loses confidence. The project stalls.
                  </p>
                  <p className="text-gray-600 mb-4">
                    The problem isn't the AI. It's what's underneath.
                  </p>
                  <ul className="text-gray-600 space-y-2">
                    <li>Data is scattered across 47 systems that don't talk to each other</li>
                    <li>Nobody agrees on the definition of "customer" or "revenue"</li>
                    <li>There's no governance—anyone can change anything</li>
                    <li>The "data lake" became a data swamp years ago</li>
                    <li>The data team is drowning in requests they can't fulfill</li>
                  </ul>
                  <p className="text-gray-600 mt-4 font-semibold">
                    You can't build intelligence on a broken foundation.
                  </p>
                </div>
              </motion.div>

              {/* What We Do About It */}
              <motion.div variants={fadeIn}>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  What We Do About It
                </h3>
                <div className="prose prose-lg">
                  <p className="text-gray-600 mb-4">
                    We help organizations get their data house in order—so AI can actually work.
                  </p>
                  <p className="text-gray-600 mb-4">
                    This isn't about buying new tools or hiring more data scientists. It's about:
                  </p>
                  <ul className="text-gray-600 space-y-2">
                    <li>Understanding what data you actually have (and what's missing)</li>
                    <li>Creating governance that works without slowing everything down</li>
                    <li>Building architecture that scales with your AI ambitions</li>
                    <li>Bridging the gap between your data team and your business team</li>
                    <li>Making strategic bets on technology that won't be obsolete in 18 months</li>
                  </ul>
                  <p className="text-gray-600 mt-4">
                    We've spent a combined 65+ years building data systems and deploying AI. We know what works, what doesn't, and what questions you should be asking that nobody's telling you to ask.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Leadership Team Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="py-24 bg-gray-50"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={fadeIn}
            className="max-w-5xl mx-auto mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Who We Are
            </h2>
            <p className="text-xl text-gray-600">
              Neural Nexus was founded by two veterans who got tired of watching AI projects fail for preventable reasons. Between us, we've built the systems, led the teams, made the mistakes, and learned the lessons. Now we help you skip the expensive parts.
            </p>
          </motion.div>
          <div className="max-w-5xl mx-auto space-y-24">
            {leadershipData.map((profile) => (
              <LeadershipProfile key={profile.name} {...profile} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Values Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="py-16"
      >
        <div className="container mx-auto px-4">
          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-center text-gray-900 mb-12"
          >
            How We Work
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ y: -10 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{value.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="py-16 bg-primary-600"
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Get Your Data House in Order?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Let's talk about where you are, where you're trying to go, and what's actually standing in the way. No pitch. No pressure. Just a conversation.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <BookDiscoveryButton
              size="lg"
              className="bg-white text-primary-600 hover:bg-primary-50"
            />
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}