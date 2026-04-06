import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Props = {
  content: string;
};

const linkClass =
  "text-sg-text underline decoration-sg-border underline-offset-[4px] transition-colors hover:decoration-sg-text";

export function BlogMarkdown({ content }: Props) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children }) => (
          <h1 className="mt-10 text-[22px] font-bold leading-snug tracking-tight text-sg-text first:mt-0 md:text-[24px]">
            {children}
          </h1>
        ),
        h2: ({ children }) => (
          <h2 className="mt-10 text-[19px] font-bold leading-snug tracking-tight text-sg-text md:text-[20px]">
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 className="mt-8 text-[17px] font-semibold leading-snug text-sg-text">
            {children}
          </h3>
        ),
        p: ({ children }) => (
          <p className="mt-5 text-[17px] font-normal leading-[1.65] text-sg-text first:mt-0">
            {children}
          </p>
        ),
        a: ({ href, children }) => (
          <a href={href} className={linkClass}>
            {children}
          </a>
        ),
        ul: ({ children }) => (
          <ul className="mt-5 list-disc space-y-2 pl-6 text-[17px] leading-[1.65] text-sg-text marker:text-sg-muted">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="mt-5 list-decimal space-y-2 pl-7 text-[17px] leading-[1.65] text-sg-text marker:text-sg-muted">
            {children}
          </ol>
        ),
        li: ({ children }) => <li className="pl-1">{children}</li>,
        strong: ({ children }) => (
          <strong className="font-semibold text-sg-text">{children}</strong>
        ),
        blockquote: ({ children }) => (
          <blockquote className="mt-5 border-l-2 border-sg-border pl-4 text-[17px] leading-[1.65] text-sg-muted [&_p]:mt-3 [&_p:first-child]:mt-0">
            {children}
          </blockquote>
        ),
        hr: () => <hr className="my-12 border-0 border-t border-sg-border" />,
        code: ({ className, children, ...props }) => {
          const isBlock = Boolean(className);
          if (isBlock) {
            return (
              <code className={`${className} text-[13px] leading-relaxed`} {...props}>
                {children}
              </code>
            );
          }
          return (
            <code
              className="rounded bg-sg-code-bg px-1.5 py-0.5 font-mono text-[0.9em] text-sg-text"
              {...props}
            >
              {children}
            </code>
          );
        },
        pre: ({ children }) => (
          <pre className="mt-5 overflow-x-auto rounded-lg border border-sg-border bg-sg-code-bg p-4 [&>code]:bg-transparent [&>code]:p-0">
            {children}
          </pre>
        ),
        table: ({ children }) => (
          <div className="my-6 overflow-x-auto">
            <table className="w-full min-w-[280px] border-collapse text-left text-[15px]">
              {children}
            </table>
          </div>
        ),
        thead: ({ children }) => (
          <thead className="border-b border-sg-border">{children}</thead>
        ),
        th: ({ children }) => (
          <th className="py-2 pr-3 font-semibold text-sg-text">{children}</th>
        ),
        td: ({ children }) => (
          <td className="border-t border-sg-border py-2 pr-3 text-sg-muted">
            {children}
          </td>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
