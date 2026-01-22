import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { ItemCounter } from './ItemCounter';

describe('ItemCounter', () => {
  test('should render with default values', () => {
    const name = 'Control de Nintendo';

    render(<ItemCounter name={name} />);

    expect(screen.getByText(name)).toBeDefined();
    expect(screen.getByText(name)).not.toBeNull();
  });
  test('should render with custom quantity', () => {
    const name = 'Control de Nintendo';
    const quantity = 10;

    render(<ItemCounter name={name} quantity={quantity} />);

    expect(screen.getByText(quantity)).toBeDefined();
  });
  test('should increase count when +1 button is pressed', () => {
    const name = 'Test item';
    const quantity = 1;

    render(<ItemCounter name={name} quantity={quantity} />);

    const [buttonsAdd] = screen.getAllByRole('button');

    fireEvent.click(buttonsAdd);

    const result = '2';
    expect(screen.getByText(result)).toBeDefined();
  });
  test('should decrease count when -1 button is pressed', () => {
    const name = 'Test item';
    const quantity = 5;

    render(<ItemCounter name={name} quantity={quantity} />);

    const [, buttonSubtract] = screen.getAllByRole('button');

    fireEvent.click(buttonSubtract);

    const result = '4';
    expect(screen.getByText(result)).toBeDefined();
  });

  test('should not decrease count when -1 button is pressed and quantity is one', () => {
    const name = 'Test item';
    const quantity = 1;

    render(<ItemCounter name={name} quantity={quantity} />);

    const [, buttonSubtract] = screen.getAllByRole('button');

    fireEvent.click(buttonSubtract);

    const result = '1';
    expect(screen.getByText(result)).toBeDefined();
  });

  test('should change to red when count is 1', () => {
    const name = 'Test item';
    const quantity = 1;

    render(<ItemCounter name={name} quantity={quantity} />);

    const itemText = screen.getByText(name);
    console.log(itemText.style.color);

    const result = 'red';
    expect(itemText.style.color).toBe(result);
  });
  test('should change to black when count is great than 1', () => {
    const name = 'Test item';
    const quantity = 2;

    render(<ItemCounter name={name} quantity={quantity} />);

    const itemText = screen.getByText(name);
    console.log(itemText.style.color);

    const result = 'black';
    expect(itemText.style.color).toBe(result);
  });
});
