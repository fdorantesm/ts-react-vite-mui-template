import highlight from 'src/utils/highlight';

import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';

import Link from '@mui/material/Link';
import type { SxProps, Theme } from '@mui/material/styles';

import { RouterLink } from 'src/routes/components';

import { Image } from '../image';
import { StyledMarkdown } from './styles';

// ----------------------------------------------------------------------

interface MarkdownProps {
  sx?: SxProps<Theme>;
  [key: string]: unknown; // For ReactMarkdown props
}

export default function Markdown({ sx, ...other }: MarkdownProps) {
  // Explicitly configure highlight to avoid side-effect-only imports
  highlight.configure();
  return (
    <StyledMarkdown sx={sx}>
      <ReactMarkdown
        remarkPlugins={[[remarkGfm, { singleTilde: false }]]}
        rehypePlugins={[rehypeRaw, rehypeHighlight]}
        components={components}
        {...other}
      />
    </StyledMarkdown>
  );
}

// ----------------------------------------------------------------------

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const components: any = {
  // @ts-ignore Experimental component – ReactMarkdown component types to be refined later
  img: ({ ...props }) => <Image alt={props.alt} ratio="16/9" sx={{ borderRadius: 2 }} {...props} />,
  // @ts-ignore Experimental component – ReactMarkdown anchor props typing to be added later
  a: ({ ...props }) => {
    const href = typeof props.href === 'string' ? props.href : '';
    const isHttp = href.includes('http');

    return isHttp ? (
      <Link target="_blank" rel="noopener" {...props} />
    ) : (
      <Link component={RouterLink} to={href} {...props}>
        {props.children}
      </Link>
    );
  },
};
