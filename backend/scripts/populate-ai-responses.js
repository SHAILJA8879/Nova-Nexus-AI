const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const mockAIResponse = "This task can be completed by sending a professional email to the client.";
  
  const result = await prisma.request.updateMany({
    data: {
      aiResponse: mockAIResponse
    }
  });
  
  console.log(`Success! Updated ${result.count} existing requests with mock AI responses.`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
