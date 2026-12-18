export const collectionPoints = [
  { id: "cp1", name: "Master Canteen Square", blankets: 40, jackets: 15 },
  { id: "cp2", name: "KIIT Gate 2", blankets: 25, jackets: 10 },
  { id: "cp3", name: "Patia Community Hall", blankets: 30, jackets: 20 },
  { id: "cp4", name: "Jaydev Vihar Club", blankets: 18, jackets: 8 },
  { id: "cp5", name: "Saheed Nagar Temple", blankets: 22, jackets: 12 },
];

export const shelters = [
  { id: "s1", name: "Asha Night Shelter", needs: { blankets: 30, jackets: 10 } },
  { id: "s2", name: "Rain Basera Station Road", needs: { blankets: 25, jackets: 15 } },
  { id: "s3", name: "Seva Old Age Home", needs: { blankets: 20, jackets: 5 } },
  { id: "s4", name: "Hope Children's Home", needs: { blankets: 15, jackets: 12 } },
];

export const pickups = [
  { id: "p1", from: "cp1", to: "s1", items: { blankets: 20, jackets: 5 }, status: "open", claimedBy: null },
  { id: "p2", from: "cp2", to: "s2", items: { blankets: 15, jackets: 5 }, status: "open", claimedBy: null },
  { id: "p3", from: "cp3", to: "s3", items: { blankets: 12, jackets: 4 }, status: "open", claimedBy: null },
  { id: "p4", from: "cp4", to: "s4", items: { blankets: 10, jackets: 6 }, status: "open", claimedBy: null },
  { id: "p5", from: "cp5", to: "s1", items: { blankets: 10, jackets: 5 }, status: "open", claimedBy: null },
  { id: "p6", from: "cp1", to: "s2", items: { blankets: 10, jackets: 10 }, status: "open", claimedBy: null },
];