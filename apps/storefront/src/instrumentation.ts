import { type Instrumentation } from "next"

export const onRequestError: Instrumentation.onRequestError = (
  error,
  request,
  context
) => {
  const detail = {
    digest: error.digest,
    name: error.name,
    message: error.message,
    stack: error.stack,
    method: request.method,
    path: request.path.split("?")[0],
    routePath: context.routePath,
    routeType: context.routeType,
    renderSource: context.renderSource,
  }

  // Keep the full diagnostic in one plain string so Worker logs can preserve it.
  console.error(`[storefront] Next.js request error ${JSON.stringify(detail)}`)
}
