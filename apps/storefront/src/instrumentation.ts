type RequestErrorContext = {
  path: string
  method: string
}

type RequestError = Error & {
  digest?: string
}

export function onRequestError(
  error: unknown,
  request: RequestErrorContext
) {
  const normalizedError =
    error instanceof Error
      ? (error as RequestError)
      : new Error(String(error))

  console.error("[next] request render failure", {
    path: request.path,
    method: request.method,
    name: normalizedError.name,
    message: normalizedError.message,
    digest: normalizedError.digest,
    stack: normalizedError.stack,
  })
}
