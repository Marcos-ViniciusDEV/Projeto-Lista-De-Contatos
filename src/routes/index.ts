import express from "express";
import { readFile, writeFile } from "fs/promises";

const router = express.Router();

const DataFile = "./data/list.txt";

router.post("/Contatos", async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.json({ Error: "nome precisa de preenchido!" });
  } else if (name < 2) {
    return res.json({ Error: "nome precisa ter 2 caracteres" });
  }

  let list: string[] = [];

  try {
    const read = await readFile(DataFile, { encoding: "utf-8" });
    list = read.split("\n");
  } catch (err) {}

  list.push(name);

  await writeFile(DataFile, list.join("\n"));

  res.status(201).json({ Contados: name });

  let listaCompleta = await readFile(DataFile, { encoding: "utf-8" });
  console.log(listaCompleta.split("\n"), listaCompleta.split("\n").length);
});

export default router;
