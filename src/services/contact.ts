import { readFile, writeFile } from "fs/promises";
import { Response } from "express";

const DataFile = "./data/list.json";

export const getContacts = async () => {
  type contato = {
    id: number;
    Name: string;
  };

  let list: contato[] = [];

  try {
    const read = await readFile(DataFile, { encoding: "utf-8" });
    list = JSON.parse(read);
  } catch (err) {}

  return list;
};

export const createContact = async (name: string, idN: number) => {
  let list = await getContacts();

  list.push({
    Name: name,
    id: idN,
  });

  await writeFile(DataFile, JSON.stringify(list, null, 2));
};

export const deleteContact = async (idNumerico: number, res: Response) => {
  let list = await getContacts();

  if (isNaN(idNumerico)) {
    return res.status(400).json({ Error: "O ID fornecido é inválido." });
  }

  const NovaLista = list.filter((contato) => contato.id !== idNumerico);

  if (list.length === NovaLista.length) {
    return res.status(404).json({ Error: "Contato não encontrado." });
  }

  await writeFile(DataFile, JSON.stringify(NovaLista, null, 2));
};
