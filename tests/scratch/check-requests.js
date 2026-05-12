const { PrismaClient } = require("@prisma/client");
const db = new PrismaClient();

async function main() {
    const requests = await db.specialDeliveryRequest.findMany({
        include: {
            user: true,
            product: true
        }
    });
    console.log("Special Delivery Requests:", JSON.stringify(requests, null, 2));
}

main().catch(console.error).finally(() => db.$disconnect());
