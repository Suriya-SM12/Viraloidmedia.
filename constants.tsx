import React from 'react';

// Service Icons
const VideoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const SocialIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const WebDesignIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
);

const LogoDesignIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
    </svg>
);

const ContentCreationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
);

const MaintenanceIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

// Services Data
export const services = [
    {
        icon: <VideoIcon />,
        title: "Video Editing",
        description: "From corporate videos to dynamic social media content, we craft compelling visual stories that capture attention and deliver your message with impact."
    },
    {
        icon: <SocialIcon />,
        title: "Social Media Management",
        description: "We build and manage your social presence across platforms, creating engaging content strategies that grow your audience and foster community."
    },
    {
        icon: <WebDesignIcon />,
        title: "Web Design",
        description: "Our team designs and develops stunning, responsive websites that provide an exceptional user experience and convert visitors into customers."
    },
    {
        icon: <LogoDesignIcon />,
        title: "Logo Design",
        description: "We create unique and memorable logos that embody your brand's identity, making a lasting impression on your target audience."
    },
    {
        icon: <ContentCreationIcon />,
        title: "Content Creation",
        description: "Fuel your marketing with high-quality content. We produce everything from blog posts and articles to infographics and email campaigns."
    },
    {
        icon: <MaintenanceIcon />,
        title: "Website & System Maintenance",
        description: "Keep your digital assets running smoothly with our proactive maintenance services, ensuring security, performance, and reliability."
    }
];

// Portfolio Data
export const portfolioItems = [
    {
        imageUrl: "https://picsum.photos/seed/project1/600/400",
        title: "E-commerce Platform",
        category: "Web Design"
    },
    {
        imageUrl: "https://picsum.photos/seed/project2/600/400",
        title: "Brand Launch Campaign",
        category: "Social Media"
    },
    {
        imageUrl: "https://picsum.photos/seed/project3/600/400",
        title: "Corporate Rebrand",
        category: "Logo Design"
    },
    {
        imageUrl: "https://picsum.photos/seed/project4/600/400",
        title: "Product Promo Video",
        category: "Video Editing"
    },
    {
        imageUrl: "https://picsum.photos/seed/project5/600/400",
        title: "Tech Startup Blog",
        category: "Content Creation"
    },
    {
        imageUrl: "https://picsum.photos/seed/project6/600/400",
        title: "Mobile App UI",
        category: "Web Design"
    }
];