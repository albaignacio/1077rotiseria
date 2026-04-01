import React, { useState, useRef } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// CONFIGURACIÓN
// ─────────────────────────────────────────────────────────────────────────────
const WHATSAPP_NUMBER = "5493442401555";

// ─────────────────────────────────────────────────────────────────────────────
// CATÁLOGO REAL
// ─────────────────────────────────────────────────────────────────────────────
const MENU = [
  {
    id: "pizzas",
    label: "Pizzas",
    emoji: "🍕",
    items: [
      {
        id: "piz-muzza",
        name: "Muzzarella",
        desc: "Salsa de tomate, muzzarella, orégano y aceitunas.",
        price: 11000,
        tag: null,
      },
      {
        id: "piz-especial",
        name: "Especial",
        desc: "Salsa de tomate, muzzarella, jamón cocido, morrones, orégano y aceitunas.",
        price: 14000,
        tag: "Popular",
      },
      {
        id: "piz-fugazzeta",
        name: "Fugazzeta",
        desc: "Salsa de tomate, muzzarella, cebolla blanqueada, orégano y aceitunas.",
        price: 12000,
        tag: null,
      },
      {
        id: "piz-napoli",
        name: "Napolitana",
        desc: "Salsa de tomate, muzzarella, tomate en rodajas, hojas de albahaca y orégano.",
        price: 13000,
        tag: null,
      },
      {
        id: "piz-roquefort",
        name: "Roquefort",
        desc: "Salsa de tomate, muzzarella, roquefort, orégano y aceitunas.",
        price: 14000,
        tag: null,
      },
      {
        id: "piz-calabresa",
        name: "Calabresa",
        desc: "Salsa de tomate, muzzarella, longaniza tipo calabresa, orégano y aceitunas.",
        price: 16000,
        tag: "Especial",
      },
      {
        id: "piz-rucula",
        name: "Rúcula y Cherry",
        desc: "Salsa de tomate, muzzarella, hojas de rúcula, tomates cherrys y queso sardo rallado.",
        price: 14000,
        tag: null,
      },
      {
        id: "piz-4quesos",
        name: "4 Quesos",
        desc: "Salsa de tomate, muzzarella, tybo, sardo, roquefort, orégano y aceitunas.",
        price: 11000,
        tag: null,
      },
      {
        id: "piz-muzzamorro",
        name: "Muzza y Morrones",
        desc: "Salsa de tomate, muzzarella, morrones, orégano y aceitunas.",
        price: 11000,
        tag: null,
      },
      {
        id: "piz-fugaesp",
        name: "Fuga Especial",
        desc: "Salsa de tomate, muzzarella, cebolla blanqueada, jamón cocido, morrones, orégano y aceitunas.",
        price: 15000,
        tag: "Especial",
      },
    ],
  },
  {
    id: "empanadas",
    label: "Empanadas",
    emoji: "🥟",
    isEmpanada: true,
    priceUnit: 1750,
    priceDozen: 21000,
    items: [
      {
        id: "emp-carne",
        name: "Carne",
        desc: "Carne picada, huevo y verdeo.",
        price: 1750,
        tag: null,
      },
      {
        id: "emp-cuchillo",
        name: "Cortada a Cuchillo",
        desc: "Nalga picada, huevo y verdeo.",
        price: 1750,
        tag: "⭐ Premium",
      },
      {
        id: "emp-jyq",
        name: "Jamón y Queso",
        desc: "Jamón cocido y muzzarella.",
        price: 1750,
        tag: null,
      },
      {
        id: "emp-jroq",
        name: "Jamón y Roquefort",
        desc: "Jamón cocido, muzzarella y roquefort.",
        price: 1750,
        tag: null,
      },
      {
        id: "emp-cebolla",
        name: "Cebolla y Queso",
        desc: "Cebolla blanqueada y muzzarella.",
        price: 1750,
        tag: null,
      },
      {
        id: "emp-verdura",
        name: "Verdura y Queso",
        desc: "Relleno de espinaca y muzzarella.",
        price: 1750,
        tag: null,
      },
      {
        id: "emp-bondiola",
        name: "Bondiola",
        desc: "Bondiola desmechada y verdeo.",
        price: 1750,
        tag: "🔥 Nueva",
      },
    ],
  },
  {
    id: "hamburguesas",
    label: "Hamburguesas",
    emoji: "🍔",
    subtitle: "Todas incluyen papas fritas",
    items: [
      {
        id: "bur-cheddar",
        name: "Cheddar",
        desc: "Pan de papa, blend hamburguesa 120gr, cheddar x2 y salsa especial.",
        priceSimple: 9000,
        priceDoble: 11000,
        tag: null,
      },
      {
        id: "bur-completa",
        name: "Completa",
        desc: "Pan de papa, blend hamburguesa 120gr, cheddar x2, lechuga fresca, tomate y salsa especial.",
        priceSimple: 10000,
        priceDoble: 12000,
        tag: "Popular",
      },
      {
        id: "bur-blackonion",
        name: "Black Onion",
        desc: "Pan de papa, blend hamburguesa 120gr, cheddar x2, cebolla caramelizada y salsa especial.",
        priceSimple: 10000,
        priceDoble: 12000,
        tag: null,
      },
      {
        id: "bur-bacon",
        name: "Bacon",
        desc: "Pan de papa, blend hamburguesa 120gr, cheddar x2, panceta y salsa especial.",
        priceSimple: 10000,
        priceDoble: 12000,
        tag: null,
      },
      {
        id: "bur-donroque",
        name: "Don Roque",
        desc: "Pan de papa, blend hamburguesa 120gr, muzzarella, roquefort y salsa especial.",
        priceSimple: 11000,
        priceDoble: 13000,
        tag: "Gourmet",
      },
      {
        id: "bur-llorona",
        name: "Llorona",
        desc: "Pan de papa, blend hamburguesa 120gr, cheddar x2, cebolla blanqueada y salsa especial.",
        priceSimple: 10000,
        priceDoble: 12000,
        tag: null,
      },
      {
        id: "bur-toro",
        name: "Toro Burger",
        desc: "Pan de papa, blend hamburguesa 120gr, cheddar x2, cebolla caramelizada, huevo, aceitunas y salsa especial.",
        priceSimple: 12000,
        priceDoble: 14000,
        tag: "⭐ Estrella",
      },
      {
        id: "bur-1077",
        name: "1077 Burger",
        desc: "Pan de papa, blend hamburguesa 120gr, jamón cocido, muzzarella y salsa especial.",
        priceSimple: 12000,
        priceDoble: 14000,
        tag: "Firma",
      },
    ],
  },
];

const AGREGADOS = [
  { id: "agr-blend", name: "Medallón extra (120gr) + cheddar", price: 3000 },
  { id: "agr-papas", name: "Doble porción papas fritas", price: 3000 },
  { id: "agr-panceta", name: "Panceta extra", price: 500 },
  { id: "agr-cebolla", name: "Cebolla caramelizada", price: 500 },
  { id: "agr-huevo", name: "Huevo", price: 500 },
  { id: "agr-lyt", name: "Lechuga y tomate", price: 500 },
];

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS & LÓGICA DE PRECIOS
// ─────────────────────────────────────────────────────────────────────────────
const fmt = (n) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(n);

const calcEmpanadasCost = (qty, priceUnit, priceDozen) => {
  const dozens = Math.floor(qty / 12);
  const remainder = qty % 12;
  return dozens * priceDozen + remainder * priceUnit;
};

const calcItemPrice = (cartItem) => {
  let base = cartItem.item.price || 0;
  if (cartItem.item.priceSimple) {
    base =
      cartItem.variant === "doble"
        ? cartItem.item.priceDoble
        : cartItem.item.priceSimple;
  }
  let toppingsTotal = 0;
  if (cartItem.toppings) {
    Object.entries(cartItem.toppings).forEach(([tId, tQty]) => {
      const t = AGREGADOS.find((a) => a.id === tId);
      if (t) toppingsTotal += t.price * tQty;
    });
  }
  return base + toppingsTotal;
};

const calcCartTotal = (cartArray) => {
  let total = 0;
  let totalEmpQty = 0;
  const empCat = MENU.find((c) => c.isEmpanada);
  const empIds = new Set(empCat.items.map((i) => i.id));

  cartArray.forEach((c) => {
    if (empIds.has(c.item.id)) {
      totalEmpQty += c.qty;
    } else {
      total += calcItemPrice(c) * c.qty;
    }
  });

  total += calcEmpanadasCost(totalEmpQty, empCat.priceUnit, empCat.priceDozen);
  return total;
};

const buildWhatsAppMsg = (cartArray, form) => {
  const empCat = MENU.find((c) => c.isEmpanada);
  const empIds = new Set(empCat.items.map((i) => i.id));

  let totalEmpQty = 0;
  let detalle = "";

  cartArray.forEach((c) => {
    if (empIds.has(c.item.id)) {
      totalEmpQty += c.qty;
      detalle += `  - ${c.qty}x ${c.item.name} (empanada)\n`;
    } else if (c.item.priceSimple !== undefined) {
      const pUnit = calcItemPrice(c);
      detalle += `  - ${c.qty}x ${c.item.name} (${
        c.variant === "doble" ? "DOBLE" : "Simple"
      }) — ${fmt(pUnit * c.qty)}\n`;
      if (c.toppings) {
        Object.entries(c.toppings).forEach(([tId, tQty]) => {
          if (tQty > 0) {
            const t = AGREGADOS.find((a) => a.id === tId);
            detalle += `      ↳ + ${tQty}x ${t.name}\n`;
          }
        });
      }
    } else {
      // Pizzas normales y mitad/mitad caen acá y se formatean perfecto solas
      detalle += `  - ${c.qty}x ${c.item.name} — ${fmt(
        c.item.price * c.qty
      )}\n`;
    }
  });

  if (totalEmpQty > 0) {
    const dozens = Math.floor(totalEmpQty / 12);
    const rem = totalEmpQty % 12;
    const empCost = calcEmpanadasCost(
      totalEmpQty,
      empCat.priceUnit,
      empCat.priceDozen
    );
    detalle += `\n  ↳ Subtotal empanadas: ${totalEmpQty} unidades`;
    if (dozens > 0) detalle += ` (${dozens} doc. × ${fmt(empCat.priceDozen)}`;
    if (rem > 0)
      detalle +=
        dozens > 0
          ? ` + ${rem} sueltas`
          : ` + ${rem} × ${fmt(empCat.priceUnit)}`;
    if (dozens > 0) detalle += ")";
    detalle += ` = ${fmt(empCost)}\n`;
  }

  const total = calcCartTotal(cartArray);
  return `🛵 *NUEVO PEDIDO — 1077 ROTISERÍA* 🛵\n\n👤 *Cliente:* ${
    form.name
  }\n📍 *Dirección:* ${form.address}\n💳 *Pago:* ${form.payment}${
    form.notes ? `\n📝 *Notas:* ${form.notes}` : ""
  }\n\n🛍️ *Detalle:*\n${detalle}\n💰 *TOTAL A PAGAR: ${fmt(total)}*`;
};

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENTES UI
// ─────────────────────────────────────────────────────────────────────────────
function Badge({ text }) {
  const colors = {
    Popular: { bg: "#0077FF", color: "#fff" },
    Especial: { bg: "#0B13D0", color: "#fff" },
    Gourmet: { bg: "#6C3FC7", color: "#fff" },
    Firma: { bg: "#0B13D0", color: "#fff" },
    "⭐ Estrella": { bg: "#F59E0B", color: "#fff" },
    "⭐ Premium": { bg: "#F59E0B", color: "#fff" },
    "🔥 Nueva": { bg: "#EF4444", color: "#fff" },
  };
  const style = colors[text] || { bg: "#64748B", color: "#fff" };
  return (
    <span
      style={{
        background: style.bg,
        color: style.color,
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: "0.05em",
        padding: "2px 8px",
        borderRadius: 99,
      }}
    >
      {text}
    </span>
  );
}

function QtyBtn({ onClick, children, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: 36,
        height: 36,
        borderRadius: "50%",
        border: "none",
        background: disabled ? "#E2E8F0" : "#0B13D0",
        color: disabled ? "#94A3B8" : "#fff",
        fontSize: 20,
        fontWeight: 700,
        cursor: disabled ? "default" : "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        transition: "transform .1s, background .15s",
        WebkitTapHighlightColor: "transparent",
      }}
      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.88)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
      onTouchStart={(e) => (e.currentTarget.style.transform = "scale(0.88)")}
      onTouchEnd={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {children}
    </button>
  );
}

// ────────── MODAL PIZZAS MITAD Y MITAD ──────────
function HalfAndHalfModal({ pizzas, onClose, onConfirmAdd }) {
  const [half1, setHalf1] = useState("");
  const [half2, setHalf2] = useState("");
  const [qty, setQty] = useState(1);

  const p1 = pizzas.find((p) => p.id === half1);
  const p2 = pizzas.find((p) => p.id === half2);

  // Fórmula que pediste: (Precio 1 / 2) + (Precio 2 / 2) = Precio Promedio
  const unitTotal = p1 && p2 ? (p1.price + p2.price) / 2 : 0;
  const isReady = p1 && p2;

  const selectStyle = {
    width: "100%",
    padding: "14px",
    borderRadius: 12,
    border: "2px solid #E2E8F0",
    fontSize: 15,
    background: "#F8FAFC",
    outline: "none",
    marginBottom: 16,
    color: "#0F172A",
    fontWeight: 700,
    appearance: "none",
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 70,
        background: "rgba(2,8,60,0.6)",
        backdropFilter: "blur(4px)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        className="slide-up"
        style={{
          marginTop: "auto",
          background: "#fff",
          borderRadius: "22px 22px 0 0",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            padding: "20px",
            borderBottom: "1px solid #E2E8F0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: 20,
                fontWeight: 800,
                color: "#0F172A",
              }}
            >
              🍕 Mitad y Mitad
            </h2>
            <p style={{ margin: "4px 0 0", fontSize: 13, color: "#64748B" }}>
              Elegí tus dos sabores favoritos.
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "#F1F5F9",
              border: "none",
              borderRadius: "50%",
              width: 34,
              height: 34,
              color: "#64748B",
              fontSize: 16,
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ padding: "20px" }}>
          <label
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 700,
              color: "#64748B",
              marginBottom: 6,
              textTransform: "uppercase",
            }}
          >
            Primera Mitad
          </label>
          <select
            style={selectStyle}
            value={half1}
            onChange={(e) => setHalf1(e.target.value)}
          >
            <option value="" disabled>
              Seleccioná un sabor...
            </option>
            {pizzas.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({fmt(p.price)})
              </option>
            ))}
          </select>

          <label
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 700,
              color: "#64748B",
              marginBottom: 6,
              textTransform: "uppercase",
            }}
          >
            Segunda Mitad
          </label>
          <select
            style={selectStyle}
            value={half2}
            onChange={(e) => setHalf2(e.target.value)}
          >
            <option value="" disabled>
              Seleccioná un sabor...
            </option>
            {pizzas.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({fmt(p.price)})
              </option>
            ))}
          </select>

          {isReady && (
            <div
              style={{
                background: "#EFF6FF",
                borderRadius: 12,
                padding: "12px",
                border: "1px solid #BFDBFE",
                textAlign: "center",
                marginTop: 8,
              }}
            >
              <span style={{ fontSize: 13, color: "#1D4ED8", fontWeight: 600 }}>
                Valor de esta combinación:
              </span>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#0B13D0" }}>
                {fmt(unitTotal)}
              </div>
            </div>
          )}
        </div>

        <div
          style={{
            padding: "16px 20px 24px",
            borderTop: "1px solid #E2E8F0",
            background: "#F8FAFC",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: "#fff",
                border: "1px solid #E2E8F0",
                borderRadius: 12,
                padding: "4px",
              }}
            >
              <QtyBtn
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={qty === 1}
              >
                −
              </QtyBtn>
              <span
                style={{
                  minWidth: 24,
                  textAlign: "center",
                  fontWeight: 800,
                  fontSize: 16,
                }}
              >
                {qty}
              </span>
              <QtyBtn onClick={() => setQty((q) => q + 1)}>+</QtyBtn>
            </div>
            <button
              disabled={!isReady}
              onClick={() => {
                // Creamos un ID único que siempre es igual sin importar el orden (Muzza+Cala = Cala+Muzza)
                const ids = [p1.id, p2.id].sort();
                const fakeItem = {
                  id: `mitad-${ids[0]}-${ids[1]}`,
                  name: `½ ${p1.name} + ½ ${p2.name}`,
                  price: unitTotal,
                  desc: "Mitad y Mitad",
                };
                onConfirmAdd(fakeItem, qty);
                onClose();
              }}
              style={{
                flex: 1,
                padding: "16px 0",
                borderRadius: 12,
                border: "none",
                background: isReady ? "#0B13D0" : "#94A3B8",
                color: "#fff",
                fontSize: 15,
                fontWeight: 700,
                cursor: isReady ? "pointer" : "not-allowed",
                display: "flex",
                justifyContent: "center",
                gap: 8,
              }}
            >
              Agregar <span>{isReady ? fmt(unitTotal * qty) : ""}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ────────── MODAL HAMBURGUESAS ──────────
function BurgerConfigModal({ item, onClose, onConfirmAdd }) {
  const [variant, setVariant] = useState("simple");
  const [toppings, setToppings] = useState({});
  const [qty, setQty] = useState(1);

  const priceBase = variant === "doble" ? item.priceDoble : item.priceSimple;
  let toppingsTotal = 0;
  Object.entries(toppings).forEach(([tId, tQty]) => {
    const t = AGREGADOS.find((a) => a.id === tId);
    if (t) toppingsTotal += t.price * tQty;
  });
  const unitTotal = priceBase + toppingsTotal;

  const handleToppingChange = (tId, delta) => {
    setToppings((prev) => {
      const current = prev[tId] || 0;
      const next = current + delta;
      if (next < 0) return prev;
      return { ...prev, [tId]: next };
    });
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 70,
        background: "rgba(2,8,60,0.6)",
        backdropFilter: "blur(4px)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        className="slide-up"
        style={{
          marginTop: "auto",
          background: "#F9FAFB",
          borderRadius: "22px 22px 0 0",
          maxHeight: "90dvh",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            position: "sticky",
            top: 0,
            background: "#fff",
            padding: "20px",
            borderBottom: "1px solid #E2E8F0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            zIndex: 2,
            borderRadius: "22px 22px 0 0",
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: 20,
                fontWeight: 800,
                color: "#0F172A",
              }}
            >
              {item.name}
            </h2>
            <p
              style={{
                margin: "4px 0 0",
                fontSize: 13,
                color: "#64748B",
                lineHeight: 1.4,
              }}
            >
              {item.desc}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "#F1F5F9",
              border: "none",
              borderRadius: "50%",
              width: 34,
              height: 34,
              color: "#64748B",
              fontSize: 16,
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ padding: "20px" }}>
          <h3
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: "#0F172A",
              marginBottom: 12,
            }}
          >
            Tamaño
          </h3>
          <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
            {["simple", "doble"].map((v) => (
              <button
                key={v}
                onClick={() => setVariant(v)}
                style={{
                  flex: 1,
                  padding: "12px 0",
                  borderRadius: 12,
                  fontSize: 14,
                  fontWeight: 700,
                  border: "2px solid",
                  borderColor: variant === v ? "#0B13D0" : "#E2E8F0",
                  background: variant === v ? "#EFF6FF" : "#fff",
                  color: variant === v ? "#0B13D0" : "#64748B",
                  cursor: "pointer",
                  transition: "all .15s",
                }}
              >
                {v === "simple"
                  ? `Simple — ${fmt(item.priceSimple)}`
                  : `Doble — ${fmt(item.priceDoble)}`}
              </button>
            ))}
          </div>

          <h3
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: "#0F172A",
              marginBottom: 12,
            }}
          >
            Personalizá tu hamburguesa
          </h3>
          <div
            style={{
              background: "#fff",
              borderRadius: 16,
              border: "1px solid #E2E8F0",
              padding: "0 14px",
            }}
          >
            {AGREGADOS.map((agr, idx) => {
              const tQty = toppings[agr.id] || 0;
              return (
                <div
                  key={agr.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "14px 0",
                    borderBottom:
                      idx < AGREGADOS.length - 1 ? "1px solid #E2E8F0" : "none",
                  }}
                >
                  <div>
                    <span
                      style={{
                        display: "block",
                        fontSize: 14,
                        fontWeight: 600,
                        color: "#0F172A",
                      }}
                    >
                      {agr.name}
                    </span>
                    <span
                      style={{
                        fontSize: 13,
                        color: "#0077FF",
                        fontWeight: 700,
                      }}
                    >
                      + {fmt(agr.price)}
                    </span>
                  </div>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <QtyBtn
                      onClick={() => handleToppingChange(agr.id, -1)}
                      disabled={tQty === 0}
                    >
                      −
                    </QtyBtn>
                    <span
                      style={{
                        minWidth: 20,
                        textAlign: "center",
                        fontWeight: 700,
                        fontSize: 15,
                      }}
                    >
                      {tQty}
                    </span>
                    <QtyBtn onClick={() => handleToppingChange(agr.id, 1)}>
                      +
                    </QtyBtn>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div
          style={{
            position: "sticky",
            bottom: 0,
            background: "#fff",
            padding: "16px 20px 24px",
            borderTop: "1px solid #E2E8F0",
            boxShadow: "0 -4px 12px rgba(0,0,0,0.05)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: "#F1F5F9",
                borderRadius: 12,
                padding: "4px",
              }}
            >
              <QtyBtn
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={qty === 1}
              >
                −
              </QtyBtn>
              <span
                style={{
                  minWidth: 24,
                  textAlign: "center",
                  fontWeight: 800,
                  fontSize: 16,
                }}
              >
                {qty}
              </span>
              <QtyBtn onClick={() => setQty((q) => q + 1)}>+</QtyBtn>
            </div>
            <button
              onClick={() => {
                onConfirmAdd(item, variant, toppings, qty);
                onClose();
              }}
              style={{
                flex: 1,
                padding: "16px 0",
                borderRadius: 12,
                border: "none",
                background: "#0B13D0",
                color: "#fff",
                fontSize: 15,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                justifyContent: "center",
                gap: 8,
              }}
            >
              Agregar al pedido <span>{fmt(unitTotal * qty)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// APP PRINCIPAL
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [activeTab, setActiveTab] = useState("pizzas");
  const [cart, setCart] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [configuringBurger, setConfiguringBurger] = useState(null);
  const [configuringHalfPizza, setConfiguringHalfPizza] = useState(false);

  const tabsRef = useRef(null);
  const currentCat = MENU.find((c) => c.id === activeTab);

  const empCat = MENU.find((c) => c.isEmpanada);
  const empIds = new Set(empCat.items.map((i) => i.id));

  const totalEmpInCart = cart
    .filter((c) => empIds.has(c.item.id))
    .reduce((s, c) => s + c.qty, 0);
  const cartItemsQty = cart.reduce((s, c) => s + c.qty, 0);
  const cartTotal = calcCartTotal(cart);

  // Agregar item simple (Pizzas enteras, Empanadas, o Pizzas Mitad y Mitad ya armadas)
  const handleAddSimple = (item, qtyToAdd = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.item.id === item.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx].qty += qtyToAdd;
        return next;
      }
      return [
        ...prev,
        {
          cartId: Math.random().toString(),
          item,
          qty: qtyToAdd,
          variant: null,
          toppings: null,
        },
      ];
    });
  };

  // Agregar Hamburguesa configurada
  const handleAddConfigured = (item, variant, toppings, qty) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (c) =>
          c.item.id === item.id &&
          c.variant === variant &&
          JSON.stringify(c.toppings) === JSON.stringify(toppings)
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx].qty += qty;
        return next;
      }
      return [
        ...prev,
        { cartId: Math.random().toString(), item, qty, variant, toppings },
      ];
    });
  };

  // Remover qty (desde menú simple o desde carrito)
  const handleRemoveQty = (cartIdOrItemId, isSimpleItem = false) => {
    setCart((prev) => {
      let idx;
      if (isSimpleItem) {
        idx = prev.findIndex((c) => c.item.id === cartIdOrItemId);
      } else {
        idx = prev.findIndex((c) => c.cartId === cartIdOrItemId);
      }
      if (idx === -1) return prev;

      const next = [...prev];
      if (next[idx].qty <= 1) {
        next.splice(idx, 1);
      } else {
        next[idx].qty -= 1;
      }
      return next;
    });
  };

  const getSimpleItemQty = (itemId) =>
    cart.filter((c) => c.item.id === itemId).reduce((s, c) => s + c.qty, 0);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { font-family: 'DM Sans', sans-serif; background: #F1F5F9; }
        ::-webkit-scrollbar { display: none; }
        input:focus { outline: none; border-color: #0B13D0 !important; box-shadow: 0 0 0 3px rgba(11,19,208,0.12) !important; }
        select:focus { outline: none; border-color: #0B13D0 !important; box-shadow: 0 0 0 3px rgba(11,19,208,0.12) !important; }
        @keyframes slideUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        .slide-up { animation: slideUp .3s ease both; }
        @keyframes fabPop { 0%{transform:scale(0.8);opacity:0} 100%{transform:scale(1);opacity:1} }
        .fab-pop { animation: fabPop .25s cubic-bezier(.34,1.56,.64,1) both; }
      `}</style>
      <div
        style={{
          maxWidth: 480,
          margin: "0 auto",
          minHeight: "100dvh",
          background: "#F1F5F9",
          paddingBottom: 90,
          position: "relative",
        }}
      >
        <header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 40,
            background: "#0B13D0",
            boxShadow: "0 2px 20px rgba(11,19,208,0.35)",
          }}
        >
          <div
            style={{
              padding: "14px 18px 0",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  background: "#0B13D0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  overflow: "hidden",
                  border: "2px solid #fff",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                }}
              >
                <img
                  src="https://i.postimg.cc/fbtXNkw3/Adobe-Express-file-(32).png"
                  alt="Logo 1077 Rotisería"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: "scale(1.8) translateY(8%)",
                  }}
                />
              </div>
              <div>
                <span
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 24,
                    fontWeight: 900,
                    color: "#fff",
                    letterSpacing: "0.01em",
                  }}
                >
                  1077 Rotisería
                </span>
                <p
                  style={{
                    fontSize: 11,
                    color: "rgba(255,255,255,0.65)",
                    letterSpacing: "0.06em",
                    marginTop: -2,
                  }}
                >
                  PIZZAS · EMPANADAS · HAMBURGUESAS
                </p>
              </div>
            </div>
          </div>
          <nav
            ref={tabsRef}
            style={{
              display: "flex",
              overflowX: "auto",
              padding: "10px 14px 0",
              gap: 6,
              scrollbarWidth: "none",
            }}
          >
            {MENU.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                style={{
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  padding: "9px 18px",
                  borderRadius: "12px 12px 0 0",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 14,
                  fontWeight: 700,
                  background: activeTab === cat.id ? "#F1F5F9" : "transparent",
                  color:
                    activeTab === cat.id ? "#0B13D0" : "rgba(255,255,255,0.75)",
                  transition: "all .18s",
                }}
              >
                {cat.emoji} {cat.label}
              </button>
            ))}
          </nav>
        </header>

        <main
          style={{ padding: "16px 14px 0" }}
          key={activeTab}
          className="slide-up"
        >
          {currentCat?.subtitle && (
            <div
              style={{
                background: "#0B13D0",
                borderRadius: 12,
                padding: "8px 14px",
                marginBottom: 14,
                color: "#fff",
                fontSize: 13,
                fontWeight: 600,
                textAlign: "center",
              }}
            >
              🍟 {currentCat.subtitle}
            </div>
          )}

          {/* Banner Mitad y Mitad */}
          {activeTab === "pizzas" && (
            <div
              style={{
                background: "#EFF6FF",
                border: "1px solid #BFDBFE",
                borderRadius: 16,
                padding: "14px 16px",
                marginBottom: 14,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <h4
                  style={{
                    margin: 0,
                    fontSize: 15,
                    fontWeight: 800,
                    color: "#1D4ED8",
                  }}
                >
                  🍕 Mitad y Mitad
                </h4>
                <p
                  style={{
                    margin: 0,
                    fontSize: 12,
                    color: "#1E3A8A",
                    opacity: 0.9,
                  }}
                >
                  Combiná tus dos favoritas
                </p>
              </div>
              <button
                onClick={() => setConfiguringHalfPizza(true)}
                style={{
                  background: "#0B13D0",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "8px 16px",
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 2px 8px rgba(11,19,208,0.2)",
                }}
              >
                Armar
              </button>
            </div>
          )}

          {activeTab === "empanadas" && (
            <div
              style={{
                background: "linear-gradient(135deg, #0020A0 0%, #0077FF 100%)",
                borderRadius: 14,
                padding: "12px 14px",
                marginBottom: 14,
                color: "#fff",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6,
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 700 }}>
                  🎉 Promo Docena
                </span>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    background: "rgba(255,255,255,0.2)",
                    borderRadius: 99,
                    padding: "2px 10px",
                  }}
                >
                  {fmt(1750)} c/u · {fmt(21000)} x12
                </span>
              </div>
              <p style={{ fontSize: 12, margin: 0, opacity: 0.9 }}>
                {totalEmpInCart} empanadas en tu pedido
              </p>
            </div>
          )}

          {activeTab !== "hamburguesas"
            ? currentCat?.items.map((item) => {
                const qty = getSimpleItemQty(item.id);
                return (
                  <div
                    key={item.id}
                    style={{
                      background: "#fff",
                      borderRadius: 16,
                      padding: "14px",
                      boxShadow:
                        qty > 0
                          ? "0 0 0 2px #0B13D0"
                          : "0 2px 10px rgba(0,0,0,0.07)",
                      marginBottom: 10,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        marginBottom: 4,
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 700,
                          fontSize: 15,
                          color: "#0F172A",
                        }}
                      >
                        {item.name}
                      </span>
                      {item.tag && <Badge text={item.tag} />}
                    </div>
                    <p style={{ fontSize: 12, color: "#64748B", margin: 0 }}>
                      {item.desc}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: 10,
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 800,
                          fontSize: 18,
                          color: "#0B13D0",
                        }}
                      >
                        {fmt(item.price)}
                      </span>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <QtyBtn
                          onClick={() => handleRemoveQty(item.id, true)}
                          disabled={qty === 0}
                        >
                          −
                        </QtyBtn>
                        <span
                          style={{
                            minWidth: 22,
                            textAlign: "center",
                            fontWeight: 700,
                            fontSize: 16,
                          }}
                        >
                          {qty}
                        </span>
                        <QtyBtn onClick={() => handleAddSimple(item)}>+</QtyBtn>
                      </div>
                    </div>
                  </div>
                );
              })
            : currentCat.items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    background: "#fff",
                    borderRadius: 16,
                    padding: "14px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
                    marginBottom: 10,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      marginBottom: 4,
                    }}
                  >
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: 15,
                        color: "#0F172A",
                      }}
                    >
                      {item.name}
                    </span>
                    {item.tag && <Badge text={item.tag} />}
                  </div>
                  <p
                    style={{
                      fontSize: 12,
                      color: "#64748B",
                      margin: "0 0 12px",
                    }}
                  >
                    {item.desc}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: 12,
                          color: "#64748B",
                          fontWeight: 600,
                        }}
                      >
                        Desde
                      </span>
                      <br />
                      <span
                        style={{
                          fontWeight: 800,
                          fontSize: 18,
                          color: "#0B13D0",
                        }}
                      >
                        {fmt(item.priceSimple)}
                      </span>
                    </div>
                    <button
                      onClick={() => setConfiguringBurger(item)}
                      style={{
                        background: "#EFF6FF",
                        color: "#0B13D0",
                        border: "1px solid #BFDBFE",
                        borderRadius: 10,
                        padding: "8px 16px",
                        fontSize: 14,
                        fontWeight: 700,
                        cursor: "pointer",
                        transition: "0.2s",
                      }}
                    >
                      Configurar +
                    </button>
                  </div>
                </div>
              ))}
        </main>

        {/* Modal de Mitad y Mitad */}
        {configuringHalfPizza && (
          <HalfAndHalfModal
            pizzas={MENU.find((c) => c.id === "pizzas").items}
            onClose={() => setConfiguringHalfPizza(false)}
            onConfirmAdd={handleAddSimple} // Usamos la misma función de pizza entera pero pasándole un item "falso" generado en el modal
          />
        )}

        {/* Modal Interactivo de Hamburguesa */}
        {configuringBurger && (
          <BurgerConfigModal
            item={configuringBurger}
            onClose={() => setConfiguringBurger(null)}
            onConfirmAdd={handleAddConfigured}
          />
        )}

        {/* FAB Carrito */}
        {cartItemsQty > 0 && (
          <div
            className="fab-pop"
            style={{
              position: "fixed",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "10px 14px 20px",
              background: "linear-gradient(to top, #F1F5F9 65%, transparent)",
              zIndex: 30,
              maxWidth: 480,
              margin: "0 auto",
            }}
          >
            <button
              onClick={() => setModalOpen(true)}
              style={{
                width: "100%",
                padding: "15px 18px",
                borderRadius: 16,
                border: "none",
                background: "linear-gradient(135deg, #0020A0 0%, #0077FF 100%)",
                color: "#fff",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: "0 6px 28px rgba(0,32,160,0.45)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    background: "rgba(255,255,255,0.22)",
                    borderRadius: 10,
                    width: 34,
                    height: 34,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: 15,
                  }}
                >
                  {cartItemsQty}
                </span>
                <span style={{ fontSize: 15, fontWeight: 700 }}>
                  Ver Pedido
                </span>
              </div>
              <span
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 20,
                  fontWeight: 800,
                }}
              >
                {fmt(cartTotal)}
              </span>
            </button>
          </div>
        )}

        {/* Modal de Pago / Carrito Final */}
        {modalOpen && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 60,
              background: "rgba(2,8,60,0.6)",
              backdropFilter: "blur(4px)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                marginTop: "auto",
                background: "#F9FAFB",
                borderRadius: "22px 22px 0 0",
                maxHeight: "93dvh",
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  position: "sticky",
                  top: 0,
                  background: "#0B13D0",
                  borderRadius: "22px 22px 0 0",
                  padding: "18px 18px 14px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  zIndex: 2,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#fff",
                    letterSpacing: "0.01em",
                  }}
                >
                  Tu Pedido 🛍️
                </span>
                <button
                  onClick={() => setModalOpen(false)}
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    border: "none",
                    borderRadius: "50%",
                    width: 34,
                    height: 34,
                    color: "#fff",
                    fontSize: 18,
                    cursor: "pointer",
                  }}
                >
                  ✕
                </button>
              </div>

              <div style={{ padding: "16px 16px 0" }}>
                {cart.length === 0 ? (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "32px 0",
                      color: "#94A3B8",
                    }}
                  >
                    <p>Tu carrito está vacío</p>
                  </div>
                ) : (
                  <>
                    {/* Lista del carrito */}
                    {cart.map((c) => (
                      <div
                        key={c.cartId}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 10,
                          padding: "14px 0",
                          borderBottom: "1px solid #E2E8F0",
                        }}
                      >
                        <div style={{ flex: 1 }}>
                          <p
                            style={{
                              margin: 0,
                              fontWeight: 700,
                              fontSize: 15,
                              color: "#0F172A",
                            }}
                          >
                            {c.item.name}{" "}
                            {c.variant && (
                              <span
                                style={{
                                  fontSize: 12,
                                  color: "#0B13D0",
                                  fontWeight: 800,
                                }}
                              >
                                ({c.variant.toUpperCase()})
                              </span>
                            )}
                          </p>

                          {/* Muestra toppings debajo de la hamburguesa */}
                          {c.toppings &&
                            Object.entries(c.toppings).map(([tId, tQty]) => {
                              if (tQty === 0) return null;
                              const t = AGREGADOS.find((a) => a.id === tId);
                              return (
                                <p
                                  key={tId}
                                  style={{
                                    margin: "2px 0 0",
                                    fontSize: 12,
                                    color: "#64748B",
                                  }}
                                >
                                  ↳ + {tQty}x {t.name}
                                </p>
                              );
                            })}

                          <p
                            style={{
                              margin: "4px 0 0",
                              fontSize: 14,
                              fontWeight: 600,
                              color: "#0F172A",
                            }}
                          >
                            {fmt(calcItemPrice(c))}
                          </p>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            background: "#F1F5F9",
                            borderRadius: 99,
                            padding: "2px",
                          }}
                        >
                          <QtyBtn
                            onClick={() => handleRemoveQty(c.cartId, false)}
                          >
                            −
                          </QtyBtn>
                          <span
                            style={{
                              minWidth: 20,
                              textAlign: "center",
                              fontWeight: 700,
                            }}
                          >
                            {c.qty}
                          </span>
                          <QtyBtn
                            onClick={() => {
                              if (c.item.priceSimple)
                                handleAddConfigured(
                                  c.item,
                                  c.variant,
                                  c.toppings,
                                  1
                                );
                              else handleAddSimple(c.item);
                            }}
                          >
                            +
                          </QtyBtn>
                        </div>
                      </div>
                    ))}

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "18px 0 10px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 16,
                          fontWeight: 700,
                          color: "#0F172A",
                        }}
                      >
                        Total a pagar
                      </span>
                      <span
                        style={{
                          fontFamily: "'Barlow Condensed', sans-serif",
                          fontSize: 26,
                          fontWeight: 800,
                          color: "#0B13D0",
                        }}
                      >
                        {fmt(cartTotal)}
                      </span>
                    </div>
                  </>
                )}

                {/* Formulario */}
                <CartForm cart={cart} onClose={() => setModalOpen(false)} />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// Subcomponente aislado para el Formulario de envío
function CartForm({ cart, onClose }) {
  const [form, setForm] = useState({
    name: "",
    address: "",
    notes: "",
    payment: "Efectivo",
  });
  const [errors, setErrors] = useState({});

  const handleConfirm = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Ingresá tu nombre";
    if (!form.address.trim()) e.address = "Ingresá la dirección";
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }

    const msg = buildWhatsAppMsg(cart, form);
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
    onClose();
  };

  const inpSty = (err) => ({
    display: "block",
    width: "100%",
    padding: "12px 14px",
    borderRadius: 10,
    border: `1.5px solid ${err ? "#EF4444" : "#E2E8F0"}`,
    fontSize: 15,
    background: "#F8FAFC",
    marginTop: 4,
  });

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 16,
        padding: 16,
        marginTop: 10,
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
      }}
    >
      <h3
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 17,
          fontWeight: 700,
          color: "#0B13D0",
          marginBottom: 14,
        }}
      >
        Datos de entrega
      </h3>
      <input
        style={inpSty(errors.name)}
        value={form.name}
        onChange={(e) => {
          setForm((f) => ({ ...f, name: e.target.value }));
          setErrors((er) => ({ ...er, name: "" }));
        }}
        placeholder="Tu nombre *"
      />
      <input
        style={inpSty(errors.address)}
        value={form.address}
        onChange={(e) => {
          setForm((f) => ({ ...f, address: e.target.value }));
          setErrors((er) => ({ ...er, address: "" }));
        }}
        placeholder="Dirección *"
      />
      <input
        style={inpSty(false)}
        value={form.notes}
        onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
        placeholder="Notas (Ej: Timbre 2B)"
      />

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        {["Efectivo", "Transferencia"].map((p) => (
          <button
            key={p}
            onClick={() => setForm((f) => ({ ...f, payment: p }))}
            style={{
              flex: 1,
              padding: "10px 0",
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
              border: "1.5px solid",
              borderColor: form.payment === p ? "#0B13D0" : "#E2E8F0",
              background: form.payment === p ? "#0B13D0" : "#F8FAFC",
              color: form.payment === p ? "#fff" : "#64748B",
            }}
          >
            {p}
          </button>
        ))}
      </div>

      <button
        onClick={handleConfirm}
        disabled={cart.length === 0}
        style={{
          width: "100%",
          padding: "17px 0",
          marginTop: 20,
          borderRadius: 14,
          border: "none",
          background: cart.length === 0 ? "#94A3B8" : "#25D366",
          color: "#fff",
          fontSize: 16,
          fontWeight: 700,
        }}
      >
        Confirmar por WhatsApp
      </button>
    </div>
  );
}
