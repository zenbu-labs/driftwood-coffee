export const rates = {
  async lookup(postalCode: string): Promise<number> {
    const response = await fetch(`https://tax.example.com/rates/${postalCode}`);
    return ((await response.json()) as { rate: number }).rate;
  },
};
