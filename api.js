import { logger } from './loggerMiddleware';

export const shortenURL = async ({ originalUrl, validity, shortcode }) => {
  const base = 'http://localhost:3000/';
  const code = shortcode || Math.random().toString(36).substring(2, 8);
  const expiryMinutes = validity ? parseInt(validity) : 30;
  const expiry = new Date(Date.now() + expiryMinutes * 60000).toLocaleString();

  const result = {
    shortUrl: `${base}${code}`,
    expiry,
    originalUrl
  };

  logger('SHORTEN_URL', result); 

  return result;
};
