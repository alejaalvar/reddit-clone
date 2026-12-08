/**
 * @file Creates and exports useSortParam, the feed sort kept in the URL's ?sort=
 * @module client/src/hooks/useSortParam.js
 * @author Max Fylan
 */

import { useSearchParams } from 'react-router';

/**
 * Returns [sort, setSort]. Keeping the sort in the URL means a reload (or
 * a shared link) keeps it. 'new' is the default and leaves the URL clean.
 */
export default function useSortParam() {
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = searchParams.get('sort') === 'top' ? 'top' : 'new';

  const setSort = (next) => {
    setSearchParams(next === 'top' ? { sort: 'top' } : {}, { replace: true });
  };

  return [sort, setSort];
}
