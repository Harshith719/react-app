import { Component } from 'react';

export default class TableHeader extends Component {

  raiseSort = (path) => {
    const { sortColumn, onSort } = this.props;
    const { path: oldPath, order } = sortColumn;
    let newSortColumn = null;

    if (oldPath === path) {
      newSortColumn = {
        path: path,
        order: order <= 0 ? order + 1 : -1,
      };
    } else {
      newSortColumn = {
        path: path,
        order: 1,
      };
    }

    onSort(newSortColumn);
  };

  getHeaderIcon(column){
    const {path, order} = this.props.sortColumn;
    let result = null;
    if(column.path === path){
      switch(order){
        case 1:
          result = (<i className='mx-1 fa fa-sort-asc'></i>);
          break;
        case -1:
          result = (<i className='mx-1 fa fa-sort-desc'></i>);
          break;
        default:
          result = ('');
          break;
      }
    }

    console.log(result);
    return result;
  }

  render() {
    const { columns } = this.props;
    return (
      <>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.path || column.key} role="button" onClick={() => column.path && this.raiseSort(column.path)}>
                {column.label}{this.getHeaderIcon(column)}
              </th>
            ))}
          </tr>
        </thead>
      </>
    );
  }
}
