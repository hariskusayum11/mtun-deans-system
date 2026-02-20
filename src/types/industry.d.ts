import { IndustryActivity, Company } from "@prisma/client";

export type IndustryActivityWithCompany = IndustryActivity & {
  company: Company;
};

export type ActivityTableItem = {
  id: string;
  name: string;
  partner_name: string;
  partner_type: "Company";
  date: Date;
  type: "MOU" | "MOA" | "Activity"; // Updated type to match columns.tsx
  status: string;
};

import { University } from "@prisma/client"; // Import University type

export type CompanyWithUniversity = Company & {
  university: University;
};
