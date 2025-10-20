import React, { Component } from "react";

class Like extends Component {
  //state = {  }
  render() {
    const isLiked = this.props.isLiked;
    return (
      <>
        <button
          className="btn p-0 border-0"
          aria-label="Like"
          onClick={this.props.onLike}
        >
          <i
            className={`fa fa-heart${!isLiked ? "-o" : ""}`}
            aria-hidden="true"
          ></i>
        </button>
      </>
    );
  }
}

export default Like;
