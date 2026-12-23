import { Alert, Button, Skeleton } from "@mui/material";
export default function LoadState({ resource, children }) {
  if (resource.isLoading)
    return (
      <div role="status" aria-label="Загрузка книг">
        <Skeleton height={68} width="52%" />
        <div className="books">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} variant="rounded" height={275} />
          ))}
        </div>
      </div>
    );
  if (resource.error)
    return (
      <Alert severity="error" action={<Button onClick={resource.retry}>Повторить</Button>}>
        {resource.error}
      </Alert>
    );
  return children(resource.data);
}
