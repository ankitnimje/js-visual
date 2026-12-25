import type {MDXComponents} from 'mdx/types';
import {Callout, CodeBlock, Predict} from '@/components/learn';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({children, ...props}) => (
      <h2 id={typeof children === 'string' ? children.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().replace(/ +/g, '-') : undefined} {...props}>
        {children}
      </h2>
    ),
    pre: ({children}) => <CodeBlock>{children}</CodeBlock>,
    Callout,
    Predict,
    ...components,
  };
}
