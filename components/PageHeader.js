import { Button, Card } from "react-bootstrap";

export default function PageHeader({ text, subtext }) {
  return (
    <>
      <Card className="bg-light text-center">
        <Card.Body>
          <h1 className="display-4">{text}</h1>
          {subtext && <p className="lead">{subtext}</p>}
        </Card.Body>
      </Card>
      <br />
    </>
  );
}
