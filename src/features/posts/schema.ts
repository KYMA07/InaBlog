import { z } from "zod";

export type PostInput = z.infer<typeof postInputSchema>;
export const postInputSchema = z.object({
  title: z
    .string()
    .min(5, "minimum of 5 characters")
    .max(50, "must not be more thatn 50 charcters"),
  body: z.string().min(5, "min of 5 characters"),
});

export type Post = z.infer<typeof postSchema>;
export const postSchema = postInputSchema.extend({
  userId: z.number(),
  id: z.number(),
});

export type Name = z.infer<typeof nameSchema>;
export const nameSchema = z.object({
  id: z.number(),
  firstName: z.string(),
  lastName: z.string(),
  maidenName: z.string().optional(),
  age: z.number().optional(),
  gender: z.string().optional(),
  email: z.email().optional(),
  phone: z.string().optional(),
  username: z.string().optional(),
  password: z.string().optional(),
  birthDate: z.string().optional(),
  image: z.httpUrl().optional(),
  bloodGroup: z.string().optional(),
  height: z.number().optional(),
  weight: z.number().optional(),
  eyeColor: z.string().optional(),
  hair: z
    .object({
      color: z.string(),
      type: z.string(),
    })
    .optional(),
  ip: z.string().optional(),
  address: z
    .object({
      address: z.string(),
      city: z.string(),
      state: z.string(),
      stateCode: z.string(),
      postalCode: z.string(),
      coordinates: z.object({ lat: z.number(), lng: z.number() }),
      country: z.string(),
    })
    .optional(),
  macAddress: z.string().optional(),
  university: z.string().optional(),
  bank: z
    .object({
      cardExpire: z.string(),
      cardNumber: z.string(),
      cardType: z.string(),
      currency: z.string(),
      iban: z.string(),
    })
    .optional(),
  company: z
    .object({
      department: z.string(),
      name: z.string(),
      title: z.string(),
      address: z.object({
        address: z.string(),
        city: z.string(),
        state: z.string(),
        stateCode: z.string(),
        postalCode: z.string(),
        coordinates: z.object({ lat: z.number(), lng: z.number() }),
        country: z.string(),
      }),
    })
    .optional(),
  ein: z.string().optional(),
  ssn: z.string().optional(),
  userAgent: z.string().optional(),
  crypto: z
    .object({
      coin: z.string(),
      wallet: z.string(),
      network: z.string(),
    })
    .optional(),
  role: z.string().optional(),
});

// export type Name = z.infer<typeof nameSchema>;
// export const nameSchema = z.object({
//   id: z.number(),
//   name: z.string(),
//   username: z.string().min(1, "username is required"),
//   email: z.email().min(1, "pls input your email"),
//   address: z.object({
//     street: z.string(),
//     suite: z.string(),
//     city: z.string().min(1, "City is Required"),
//     zipcode: z.number().lt(1, "Zipcode Required"),
//     geo: z.object({
//       lat: z.number(),
//       lng: z.number(),
//     }),
//   }),
//   phone: z.number().min(10, "Phone number is required"),
//   website: z.string(),
//   company: z.object({
//     name: z.string().min(1, "Company Name is Required"),
//     catchphrase: z.string(),
//     bs: z.string(),
//   }),
// });

export type ProfPic = z.infer<typeof avatarSchema>;
export const avatarSchema = z.object({
  albumId: z.number(),
  id: z.number(),
  title: z.string().min(1, "Title required"),
  url: z.httpUrl(),
  thumbnailUrl: z.httpUrl(),
});

export type CommentInput = z.infer<typeof commentInputSchema>;
export const commentInputSchema = z.object({
  body: z.string().min(5, "min of 5 characters"),
});

export type Comment = z.infer<typeof commentSchema>;
export const commentSchema = commentInputSchema.extend({
  postid: z.number(),
  id: z.number(),
  name: z.string(),
  email: z.email(),
});

export type UsersResponse = {
  users: Name[];
  total: number;
  skip: number;
  limit: number;
};
