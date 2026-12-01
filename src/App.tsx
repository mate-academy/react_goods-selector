import React from 'react';
import 'bulma/css/bulma.css';
import './App.scss';

export const goods = [
  'Dumplings',
  'Carrot',
  'Eggs',
  'Ice cream',
  'Apple',
  'Bread',
  'Fish',
  'Honey',
  'Jam',
  'Garlic',
];

type State = {
  selectedGood: string;
};

export class App extends React.Component<{}, State> {
  state: State = {
    selectedGood: 'Jam',
  };

  handleClick = () => {
    this.setState({ selectedGood: '' });
  };

  handleAddProduct = (event: React.MouseEvent<HTMLButtonElement>) => {
    this.setState({ selectedGood: event.currentTarget.value });
  };

  render() {
    return (
      <main className="section container">
        {this.state.selectedGood === '' ? (
          <h1 className="title">No goods selected</h1>
        ) : (
          <h1 className="title is-flex is-align-items-center">
            {this.state.selectedGood} is selected
            {/* eslint-disable-next-line jsx-a11y/control-has-associated-label */}
            <button
              data-cy="ClearButton"
              type="button"
              className="delete ml-3"
              onClick={this.handleClick}
            />
          </h1>
        )}

        <table className="table">
          <tbody>
            {goods.map(good => (
              <tr
                className={
                  this.state.selectedGood === good
                    ? 'has-background-success-light'
                    : ''
                }
                data-cy="Good"
                key={good}
              >
                <td className="is-vcentered" data-cy="GoodTitle">
                  {good}
                </td>
                {this.state.selectedGood === good ? (
                  <td>
                    <button
                      data-cy="RemoveButton"
                      type="button"
                      className="button is-info"
                      onClick={this.handleClick}
                    >
                      -
                    </button>
                  </td>
                ) : (
                  <td>
                    <button
                      data-cy="AddButton"
                      type="button"
                      className="button"
                      onClick={this.handleAddProduct}
                      value={good}
                    >
                      +
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    );
  }
}
