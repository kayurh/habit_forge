const prisma = require('../infrastructure/database');

async function addPartner(userId, partnerId) {
  return prisma.accountabilityPartner.create({
    data: { user_id: userId, partner_id: partnerId }
  });
}

async function removePartner(userId, partnerId) {
  return prisma.accountabilityPartner.deleteMany({
    where: {
      OR: [
        { user_id: userId, partner_id: partnerId },
        { user_id: partnerId, partner_id: userId }
      ]
    }
  });
}

async function getPartners(userId) {
  const partnersAsUser = await prisma.accountabilityPartner.findMany({
    where: { user_id: userId },
    include: { partner: { select: { id: true, email: true } } }
  });
  
  const partnersAsPartner = await prisma.accountabilityPartner.findMany({
    where: { partner_id: userId },
    include: { user: { select: { id: true, email: true } } }
  });

  const list = [];
  partnersAsUser.forEach(p => list.push({ id: p.partner.id, email: p.partner.email }));
  partnersAsPartner.forEach(p => list.push({ id: p.user.id, email: p.user.email }));

  const unique = [];
  const map = new Map();
  for (const item of list) {
    if(!map.has(item.id)){
        map.set(item.id, true);
        unique.push(item);
    }
  }
  return unique;
}

async function isPartner(userId, partnerId) {
  const count = await prisma.accountabilityPartner.count({
    where: {
      OR: [
        { user_id: userId, partner_id: partnerId },
        { user_id: partnerId, partner_id: userId }
      ]
    }
  });
  return count > 0;
}

module.exports = { addPartner, removePartner, getPartners, isPartner };
