import type { ExploreProperty } from "@/src/data/property-feed";
import { getBiggestCaution, getReportChecks } from "@/src/data/property-report-support";
import {
  getLifecycleStageMeta,
  getPropertyWorkflowState,
  getReportStatusLabel,
} from "@/src/data/property-state-machine";

export type ReportRow = {
  label: string;
  value: string;
};

export type ReportModule = {
  id: string;
  title: string;
  summary: string;
  rows: ReportRow[];
  tone?: "default" | "caution";
};

export type PropertyReportData = {
  identity: {
    state: string;
    postcode: string;
    bathrooms: string;
    parking: string;
    landSize: string;
    updatedAt: string;
  };
  workflow: {
    lifecycleStage: string;
    reportStatus: string;
    nextActionLabel: string;
    primaryCtaLabel: string;
    proceedTitle: string;
    proceedSummary: string;
  };
  decision: {
    score: number;
    why: string;
    biggestRisk: string;
    highlights: string[];
    concerns: string[];
  };
  proceed: {
    nextMove: string;
    checklist: string[];
  };
  modules: {
    propertyFacts: ReportModule;
    conditionQuality: ReportModule;
    defectsMaintenance: ReportModule;
    environmentLivability: ReportModule;
    planningConstraints: ReportModule;
    locationAmenity: ReportModule;
    financialInvestment: ReportModule;
    saleProcessTiming: ReportModule;
    documentsInterpretation: ReportModule;
    referenceProvenance: ReportModule;
  };
};

type PropertyReportSeed = {
  postcode: string;
  bathrooms: string;
  parking: string;
  landSize: string;
  updatedAt: string;
  listingDate: string;
  inspection: string;
  auction: string;
  zone: string;
  overlays: string;
  floodRisk: string;
  heritage: string;
  transit: string;
  lifestyle: string;
  safety: string;
  currentRent: string;
  rentalYield: string;
  agent: string;
  source: string;
  condition: string[];
  defects: string[];
  environment: string[];
  documents: string[];
};

const PROPERTY_REPORT_SEEDS: Record<string, PropertyReportSeed> = {
  "1": {
    postcode: "3056",
    bathrooms: "1 bath",
    parking: "1 off-street car space",
    landSize: "84 sqm internal",
    updatedAt: "Updated 5h ago",
    listingDate: "Listed 28 Feb 2026",
    inspection: "Sat 11:15am",
    auction: "Private sale",
    zone: "General Residential Zone",
    overlays: "No heritage overlay",
    floodRisk: "Low",
    heritage: "No",
    transit: "Tram 4 min walk",
    lifestyle: "Cafe strip 6 min walk",
    safety: "Low-night noise tradeoff",
    currentRent: "$640 / week",
    rentalYield: "4.4% gross",
    agent: "Mina Patel · Northside Property",
    source: "Domain + Brick AI image analysis",
    condition: ["Kitchen is modern but compact", "Bathroom presentation is clean and functional", "Flooring reads as recently updated engineered timber"],
    defects: ["No obvious structural damage in media", "Facade wear looks minor", "Still needs strata and maintenance history verification"],
    environment: ["Street feels active but not fully quiet", "Greenery is moderate rather than lush", "Natural light looks strongest in the living zone"],
    documents: ["No contract uploaded yet", "Building and strata history still missing", "No doc-grounded defect interpretation yet"],
  },
  "2": {
    postcode: "3101",
    bathrooms: "2 baths",
    parking: "2-car garage",
    landSize: "468 sqm lot",
    updatedAt: "Updated yesterday",
    listingDate: "Listed 3 Mar 2026",
    inspection: "Wed 5:30pm · Sat 1:00pm",
    auction: "Auction 18 Apr 2026",
    zone: "Neighbourhood Residential Zone",
    overlays: "Tree and streetscape controls",
    floodRisk: "Low",
    heritage: "Potential streetscape sensitivity",
    transit: "Bus nearby, train requires transfer",
    lifestyle: "Strong family amenity and school access",
    safety: "Calm residential feel",
    currentRent: "$1,180 / week",
    rentalYield: "4.0% gross",
    agent: "Leah Warren · Kew Family Realty",
    source: "REA + suburb and planning overlays",
    condition: ["Kitchen presents as renovated within the last cycle", "Bathrooms feel liveable now but not ultra-premium", "Natural light is good across the main living areas"],
    defects: ["No obvious structural distress in images", "Premium suburb pricing could hide weaker value discipline", "Garden and exterior upkeep should be confirmed at inspection"],
    environment: ["Quiet residential rhythm is a major strength", "Privacy looks better than typical family alternatives", "Low noise exposure appears likely but still worth verifying in person"],
    documents: ["Contract not yet interpreted", "No school-zone evidence pack attached", "Comparable-sales proof still needs to be compiled"],
  },
  "3": {
    postcode: "3141",
    bathrooms: "2 baths",
    parking: "Single secure car space",
    landSize: "152 sqm internal + terrace",
    updatedAt: "Updated 3d ago",
    listingDate: "Listed 25 Feb 2026",
    inspection: "Sat 12:30pm",
    auction: "Private sale",
    zone: "Mixed residential",
    overlays: "Activity centre controls",
    floodRisk: "Moderate urban runoff exposure",
    heritage: "No direct heritage listing found",
    transit: "Train and tram access are strong",
    lifestyle: "High walkability and city-fringe appeal",
    safety: "Good activation, mixed late-night noise risk",
    currentRent: "$890 / week",
    rentalYield: "5.0% gross",
    agent: "Oliver Ng · South Yarra Projects",
    source: "Domain + planning overlays",
    condition: ["Interior styling feels modern and well-kept", "Townhouse format gives stronger separation than typical apartment stock", "Terrace and light quality look like major emotional positives"],
    defects: ["Value case remains the core risk", "No contract review yet", "Urban noise and privacy still need direct verification"],
    environment: ["Excellent access to amenity", "Road and nightlife exposure are the biggest livability unknowns", "Walkability is a real strength if the user tolerates city-fringe intensity"],
    documents: ["Contract missing", "No building report attached", "No planning memo on future adjacent development risk"],
  },
  "4": {
    postcode: "3011",
    bathrooms: "1 bath",
    parking: "1 secure car space",
    landSize: "78 sqm internal",
    updatedAt: "Updated 2h ago",
    listingDate: "Listed 6 Mar 2026",
    inspection: "Sat 10:00am",
    auction: "Private sale",
    zone: "Activity Centre Zone",
    overlays: "No heritage, no flood overlay flagged",
    floodRisk: "Low",
    heritage: "No",
    transit: "Station 7 min walk",
    lifestyle: "Strong everyday convenience",
    safety: "Mixed urban edge but active area",
    currentRent: "$560 / week",
    rentalYield: "5.6% gross",
    agent: "Sophie Tran · Westline Residential",
    source: "REA + train catchment + image analysis",
    condition: ["Layout is efficient and practical", "Kitchen and bathroom feel serviceable rather than aspirational", "Presentation suggests low immediate cosmetic spend"],
    defects: ["Need to verify building quality and strata history", "Long-term noise exposure still needs routine checking", "No document-grounded maintenance review yet"],
    environment: ["Transport access is one of the best strengths here", "Day-to-day convenience is high", "Street character is more practical than polished"],
    documents: ["Contract not interpreted yet", "Strata minutes still missing", "Building report still needed before full conviction"],
  },
  "5": {
    postcode: "4557",
    bathrooms: "2 baths",
    parking: "1 basement car space",
    landSize: "96 sqm internal + balcony",
    updatedAt: "Archived last week",
    listingDate: "Listed 22 Feb 2026",
    inspection: "Sat 2:00pm",
    auction: "Private sale",
    zone: "High density residential",
    overlays: "Coastal management overlay",
    floodRisk: "Coastal exposure worth reviewing",
    heritage: "No",
    transit: "Car-first daily movement",
    lifestyle: "Beach-led premium lifestyle",
    safety: "Tourist activity varies by season",
    currentRent: "$760 / week",
    rentalYield: "4.8% gross",
    agent: "Ella James · Coastline Living",
    source: "Domain + coastal planning data",
    condition: ["Balcony and outlook are major positives", "Apartment finish reads polished and lifestyle-led", "Maintenance profile should be lower than a house alternative"],
    defects: ["Lifestyle premium may outrun the main brief", "Coastal wear should be checked", "No contract interpretation yet"],
    environment: ["Beach access is the primary emotional driver", "Light and outlook are likely strong", "Storm and coastal exposure are the main environmental caveats"],
    documents: ["No body corporate pack uploaded", "No insurance review", "No coastal risk interpretation memo"],
  },
  "6": {
    postcode: "3186",
    bathrooms: "1 bath",
    parking: "Single garage",
    landSize: "118 sqm internal",
    updatedAt: "Updated 1d ago",
    listingDate: "Listed 1 Mar 2026",
    inspection: "Sat 9:45am",
    auction: "Private sale",
    zone: "General Residential Zone",
    overlays: "Neighbourhood character overlay",
    floodRisk: "Low",
    heritage: "No direct heritage flag",
    transit: "Good rail access, car still useful",
    lifestyle: "Quiet premium coastal rhythm",
    safety: "High perceived safety",
    currentRent: "$770 / week",
    rentalYield: "4.2% gross",
    agent: "Ben Carter · Brighton Coast",
    source: "REA + planning overlays + map context",
    condition: ["Villa format is a structural strength", "Presentation is calm and premium without feeling flashy", "Finishes look solid, but some age may still exist behind the scenes"],
    defects: ["Premium spend remains the central concern", "Need to verify that lower-upkeep story is real", "No document-backed building evidence yet"],
    environment: ["Quiet street rhythm is a major plus", "Privacy appears strong", "Lifestyle upside is real if the brief can justify the premium"],
    documents: ["Contract not reviewed", "No building report attached", "No maintenance history summary yet"],
  },
};

function getStateFromSuburb(suburb: string) {
  return suburb.split(",")[1]?.trim() ?? "VIC";
}

export function getPropertyReportData(property: ExploreProperty): PropertyReportData {
  const seed = PROPERTY_REPORT_SEEDS[property.id];
  const reportChecks = getReportChecks(property);
  const biggestRisk = getBiggestCaution(property);
  const state = getStateFromSuburb(property.suburb);
  const workflow = getPropertyWorkflowState(property.id);
  const stage = getLifecycleStageMeta(workflow.lifecycleStage);
  const baseChecklist = [...stage.checklist];
  const mergedChecklist = [...new Set([...baseChecklist, ...reportChecks])];

  return {
    identity: {
      state,
      postcode: seed.postcode,
      bathrooms: seed.bathrooms,
      parking: seed.parking,
      landSize: seed.landSize,
      updatedAt: workflow.updatedAt,
    },
    workflow: {
      lifecycleStage: stage.label,
      reportStatus: getReportStatusLabel(workflow.reportStatus),
      nextActionLabel: stage.nextActionLabel,
      primaryCtaLabel: stage.primaryCtaLabel,
      proceedTitle: stage.proceedTitle,
      proceedSummary: stage.proceedSummary,
    },
    decision: {
      score: property.aiScore,
      why: property.summary,
      biggestRisk,
      highlights: property.insights,
      concerns: [biggestRisk, ...seed.defects.slice(0, 2)],
    },
    proceed: {
      nextMove: stage.nextActionLabel,
      checklist: mergedChecklist,
    },
    modules: {
      propertyFacts: {
        id: "property-facts",
        title: "Property facts",
        summary: "The core structural facts that anchor the rest of the decision.",
        rows: [
          { label: "Address", value: `${property.address}, ${property.suburb} ${seed.postcode}` },
          { label: "Type", value: property.propertyType },
          { label: "Bedrooms", value: String(property.bedrooms) },
          { label: "Bathrooms", value: seed.bathrooms },
          { label: "Parking", value: seed.parking },
          { label: "Land / internal size", value: seed.landSize },
          { label: "Guide price", value: property.price },
        ],
      },
      conditionQuality: {
        id: "condition-quality",
        title: "Condition & quality",
        summary: "The visible quality story from finishes, layout, and presentation.",
        rows: seed.condition.map((value, index) => ({
          label: `Observation ${index + 1}`,
          value,
        })),
      },
      defectsMaintenance: {
        id: "defects-maintenance",
        title: "Defects & maintenance",
        summary: "The friction points that could undermine an easy purchase story.",
        tone: "caution",
        rows: seed.defects.map((value, index) => ({
          label: `Risk ${index + 1}`,
          value,
        })),
      },
      environmentLivability: {
        id: "environment-livability",
        title: "Environment & livability",
        summary: "How the property feels day to day outside the staged listing context.",
        rows: [
          { label: "Transit", value: seed.transit },
          { label: "Lifestyle", value: seed.lifestyle },
          { label: "Safety / comfort", value: seed.safety },
          ...seed.environment.map((value, index) => ({
            label: `Context ${index + 1}`,
            value,
          })),
        ],
      },
      planningConstraints: {
        id: "planning-constraints",
        title: "Planning & constraints",
        summary: "The planning picture that could affect flexibility, risk, or future value.",
        rows: [
          { label: "Zone", value: seed.zone },
          { label: "Overlays", value: seed.overlays },
          { label: "Flood risk", value: seed.floodRisk },
          { label: "Heritage", value: seed.heritage },
        ],
      },
      locationAmenity: {
        id: "location-amenity",
        title: "Location & amenity",
        summary: "The surrounding area matters because it changes both livability and resilience.",
        rows: [
          { label: "Top local strength", value: property.tags[0] ?? "Neighbourhood access" },
          { label: "Secondary local strength", value: property.tags[1] ?? "Amenity mix" },
          { label: "Lifestyle cue", value: seed.lifestyle },
          { label: "Movement pattern", value: seed.transit },
        ],
      },
      financialInvestment: {
        id: "financial-investment",
        title: "Financial / investment",
        summary: "Numbers are supporting evidence here, not the whole decision.",
        rows: [
          { label: "Guide price", value: property.price },
          { label: "Current rent", value: seed.currentRent },
          { label: "Rental yield", value: seed.rentalYield },
          { label: "Recommendation lens", value: property.recommendation },
        ],
      },
      saleProcessTiming: {
        id: "sale-process-timing",
        title: "Sale process & timing",
        summary: "These dates matter because the right next move depends on timing pressure.",
        rows: [
          { label: "Listing date", value: seed.listingDate },
          { label: "Inspection", value: seed.inspection },
          { label: "Auction / sale mode", value: seed.auction },
          { label: "Last updated", value: seed.updatedAt },
        ],
      },
      documentsInterpretation: {
        id: "documents-interpretation",
        title: "Documents & interpretation",
        summary: "What is still missing or still needs evidence-backed interpretation.",
        tone: "caution",
        rows: seed.documents.map((value, index) => ({
          label: `Document item ${index + 1}`,
          value,
        })),
      },
      referenceProvenance: {
        id: "reference-provenance",
        title: "Reference & provenance",
        summary: "Reference information stays available without competing with the decision layer.",
        rows: [
          { label: "Listing id", value: property.id },
          { label: "Agent", value: seed.agent },
          { label: "Source", value: seed.source },
          { label: "Watchers", value: property.watchers },
          { label: "Chat mentions", value: property.chatMentions },
          { label: "Feed momentum", value: property.momentum },
        ],
      },
    },
  };
}
