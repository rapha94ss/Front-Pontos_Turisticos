import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import {
  Container, Grid, Card, CardContent, Typography, TextField, Pagination, Box, CircularProgress
} from "@mui/material";

function useDebounced(value, delay = 500) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

export default function Home() {
  const [spots, setSpots] = useState([]);
  const [term, setTerm] = useState("");
  const debouncedTerm = useDebounced(term, 500);
  const [page, setPage] = useState(1);
  const pageSize = 6;
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    const q = new URLSearchParams({ term: debouncedTerm || "", page, pageSize }).toString();
    api.get(`/tourist-spots?${q}`)
      .then(res => {
        if (!mounted) return;
        const data = res.data;
        const items = Array.isArray(data) ? data : data.items || [];
        setSpots(items);
        setHasMore(items.length === pageSize);
      })
      .catch(() => {
        if (!mounted) return;
        setSpots([]);
        setHasMore(false);
      })
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, [debouncedTerm, page]);

  const totalPagesEstimate = useMemo(() => (hasMore ? page + 1 : page), [page, hasMore]);

  return (
    <Container sx={{ mt: 4 }}>
      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          label="Digite um termo para buscar (nome, descrição, localização)"
          value={term}
          onChange={(e) => { setTerm(e.target.value); setPage(1); }}
        />
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}><CircularProgress /></Box>
      ) : spots.length === 0 ? (
        <Typography>Não encontrei nenhum resultado para a sua busca :(</Typography>
      ) : (
        <Grid container spacing={2}>
          {spots.map(s => (
            <Grid item xs={12} md={6} key={s.id}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6">{s.name}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {s.location} — {s.city}/{s.state}
                  </Typography>
                  <Typography variant="body2">
                    {s.description.length > 120 ? s.description.slice(0, 120) + "..." : s.description}
                  </Typography>
                  <Box sx={{ mt: 2 }}>
                    <Link to={`/details/${s.id}`}>ver detalhes</Link>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <Pagination
          count={totalPagesEstimate}
          page={page}
          onChange={(_, v) => setPage(v)}
          color="primary"
        />
      </Box>
    </Container>
  );
}