import React, { Component } from "react";
import Like from "./Common/Like";
import Table from "./Common/Table";

export default class MoviesTable extends Component {
  
  render() {
    const columns = [
      { path: "title", label: "Title" },
      { path: "genre.name", label: "Genre" },
      { path: "numberInStock", label: "Stock" },
      { path: "dailyRentalRate", label: "Rate" },
      {
        key: "like",
        content: (movie) => { return ( <Like isLiked={movie.isLiked} onLike={() => onLike(movie._id)} /> ); }
      },
      {
        key: "delete",
        content: (movie) => { return ( <button className="btn btn-primary btn-danger" onClick={() => onDelete(movie._id)}> Delete </button> ); }
      },
    ];
    const {movies, onLike, onDelete, sortColumn, onSort} = this.props;

    return (
      <>
        <div className="col-md">
          <Table columns={columns} onSort={onSort} sortColumn={sortColumn} data={movies} />
        </div>
      </>
    );
  }
}
