import { z } from "zod";

import { AddressSchema } from "./Address";
import { CardInfoSchema } from "./CardInfo";
import { CompanySchema } from "./Company";
import { CryptoSchema } from "./Crypto";
import { GenderSchema } from "./Gender";
import { HairSchema } from "./Hair";
import { UserRoleSchema } from "./UserRole";

export const UserSchema = z.object({
  id: z.number(),
  firstName: z.string(),
  lastName: z.string(),
  username: z.string(),
  email: z.string(),
  image: z.string(),
  role: UserRoleSchema,
});

export const DetailedUserSchema = z
  .object({
    maidenName: z.string(),
    age: z.number(),
    gender: GenderSchema,
    phone: z.string(),
    password: z.string(),
    birthDate: z.string(),
    bloodGroup: z.string(),
    height: z.number(),
    weight: z.number(),
    eyeColor: z.string(),
    hair: HairSchema,
    ip: z.string(),
    address: AddressSchema,
    macAddress: z.string(),
    university: z.string(),
    bank: CardInfoSchema,
    company: CompanySchema,
    ein: z.string(),
    ssn: z.string(),
    userAgent: z.string(),
    crypto: CryptoSchema,
  })
  .extend(UserSchema.shape);

export type User = z.infer<typeof UserSchema>;
export type DetailedUser = z.infer<typeof DetailedUserSchema>;
