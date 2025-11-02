import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import { Container, Paper, Typography, Box, Button, CircularProgress } from "@mui/material";

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [spot, setSpot] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/tourist-spots/${id}`)
      .then(res => setSpot(res.data))
      .catch(() => setSpot(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}><CircularProgress /></Box>;
  if (!spot) return <Container sx={{ mt: 4 }}><Typography>Registro não encontrado</Typography></Container>;

  return (
    <Container sx={{ mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>{spot.name}</Typography>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          {spot.city} — {spot.state} | {new Date(spot.createdAt).toLocaleString()}
        </Typography>

        <Typography variant="body1" sx={{ mt: 2 }}><strong>Descrição:</strong> {spot.description}</Typography>
        <Typography variant="body1" sx={{ mt: 2 }}><strong>Localização:</strong> {spot.location}</Typography>

        <Box sx={{ mt: 3 }}>
          <Button variant="contained" onClick={() => navigate(-1)}>Voltar</Button>
        </Box>
      </Paper>
    </Container>
  );
}