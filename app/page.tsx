"use client";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import React from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { Inputs } from "./types/Input";
import Link from "next/link";

export default function Home() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Inputs>();
  const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data);
  console.log(watch("email"))
  
  return (
    <Box sx={{ maxWidth: 400, mx: 'auto', mt: 4, p: 2 }}>
      <Typography variant="h6" gutterBottom>Se connecter avec votre e-mail</Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField fullWidth label="E-mail" type="email" {...register("email", {required: true})} error={!!errors.email} helperText={errors.email ? "Ce champ est obligatoire" : ""} sx={{ mb: 2 }} />
        <Button fullWidth variant="contained" type="submit">Envoyer le lien magique</Button>
        <Link href="/register" style={{ display: 'block', marginTop: '16px', textAlign: 'center', color: '#1976d2', textDecoration: 'none', }}>
          Pas encore de compte ? Inscrivez-vous
        </Link>
      </form>
    </Box>
  );
}
