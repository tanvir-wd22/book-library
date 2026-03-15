import { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getBooksFromLS } from '../utilities/localStorage';
import SingleBook from '../components/SingleBook';

const ListedBooks = () => {
  const loadedBooks = useLoaderData();
  //   console.log(loadedBooks.data);
  const [readList, setReadList] = useState([]);
  // console.log(readList);
  const [sortType, setSortType] = useState('');
  const handleSort = (type) => {
    setSortType(type);
    if (type === 'pages') {
      const sortByPages = [...readList].sort(
        (a, b) => a.totalPages - b.totalPages
      );
      setReadList(sortByPages);
    }

    if (type === 'ratings') {
      const sortByRatings = [...readList].sort((a, b) => a.rating - b.rating);
      setReadList(sortByRatings);
    }
  };

  useEffect(() => {
    function manageSideEffects() {
      const localStoredBooks = getBooksFromLS();
      //   console.log(typeof localStoredBooks[0]);
      const readListBooks = loadedBooks.data.filter((bookElement) =>
        localStoredBooks.includes(bookElement.bookId)
      );
      setReadList(readListBooks);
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
            <h2>Any content 2</h2>
          </TabPanel>
        </Tabs>
      </section>
    </div>
  );
};

export default ListedBooks;
