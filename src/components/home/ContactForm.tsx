"use client";
import { useForm } from "react-hook-form";

type FormValues = {
  fullName: string;
  phone: string;
  email: string;
};

export const ContactForm = () => {
  const { register, handleSubmit } = useForm<FormValues>();
  const onSubmit = (data: FormValues) => {
    console.log(data);
  };
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register("fullName")}
        placeholder="Full name"
        aria-label="Full name"
        autoComplete="name"
      />
      <button type="submit">Request a Callback</button>
    </form>
  );
};
