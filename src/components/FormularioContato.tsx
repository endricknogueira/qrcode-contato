import type { ContatoModel } from "../models/ContatoModel";

interface FormularioContatoProps {
  contato: ContatoModel;
  largura: number | "";
  altura: number | "";
  onLarguraChange: (valor: number | "") => void;
  onAlturaChange: (valor: number | "") => void;
  onContatoChange: (contato: ContatoModel) => void;
  onGerarQrCode: () => void;
}

function FormularioContato({
  contato,
  largura,
  altura,
  onContatoChange,
  onLarguraChange,
  onAlturaChange,
  onGerarQrCode,
}: FormularioContatoProps) {
  const handleChange = (campo: keyof ContatoModel, valor: string) => {
    onContatoChange({
      ...contato,
      [campo]: valor,
    });
  };

  const handleTelefoneChange = (
    campo: "telefone" | "telefoneSecundario",
    valor: string,
  ) => {
    const apenasNumeros = valor.replace(/\D/g, "");

    if (apenasNumeros.length <= 11) {
      handleChange(campo, apenasNumeros);
    }
  };

  const formatarTelefone = (telefone: string) => {
    if (!telefone) {
      return "";
    }

    if (telefone.length <= 2) {
      return `(${telefone}`;
    }

    if (telefone.length <= 6) {
      return `(${telefone.slice(0, 2)}) ${telefone.slice(2)}`;
    }

    if (telefone.length <= 10) {
      return `(${telefone.slice(0, 2)}) ${telefone.slice(2, 6)}-${telefone.slice(6)}`;
    }

    return `(${telefone.slice(0, 2)}) ${telefone.slice(2, 7)}-${telefone.slice(7, 11)}`;
  };

  const handleLarguraChange = (valor: string) => {
    if (valor === "") {
      onLarguraChange("");
      onAlturaChange("");
      return;
    }

    const numero = Number(valor);

    if (!Number.isNaN(numero)) {
      onLarguraChange(numero);
      onAlturaChange(numero);
    }
  };

  const handleAlturaChange = (valor: string) => {
    if (valor === "") {
      onAlturaChange("");
      onLarguraChange("");
      return;
    }

    const numero = Number(valor);

    if (!Number.isNaN(numero)) {
      onAlturaChange(numero);
      onLarguraChange(numero);
    }
  };

  return (
    <form
      className="contact-form"
      onSubmit={(event) => {
        event.preventDefault();
        onGerarQrCode();
      }}
    >
      {/* Nome */}
      <div>
        <label htmlFor="nome">Nome:</label>
        <input
          className="form-input"
          id="nome"
          type="text"
          value={contato.nome}
          placeholder="Informe seu nome completo"
          onChange={(event) => handleChange("nome", event.target.value)}
        />
      </div>

      {/* Telefone */}
      <div>
        <label htmlFor="telefone">Telefone:</label>
        <input
          className="form-input"
          id="telefone"
          type="text"
          inputMode="numeric"
          value={formatarTelefone(contato.telefone)}
          placeholder="(XX) XXXXX-XXXX"
          onChange={(event) =>
            handleTelefoneChange("telefone", event.target.value)
          }
        />
      </div>

      {/* Segundo Telefone */}
      <div>
        <label htmlFor="telefoneSecundario">Segundo Telefone:</label>
        <input
          className="form-input"
          id="telefoneSecundario"
          type="text"
          inputMode="numeric"
          value={formatarTelefone(contato.telefoneSecundario)}
          placeholder="(XX) XXXXX-XXXX"
          onChange={(event) =>
            handleTelefoneChange("telefoneSecundario", event.target.value)
          }
        />
      </div>

      {/* E-mail */}
      <div>
        <label htmlFor="email">E-mail:</label>
        <input
          className="form-input"
          id="email"
          type="email"
          value={contato.email}
          placeholder="Informe seu melhor e-mail"
          onChange={(event) => handleChange("email", event.target.value)}
        />
      </div>

      {/* Endereço */}
      <div>
        <label htmlFor="endereco">Endereço:</label>
        <input
          className="form-input"
          id="endereco"
          type="text"
          value={contato.endereco}
          placeholder="Informe seu endereço completo"
          onChange={(event) => handleChange("endereco", event.target.value)}
        />
      </div>

      {/* Cargo */}
      <div>
        <label htmlFor="cargo">Cargo:</label>
        <input
          className="form-input"
          id="cargo"
          type="text"
          value={contato.cargo}
          placeholder="Informe seu cargo"
          onChange={(event) => handleChange("cargo", event.target.value)}
        />
      </div>

      {/* Dimensões */}
      <div>
        <label htmlFor="largura">Largura (px):</label>
        <input
          className="form-input"
          id="largura"
          type="number"
          min="100"
          max="2000"
          value={largura}
          onChange={(event) => handleLarguraChange(event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="altura">Altura (px):</label>
        <input
          className="form-input"
          id="altura"
          type="number"
          min="100"
          max="2000"
          value={altura}
          onChange={(event) => handleAlturaChange(event.target.value)}
        />
      </div>

      <button
        type="submit"
        className="generate-button"
        disabled={largura === "" || largura < 100}
      >
        Gerar QR Code
      </button>
    </form>
  );
}

export default FormularioContato;
