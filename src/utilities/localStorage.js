const getBooksFromLS = () => {
  const stringifiedBooks = localStorage.getItem('readList');
  if (stringifiedBooks) {
    const parsedBooks = JSON.parse(stringifiedBooks);
    return parsedBooks;
  } else {
    return [];
  }
};

const setBookToLS = (id) => {
  const parsedBooks = getBooksFromLS();
  if (parsedBooks.includes(id)) {
    alert('already exist this book');
  } else {
    parsedBooks.push(id);
    const stringifiedBooks = JSON.stringify(parsedBooks);
    localStorage.setItem('readList', stringifiedBooks);
    alert('book added to local storage');
  }
};

export { setBookToLS, getBooksFromLS };
