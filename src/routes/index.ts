import express from "express";
import { readFile, writeFile } from "fs/promises";

const router = express.Router();

const DataFile = "./data/list.json";

router.post("/Contatos", async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.json({ Error: "nome precisa de preenchido!" });
  } else if (name < 2) {
    return res.json({ Error: "nome precisa ter 2 caracteres" });
  }
  let list: contato[] = [];
  try {
    const read = await readFile(DataFile, { encoding: "utf-8" });
    list = JSON.parse(read);
  } catch (err) {}

  let idN: number = 1;

  type contato = {
    id: number;
    Name: string;
  };

  if (list.length > 0) {
    const maxId = Math.max(...list.map((cont) => cont.id));
    idN = maxId + 1;
  }

  list.push({
    Name: name,
    id: idN,
  });

  await writeFile(DataFile, JSON.stringify(list, null, 2));

  res.status(201).json({ Contados: name });

  let listaCompleta = await readFile(DataFile, { encoding: "utf-8" });
  console.log(listaCompleta.split("\n"), listaCompleta.split("\n").length);
});

export default router;
