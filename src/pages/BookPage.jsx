import { Navigate, useNavigate, useParams } from "react-router-dom";
import { fetchBooks } from "../api/books";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../CartContext";

function BookPage() {
  const [books, setBooks] = useState([]);
   useEffect(() => {                               
    fetchBooks().then(setBooks).catch(console.error);   
  }, []);       
    
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useContext(CartContext);
  let { name } = useParams();
  name = name.replaceAll("-", " ");
  let book = books.find((b) => b.name === name);

 if (books.length == 0){
    return <p>Loading...</p>
  }

  if (book == null) {
    return <Navigate to="/page-not-found" />;
  }

  return (
    
    <>
      <button className="back-btn" onClick={() => navigate(-1)}>
        back
      </button>
      <h2>{name}</h2>
      <h2>by {book.author}</h2>
      <h3>{book.date}</h3>
      <div className="info-bp">
        <div className="img-bp">
          <img src={book.img} alt={book.name + " book cover"}></img>
          {book.badge && <div className="badge">{book.badge}</div>}
        </div>
        <div>
          <p>{book.Summary}</p>
          <h3>Technical Details:</h3>
          <ul>
            <li>Pages: {book.pages}</li>
            <li>Cover: {book.coverType}</li>
          </ul>
          <div className="buy">
            <h3>
              {book.finalPrice < book.price ? (
                <>
                  <del>{book.price}</del>
                  <ins>{book.finalPrice}</ins>
                </>
              ) : (
                "Price: " + book.price
              )}
              $
            </h3>
            <label htmlFor="quantity">quantity:</label>
            <select
              id="quantity"
              name="quantity"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
            <button
              className="add-to-cart-btn"
              onClick={() => addToCart(book, quantity)}
            >
              add to cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default BookPage;
