import { Container, Row, Col, Button } from "react-bootstrap";
import { useAtom } from "jotai";
import { favouritesAtom } from "@/store";
import { useState, useEffect } from "react";
import { addToFavourites, removeFromFavourites } from "@/lib/userData";

export default function BookDetails({ book, workId, showFavouriteBtn = true }) {
  // console.log(book.book);
  const title = book.title;
  const description = book.description;
  const characters = book.subject_people;
  const settings = book.subject_places;
  const links = book.links;

  const [favourites, setFavourites] = useAtom(favouritesAtom);
  const [showAdded, setShowAdded] = useState(false);

  useEffect(() => {
    setShowAdded(favourites?.includes(workId))
  }, [favourites, workId]);

  const favouritesClicked = async () => {
    if (showAdded) {
      setFavourites(await removeFromFavourites(workId));
      setShowAdded(false);
    } else {
      setFavourites(await addToFavourites(workId));
      setShowAdded(true);
    }
  };

  return (
    <Container>
      <Row>
        <Col lg="4">
          <img
            onError={(event) => {
              event.target.onerror = null; // Remove the event handler to prevent infinite loop
              event.target.src =
                "https://placehold.co/400x600?text=Cover+Not+Available";
            }}
            className="img-fluid w-100"
            src={`https://covers.openlibrary.org/b/id/${book?.covers?.[0]}-L.jpg`}
            alt="Cover Image"
          />
          <br />
          <br />
        </Col>
        <Col lg="8">
          <h3>{title}</h3>
          {description && (
            <p>
              {typeof description === "string"
                ? description
                : description.value}
            </p>
          )}
          <br />
          <h5>Characters</h5>
          {characters && (
            <p>{Array.isArray(characters) ? characters.join(", ") : ""}</p>
          )}
          <br />
          <br />
          <h5>Settings</h5>
          {settings && (
            <p>{Array.isArray(settings) ? settings.join(", ") : ""}</p>
          )}
          <br />
          <br />
          <h5>More Information</h5>
          {links &&
            links.map((link, index) => (
              <span key={index} style={{ display: "block" }}>
                <a href={link.url} target="_blank">
                  {link.url}
                </a>
              </span>
            ))}
          {showFavouriteBtn && (
            <>
              <br />
              <Button
                className={`btn-favourite w-50 py-2 fs-5`}
                onClick={favouritesClicked}
              >
                {showAdded ? "+ Favourite (added)" : "+ Favourite"}
              </Button>
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
}
