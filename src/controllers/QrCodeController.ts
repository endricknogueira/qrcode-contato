import type { ContatoModel } from '../models/ContatoModel';
import { QrCodeService } from '../services/QrCodeService';

export class QrCodeController {

  public static async generate(
    contact: ContatoModel,
    size: number
  ): Promise<string> {

    return await QrCodeService.generate(
      contact,
      size
    );
  }

}