export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export const faqConfig = {
  eyebrow: "FREQUENTLY ASKED QUESTIONS",
  headline: "Common Inquiries Regarding Intellectual Property Counsel.",
  items: [
    {
      number: "01",
      question: "What is trademark infringement?",
      answer:
        "Trademark infringement generally involves the unauthorized use of a trademark in a manner likely to cause confusion about the source, sponsorship or affiliation of goods or services.",
    },
    {
      number: "02",
      question: "Can a business protect its trademark online?",
      answer:
        "Trademark owners may have several options available, including platform reporting procedures, direct legal communications and appropriate legal proceedings.",
    },
    {
      number: "03",
      question: "Can unauthorized online stores be reported?",
      answer:
        "Potentially infringing online stores may be reported through applicable platform procedures when supported by appropriate rights and evidence. Each matter requires individual review.",
    },
    {
      number: "04",
      question: "What information should I provide when contacting the firm?",
      answer:
        "Relevant information may include your business name, trademark registration details, affected URLs and a brief description of your concerns.",
    },
    {
      number: "05",
      question: "Does the firm assist with social media infringement?",
      answer:
        "The firm can evaluate potential intellectual property issues involving social media content, impersonation, advertising and unauthorized use of brand assets.",
    },
    {
      number: "06",
      question: "How long does trademark enforcement take?",
      answer:
        "Timelines depend on the complexity of the matter, available evidence, applicable procedures and the responses of involved parties.",
    },
    {
      number: "07",
      question: "Can a specific enforcement outcome be guaranteed?",
      answer:
        "No. Every matter depends on its particular facts, applicable law and the decisions of relevant third parties or judicial authorities.",
    },
  ] as FaqItem[],
};
