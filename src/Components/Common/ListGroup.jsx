import React, { Component } from 'react'

export default class ListGroup extends Component {
    getCategoryList() {
        const {onClick, selectedItem, allItems, textProperty, valueProperty} = this.props;
        //const genreSet = new Set((allItems.map(m => m.genre._id)));
        //console.log(genreSet);
        
        return (
        <div className="list-group col-md-3">
            <button
            type="button"
            className={`list-group-item list-group-item-action ${selectedItem === null?'active':''}`}
            onClick={() => onClick(null)}
            >
            All Genres
            </button>
            {allItems
                //.filter(g => genreSet.has(g._id))
                .map((genre) => 
                (
                    <button
                        key={genre[valueProperty]}
                        type="button"
                        className={`list-group-item list-group-item-action ${selectedItem === genre[valueProperty]?'active':''}`}
                        onClick={() => onClick(genre[valueProperty])}
                    >
                        {genre[textProperty]}
                    </button>
                ))
            }
            
        </div>
        );
    }
    
    render() {
        //const {} = this.props;
        return (
            <>
              {this.getCategoryList()}  
            </>
        )
    }
}
