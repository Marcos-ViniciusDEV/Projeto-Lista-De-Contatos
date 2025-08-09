"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const promises_1 = require("fs/promises");
const exec = () => __awaiter(void 0, void 0, void 0, function* () {
    const lista = ["Caramelho", "casa", "balde", "esqueite"];
    const lista2 = ["mesa", "PC"];
    const array3 = lista.concat(lista2);
    const lista2Pronta = lista2.join("\n");
    lista.push(lista2Pronta);
    const listaPronta = array3.join("\n");
    console.log("Escrevendo lita no txt");
    yield (0, promises_1.writeFile)("./Planejamento.txt", listaPronta);
    console.log("lista escrita");
    const read = yield (0, promises_1.readFile)("./Planejamento.txt", { encoding: "utf8" });
    //   console.log(read.split("\n"));
    console.log(read);
});
exec();
