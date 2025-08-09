import { unlink } from "fs/promises";
import { writeFile, readFile } from "fs/promises";

const exec = async () => {
  const lista = ["Caramelho", "casa", "balde", "esqueite"];
  const lista2 = ["mesa", "PC"];

  const array3 = lista.concat(lista2);

  const lista2Pronta = lista2.join("\n");

  lista.push(lista2Pronta);

  const listaPronta: string = array3.join("\n");

  console.log("Escrevendo lita no txt");

  await writeFile("./Planejamento.txt", listaPronta);

  console.log("lista escrita");

  const read = await readFile("./Planejamento.txt", { encoding: "utf8" });

  //   console.log(read.split("\n"));
  console.log(read);
};

exec();
