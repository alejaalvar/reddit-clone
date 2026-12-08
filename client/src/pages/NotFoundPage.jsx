/**
 * @file Creates and exports NotFoundPage, the page at any undefined route
 * @module client/src/pages/NotFoundPage.jsx
 * @author Alejandro Alvarado <alejalva@pdx.edu>
 */

import NotFoundCard from '../components/NotFoundCard.jsx';

export default function NotFoundPage() {
  return (
    <NotFoundCard
      title="Whoops! Page not found."
    />
  );
}
