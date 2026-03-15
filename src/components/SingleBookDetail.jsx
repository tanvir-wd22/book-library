import { useLoaderData, useParams } from 'react-router';
import { setBookToLS } from '../utilities/localStorage';
import { setBookIdToLS } from '../utilities/localStorage2';

const SingleBookDetail = () => {
  const { id } = useParams();
  // console.log(id);
  const loadedBooks = useLoaderData();
  // console.log(loadedBooks.data);
  const allBooksData = loadedBooks.data;
  const singleBookData = allBooksData.find(
    (bookElement) => bookElement.bookId === Number(id)
  );
  const {
    bookId,
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    yearOfPublishing,
    publisher,
    tags,
  } = singleBookData;
  // console.log(singleBookData);

  const handleMarkAsRead = (bookId) => {
    // store book with id
    // store that book id inside a array collection
    // if book id already exist then show a alert
    // if not exist then push that book id into a array collection
    // console.log(bookId);
    setBookToLS(bookId);
  };

  const handleAddToWishList = (bookId) => {
    // console.log(bookId)
    setBookIdToLS(bookId);
  };

  return (
    <div>
      <div>
        <h1 className="text-center text-2xl font-semibold text-blue-500">
          Book Detail Id : {bookId}
        </h1>
        <div className="hero my-10">
          <div className="hero-content flex-col lg:flex-row">
            <div className="bg-base-200 p-12 rounded-xl">
              <img src={image} className="max-w-sm rounded-xl shadow-xl" />
            </div>
            <div className="space-y-3">
              <h1 className="text-4xl font-bold">{bookName}</h1>
              <h2 className="text-xl font-medium opacity-80">By : {author}</h2>
              <hr className="text-gray-400"></hr>
              <p className="text-xl font-medium opacity-80">{category}</p>
              <hr className="text-gray-400"></hr>
              <p className="text-base font-medium text-justify">
                Review : <span className="opacity-60">{review}</span>
              </p>
              <div className="flex gap-3 items-center text-base font-medium ">
                <p>Tag</p>
                <div className="flex gap-3">
                  {tags.map((item, index) => (
                    <button
                      item={item}
                      key={index}
                      className="text-green-400 btn btn-outline"
                    >
                      #{item}
                    </button>
                  ))}
                </div>
              </div>
              <hr className="text-gray-400"></hr>
              <div className="text-base font-medium">
                <p>
                  <span className="opacity-70">Number Of Pages</span> :
                  {totalPages}
                </p>
                <p>
                  <span className="opacity-70">Publisher</span> : {publisher}
                </p>
                <p>
                  <span className="opacity-70">Year Of Publishing</span> :
                  {yearOfPublishing}
                </p>
                <p>
                  <span className="opacity-70">Rating</span> : {rating}
                </p>
              </div>
              <div className="flex gap-6 items-center">
                <button
                  onClick={() => handleMarkAsRead(bookId)}
                  className="btn btn-outline"
                >
                  Mark As Read
                </button>
                <button
                  onClick={() => handleAddToWishList(bookId)}
                  className="btn btn-accent"
                >
                  Add To Wish List
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleBookDetail;
