import { AcademicYear } from "@/types/academic";

export const academicStructure: AcademicYear[] = [
  {
    id: "year-1",
    name: "Year 1",
    description: "Fundamental Medical Sciences",
    semesters: [
      {
        id: "semester-1",
        name: "Semester 1",
        subjects: [
          {
            id: "anatomy",
            name: "Anatomy",
            slug: "anatomy",
            code: "MRC 114",
            resources: [],
          },
          {
            id: "biochemistry",
            name: "Biochemistry",
            slug: "biochemistry",
            code: "MRC 113",
            resources: [],
          },
        ],
      },
      {
        id: "semester-2",
        name: "Semester 2",
        subjects: [],
      },
    ],
  },
];