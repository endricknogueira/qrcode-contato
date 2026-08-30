import type { ContatoModel } from '../models/ContatoModel';

export class VCardService {
  public static generate(contact: ContatoModel): string {
    return [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${contact.nome}`,
      `TEL;TYPE=CELL:${contact.telefone}`,
      contact.telefoneSecundario
        ? `TEL;TYPE=HOME:${contact.telefoneSecundario}`
        : '',
      contact.email
        ? `EMAIL:${contact.email}`
        : '',
      contact.endereco
        ? `ADR:;;${contact.endereco}`
        : '',
      contact.cargo
        ? `TITLE:${contact.cargo}`
        : '',
      'END:VCARD'
    ]
      .filter(Boolean)
      .join('\n');
  }
}