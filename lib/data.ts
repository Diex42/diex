export type ProjectStatus = "Draft" | "In Review" | "Client Shared" | "Revision Requested" | "Approved" | "Archived";

export interface Project {
  id: string;
  name: string;
  client: string;
  type: string;
  status: ProjectStatus;
  concepts: number;
  updated: string;
  presentation: string;
  rooms: string[];
  styles: string[];
}

export const projects: Project[] = [
  {
    id: "p1",
    name: "Bosphorus Residence Interior Concept",
    client: "Selin Yalçın",
    type: "Apartment",
    status: "In Review",
    concepts: 12,
    updated: "2026-03-20 14:10",
    presentation: "Shared",
    rooms: ["Living Room", "Kitchen", "Bedroom"],
    styles: ["Luxury Modern", "Warm Natural"]
  },
  {
    id: "p2",
    name: "Nova Clinic Reception Design",
    client: "Nova Health Group",
    type: "Clinic",
    status: "Revision Requested",
    concepts: 8,
    updated: "2026-03-19 17:50",
    presentation: "Draft",
    rooms: ["Reception", "Waiting Area"],
    styles: ["Contemporary", "Minimal"]
  },
  {
    id: "p3",
    name: "Atelier Office Workspace Layout",
    client: "Atelier Labs",
    type: "Office",
    status: "Approved",
    concepts: 16,
    updated: "2026-03-17 11:32",
    presentation: "Approved",
    rooms: ["Open Office", "Meeting Rooms"],
    styles: ["Corporate Office", "Scandinavian"]
  },
  {
    id: "p4",
    name: "Lumière Café Interior Direction",
    client: "Lumière Foods",
    type: "Café",
    status: "Client Shared",
    concepts: 10,
    updated: "2026-03-16 19:40",
    presentation: "Open",
    rooms: ["Restaurant Hall", "Bar Counter"],
    styles: ["Dark Elegant", "Industrial"]
  },
  {
    id: "p5",
    name: "Meridian Boutique Hotel Lobby",
    client: "Meridian Hospitality",
    type: "Hotel",
    status: "Draft",
    concepts: 5,
    updated: "2026-03-14 10:05",
    presentation: "Not created",
    rooms: ["Lobby", "Lounge"],
    styles: ["Boutique Hospitality", "Classic"]
  }
];

export const styles = [
  "Minimal",
  "Modern",
  "Luxury Modern",
  "Japandi",
  "Scandinavian",
  "Industrial",
  "Contemporary",
  "Classic",
  "Warm Natural",
  "Dark Elegant",
  "Corporate Office",
  "Boutique Hospitality"
];

export const pricingPlans = [
  {
    name: "Starter",
    description: "Freelancers and solo designers",
    price: "$49",
    features: ["5 active projects", "50 AI concepts / month", "Watermark on presentations"]
  },
  {
    name: "Pro",
    description: "Growing studios and fit-out teams",
    price: "$129",
    features: ["25 active projects", "300 AI concepts / month", "PDF export + client links", "No watermark"]
  },
  {
    name: "Studio",
    description: "Multi-team architectural practices",
    price: "$299",
    features: ["Unlimited projects", "Team collaboration", "White-label mode", "Priority support"]
  }
];
