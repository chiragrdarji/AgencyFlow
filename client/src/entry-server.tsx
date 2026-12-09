import React from 'react';
import { Router, type SsrContext } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderToString } from 'react-dom/server';
import App from './App';
import { HelmetProvider } from 'react-helmet-async';

interface RenderOptions {
  url: string;
}

interface RenderResult {
  html: string;
  helmet: any;
  statusCode: number;
}

export async function render({ url }: RenderOptions): Promise<RenderResult> {
  const helmetContext = {} as any;
  const ssrContext: SsrContext = { statusCode: 200 };

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: Infinity,
      },
    },
  });

  // Extract path from URL for wouter SSR
  let path = '/';
  try {
    path = new URL(url, 'http://localhost').pathname;
  } catch {
    path = url.split('?')[0].split('#')[0] || '/';
  }

  const appElement = (
    <Router ssrPath={path} ssrContext={ssrContext}>
      <HelmetProvider context={helmetContext}>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </HelmetProvider>
    </Router>
  );

  const html = renderToString(appElement);

  return {
    html,
    helmet: helmetContext.helmet,
    statusCode: ssrContext.statusCode ?? 200,
  };
}
