import { useState } from "react";
import type { ContatoModel } from "../models/ContatoModel";
import QrCodeTelaInicial from "../components/QrCodeTelaInicial";
import FormularioContato from "../components/FormularioContato";
import QrCodeDialog from "../components/QrCodeDialog";
import { QrCodeController } from "../controllers/QrCodeController";
import { DateUtils } from "../Utils/DateUtils";
import "../Css/QrCodeCss.css";

function Home() {
  const [contato, setContato] = useState<ContatoModel>({
    nome: "",
    telefone: "",
    telefoneSecundario: "",
    email: "",
    endereco: "",
    cargo: "",
  });

  const [tamanhoQrCode, setTamanhoQrCode] = useState<number | "">(100);
  const [qrCodeGerado, setQrCodeGerado] = useState("");
  const [dialogVisivel, setDialogVisivel] = useState(false);

  const handleGerarQrCode = async () => {
    if (tamanhoQrCode === "" || tamanhoQrCode < 100) {
      return;
    }
    const qrCode = await QrCodeController.generate(contato, tamanhoQrCode);
    setQrCodeGerado(qrCode);
    setDialogVisivel(true);
  };

  const handleDownload = () => {
    if (!qrCodeGerado) {
      return;
    }
    const link = document.createElement("a");
    link.href = qrCodeGerado;
    link.download = DateUtils.generateQrFileName();
    link.click();
  };

  const handleCloseDialog = () => {
    setDialogVisivel(false);

    setContato({
      nome: "",
      telefone: "",
      telefoneSecundario: "",
      email: "",
      endereco: "",
      cargo: "",
    });
  };

  return (
    <main className="home-container">
      {/* LADO ESQUERDO */}
      <section className="home-left">
        <h1 className="home-title">QR Code para Contatos</h1>
        <QrCodeTelaInicial url="https://www.linkedin.com/in/endricknogueira" />
        <h5>BY: ENDRICK NOGUEIRA</h5>
      </section>

      {/* LADO DIREITO */}
      <section className="home-right">
        <h2 className="form-title">Dados do Contato</h2>

        <FormularioContato
          contato={contato}
          largura={tamanhoQrCode}
          altura={tamanhoQrCode}
          onContatoChange={setContato}
          onLarguraChange={setTamanhoQrCode}
          onAlturaChange={setTamanhoQrCode}
          onGerarQrCode={handleGerarQrCode}
        />
      </section>

      <QrCodeDialog
        visible={dialogVisivel}
        qrCode={qrCodeGerado}
        onClose={handleCloseDialog}
        onDownload={handleDownload}
      />
    </main>
  );
}

export default Home;
