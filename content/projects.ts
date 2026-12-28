import type { StaticImageData } from "next/image";
import collabx from "@/public/images/projects/collabx.webp";
import devshowcase from "@/public/images/projects/devshowcase.webp";
import instafund from "@/public/images/projects/instafund.webp";
import mojlo from "@/public/images/projects/mojlo.webp";
import sleekcv from "@/public/images/projects/sleekcv.webp";

export type Project = {
  title: string;
  description: string;
  stack: string;
  image: StaticImageData;
};

export const projects: Project[] = [
  {
    title: "Sleek CV",
    description:
      "A resume builder with one clean layout, made to be read by applicant tracking systems. Edit, preview live and download.",
    stack: "Next.js, TypeScript, Prisma, PostgreSQL, React-PDF",
    image: sleekcv,
  },
  {
    title: "DevShowcase",
    description:
      "A community where developers show their projects, comment on each other’s work and get noticed by startups. I led a team of three.",
    stack: "Next.js, Node.js, MongoDB, Tailwind CSS",
    image: devshowcase,
  },
  {
    title: "CollabX",
    description:
      "A community for finding teammates and co-founders, where members make decisions through decentralized voting.",
    stack: "Next.js, Solidity, Polygon, Chainlink, Thirdweb",
    image: collabx,
  },
  {
    title: "InstaFund",
    description:
      "Crowdfunding in ETH. Start a campaign with a deadline, and backers fund it directly.",
    stack: "React, TypeScript, Solidity, Ethereum",
    image: instafund,
  },
  {
    title: "Mojlo",
    description:
      "Browse films and series by genre, with a short description and rating for each.",
    stack: "Next.js, React, Tailwind CSS",
    image: mojlo,
  },
];
