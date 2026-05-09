function IdentityCard({ name, title, tagline }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <h4>{title}</h4>
      <p>{tagline}</p>
    </div>
  );
}

export default IdentityCard;