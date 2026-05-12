import { db } from "../lib/prisma.js";

async function checkDb() {
  const farmerCount = await db.farmerProfile.count();
  const agentCount = await db.agentProfile.count();
  const approvedFarmers = await db.farmerProfile.count({ where: { sellingStatus: 'APPROVED' } });
  const approvedAgents = await db.agentProfile.count({ where: { sellingStatus: 'APPROVED' } });

  console.log("--- SELLERS ---");
  console.log(`Farmers: Total=${farmerCount}, Approved=${approvedFarmers}`);
  console.log(`Agents: Total=${agentCount}, Approved=${approvedAgents}`);

  const deliveryBoys = await db.deliveryProfile.findMany({
    include: { user: { select: { email: true } } }
  });

  console.log("\n--- DELIVERY BOYS ---");
  deliveryBoys.forEach(b => {
    console.log(`Name: ${b.name}, Approved: ${b.approvalStatus}, Radius: ${b.radius}, Lat: ${b.lat}, Lng: ${b.lng}, Email: ${b.user?.email}`);
  });
}

checkDb().catch(console.error);
