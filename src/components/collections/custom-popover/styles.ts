import { alpha, styled } from '@mui/material/styles';

import { bgBlur } from 'src/theme/css';

// ----------------------------------------------------------------------

type ArrowPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'
  | 'left-top'
  | 'left-center'
  | 'left-bottom'
  | 'right-top'
  | 'right-center'
  | 'right-bottom';

export const StyledArrow = styled('span', {
  shouldForwardProp: (prop) => prop !== 'arrow',
})<{ arrow: ArrowPosition }>`
  ${({ arrow, theme }) => {
    const SIZE = 14;
    const POSITION = -(SIZE / 2) + 0.5;

    const topStyle = `
      top: ${POSITION}px;
      transform: rotate(135deg);
    `;

    const bottomStyle = `
      bottom: ${POSITION}px;
      transform: rotate(-45deg);
    `;

    const leftStyle = `
      left: ${POSITION}px;
      transform: rotate(45deg);
    `;

    const rightStyle = `
      right: ${POSITION}px;
      transform: rotate(-135deg);
    `;

    const bgBlurStyles = bgBlur({
      color: theme.palette.background.paper,
    });

    return `
      width: ${SIZE}px;
      height: ${SIZE}px;
      position: absolute;
      border-bottom-left-radius: ${SIZE / 4}px;
      clip-path: polygon(0% 0%, 100% 100%, 0% 100%);
      border: solid 1px ${alpha(
        theme.palette.mode === 'light' ? theme.palette.grey[500] : theme.palette.common.black,
        0.12
      )};
      background-color: ${bgBlurStyles.backgroundColor || theme.palette.background.paper};
      backdrop-filter: ${bgBlurStyles.backdropFilter || 'blur(6px)'};

      ${arrow === 'top-left' ? `${topStyle} left: 20px;` : ''}
      ${arrow === 'top-center' ? `${topStyle} left: 0; right: 0; margin: auto;` : ''}
      ${arrow === 'top-right' ? `${topStyle} right: 20px;` : ''}
      ${arrow === 'bottom-left' ? `${bottomStyle} left: 20px;` : ''}
      ${arrow === 'bottom-center' ? `${bottomStyle} left: 0; right: 0; margin: auto;` : ''}
      ${arrow === 'bottom-right' ? `${bottomStyle} right: 20px;` : ''}
      ${arrow === 'left-top' ? `${leftStyle} top: 20px;` : ''}
      ${arrow === 'left-center' ? `${leftStyle} top: 0; bottom: 0; margin: auto;` : ''}
      ${arrow === 'left-bottom' ? `${leftStyle} bottom: 20px;` : ''}
      ${arrow === 'right-top' ? `${rightStyle} top: 20px;` : ''}
      ${arrow === 'right-center' ? `${rightStyle} top: 0; bottom: 0; margin: auto;` : ''}
      ${arrow === 'right-bottom' ? `${rightStyle} bottom: 20px;` : ''}
    `;
  }}
`;
