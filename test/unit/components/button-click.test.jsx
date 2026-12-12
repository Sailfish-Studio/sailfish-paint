/** @vitest-environment jsdom */
import {describe, expect, test, vi} from 'vitest';
import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import Button from '../../../src/components/button/button.jsx';

describe('Button', () => {
    test('triggers callback when clicked', () => {
        const onClick = vi.fn();
        render(<Button onClick={onClick} />);
        fireEvent.click(screen.getByRole('button'));
        expect(onClick).toHaveBeenCalledTimes(1);
    });
});
