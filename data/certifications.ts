export const certifications = [
  {
    id: "programacao-101",
    pdf: "certificado - 23_11_2026 19_52.pdf",
    width: 2400,
    height: 1696,
    year: 2026,
    hours: 20,
  },
  {
    id: "ic-estatistica-e-dados",
    pdf: "CERTIFICADO_BOLSISTA_DPPG_20242005975.pdf",
    width: 2400,
    height: 1696,
    year: 2026,
  },
  {
    id: "ic-seguranca-rop-e-ia",
    pdf: "DECLARAÇÃO_BOLSISTA_DPPG_20242005975 (2).pdf",
    width: 1696,
    height: 1140,
    year: 2026,
    declaration: true,
  },
  {
    id: "introducao-a-ciberseguranca",
    pdf: "Introduction_to_Cybersecurity_certificate_matheusrattes8-gmail-com_6ec83b6a-52c0-4a3b-b955-1d08dadc4f21.pdf",
    width: 2400,
    height: 1626,
    year: 2026,
  },
  {
    id: "introducao-a-stl",
    pdf: "Matheus Felipe Martins Rattes.pdf",
    width: 2400,
    height: 1698,
    year: 2024,
    hours: 30,
  },
] as const;

export type Certification = {
  id: (typeof certifications)[number]["id"];
  pdf: string;
  width: number;
  height: number;
  year: number;
  hours?: number;
  declaration?: boolean;
  name: string;
  institution: string;
  date: string;
  modality?: string;
  status?: string;
  description: string;
};
