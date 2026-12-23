export interface ProcessStep {
  stepNumber: string;
  label: string;
  title: string;
  description: string;
}

export const processConfig = {
  eyebrow: "OUR APPROACH",
  headline: "A Structured Approach to Brand Protection.",
  steps: [
    {
      stepNumber: "01",
      label: "STEP 01",
      title: "Legal Assessment",
      description:
        "Review the client's intellectual property rights, business objectives and the circumstances surrounding the suspected infringement.",
    },
    {
      stepNumber: "02",
      label: "STEP 02",
      title: "Evidence Review",
      description:
        "Evaluate relevant documentation, trademark registrations, online material and supporting evidence.",
    },
    {
      stepNumber: "03",
      label: "STEP 03",
      title: "Legal Strategy",
      description:
        "Identify proportionate legal options and appropriate communication or enforcement procedures.",
    },
    {
      stepNumber: "04",
      label: "STEP 04",
      title: "Resolution and Follow-Up",
      description:
        "Review responses, developments and available next steps in accordance with the client's instructions and applicable law.",
    },
  ] as ProcessStep[],
};
