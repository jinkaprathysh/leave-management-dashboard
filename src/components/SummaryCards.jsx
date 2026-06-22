function SummaryCards({ cards }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4,1fr)",
        gap: "20px",
        padding: "20px",
      }}
    >
      {cards.map((card) => (
        <div
          key={card.title}
          style={{
            background: "#fff",
            borderRadius: "18px",
            padding: "20px",
            border: "1px solid #E2E8F0",
          }}
        >
          <p>{card.title}</p>

          <h2
            style={{
              fontSize: "38px",
              margin: "8px 0",
            }}
          >
            {card.value}
          </h2>

          <p>{card.subtitle}</p>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;
