import { createProdMockServer } from 'vite-plugin-mock/es/createProdMockServer'

import mocks from './api'

export function setupProdMockServer() {
  createProdMockServer(mocks)
}
