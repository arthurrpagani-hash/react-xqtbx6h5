import React, { useState } from "react";

const initialData = [
  { id: 1, cliente: "João Silva", descricao: "Site institucional", valor: 3500, status: "Aprovado" },
  { id: 2, cliente: "Maria Ltda", descricao: "Loja virtual", valor: 8200, status: "Pendente" },
  { id: 3, cliente: "Pedro ME", descricao: "Landing page", valor: 1800, status: "Reprovado" },
];

const STATUS = ["Pendente", "Aprovado", "Reprovado"];
const CORES = {
  Aprovado: { bg: "#dcfce7", text: "#16a34a" },
  Pendente: { bg: "#fef9c3", text: "#ca8a04" },
  Reprovado: { bg: "#fee2e2", text: "#dc2626" },
};

export default function App() {
  const [orcamentos, setOrcamentos] = useState(initialData);
  const [form, setForm] = useState({ cliente: "", descricao: "", valor: "" });
  const [filtro, setFiltro] = useState("Todos");

  function adicionar(e) {
    e.preventDefault();
    if (!form.cliente || !form.valor) return;
    setOrcamentos([
      ...orcamentos,
      { id: Date.now(), ...form, valor: Number(form.valor), status: "Pendente" },
    ]);
    setForm({ cliente: "", descricao: "", valor: "" });
  }

  function excluir(id) {
    setOrcamentos(orcamentos.filter((o) => o.id !== id));
  }

  function avancarStatus(id) {
    setOrcamentos(orcamentos.map((o) => {
      if (o.id !== id) return o;
      const next = STATUS[(STATUS.indexOf(o.status) + 1) % STATUS.length];
      return { ...o, status: next };
    }));
  }

  const visiveis = filtro === "Todos" ? orcamentos : orcamentos.filter((o) => o.status === filtro);
  const total = orcamentos.reduce((s, o) => s + o.valor, 0);
  const aprovado = orcamentos.filter((o) => o.status === "Aprovado").reduce((s, o) => s + o.valor, 0);

  return (
    <div style={{ fontFamily: "Inter, sans-serif", maxWidth: 780, margin: "40px auto", padding: "0 20px" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 4 }}>Orçamentos</h1>

      <div style={{ display: "flex", gap: 12, margin: "20px 0" }}>
        {[
          { label: "Total geral", valor: total, cor: "#2563eb" },
          { label: "Aprovado", valor: aprovado, cor: "#16a34a" },
          { label: "Qtd. orçamentos", valor: orcamentos.length, cor: "#7c3aed", isMoeda: false },
        ].map((c) => (
          <div key={c.label} style={{ flex: 1, background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 10, padding: "16px 20px" }}>
            <p style={{ margin: 0, fontSize: 13, color: "#6b7280" }}>{c.label}</p>
            <p style={{ margin: "4px 0 0", fontSize: 22, fontWeight: 700, color: c.cor }}>
              {c.isMoeda === false ? c.valor : c.valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
            </p>
          </div>
        ))}
      </div>

      <form onSubmit={adicionar} style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
        <input placeholder="Cliente *" value={form.cliente} onChange={(e) => setForm({ ...form, cliente: e.target.value })} style={input} />
        <input placeholder="Descrição" value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} style={{ ...input, flex: 2 }} />
        <input placeholder="Valor *" type="number" value={form.valor} onChange={(e) => setForm({ ...form, valor: e.target.value })} style={input} />
        <button type="submit" style={btnPrimary}>+ Adicionar</button>
      </form>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {["Todos", ...STATUS].map((s) => (
          <button key={s} onClick={() => setFiltro(s)} style={{
            padding: "6px 16px", borderRadius: 99, border: "1px solid #d1d5db", cursor: "pointer",
            background: filtro === s ? "#2563eb" : "#fff",
            color: filtro === s ? "#fff" : "#374151",
            fontWeight: filtro === s ? 600 : 400,
          }}>
            {s}
          </button>
        ))}
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f3f4f6" }}>
            {["Cliente", "Descrição", "Valor", "Status", ""].map((h) => (
              <th key={h} style={th}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visiveis.length === 0 && (
            <tr><td colSpan={5} style={{ textAlign: "center", padding: 24, color: "#9ca3af" }}>Nenhum orçamento encontrado.</td></tr>
          )}
          {visiveis.map((o) => (
            <tr key={o.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
              <td style={td}>{o.cliente}</td>
              <td style={td}>{o.descricao}</td>
              <td style={td}>{o.valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td>
              <td style={td}>
                <span onClick={() => avancarStatus(o.id)} title="Clique para mudar o status"
                  style={{ background: CORES[o.status].bg, color: CORES[o.status].text, padding: "3px 12px", borderRadius: 99, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                  {o.status}
                </span>
              </td>
              <td style={td}>
                <button onClick={() => excluir(o.id)} style={btnDelete}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const input = { flex: 1, padding: "8px 12px", border: "1px solid #d1d5db", borderRadius: 6, fontSize: 14, outline: "none" };
const btnPrimary = { padding: "8px 20px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontWeight: 600, fontSize: 14 };
const btnDelete = { padding: "4px 12px", background: "#fee2e2", color: "#dc2626", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 13, fontWeight: 600 };
const th = { padding: "10px 12px", fontWeight: 600, fontSize: 13, color: "#374151", textAlign: "left" };
const td = { padding: "10px 12px", fontSize: 14, color: "#111827" };
