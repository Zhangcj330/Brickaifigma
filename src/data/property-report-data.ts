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
  financial: {
    title: string;
    subtitle: string;
    guidePrice: string;
    estimatedPrice: {
      low: number;
      high: number;
      mid: number;
      display: string;
      confidenceLabel: string;
      comparableSalesCount: number;
    };
    estimatedRent: {
      weekly: number;
      display: string;
      listingsCount: number;
    };
    estimatedRentalYield: string;
    priceTrend: {
      growthPct: number;
      salesCount: number;
      series: Array<{
        period: string;
        medianPrice: number;
      }>;
    };
    rentTrend: {
      growthPct: number;
      listingsCount: number;
      series: Array<{
        period: string;
        medianRent: number;
      }>;
    };
    vacancy: {
      currentRate: string;
      benchmarkRate: string;
      series: Array<{
        period: string;
        rate: number;
      }>;
    };
    marketPressure: {
      medianDaysOnMarket: number;
      series: Array<{
        period: string;
        supply: number;
        demand: number;
      }>;
    };
    recentSales: Array<{
      id: string;
      imageUrl: string;
      address: string;
      soldDate: string;
      soldPrice: string;
      propertyType: string;
      bedrooms: string;
      bathrooms: string;
      parking: string;
    }>;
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
  vacancyRate: string;
  vacancyBenchmark: string;
  salesCount: number;
  rentalListingsCount: number;
  medianDaysOnMarket: number;
  estimatedPriceLow: number;
  estimatedPriceHigh: number;
  estimatedWeeklyRent: number;
  medianPriceTrend: number[];
  medianRentTrend: number[];
  vacancyTrend: number[];
  supplyDemandTrend: Array<{ period: string; supply: number; demand: number }>;
  recentSales: Array<{
    id: string;
    imageUrl: string;
    address: string;
    soldDate: string;
    soldPrice: string;
    propertyType: string;
    bedrooms: string;
    bathrooms: string;
    parking: string;
  }>;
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
    vacancyRate: "1.8%",
    vacancyBenchmark: "1.9%",
    salesCount: 11,
    rentalListingsCount: 12,
    medianDaysOnMarket: 29,
    estimatedPriceLow: 732,
    estimatedPriceHigh: 768,
    estimatedWeeklyRent: 640,
    medianPriceTrend: [718, 724, 732, 741, 748, 756],
    medianRentTrend: [590, 600, 610, 618, 628, 640],
    vacancyTrend: [2.3, 2.2, 2.1, 2.0, 1.9, 1.8],
    supplyDemandTrend: [
      { period: "Q1", supply: 54, demand: 71 },
      { period: "Q2", supply: 49, demand: 74 },
      { period: "Q3", supply: 46, demand: 78 },
    ],
    recentSales: [
      {
        id: "brunswick-1",
        imageUrl: "https://images.unsplash.com/photo-1559329146-807aff9ff1fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "12 Union Street, Brunswick",
        soldDate: "Sold Feb 2026",
        soldPrice: "$748k",
        propertyType: "Apartment",
        bedrooms: "2 bed",
        bathrooms: "1 bath",
        parking: "1 car",
      },
      {
        id: "brunswick-2",
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "8 Wilson Avenue, Brunswick",
        soldDate: "Sold Jan 2026",
        soldPrice: "$762k",
        propertyType: "Unit",
        bedrooms: "2 bed",
        bathrooms: "1 bath",
        parking: "1 car",
      },
      {
        id: "brunswick-3",
        imageUrl: "https://images.unsplash.com/photo-1630404515111-2fc17457daa6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "27 Albert Street, Brunswick",
        soldDate: "Sold Dec 2025",
        soldPrice: "$735k",
        propertyType: "Apartment",
        bedrooms: "2 bed",
        bathrooms: "1 bath",
        parking: "1 car",
      },
    ],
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
    vacancyRate: "1.4%",
    vacancyBenchmark: "1.6%",
    salesCount: 9,
    rentalListingsCount: 11,
    medianDaysOnMarket: 36,
    estimatedPriceLow: 1325,
    estimatedPriceHigh: 1395,
    estimatedWeeklyRent: 1180,
    medianPriceTrend: [1280, 1295, 1308, 1322, 1334, 1348],
    medianRentTrend: [1080, 1095, 1110, 1130, 1155, 1180],
    vacancyTrend: [1.8, 1.7, 1.6, 1.6, 1.5, 1.4],
    supplyDemandTrend: [
      { period: "Q1", supply: 42, demand: 66 },
      { period: "Q2", supply: 38, demand: 69 },
      { period: "Q3", supply: 36, demand: 72 },
    ],
    recentSales: [
      {
        id: "kew-1",
        imageUrl: "https://images.unsplash.com/photo-1564703048291-bcf7f001d83d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "54 Sackville Street, Kew",
        soldDate: "Sold Feb 2026",
        soldPrice: "$1.38m",
        propertyType: "House",
        bedrooms: "4 bed",
        bathrooms: "2 bath",
        parking: "2 car",
      },
      {
        id: "kew-2",
        imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "19 Belford Road, Kew",
        soldDate: "Sold Jan 2026",
        soldPrice: "$1.34m",
        propertyType: "House",
        bedrooms: "4 bed",
        bathrooms: "2 bath",
        parking: "2 car",
      },
      {
        id: "kew-3",
        imageUrl: "https://images.unsplash.com/photo-1460317442991-0ec209397118?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "7 Edgevale Road, Kew",
        soldDate: "Sold Nov 2025",
        soldPrice: "$1.31m",
        propertyType: "House",
        bedrooms: "4 bed",
        bathrooms: "2 bath",
        parking: "2 car",
      },
    ],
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
    vacancyRate: "2.1%",
    vacancyBenchmark: "2.3%",
    salesCount: 14,
    rentalListingsCount: 16,
    medianDaysOnMarket: 31,
    estimatedPriceLow: 900,
    estimatedPriceHigh: 950,
    estimatedWeeklyRent: 890,
    medianPriceTrend: [875, 882, 894, 901, 912, 920],
    medianRentTrend: [820, 835, 848, 860, 874, 890],
    vacancyTrend: [2.5, 2.4, 2.4, 2.3, 2.2, 2.1],
    supplyDemandTrend: [
      { period: "Q1", supply: 61, demand: 64 },
      { period: "Q2", supply: 57, demand: 68 },
      { period: "Q3", supply: 52, demand: 71 },
    ],
    recentSales: [
      {
        id: "sy-1",
        imageUrl: "https://images.unsplash.com/photo-1630404515111-2fc17457daa6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "11 Murphy Street, South Yarra",
        soldDate: "Sold Feb 2026",
        soldPrice: "$938k",
        propertyType: "Townhouse",
        bedrooms: "2 bed",
        bathrooms: "2 bath",
        parking: "1 car",
      },
      {
        id: "sy-2",
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "4 Davis Avenue, South Yarra",
        soldDate: "Sold Jan 2026",
        soldPrice: "$905k",
        propertyType: "Townhouse",
        bedrooms: "2 bed",
        bathrooms: "2 bath",
        parking: "1 car",
      },
      {
        id: "sy-3",
        imageUrl: "https://images.unsplash.com/photo-1559329146-807aff9ff1fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "28 Argo Street, South Yarra",
        soldDate: "Sold Dec 2025",
        soldPrice: "$918k",
        propertyType: "Townhouse",
        bedrooms: "2 bed",
        bathrooms: "2 bath",
        parking: "1 car",
      },
    ],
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
    vacancyRate: "2.4%",
    vacancyBenchmark: "2.5%",
    salesCount: 18,
    rentalListingsCount: 21,
    medianDaysOnMarket: 27,
    estimatedPriceLow: 515,
    estimatedPriceHigh: 540,
    estimatedWeeklyRent: 560,
    medianPriceTrend: [492, 498, 505, 511, 517, 524],
    medianRentTrend: [520, 528, 536, 545, 552, 560],
    vacancyTrend: [2.9, 2.8, 2.7, 2.6, 2.5, 2.4],
    supplyDemandTrend: [
      { period: "Q1", supply: 68, demand: 73 },
      { period: "Q2", supply: 63, demand: 77 },
      { period: "Q3", supply: 59, demand: 82 },
    ],
    recentSales: [
      {
        id: "footscray-1",
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "9 Donald Street, Footscray",
        soldDate: "Sold Feb 2026",
        soldPrice: "$528k",
        propertyType: "Unit",
        bedrooms: "2 bed",
        bathrooms: "1 bath",
        parking: "1 car",
      },
      {
        id: "footscray-2",
        imageUrl: "https://images.unsplash.com/photo-1559329146-807aff9ff1fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "31 Leeds Street, Footscray",
        soldDate: "Sold Jan 2026",
        soldPrice: "$515k",
        propertyType: "Apartment",
        bedrooms: "2 bed",
        bathrooms: "1 bath",
        parking: "1 car",
      },
      {
        id: "footscray-3",
        imageUrl: "https://images.unsplash.com/photo-1630404515111-2fc17457daa6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "6 Hopkins Street, Footscray",
        soldDate: "Sold Dec 2025",
        soldPrice: "$536k",
        propertyType: "Unit",
        bedrooms: "2 bed",
        bathrooms: "1 bath",
        parking: "1 car",
      },
    ],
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
    vacancyRate: "1.9%",
    vacancyBenchmark: "2.0%",
    salesCount: 10,
    rentalListingsCount: 14,
    medianDaysOnMarket: 34,
    estimatedPriceLow: 805,
    estimatedPriceHigh: 845,
    estimatedWeeklyRent: 760,
    medianPriceTrend: [782, 790, 799, 808, 816, 825],
    medianRentTrend: [700, 714, 726, 739, 751, 760],
    vacancyTrend: [2.3, 2.2, 2.2, 2.1, 2.0, 1.9],
    supplyDemandTrend: [
      { period: "Q1", supply: 48, demand: 62 },
      { period: "Q2", supply: 45, demand: 64 },
      { period: "Q3", supply: 43, demand: 67 },
    ],
    recentSales: [
      {
        id: "mooloolaba-1",
        imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "22 River Esplanade, Mooloolaba",
        soldDate: "Sold Feb 2026",
        soldPrice: "$818k",
        propertyType: "Apartment",
        bedrooms: "2 bed",
        bathrooms: "2 bath",
        parking: "1 car",
      },
      {
        id: "mooloolaba-2",
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "5 Meta Street, Mooloolaba",
        soldDate: "Sold Jan 2026",
        soldPrice: "$832k",
        propertyType: "Apartment",
        bedrooms: "2 bed",
        bathrooms: "2 bath",
        parking: "1 car",
      },
      {
        id: "mooloolaba-3",
        imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "17 Burnett Street, Mooloolaba",
        soldDate: "Sold Dec 2025",
        soldPrice: "$806k",
        propertyType: "Apartment",
        bedrooms: "2 bed",
        bathrooms: "2 bath",
        parking: "1 car",
      },
    ],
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
    vacancyRate: "1.3%",
    vacancyBenchmark: "1.5%",
    salesCount: 8,
    rentalListingsCount: 10,
    medianDaysOnMarket: 38,
    estimatedPriceLow: 930,
    estimatedPriceHigh: 972,
    estimatedWeeklyRent: 770,
    medianPriceTrend: [905, 914, 922, 931, 940, 950],
    medianRentTrend: [720, 731, 742, 751, 761, 770],
    vacancyTrend: [1.8, 1.7, 1.6, 1.5, 1.4, 1.3],
    supplyDemandTrend: [
      { period: "Q1", supply: 37, demand: 58 },
      { period: "Q2", supply: 34, demand: 61 },
      { period: "Q3", supply: 31, demand: 63 },
    ],
    recentSales: [
      {
        id: "brighton-1",
        imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "14 Male Street, Brighton",
        soldDate: "Sold Feb 2026",
        soldPrice: "$958k",
        propertyType: "Villa",
        bedrooms: "2 bed",
        bathrooms: "1 bath",
        parking: "1 car",
      },
      {
        id: "brighton-2",
        imageUrl: "https://images.unsplash.com/photo-1564703048291-bcf7f001d83d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "3 Bay Street, Brighton",
        soldDate: "Sold Jan 2026",
        soldPrice: "$944k",
        propertyType: "Villa",
        bedrooms: "2 bed",
        bathrooms: "1 bath",
        parking: "1 car",
      },
      {
        id: "brighton-3",
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        address: "29 St Andrews Street, Brighton",
        soldDate: "Sold Dec 2025",
        soldPrice: "$932k",
        propertyType: "Villa",
        bedrooms: "2 bed",
        bathrooms: "1 bath",
        parking: "1 car",
      },
    ],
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

function formatCompactDollar(value: number) {
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(2)}m`;
  }

  return `$${value.toLocaleString()}k`;
}

function formatPriceRange(low: number, high: number) {
  return `${formatCompactDollar(low)} - ${formatCompactDollar(high)}`;
}

function calculateGrowthPct(values: number[]) {
  if (values.length < 2 || values[0] === 0) return 0;

  return ((values[values.length - 1] - values[0]) / values[0]) * 100;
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
  const suburbName = property.suburb.split(",")[0]?.trim() ?? property.suburb;
  const propertyTypeLabel = `${property.bedrooms}+ bedroom ${property.propertyType.toLowerCase()}${property.bedrooms > 1 ? "s" : ""}`;
  const trendPeriods = ["2021", "2022", "2023", "2024", "2025", "2026"];
  const estimatedPriceMid = Math.round((seed.estimatedPriceLow + seed.estimatedPriceHigh) / 2);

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
    financial: {
      title: `Property market insights for ${propertyTypeLabel} in ${suburbName}, ${state}`,
      subtitle: "Price discipline, rent support, vacancy history, and market pressure for similar properties.",
      guidePrice: property.price,
      estimatedPrice: {
        low: seed.estimatedPriceLow,
        high: seed.estimatedPriceHigh,
        mid: estimatedPriceMid,
        display: formatPriceRange(seed.estimatedPriceLow, seed.estimatedPriceHigh),
        confidenceLabel: seed.salesCount >= 12 ? "Higher confidence" : "Moderate confidence",
        comparableSalesCount: seed.salesCount,
      },
      estimatedRent: {
        weekly: seed.estimatedWeeklyRent,
        display: `$${seed.estimatedWeeklyRent.toLocaleString()} / week`,
        listingsCount: seed.rentalListingsCount,
      },
      estimatedRentalYield: seed.rentalYield,
      priceTrend: {
        growthPct: calculateGrowthPct(seed.medianPriceTrend),
        salesCount: seed.salesCount,
        series: seed.medianPriceTrend.map((medianPrice, index) => ({
          period: trendPeriods[index] ?? `P${index + 1}`,
          medianPrice,
        })),
      },
      rentTrend: {
        growthPct: calculateGrowthPct(seed.medianRentTrend),
        listingsCount: seed.rentalListingsCount,
        series: seed.medianRentTrend.map((medianRent, index) => ({
          period: trendPeriods[index] ?? `P${index + 1}`,
          medianRent,
        })),
      },
      vacancy: {
        currentRate: seed.vacancyRate,
        benchmarkRate: seed.vacancyBenchmark,
        series: seed.vacancyTrend.map((rate, index) => ({
          period: trendPeriods[index] ?? `P${index + 1}`,
          rate,
        })),
      },
      marketPressure: {
        medianDaysOnMarket: seed.medianDaysOnMarket,
        series: seed.supplyDemandTrend,
      },
      recentSales: seed.recentSales,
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
        title: "Market & pricing",
        summary: "Price discipline and rental support should clarify the buy, not overpower it.",
        rows: [
          { label: "Guide price", value: property.price },
          { label: "Estimated price range", value: formatPriceRange(seed.estimatedPriceLow, seed.estimatedPriceHigh) },
          { label: "Estimated rent", value: `$${seed.estimatedWeeklyRent.toLocaleString()} / week` },
          { label: "Estimated rental yield", value: seed.rentalYield },
          { label: "Vacancy rate", value: `${seed.vacancyRate} vs ${seed.vacancyBenchmark} suburb benchmark` },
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
