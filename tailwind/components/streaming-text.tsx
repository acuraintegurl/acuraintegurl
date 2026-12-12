import * as React from 'react';

export interface StreamingTextProps { text: string; streaming?: boolean }

export function StreamingText({ text, streaming }: StreamingTextProps) {
  return (
    <p aria-busy={streaming ? 'true' : 'false'} className="m-0 whitespace-pre-wrap">
      {text}
      {streaming ? <span aria-hidden="true" className="ml-0.5 inline-block h-[1.1em] w-0.5 bg-agent align-[-0.15em] motion-safe:animate-td-blink" /> : null}
    </p>
  );
}
