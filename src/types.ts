export interface SampleDrawing {
  id: string;
  title: string;
  category: 'shop' | 'ab' | 'structural' | 'misc';
  categoryLabel: string;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface JobOpening {
  id: string;
  title: string;
  location: string;
  department: string;
  description: string;
  requirements: string[];
}
