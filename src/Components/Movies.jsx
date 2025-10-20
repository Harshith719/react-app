import React, { Component } from "react";
import _ from 'lodash';
import Pagination from "./Common/Pagination";
import ListGroup from "./Common/ListGroup";
import getCurrentPage from "../Utils/paginate";
import MoviesTable from './MoviesTable';
import { getMovies } from "../Services/fakeMovieService";
import { getGenres } from "../Services/fakeGenreService";

class Movies extends Component {
  state = {
    allMovies: [],
    allGenres: [],
    pageSize: 4,
    currentPage: 1,
    currentGenre: null,
    currentSort: { path: null, order: 0 }
  };

  render() {
    return <div id="container">{this.getMoviesTable()}</div>;
  }

  componentDidMount() {
    //make API calls here...
    const allMovies = getMovies();
    const allGenres = getGenres();

    this.setState({ allMovies, allGenres });
  }
  
  getMoviesTable() {
    const { allGenres, pageSize, currentPage, currentGenre, currentSort } = this.state;
    const { count, movies } = this.getPagedData();
    
    if (count === 0) {
      return (
        <>
          <h2>There are no Movies available right now...</h2>
          <ListGroup
            textProperty={"name"}
            valueProperty={"_id"}
            allItems={allGenres}
            selectedItem={currentGenre}
            onClick={this.handleGenreSelect}
            />
        </>
      );
    }
    const movieTable = (
      <>
        <h2>
          Showing {count} movie{count !== 1 && "s"} in the Database.
        </h2>
        <div className="container row">
          <ListGroup
            textProperty={"name"}
            valueProperty={"_id"}
            allItems={allGenres}
            selectedItem={currentGenre}
            onClick={this.handleGenreSelect}
            />

          <MoviesTable
            movies={movies}
            onLike={this.handleLike}
            onDelete={this.handleDeletion}
            onSort={this.handleSort}
            sortColumn={currentSort}
          />
        </div>
        <Pagination
          pageSize={pageSize}
          currentPage={currentPage}
          itemCount={count}
          onPageChange={this.handlePageChange}
        />
      </>
    );
    return movieTable;
  }

  handleDeletion = (_id) => {
    this.setState((prevState) => {
      const { allMovies, currentPage, pageSize, currentGenre } = prevState;
      const len = allMovies.length;
      const lastPage = Math.ceil(len / pageSize);
      let isLastMovieOfGenre = false;
      if (currentGenre !== null) {
        const genreMoviesArr = allMovies.filter(
          (movie) => movie.genre._id === currentGenre
        );
        isLastMovieOfGenre = genreMoviesArr.length === 1;
      }

      const newPage =
        currentPage === lastPage && len % pageSize === 1
          ? Math.max(currentPage - 1, 1)
          : currentPage;
      const newGenre = isLastMovieOfGenre ? null : currentGenre;
      const moviesArr = allMovies.filter((movie) => movie._id !== _id);
      return {
        currentPage: newPage,
        currentGenre: newGenre,
        allMovies: moviesArr,
      };
    });
  };

  handleLike = (_id) => {
    const movies = this.state.allMovies.map((movie) => {
      const newMovie = { ...movie };
      if (movie._id === _id) newMovie.isLiked = !movie.isLiked;
      return newMovie;
    });

    this.setState({ allMovies: movies });
  };

  handlePageChange = (page) => {
    this.setState({ currentPage: page });
  };

  handleGenreSelect = (_id) => {
    this.setState({ currentGenre: _id, currentPage: 1 });
  };
  
  handleSort = (newSort) => {
    this.setState({currentSort: newSort, currentPage: 1});
  };

  getPagedData() {
    const {currentGenre, allMovies, currentSort:{order, path}, currentPage, pageSize} = this.state;
    const genreFilteredMovies = currentGenre
      ? allMovies.filter((m) => m.genre._id === currentGenre)
      : [...allMovies];
    const sortedMovies = order !== 0
      ? _.orderBy(genreFilteredMovies, path, order === 1 ? "asc" : "desc")
      : genreFilteredMovies;

    const count = sortedMovies.length;
    const movies = getCurrentPage(sortedMovies, currentPage, pageSize);
    return { count, movies };
  }
}

export default Movies;
