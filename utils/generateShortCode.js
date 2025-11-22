const generateShortCode = async () => {
  const { nanoid } = await import('nanoid');
  return nanoid(8);
};

module.exports = generateShortCode;