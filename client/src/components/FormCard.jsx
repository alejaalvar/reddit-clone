/**
 * @file Creates and exports FormCard, the card that frames the create forms
 * @module client/src/components/FormCard.jsx
 * @author Max Fylan
 */

/** Like AuthCard, but wide enough for a post: a heading and the form (children). */
export default function FormCard({ title, children }) {
  return (
    <div className="card mx-auto w-full max-w-2xl bg-base-100 shadow-md">
      <div className="card-body gap-4">
        <h1 className="card-title text-2xl">{title}</h1>
        {children}
      </div>
    </div>
  );
}
