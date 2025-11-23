import Alert from "react-bootstrap/Alert";

const Welcome = () => {
  return (
    <div className="container mt-4">
  
      <h1
        style={{
          color: "#f3f3e9",     
          fontWeight: "700",
          textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
        }}
      >
        Benvenuto su EpiBooks 📚
      </h1>


      <Alert variant="danger" className="mt-3">
        Esplora i nostri libri, selezionane uno per leggere o scrivere recensioni.
      </Alert>
    </div>
  );
};

export default Welcome;
