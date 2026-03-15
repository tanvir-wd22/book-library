import { useLoaderData } from 'react-router';
import Banner from '../components/Banner';
import Books from '../components/Books';

const Home = () => {
  const loadedBooks = useLoaderData();
  // console.log(loadedBooks.data);
  const booksData = loadedBooks.data;

  return (
    <div>
      <section className="mb-6 lg:mb-12">
        <Banner></Banner>
      </section>
      <section>
        <Books booksData={booksData}></Books>
      </section>
    </div>
  );
};

export default Home;
