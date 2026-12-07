/**
 * @file Creates and exports NotFoundCard, the card that frames the page not found message
 * @module client/src/components/NotFoundCard.jsx
 * @author Alejandro Alvarado <alejalva@pdx.edu>
 */

/**
 * A centered daisyUI card: the page's heading
 */
export default function NotFoundCard({ title }) {
  return (
    <div className="card mx-auto mt-8 w-full max-w-sm bg-base-100 shadow-md">
      <div className="card-body gap-4">
        <h1 className="card-title justify-center text-2xl">{title}</h1>
      </div>
    </div>
  );
}
