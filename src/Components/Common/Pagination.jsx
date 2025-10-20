import React from 'react';
import _ from 'lodash';
import PropTypes from 'prop-types';


export default function Pagination(props) {
    const {itemCount, pageSize, onPageChange, currentPage} = props;
    const pagesCount = Math.ceil(itemCount/pageSize);
    if(pagesCount === 1)
      return null;

  return (
    <nav>
        <ul className="pagination">
            {/* <li className="page-item">
                <button onClick={()=>console.log('clicked')} className="page-link">1</button>
            </li> */}
            {_.range(1, pagesCount + 1).map(page => (
                  <li key={page} className={`page-item${currentPage === page ? ' active':''}`}>
                    <button onClick={()=>onPageChange(page)} className="page-link" >{page}</button>
                  </li>
                ))
            }
        </ul>
    </nav>
  )
}

Pagination.propTypes = {
 itemCount: PropTypes.number.isRequired, 
 pageSize: PropTypes.number.isRequired, 
 onPageChange: PropTypes.func.isRequired, 
 currentPage: PropTypes.number.isRequired 
}