import axios from "axios";

const ibge = axios.create({
  baseURL: "https://servicodados.ibge.gov.br/api/v1/localidades"
});

export async function getStates() {
  const res = await ibge.get("/estados");
  // retorna array com {id, sigla, nome}
  return res.data.sort((a, b) => a.nome.localeCompare(b.nome));
}

export async function getCitiesByUf(uf) {
  // uf = "SP" por exemplo (sigla)
  const res = await ibge.get(`/estados/${uf}/municipios`);
  return res.data.sort((a, b) => a.nome.localeCompare(b.nome));
}