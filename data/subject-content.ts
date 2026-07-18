type ResourceMap = Record<string, any[]>;

export type SubjectContent = {
  sections?: string[];
  content: Record<string, ResourceMap>;
};

const emptyResources: ResourceMap = {
  Lectures: [],
  "Summaries & Notes": [],
  "Past Exams Papers": [],
  "Recommended References": [],
  "Recommended Videos & Channels": [],
};

export const subjectContent: Record<
  string,
  SubjectContent
> = {
  "internal-medicine": {
    sections: [
      "Cardiology",
      "Respiratory",
      "Gastroenterology",
      "Nephrology",
    ],
    content: {
      Cardiology: { ...emptyResources },
      Respiratory: { ...emptyResources },
      Gastroenterology: { ...emptyResources },
      Nephrology: { ...emptyResources },
    },
  },

  radiology: {
    sections: ["All Resources"],
    content: {
      "All Resources": { ...emptyResources },
    },
  },

  dermatology: {
    sections: ["All Resources"],
    content: {
      "All Resources": { ...emptyResources },
    },
  },

  "family-medicine": {
    sections: ["All Resources"],
    content: {
      "All Resources": { ...emptyResources },
    },
  },

  pediatrics: {
    sections: ["All Resources"],
    content: {
      "All Resources": { ...emptyResources },
    },
  },

  psychiatry: {
    sections: ["All Resources"],
    content: {
      "All Resources": { ...emptyResources },
    },
  },

  "general-surgery": {
    sections: ["All Resources"],
    content: {
      "All Resources": { ...emptyResources },
    },
  },

  orthopedics: {
    sections: ["All Resources"],
    content: {
      "All Resources": { ...emptyResources },
    },
  },

  ent: {
    sections: ["All Resources"],
    content: {
      "All Resources": { ...emptyResources },
    },
  },

  ophthalmology: {
    sections: ["All Resources"],
    content: {
      "All Resources": { ...emptyResources },
    },
  },

  anesthesiology: {
    sections: ["All Resources"],
    content: {
      "All Resources": { ...emptyResources },
    },
  },

  obgyn: {
    sections: ["All Resources"],
    content: {
      "All Resources": { ...emptyResources },
    },
  },

  "emergency-medicine": {
    sections: ["All Resources"],
    content: {
      "All Resources": { ...emptyResources },
    },
  },

  oncology: {
    sections: ["All Resources"],
    content: {
      "All Resources": { ...emptyResources },
    },
  },

  "forensic-medicine": {
    sections: ["All Resources"],
    content: {
      "All Resources": { ...emptyResources },
    },
  },
};