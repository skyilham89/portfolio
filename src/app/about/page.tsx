import styles from "./about.module.css";
import Image from "next/image";
import profileImg from "@/imports/profile.jpg";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Muhamad Ilham, a Senior UI/UX and Product Designer at Star Media Group with 12+ years of web and mobile design experience.",
};

export default function About() {
  const skills = [
    "UI/UX Design", "Design Systems", "Figma", "Figma Variables",
    "Figma Make (AI Prototyping)", "Adobe Creative Suite", "Prototyping",
    "User Research", "Personas", "Competitor Benchmarking", "Usability Testing",
    "Information Architecture", "Interaction Design", "Mobile App Design",
    "Responsive Design", "HTML/CSS", "Front-End Collaboration"
  ];

  return (
    <div className={styles.aboutPage}>
      <div className={`container ${styles.grid}`}>
        <div className={`fade-in ${styles.imageCol}`}>
           <Image 
             src={profileImg}
             alt="Profile picture of Muhamad Ilham"
             width={600}
             height={800}
             className={styles.profileImage}
             priority
           />
        </div>
        <div className={`slide-up delay-1 ${styles.contentCol}`}>
          <h1>Hello, I'm Ilham.</h1>
          <p className={styles.intro}>
            I design mobile and web products that people use every day. Over 11+ years I've worked across media, automotive, government, healthcare and event ticketing.
          </p>
          <p className={styles.intro}>
            At Star Media Group I lead UI/UX across brands like The Star, StarCarSifu, StarProperty and StarBiz, from research to developer handoff. I'm building a shared Figma design system for The Star and Majoriti, and I help my team get the most out of new Figma features. I enjoy turning messy requirements into simple, tested interfaces, and working closely with developers to ship them.
          </p>
          
          <div className={styles.section}>
            <h2>Experience</h2>
            <div className={styles.experienceItem}>
              <div className={styles.experienceHeader}>
                <h3>UI/UX Designer</h3>
                <span>Sep 2019 - Present</span>
              </div>
              <p className={styles.company}>Star Media Group Berhad</p>
              <ul>
                <li>Lead UI/UX across Star Media Group's digital brands, including The Star, StarCarSifu, StarProperty, StarBiz, mStar, Majoriti and the corporate site, from research to developer handoff.</li>
                <li>Researched StarCarSifu users through personas, competitor reviews and interview guides, then led an 8-week redesign of search, listings and buyer tools.</li>
                <li>Delivered Kirana, a media super-app combining news, podcasts, radio and curated YouTube, in 14 weeks.</li>
                <li>Redesigned The Star Digital Access subscription and payment flow after comparing the subscription models of more than 10 international news publishers.</li>
                <li>Building a shared Figma design system for The Star and Majoriti with light and dark themes.</li>
                <li>Guide the design team on new Figma features and workflows, and moved all past Adobe XD projects into Figma.</li>
              </ul>
            </div>

            <div className={styles.experienceItem}>
              <div className={styles.experienceHeader}>
                <h3>UI/UX Designer</h3>
                <span>Jul 2015 - Sep 2019</span>
              </div>
              <p className={styles.company}>Touchpoint International Sdn Bhd</p>
              <ul>
                <li>Designed mobile, tablet and web products for government, healthcare, education and IoT clients, from requirements to launch.</li>
                <li>Designed the Putrajaya Mobile app and e-ticketing for Perbadanan Putrajaya events such as Royal Floria, Taman Botani and My Balloon Fiesta.</li>
                <li>Designed tablet, enterprise and tracking apps, including Sinarmas eFACT, Docmap, KPJ InfanTrac and School Tracker.</li>
                <li>Built prototypes for client pitches and ran client training after launch.</li>
              </ul>
            </div>

            <div className={styles.experienceItem}>
              <div className={styles.experienceHeader}>
                <h3>Junior Front-End Designer</h3>
                <span>Feb 2013 - Jun 2015</span>
              </div>
              <p className={styles.company}>Pocket Pixel Sdn Bhd</p>
              <ul>
                <li>Designed and maintained the Lembaga Tabung Haji website, and designed the Asia Oil &amp; Gas Conference (AOGC) website and the JAKOA homepage.</li>
                <li>Built responsive web interfaces in HTML and CSS on WordPress, Joomla and Liferay.</li>
                <li>Created the FatButter restaurant brand identity, plus logos and campaign graphics for other clients.</li>
              </ul>
            </div>
          </div>

          <div className={styles.section}>
            <h2>Core Competencies</h2>
            <div className={styles.skills}>
              {skills.map(skill => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <h2>Education</h2>
            <div className={styles.experienceItem}>
              <div className={styles.experienceHeader}>
                <h3>Diploma in Multimedia</h3>
                <span>2012</span>
              </div>
              <p className={styles.company}>Universiti Kuala Lumpur (MIIT)</p>
            </div>
            <div className={styles.experienceItem}>
              <div className={styles.experienceHeader}>
                <h3>Multimedia Creative Certification</h3>
                <span>2009</span>
              </div>
              <p className={styles.company}>Selayang Community College</p>
            </div>
          </div>

          <div className={styles.section}>
            <h2>Let's Connect</h2>
            <p>I'm always open to discussing product design work or partnership opportunities.</p>
            <a href="mailto:m.ilhamtamam@gmail.com" className={styles.contactButton}>
              Say Hello
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
