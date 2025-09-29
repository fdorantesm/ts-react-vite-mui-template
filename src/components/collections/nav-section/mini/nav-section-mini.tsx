import { memo } from 'react';

import Stack from '@mui/material/Stack';

import NavList from './nav-list';

// ----------------------------------------------------------------------

interface ListType {
  title: string;
  [key: string]: unknown;
}

interface GroupType {
  subheader?: string;
  items: ListType[];
  [key: string]: unknown;
}

interface NavSectionMiniProps {
  data: GroupType[];
  slotProps?: Record<string, unknown>;
  [key: string]: unknown;
}

function NavSectionMini({ data, slotProps, ...other }: NavSectionMiniProps) {
  return (
    <Stack component="nav" id="nav-section-mini" spacing={`${slotProps?.gap || 4}px`} {...other}>
      {data.map((group, index) => (
        <Group key={group.subheader || index} items={group.items} slotProps={slotProps} />
      ))}
    </Stack>
  );
}

export default memo(NavSectionMini);

// ----------------------------------------------------------------------

interface GroupProps {
  items: ListType[];
  slotProps?: Record<string, unknown>;
}

function Group({ items, slotProps }: GroupProps) {
  return (
    <>
      {items.map((list) => (
        <NavList key={list.title} data={list} depth={1} slotProps={slotProps} />
      ))}
    </>
  );
} // added missing closing brace for Group function
//
