import './DigimonCard.css';
export const DigimonCard = ({ image, name, id, handleDelete }) => {
  return (
    <div key={id} className="info-card">
      <div className="name-card">
        <p className="name-card-number">{id}.</p>
        <h3>{name}</h3>
      </div>
      <img src={image} alt={name} />

      <div className="card-actions">
        <button className="btn btn-delete" onClick={() => handleDelete(id)}>
          Eliminar
        </button>
      </div>
    </div>
  );
};
