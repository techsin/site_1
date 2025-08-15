import type { ReactNode } from 'react';

export interface Service {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  location: string;
  image: string;
}

export interface Differentiator {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  title: string;
  image: string;
}
