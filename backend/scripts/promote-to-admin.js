const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const updatedUser = await prisma.user.update({
    where: { id: 1 }, 
    data: { role: 'ADMIN' }
  });
  console.log(`Success! ${updatedUser.name} is now an ${updatedUser.role}.`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
