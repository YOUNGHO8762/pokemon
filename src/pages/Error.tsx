import { useEffect, useMemo, useRef } from 'react';
import {
  isRouteErrorResponse,
  Link,
  useLocation,
  useNavigate,
  useRouteError,
} from 'react-router';
import { useQueryClient, type QueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { Button } from '@/components/ui/button';
import { NotFoundError } from '@/lib/notFoundError';
import { getScrollPosition } from '@/lib/scrollRestore';

const isNotFound = (error: unknown) =>
  error instanceof NotFoundError ||
  (isRouteErrorResponse(error) && error.status === 404) ||
  (isAxiosError(error) && error.response?.status === 404);

const removeFailedQueries = (queryClient: QueryClient) =>
  queryClient.removeQueries({
    predicate: ({ state }) =>
      state.status === 'error' && state.data === undefined,
  });

const ErrorPage = () => {
  const error = useRouteError();
  const { key, pathname, state } = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const listPosition = useMemo(
    () => getScrollPosition(key) ?? state,
    [key, state],
  );

  useEffect(() => removeFailedQueries(queryClient), [queryClient, error]);

  const isMissing = isNotFound(error);
  const title = isMissing
    ? '페이지를 찾을 수 없습니다'
    : '정보를 불러오지 못했습니다';
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    document.title = `${title} - Pokémon`;
    headingRef.current?.focus({ preventScroll: true });
  }, [title, error]);

  const handleRetry = () => {
    navigate(pathname, { replace: true, state: listPosition });
  };

  return (
    <main className="flex min-h-dvh items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-xl border bg-card p-6 text-center shadow-sm">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-xl font-bold outline-none"
        >
          {title}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {isMissing
            ? '주소가 올바른지 확인해 주세요.'
            : '잠시 후 다시 시도해 주세요.'}
        </p>
        <div className="mt-4 flex justify-center gap-2">
          {!isMissing && (
            <Button type="button" onClick={handleRetry}>
              다시 시도
            </Button>
          )}
          <Button asChild variant={isMissing ? 'default' : 'outline'}>
            <Link to="/" state={listPosition}>
              목록으로
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
};

export default ErrorPage;
