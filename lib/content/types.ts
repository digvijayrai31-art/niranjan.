export type PoetryType = 'gazal' | 'shayari';
export type StoryCategory = 'short' | 'long' | 'novel';

export interface Poetry {
  id: string;
  type: PoetryType;
  title: string;
  content: string;
  excerpt: string;
  date: string;
  featured?: boolean;
}

export interface Story {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  date: string;
  category: StoryCategory;
  featured?: boolean;
  readTime?: string;
}

export interface PoetryCollection {
  title: string;
  description: string;
  writings: Poetry[];
}

export interface StoryCollection {
  title: string;
  description: string;
  stories: Story[];
}

export interface Quote {
  id: string;
  text: string;
  author?: string;
}
