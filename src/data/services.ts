export const serviceIds = [
  "water-leakage",
  "wall-dampness",
  "ceiling-moisture",
  "bathroom-moisture",
  "residential-survey",
  "commercial-envelope",
] as const;

export type ServiceId = (typeof serviceIds)[number];

export type ServiceIconName =
  | "Droplets"
  | "Layers"
  | "CloudRain"
  | "Bath"
  | "House"
  | "Building2";

export interface ServiceItem {
  id: ServiceId;
  title: string;
  summary: string;
  detail: string;
  iconName: ServiceIconName;
  mayHelpWith: string[];
  limitations: string;
  nextStep: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "water-leakage",
    title: "Water leak investigation",
    summary:
      "A non-contact scan of accessible surfaces for temperature patterns that may be consistent with concealed water loss.",
    detail:
      "Thermal imaging can highlight areas that are warmer or cooler than their surroundings. Around concealed pipe routes, those differences may support further investigation of a suspected leak. The survey is carried out from accessible surfaces only; it does not include pressure testing, opening up finishes or confirming the source of a leak.",
    iconName: "Droplets",
    mayHelpWith: [
      "A damp patch with no visible source",
      "Temperature patterns near concealed pipe routes",
      "Moisture that has returned after earlier plumbing work",
    ],
    limitations:
      "Surface temperature can be affected by sunlight, ventilation, heating, material type and other factors. Thermal imaging cannot confirm that a leak exists, where it originates or how much water is present.",
    nextStep:
      "A plumber or leak-detection specialist can verify the finding with pressure testing, moisture readings or other appropriate methods.",
  },
  {
    id: "wall-dampness",
    title: "Wall dampness survey",
    summary:
      "Thermal and visual observations of walls where dampness, staining or a persistent musty smell is suspected.",
    detail:
      "Damp materials can behave differently from dry materials as they warm or cool. A thermal survey can document surface-temperature patterns that may warrant closer inspection. Where safe access allows, the survey considers the wider wall context, including junctions, openings and signs visible to the eye.",
    iconName: "Layers",
    mayHelpWith: [
      "Recurring patches of discolouration or blistering paint",
      "A musty smell without an obvious cause",
      "A wall that feels cold or damp to the touch",
    ],
    limitations:
      "A temperature difference is not proof of damp. Condensation, insulation gaps, thermal bridging, air movement and previous repairs can produce similar patterns.",
    nextStep:
      "Confirm any suspected moisture with a moisture meter or inspection by a suitably qualified building professional before specifying repairs.",
  },
  {
    id: "ceiling-moisture",
    title: "Ceiling moisture survey",
    summary:
      "A targeted survey of accessible ceilings and the rooms above where a roof, slab or upper-floor issue is suspected.",
    detail:
      "Water can travel along joists, slabs and service routes before it becomes visible. Thermal imaging can help identify cooler or warmer zones that may be relevant, but it cannot trace every pathway or establish the condition of a concealed roof covering. Safe access and the agreed scope determine what can be observed.",
    iconName: "CloudRain",
    mayHelpWith: [
      "Staining or bubbling on a ceiling",
      "Dampness that appears after rain",
      "A suspected issue below a roof or wet area",
    ],
    limitations:
      "The camera does not see through a building element like an X-ray. Concealed moisture, roof defects and structural condition require appropriate verification.",
    nextStep:
      "A roofing or building specialist can inspect the roof covering, concealed structure or adjoining wet area as required.",
  },
  {
    id: "bathroom-moisture",
    title: "Bathroom moisture survey",
    summary:
      "Observations around showers, baths, wet walls and floors where waterproofing or an escape of water is suspected.",
    detail:
      "Bathroom leaks can cross unit boundaries and are often difficult to localise by eye. Within the agreed scope, we use thermal imaging alongside visual observations to document temperature patterns around accessible wet areas. The survey does not remove tiles, test waterproofing integrity or disassemble sanitaryware.",
    iconName: "Bath",
    mayHelpWith: [
      "Dampness on a neighbouring wall or ceiling",
      "A shower or wet area that never seems to dry",
      "Moisture concerns in an adjoining unit",
    ],
    limitations:
      "Thermal patterns alone cannot distinguish a supply-pipe leak from a drainage or waterproofing issue, nor can they rule out hidden moisture.",
    nextStep:
      "Appropriate testing by a plumber or waterproofing specialist may be needed to verify the cause before work is quoted.",
  },
  {
    id: "residential-survey",
    title: "Residential thermal survey",
    summary:
      "A room-by-room thermal review of accessible areas, useful when preparing to buy, sell, renovate or resolve a persistent concern.",
    detail:
      "A residential survey combines a thermal walk-through of the accessible interior with visual observations where relevant, such as around windows, wet areas and apparent damp patches. The scope is agreed before the visit so expectations are clear. It is not a structural survey, building condition report or guarantee of a defect-free property.",
    iconName: "House",
    mayHelpWith: [
      "Pre-purchase or pre-handover due diligence",
      "Recurring damp, condensation or cold-spot concerns",
      "A post-renovation visual record",
    ],
    limitations:
      "The survey is limited to accessible areas and the conditions on the day. It does not certify structural safety, waterproofing or compliance, and it may not reveal concealed defects.",
    nextStep:
      "Use the findings alongside a building survey, specialist inspections and any legal or contractual advice appropriate to the transaction.",
  },
  {
    id: "commercial-envelope",
    title: "Commercial building survey",
    summary:
      "Thermal imaging for accessible facades, roofs and interior areas of commercial or multi-tenant property.",
    detail:
      "For commercial properties, the scope may cover accessible envelope areas, roofs or interior concerns. Thermal imaging can document surface-temperature patterns that may be consistent with moisture, insulation gaps or air movement. Large or high-level areas may require separate access arrangements, and the scope will always be limited to what can be assessed safely.",
    iconName: "Building2",
    mayHelpWith: [
      "Suspected roof or envelope moisture",
      "Unexplained dampness in occupied spaces",
      "A visual record for a facilities or maintenance team",
    ],
    limitations:
      "Thermal imaging does not replace a roof condition survey, structural assessment or warranty inspection. Weather, sun loading and access constraints can affect what is observable.",
    nextStep:
      "Arrange appropriate access and specialist verification before committing to repairs or making a warranty claim.",
  },
];

export const serviceOptions = servicesData.map(({ id, title }) => ({
  value: id,
  label: title,
}));

export function getServiceById(id: ServiceId): ServiceItem | undefined {
  return servicesData.find((service) => service.id === id);
}
