import * as yup from "yup";

export const loginSchema = yup.object({
  email: yup.string().trim().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

export type LoginInput = yup.InferType<typeof loginSchema>;
