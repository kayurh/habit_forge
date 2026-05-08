const partnerRepository = require('../repositories/partnerRepository');
const userRepository = require('../repositories/userRepository');
const habitRepository = require('../repositories/habitRepository');
const { NotFoundError, ConflictError, ValidationError, AuthorizationError } = require('../errors');

async function addPartnerByEmail(userId, email) {
  const partnerUser = await userRepository.findByEmail(email);
  if (!partnerUser) throw new NotFoundError('User with this email not found');
  if (partnerUser.id === userId) throw new ValidationError('Cannot add yourself as a partner');

  const alreadyPartner = await partnerRepository.isPartner(userId, partnerUser.id);
  if (alreadyPartner) throw new ConflictError('Already partners with this user');

  await partnerRepository.addPartner(userId, partnerUser.id);
  return { id: partnerUser.id, email: partnerUser.email };
}

async function getPartners(userId) {
  return partnerRepository.getPartners(userId);
}

async function removePartner(userId, partnerId) {
  return partnerRepository.removePartner(userId, partnerId);
}

async function getPartnerHabits(userId, partnerId) {
  const isPartner = await partnerRepository.isPartner(userId, partnerId);
  if (!isPartner) throw new AuthorizationError('Not authorized to view this user\'s habits');

  return habitRepository.findByUserId(partnerId);
}

module.exports = { addPartnerByEmail, getPartners, removePartner, getPartnerHabits };
