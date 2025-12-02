export const generateRandomDate = () => {
  const start = new Date();
  const end = new Date();
  end.setDate(end.getDate() + 30); // next 30 days
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime()),
  );
};
