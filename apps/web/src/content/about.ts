import { asset } from '../lib/asset'

export interface SkillGroup {
  group: string
  items: string[]
}

export interface Experience {
  title: string
  org: string
  points: string[]
}

export interface Education {
  school: string
  dates: string
  detail?: string
  courses?: string[]
}

export interface AboutPhoto {
  src: string
  /** Natural image size, for the aspect ratio. */
  w: number
  h: number
  alt: string
  caption: string
}

export const skills: SkillGroup[] = [
  { group: 'Languages', items: ['Java', 'C#', 'C++', 'Python', 'TypeScript'] },
  { group: 'Frameworks & engines', items: ['React', 'Node.js', 'Three.js', 'Unity'] },
  { group: 'Tools', items: ['Maya', 'Arnold', 'Git & GitHub', 'Docker', 'Notion'] },
  { group: 'Spoken', items: ['English', 'Japanese'] },
]

export const experience: Experience[] = [
  {
    title: 'Web Development Intern',
    org: 'Anatano Kakehashi · Jun – Aug 2024',
    points: [
      'Worked on a React website that introduces students to programming courses and tutoring services.',
      'Updated the site\'s metadata so search engines describe the tutoring services properly.',
      'Co-wrote lecture slides for an introductory course that teaches programming through Minecraft.',
    ],
  },
  {
    title: 'Chief Programmer',
    org: 'Virtual Escape Room (C#, Unity) · Apr – Jun 2023',
    points: [
      'Led software development for an eight-person team building a 2D top-down escape room game.',
      'Integrated several APIs to bring real-time data into the game.',
      'Managed GitHub branches and reviewed pull requests before merging.',
      'Ran stand-ups and tracked assignments in Kanbanchi against project deadlines.',
    ],
  },
]

export const education: Education[] = [
  {
    school: 'El Camino College',
    dates: 'Fall 2026 – present',
    detail: 'Computer Science · GPA 4.0',
    courses: ['Intro to Computer Science (CSCI-1)', 'Calculus I'],
  },
  {
    school: 'California Academy of Mathematics and Science',
    dates: 'Graduated June 2026',
    detail: 'GPA 4.4',
    courses: ['AP Calculus BC', 'Intro to Web Development', 'Intro to Graphic Design'],
  },
  {
    school: 'Nishiyamato Japanese Academy of California',
    dates: 'Graduated March 2024',
  },
]

// Photos for the photo stack in About. Drop new images into public/img/
// and add them here.
export const aboutPhotos: AboutPhoto[] = [
  { src: asset('img/about-beach.jpg'), w: 900, h: 675, alt: 'Three friends posing with a hand under the chin on a boardwalk leading to the beach', caption: 'Beach day' },
  { src: asset('img/about-diving.jpg'), w: 900, h: 675, alt: 'Three scuba divers posing underwater above a coral reef', caption: 'Scuba diving' },
  { src: asset('img/about-tokyo.jpg'), w: 900, h: 675, alt: 'Smiling and holding up a peace sign in front of a giant white Gundam statue', caption: 'Gundam, Tokyo' },
]
