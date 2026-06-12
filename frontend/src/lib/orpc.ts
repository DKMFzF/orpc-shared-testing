import { createORPCClient } from '@orpc/client'
import { OpenAPILink } from '@orpc/openapi-client/fetch'
import type { ContractRouterClient } from '@orpc/contract'
import type { JsonifiedClient } from '@orpc/openapi-client'
import { contract } from '@orpc-project/contract'

const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:3000'

/**
 * 
 */
const link = new OpenAPILink(contract, {
  url: () => {
    if (typeof window === 'undefined') {
      return backendUrl
    }

    return `${window.location.origin}/api`
  },
})

export const client: JsonifiedClient<ContractRouterClient<typeof contract>> =
  createORPCClient(link)
