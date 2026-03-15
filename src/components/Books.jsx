import SingleBook from './SingleBook';

const Books = ({ booksData }) => {
  //   console.log(booksData);
  return (
    <div>
      <h1 className="text-3xl font-semibold text-center mb-3">
        Total Books : {booksData.length}
      </h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {booksData.map((bookElement) => (
          <SingleBook bookElement={bookElement}></SingleBook>
        ))}
      </div>
    </div>
  );
};

export default Books;
