import QRCode from 'qrcode';
import type { ContatoModel } from '../models/ContatoModel';
import { VCardService } from './VCardService';

export class QrCodeService {

  public static async generate(
    contact: ContatoModel,
    size: number
  ): Promise<string> {

    const vCard = VCardService.generate(contact);

    return await QRCode.toDataURL(vCard, {
      width: size,
      margin: 2,
      errorCorrectionLevel: 'M'
    });
  }
}