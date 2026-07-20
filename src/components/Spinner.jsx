import './Spinner.css';

/**
 * Componente de spinner de carga con estética Death Note.
 */
export default function Spinner() {
  return (
    <div className="spinner-container">
      <div className="spinner">
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
      </div>
      <p className="spinner-text">Cargando...</p>
    </div>
  );
}
