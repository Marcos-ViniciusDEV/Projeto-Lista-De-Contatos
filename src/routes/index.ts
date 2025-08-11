import express, { response } from "express";
import { createContact, deleteContact, getContacts } from "../services/contact";
const router = express.Router();

router.post("/Contatos", async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.json({ Error: "nome precisa de preenchido!" });
  } else if (name < 2) {
    return res.json({ Error: "nome precisa ter 2 caracteres" });
  }
  let list = await getContacts();

  let idN: number = 1;
  if (list.length > 0) {
    const maxId = Math.max(...list.map((cont) => cont.id));
    idN = maxId + 1;
  }
  await createContact(name, idN);

  res.status(201).json({ Contatos: name, identificacao: idN });
});

router.get("/Contatos", async (req, res) => {
  let list = await getContacts();

  res.status(201).json({ contatos: list });
});

router.delete("/Contatos/:id", async (req, res) => {
  const { id } = req.params;

  const idNumerico = parseInt(id);

  await deleteContact(idNumerico, res);

  res.status(200).json({ message: "Contato deletado com sucesso." });
});

export default router;
