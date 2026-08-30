import { Dialog } from "primereact/dialog";

interface QrCodeDialogProps {
  visible: boolean;
  qrCode: string;
  onClose: () => void;
  onDownload: () => void;
}

export function QrCodeDialog({
  visible,
  qrCode,
  onClose,
  onDownload,
}: QrCodeDialogProps) {
  return (
    <Dialog
      header="QR Code Gerado"
      visible={visible}
      onHide={onClose}
      modal
      closable
      className="qr-dialog"
      style={{ width: "450px" }}
      breakpoints={{
        "960px": "75vw",
        "640px": "95vw",
      }}
    >
      <div className="qr-dialog-body">
        <img className="qr-dialog-image" src={qrCode} alt="QR Code gerado" />
      </div>

      <div className="qr-dialog-footer">
        <button
          type="button"
          className="qr-dialog-button qr-dialog-button-close"
          onClick={onClose}
        >
          Fechar
        </button>

        <button
          type="button"
          className="qr-dialog-button qr-dialog-button-download"
          onClick={onDownload}
        >
          Baixar
        </button>
      </div>
    </Dialog>
  );
}

export default QrCodeDialog;
