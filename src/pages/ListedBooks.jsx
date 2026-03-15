import { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getBooksFromLS } from '../utilities/localStorage';
import SingleBook from '../components/SingleBook';
import { getBooksIdFromLS } from '../utilities/localStorage2';

const ListedBooks = () => {
  const loadedBooks = useLoaderData();
  //   console.log(loadedBooks.data);
  const [readList, setReadList] = useState([]);
  // console.log(readList);
  const [wishList, setWishList] = useState([]);
  // console.log(wishList);
  const [sortType, setSortType] = useState('');
  const handleSort = (type) => {
    setSortType(type);
    if (type === 'pages') {
      // readlist
      const sortByPages = [...readList].sort(
        (a, b) => a.totalPages - b.totalPages
      );
      setReadList(sortByPages);
      // wishlist
      const pagesSorted = [...wishList].sort(
        (x, y) => x.totalPages - y.totalPages
      );
      setWishList(pagesSorted);
    }

    if (type === 'ratings') {
      // readlist
      const sortByRatings = [...readList].sort((a, b) => a.rating - b.rating);
      setReadList(sortByRatings);
      // wishlit
      const ratingsSorted = [...wishList].sort((x, y) => x.rating - y.rating);
      setWishList(ratingsSorted);
    }
  };

  useEffect(() => {
    function manageSideEffects() {
      // read list
      const lsReadList = getBooksFromLS();
      const stateReadList = loadedBooks.data.filter((bookElement) =>
        lsReadList.includes(bookElement.bookId)
      );
      setReadList(stateReadList);

      // wish list
      const lsWishList = getBooksIdFromLS();
      const stateWishList = loadedBooks.data.filter((bookElement) =>
        lsWishList.includes(bookElement.bookId)
      );
      setWishList(stateWishList);
    }
    manageSideEffects();
  }, [loadedBooks]);

  return (
    <div>
      {/* ================= dropdown ================================== */}
      <section className="flex justify-center items-center mb-24">
        <div className="dropdown dropdown-center">
          <div tabIndex={0} role="button" className="btn m-1">
            Sort By ⬇️ {sortType ? sortType : ''}
          </div>
          <ul
            tabIndex="-1"
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <li>
              <a onClick={() => handleSort('pages')}>Pages</a>
            </li>
            <li>
              <a onClick={() => handleSort('ratings')}>Ratings</a>
            </li>
          </ul>
        </div>
      </section>

      {/* ================= tabs ================================== */}
      <section>
        <Tabs>
          <TabList>
            <Tab>Read List</Tab>
            <Tab>Wish List</Tab>
          </TabList>

          <TabPanel>
            <h2 className="text-xl font-medium text-center my-3">
              Books added to read list : {readList.length}
            </h2>
            <div className="grid gap-6 grid-cols-1 w-full sm:w-2/3 lg:w-1/3">
              {readList.map((bookElement) => (
                <SingleBook
                  bookElement={bookElement}
                  key={bookElement.bookId}
                ></SingleBook>
              ))}
            </div>
          </TabPanel>
          <TabPanel>
            <h2 className="text-xl font-medium text-center my-3">
              Books added to wish list : {wishList.length}
            </h2>
            <div className="grid gap-6 grid-cols-1 w-full sm:w-2/3 lg:w-1/3">
              {wishList.map((bookElement) => (
                <SingleBook
                  key={bookElement.bookId}
                  bookElement={bookElement}
                ></SingleBook>
              ))}
            </div>
          </TabPanel>
        </Tabs>
      </section>
    </div>
  );
};

export default ListedBooks;
