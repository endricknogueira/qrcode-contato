import { useEffect, useState } from "react";
import QRCode from "qrcode";

interface QrCodeTelaInicialProps {
  url: string;
}

function QrCodeTelaInicial({ url }: QrCodeTelaInicialProps) {
  const [qrCode, setQrCode] = useState<string>("");

  useEffect(() => {
    const gerarQrCode = async () => {
      try {
        const qrCodeGerado = await QRCode.toDataURL(url, {
          width: 250,
          margin: 2,
        });

        setQrCode(qrCodeGerado);
      } catch (error) {
        console.error("Erro ao gerar QR Code:", error);
      }
    };

    gerarQrCode();
  }, [url]);

  return (
    <div className="qr-card-animation">
      <div className="qr-preview-card">
        {qrCode && <img src={qrCode} alt="QR Code do perfil do LinkedIn" />}
      </div>
    </div>
  );
}

export default QrCodeTelaInicial;
