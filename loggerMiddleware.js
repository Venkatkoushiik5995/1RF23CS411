export const logger = (actionType, payload) => {
  console.log(`[LOGGER] Action: ${actionType}`);
  console.log('Payload:', payload);
};
