export const getApiErrorMessage = (error: unknown) => {
  const data = error && typeof error === 'object' && 'data' in error ? error.data : undefined
  const details = data && typeof data === 'object' && 'data' in data ? data.data : undefined
  if (details && typeof details === 'object' && 'message' in details && typeof details.message === 'string') {
    return details.message
  }
}
