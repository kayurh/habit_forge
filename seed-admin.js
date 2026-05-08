const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  const email = 'admin@example.com';
  const password = 'adminpassword';
  const password_hash = await bcrypt.hash(password, 10);

  const existing = await prisma.user.findUnique({ where: { email } });
  
  if (!existing) {
    await prisma.user.create({
      data: {
        email,
        password_hash,
        role: 'admin'
      }
    });
    console.log('Admin user created: admin@example.com / adminpassword');
  } else if (existing.role !== 'admin') {
    await prisma.user.update({
      where: { email },
      data: { role: 'admin' }
    });
    console.log('Updated admin@example.com to admin role');
  } else {
    console.log('Admin user already exists.');
  }
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
