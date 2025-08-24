import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Navbar, Nav, Card } from "react-bootstrap";

function App() {
  return (
    <div className="App">
  
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#home">Mon Projet React</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#home">Accueil</Nav.Link>
            <Nav.Link href="#features">Fonctionnalités</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <header className="text-center my-4">
        <h1>Bienvenue sur ma première app React</h1>
        <p className="text-muted">Construite avec React et Bootstrap</p>
      </header>

      <Container className="d-flex gap-3 justify-content-center flex-wrap">
        <Card style={{ width: "18rem" }}>
          <Card.Body>
            <Card.Title>Carte 1</Card.Title>
            <Card.Text>Ceci est la première carte.</Card.Text>
          </Card.Body>
        </Card>

        <Card style={{ width: "18rem" }}>
          <Card.Body>
            <Card.Title>Carte 2</Card.Title>
            <Card.Text>Ceci est la deuxième carte.</Card.Text>
          </Card.Body>
        </Card>

        <Card style={{ width: "18rem" }}>
          <Card.Body>
            <Card.Title>Carte 3</Card.Title>
            <Card.Text>Ceci est la troisième carte.</Card.Text>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
}

export default App;
