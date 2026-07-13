export interface Resource {
  id: string;
  title: string;
  type: string;
  url?: string;
}


export interface Subject {
  id: string;
  name: string;
  slug: string;
  code?: string;
  resources: Resource[];
}


export interface Semester {
  id: string;
  name: string;
  subjects: Subject[];
}


export interface AcademicYear {
  id: string;
  name: string;
  description?: string;
  semesters: Semester[];
}