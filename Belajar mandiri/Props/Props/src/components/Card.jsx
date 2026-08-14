function Card({ nama, umur }) {
  return (
    <div className="card">
      <h2>{nama}</h2>
      <p>Umur: {umur}</p>
    </div>
  )
}

export default Card