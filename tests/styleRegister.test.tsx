import React from 'react';
import { render } from '@testing-library/react';
import { Comment, Form } from '../src';

jest.mock('@ant-design/cssinjs', () => {
  const cssinjs = jest.requireActual('@ant-design/cssinjs');

  return {
    ...cssinjs,
    useStyleRegister: jest.fn(),
  };
});

describe('style registration compatibility', () => {
  it('renders Form when useStyleRegister does not return a wrapper', () => {
    const { container } = render(<Form />);

    expect(container.querySelector('form.ant-legacy-form')).toBeTruthy();
  });

  it('renders Comment when useStyleRegister does not return a wrapper', () => {
    const { container } = render(<Comment content="content" />);

    expect(container.querySelector('.ant-comment')).toBeTruthy();
  });
});
