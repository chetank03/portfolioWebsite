

interface SanityBody {
    _createdAt: string;
    _id: string;
    _rev: string;
    _updatedAt: string;
}

interface Image {
    _type: 'image';
    asset: {
        _ref: string;
        _type: 'reference';
    };
}

export interface PageInfo extends SanityBody {
    _type: 'pageInfo';
    address: string;
    backgroundInformation: string;
    email: string;
    role: string;
    heroImage: Image | null;
    name: string;
    profilePic: Image | null;
}

export interface Technology extends SanityBody {
    _type: 'technology';
    image: Image | null;
    title: string;
}

export interface Skill extends SanityBody {
    _type: 'skill';
    image: Image | null;
    iconUrl?: string;
    title: string;
}

export interface Experience extends SanityBody {
    _type: 'experience';
    company: string;
    companyImage: Image | null;
    companyLogoUrl?: string;
    dateStarted: string;
    dateEnded: string;
    isCurrentlyWorkingHere: boolean;
    jobTitle: string;
    location?: string;
    points: string[];
    technologies: Technology[];
}

export interface Project extends SanityBody {
    _type: 'project';
    title: string;
    linkToBuild: string;
    liveUrl?: string;
    image: Image | null;
    /** Screenshot or chart shown on the card; only real output, never a mock-up. */
    preview?: { src: string; alt: string };
    summary: string;
    /** Featured projects: a one-line hook. Others: a short paragraph. */
    details: string;
    /** Sections of the project's own page; only facts the repository backs up. */
    story?: { heading: string; text: string }[];
    result: string;
    technologies: Technology[];
}

export interface Social extends SanityBody {
    _type: 'social';
    title: string;
    url: string;
}

export interface Education extends SanityBody {
    _type: 'education';
    school: string;
    logoUrl?: string;
    degree: string;
    location: string;
    dateStarted: string;
    dateEnded: string;
    gpa?: string;
    coursework: string[];
}
