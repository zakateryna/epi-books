import Alert from "react-bootstrap/Alert";

const Welcome = () => {
  return (
    <div className="container mt-4">

      <h1
        className="chalk-title"
      >
        Welcome to Epi-Books 📚
      </h1>

      <Alert
        variant="warning"
        className="mt-3 epi-alert"
      >
        Your academic library — begin by selecting a book.
      </Alert>

    </div>
  );
};

export default Welcome;
