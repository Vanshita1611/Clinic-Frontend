import React from "react";

function Table({ columns, rows, rowKey }) {
  return (
    <div className="ui-tableWrap">
      <table className="ui-table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="ui-th">
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => (
            <tr key={rowKey ? rowKey(r) : idx}>
              {columns.map((c) => (
                <td key={c.key} className="ui-td">
                  {c.render ? c.render(r) : r?.[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;

