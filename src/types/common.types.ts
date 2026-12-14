export type Identifier =
  | { type: "email"; email: string }
  | { type: "phone"; countryCode: string; phone: string };
