import { z } from "zod";
import { loginSchema } from "./loginSchema";

export type LoginFormValues = z.infer<typeof loginSchema>;
