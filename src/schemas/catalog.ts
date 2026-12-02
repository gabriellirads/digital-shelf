import {z} from "zod";
export const storeSchema=z.object({name:z.string().trim().min(2).max(100),slug:z.string().trim().min(3).max(60).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)});
export const categorySchema=z.object({name:z.string().trim().min(2).max(80)});
export const productSchema=z.object({name:z.string().trim().min(2).max(120),description:z.string().trim().min(1).max(2000),price:z.string().regex(/^\d{1,8}(?:[.,]\d{1,2})?$/).transform(v=>v.replace(",",".")),categoryId:z.string().min(1),imageUrl:z.string().max(2000).refine(v=>!v||/^https?:\/\//i.test(v)&&z.string().url().safeParse(v).success),status:z.enum(["DRAFT","PUBLISHED"])});
