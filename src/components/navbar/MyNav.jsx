import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import logo from "./logo.png";



const MyNav = () => {
  return (
    <Navbar className="my-navbar" variant="dark" expand="lg">
      <Container>

        
        <Navbar.Brand href="#">
          <img
            src={logo}
            alt="EpiBooks logo"
            style={{
              height: "50px",
              marginRight: "10px",
              userSelect: "none"
            }}
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#" className="nav-big">Home</Nav.Link>
            <Nav.Link href="#" className="nav-big">About</Nav.Link>
            <Nav.Link href="#" className="nav-big">Browse</Nav.Link>
          </Nav>
        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
};

export default MyNav;

