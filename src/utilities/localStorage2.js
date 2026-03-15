const getBooksIdFromLS = () => {
  const stringifiedBooksId = localStorage.getItem('wishList');
  if (stringifiedBooksId) {
    const parsedBooksId = JSON.parse(stringifiedBooksId);
    return parsedBooksId;
  } else {
    return [];
  }
};

const setBookIdToLS = (id) => {
  const parsedBooksId = getBooksIdFromLS();
  if (parsedBooksId.includes(id)) {
    alert('already exist this book');
  } else {
    parsedBooksId.push(id);
    const stringifiedBooksId = JSON.stringify(parsedBooksId);
    localStorage.setItem('wishList', stringifiedBooksId);
    alert('this book has added to wish list');
  }
};

export { getBooksIdFromLS, setBookIdToLS };
