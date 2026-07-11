// constants/curriculum.ts

export interface Course {
  code: string;
  name: string;
  hours: number;
}

export interface SemesterData {
  [key: string]: Course[];
}

export const academicPlan: SemesterData = {
  "Semester 1": [
    { code: "MRC 111", name: "Introduction to study of Medicine", hours: 2 },
    { code: "CRC 112", name: "English for Special Purposes (ESP / Medical terminologies)", hours: 3 },
    { code: "MRC 113", name: "Chemistry & Biochemistry", hours: 4 },
    { code: "MRC 114", name: "Cell and Human Biology", hours: 4 },
    { code: "MRC 115", name: "Medical Psychology", hours: 2 },
    { code: "CRC 116", name: "Medical Physics", hours: 3 },
    { code: "CRC 117", name: "Introduction to Computer Science", hours: 2 },
  ],
  "Semester 2": [
    { code: "MRC 121", name: "Basic Clinical Skills - 1", hours: 3 },
    { code: "MRC 122", name: "Man and Environment", hours: 4 },
    { code: "MRC 123", name: "Nutrition and Nutritional Biochemistry", hours: 5 },
    { code: "MRC 124", name: "Growth and Development", hours: 4 },
    { code: "MRC 125", name: "General Histology", hours: 3 },
    { code: "MRC 126", name: "Professionalism - 1 (Medical Ethics, Ethical code, and Behavioral sciences)", hours: 3 },
  ],
  "Semester 3": [
    { code: "MRC 211", name: "Basic Clinical Skills - 2", hours: 3 },
    { code: "MRC 212", name: "Primary Health Care (PHC) - 1", hours: 2 },
    { code: "MRC 213", name: "Pharmacology and therapeutics", hours: 3 },
    { code: "MRC 214", name: "Principle of Diseases", hours: 8 },
    { code: "MRC 215", name: "Hematology", hours: 4 },
    { code: "MRC 216", name: "Planning Health and Management", hours: 2 },
  ],
  "Semester 4": [
    { code: "MRC 221", name: "Cardiovascular System", hours: 6 },
    { code: "MRC 222", name: "Respiratory System", hours: 6 },
    { code: "MRC 223", name: "Locomotor System", hours: 8 },
    { code: "MRC 224", name: "Occupational Health", hours: 2 },
  ],
  "Semester 5": [
    { code: "MRC 311", name: "Gastrointestinal System", hours: 8 },
    { code: "MRC 312", name: "Endocrine System", hours: 6 },
    { code: "MRC 313", name: "Tropical and endemic diseases", hours: 2 },
    { code: "MRC 314", name: "Epidemiology", hours: 3 },
    { code: "MRC 315", name: "Biostatistics", hours: 3 },
  ],
  "Semester 6": [
    { code: "MRC 321", name: "Nervous System", hours: 8 },
    { code: "MRC 322", name: "Urogenital", hours: 8 },
    { code: "MRC 323", name: "Research Methods", hours: 2 },
    { code: "MRC 324", name: "Introduction to Health Information and Health Informatics", hours: 2 },
    { code: "MRC 325", name: "Professionalism - 2 (Medical Professionalism and Communication Skills)", hours: 2 },
    { code: "CRC 326", name: "Evidence Based Medicine (EBM)", hours: 2 },
  ],
  "Semester 7": [
    { code: "MRC 411", name: "Internal Medicine", hours: 16 },
    { code: "MRC 412", name: "Radiology and Medical Imaging", hours: 2 },
    { code: "MRC 413", name: "Dermatology", hours: 2 },
    { code: "MRC 414", name: "Family Medicine", hours: 2 },
  ],
  "Semester 8": [
    { code: "MRC 421", name: "Pediatrics", hours: 14 },
    { code: "MRC 422", name: "Primary Health Care (PHC) - 2", hours: 2 },
    { code: "MRC 423", name: "Research Project", hours: 4 },
    { code: "MRC 424", name: "Psychiatry", hours: 2 },
  ],
  "Semester 9": [
    { code: "MRC 511", name: "Surgery", hours: 12 },
    { code: "MRC 512", name: "Orthopedics", hours: 4 },
    { code: "MRC 513", name: "Otorhinolaryngology", hours: 2 },
    { code: "MRC 514", name: "Ophthalmology", hours: 2 },
    { code: "MRC 515", name: "Anaesthesia", hours: 2 },
  ],
  "Semester 10": [
    { code: "MRC 521", name: "Obstetrics and Gynecology", hours: 12 },
    { code: "MRC 522", name: "Emergency Medicine", hours: 4 },
    { code: "MRC 523", name: "Oncology", hours: 2 },
    { code: "MRC 524", name: "Forensic Medicine", hours: 2 },
    { code: "MRC 525", name: "Rural Health (Residence) & Training Program", hours: 2 },
  ]
};