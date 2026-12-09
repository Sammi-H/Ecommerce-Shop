import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProductById } from './data/products';
import { getReviews, addReview } from './data/localApi';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Local data — the old backend API (js2-ecommerce-api.vercel.app) is dead.
    const data = getProductById(id);
    if (data) {
      setProduct(data);
      setReviews(getReviews(id));
    } else {
      setError('Produkten hittades inte.');
    }
  }, [id]);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;
    addReview(id, {
      name: reviewName.trim(),
      rating: Number(reviewRating),
      comment: reviewComment.trim(),
    });
    setReviews(getReviews(id));
    setReviewName('');
    setReviewComment('');
    setReviewRating(5);
  };

  if (error) return <p>{error}</p>;
  if (!product) return <p>Loading...</p>;

  return (
    <div className="product-detail">
      <h1>{product.name}</h1>
      <h3>Price: {product.price} SEK</h3>
      <p>{product.description}</p>
      <ul>
        {product.images.map((image, index) => (
          <li key={index}>
            <img src={image} alt={product.name} style={{ width: "500px" }} />
          </li>
        ))}
      </ul>
      <button onClick={() => navigate("/products")}>Back to Products</button>

      <div className="product-reviews">
        <h2>Recensioner</h2>
        {reviews.length === 0 ? (
          <p>Inga recensioner ännu — bli den första att recensera!</p>
        ) : (
          <ul>
            {reviews.map((review) => (
              <li key={review.id}>
                <strong>{review.name}</strong> — {'★'.repeat(review.rating)}
                {'☆'.repeat(5 - review.rating)}
                <p>{review.comment}</p>
              </li>
            ))}
          </ul>
        )}
        <form onSubmit={handleReviewSubmit}>
          <h3>Skriv en recension</h3>
          <input
            type="text"
            placeholder="Ditt namn"
            value={reviewName}
            onChange={(e) => setReviewName(e.target.value)}
            required
          />
          <select
            value={reviewRating}
            onChange={(e) => setReviewRating(e.target.value)}
          >
            <option value={5}>5 stjärnor</option>
            <option value={4}>4 stjärnor</option>
            <option value={3}>3 stjärnor</option>
            <option value={2}>2 stjärnor</option>
            <option value={1}>1 stjärna</option>
          </select>
          <textarea
            placeholder="Din recension"
            value={reviewComment}
            onChange={(e) => setReviewComment(e.target.value)}
            required
          />
          <button type="submit">Skicka recension</button>
        </form>
      </div>
    </div>
  );
}

export default ProductDetail;
