import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Link as RouterLink } from "react-router-dom";
import Box from "@mui/material/Box";

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="div">
            Pontos Turisticos
          </Typography>
        </Box>
        <Button color="inherit" component={RouterLink} to="/">
          Início
        </Button>
        <Button color="inherit" component={RouterLink} to="/create">
          Cadastrar
        </Button>
      </Toolbar>
    </AppBar>
  );
}