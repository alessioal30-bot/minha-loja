import { type Instrumentation } from "next"

export const onRequestError: Instrumentation.onRequestError = (
  error,
  request,
  context
) => {
  console.error("[storefront] Next.js request error", {
    digest: error.digest,
    name: error.name,
    message: error.message,
    stack: error.stack,
    method: request.method,
    path: request.path.split("?")[0],
    routePath: context.routePath,
    routeType: context.routeType,
    renderSource: context.renderSource,
  })
}
