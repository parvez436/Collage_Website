
export interface Faculty {
  id: string;
  name: string;
  designation: string;
  expertise: string[];
  email: string;
  experience: string;
  image?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: 'Placement' | 'Academic' | 'Workshop' | 'Cultural';
  date: string;
}

export interface Resource {
  id: string;
  title: string;
  type: 'PDF' | 'Link' | 'Video';
  url: string;
}

export interface Lab {
  id: string;
  name: string;
  area: string;
  equipment: string[];
  inCharge: string;
  courses: string[];
}
