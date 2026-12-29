import React, { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

const email = "rafaelaboldt.dev@gmail.com";

export default function EmailContact() {
  const address = useRef(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 4000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("E-mail copiado!");
    } catch {
      address.current.focus();
      address.current.select();
      setStatus("Copie o endereço selecionado.");
    }
  }

  return (
    <div className="email-contact">
      <input
        ref={address}
        type="text"
        aria-label="Endereço de e-mail"
        value={email}
        readOnly
        onFocus={(event) => event.target.select()}
        onClick={(event) => event.target.select()}
        spellCheck={false}
      />
      <button
        type="button"
        onClick={copy}
        aria-label="Copiar e-mail"
        title="Copiar e-mail"
      >
        {status === "E-mail copiado!" ? (
          <Check aria-hidden="true" />
        ) : (
          <Copy aria-hidden="true" />
        )}
      </button>
      <span role="status">{status}</span>
    </div>
  );
}
