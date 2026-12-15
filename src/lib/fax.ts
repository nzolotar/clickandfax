export type FaxJob = {
  document: File;
  destination: string;
};

export interface FaxDeliveryProvider {
  send(job: FaxJob): Promise<{ id: string; status: "queued" }>;
}

export function formatUSPhone(value: string): string {
  const digits = value.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "").slice(0, 10);
  if (digits.length < 4) return digits;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function isValidUSFaxNumber(value: string): boolean {
  const digits = value.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(digits);
}

export function createFaxDeliveryProvider(): FaxDeliveryProvider {
  return {
    async send() {
      throw new Error("Fax delivery is coming soon.");
    },
  };
}
