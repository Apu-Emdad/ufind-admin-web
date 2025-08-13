/* eslint-disable check-file/filename-naming-convention */

import type { Meta, StoryObj } from '@storybook/react';

import BottomNav from './bottom-nav';

// More on how to set up stories at: https://storybook.js.org/docs/react/writing-stories/introduction
const meta = {
  title: 'Components/BottomNavbar',
  component: BottomNav,
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof BottomNav>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/react/writing-stories/args
export const WithNoProp: Story = {
  args: {},
};
