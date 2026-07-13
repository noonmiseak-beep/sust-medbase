type ResourceMap = Record<string, any[]>;

export const demoSubject: {
  sections: string[];
  content: Record<string, ResourceMap>;
} = {
  sections: ["Physiology I", "Physiology II"],

  content: {
    "Physiology I": {
      Lectures: [],
      "Summaries & Notes": [],
      "Past Exams Papers": [],
      "Recommended References": [],
      "Recommended Videos & Channels": [],
    },

    "Physiology II": {
      Lectures: [],
      "Summaries & Notes": [],
      "Past Exams Papers": [],
      "Recommended References": [],
      "Recommended Videos & Channels": [],
    },
  },
};