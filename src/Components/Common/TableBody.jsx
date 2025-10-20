import React, { Component } from 'react'
import _ from 'lodash';

export default class TableBody extends Component {

  renderCell = (item, column) => {
    if(column.content != null) {
      return column.content(item);
    }
    return _.get(item, column.path);
  }
  render() {
      const {columns, data} = this.props;
      return (
        <tbody>
          {data.map((item) => {
            return (
              <tr key={item._id}>
                {columns.map((column) => {
                  return ( 
                  <td key={item._id + (column.path || column.key)}> {this.renderCell(item, column)} </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      );
  }
}
