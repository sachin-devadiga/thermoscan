export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqsData: FAQItem[] = [
  {
    id: "what-is-thermal-imaging",
    question: "What is thermal imaging?",
    answer:
      "A thermal camera reads infrared radiation at the surface of an object and presents temperature differences as an image. It does not see through walls like an X-ray. In a building survey, those temperature patterns can help identify areas that may deserve closer investigation, such as suspected damp, insulation gaps or air movement.",
  },
  {
    id: "can-it-find-hidden-leaks",
    question: "Can thermal imaging find a hidden water leak?",
    answer:
      "It can help identify temperature patterns that may be consistent with moisture or a concealed leak. It cannot confirm that water is present, where it is coming from or how much is involved. A thermal finding should be checked with appropriate methods, such as a moisture meter, pressure test or inspection by a qualified plumber, before repair decisions are made.",
  },
  {
    id: "does-the-survey-damage-surfaces",
    question: "Will the survey damage walls, floors or finishes?",
    answer:
      "A standard thermal survey is non-contact and does not require opening up walls, removing tiles or drilling. Access is still needed to the areas being observed, and any opening-up, dismantling or testing is a separate scope that would need to be agreed in writing.",
  },
  {
    id: "what-can-it-miss",
    question: "Can a thermal survey miss a problem?",
    answer:
      "Yes. Thermal imaging observes accessible surfaces under the conditions on the day. Concealed defects, inactive leaks, areas blocked by stored items and problems that do not create a useful temperature difference may not be visible. A thermal survey is a screening tool, not a guarantee that a property is free from defects.",
  },
  {
    id: "residential-and-commercial",
    question: "Is the service available for homes and commercial buildings?",
    answer:
      "The service is structured for both residential and commercial enquiries. What can be covered depends on the property, safe access and the agreed scope. Larger or more complex buildings may require a separate assessment and access arrangements before a survey can be confirmed.",
  },
  {
    id: "how-to-prepare",
    question: "How should I prepare for a thermal survey?",
    answer:
      "Have a clear idea of where and when the concern appears, and make sure the relevant areas are accessible. Follow any pre-visit guidance about heating, cooling or water use, since suitable temperature differences can improve what is observable. Do not remove finishes or carry out repairs in advance unless specifically advised.",
  },
  {
    id: "what-report-will-i-receive",
    question: "What will I receive after the survey?",
    answer:
      "You receive a written summary of the agreed scope and the observations made, with selected visible-light and thermal images where useful. The report separates what was observed from what remains unconfirmed and sets out sensible next steps. It does not include repairs, certification of structural safety or a guarantee about hidden conditions.",
  },
  {
    id: "are-the-images-real-projects",
    question: "Are the images on this website from your projects?",
    answer:
      "The imagery on this website is licensed stock photography or openly licensed reference thermography, used only to illustrate the subject. It does not depict client properties, completed projects or verified outcomes unless a separately supplied, documented case study says so. Full image and licence details are available on the image credits page.",
  },
];
