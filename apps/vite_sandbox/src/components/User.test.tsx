import { describe, expect, it } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'

import { useQueryV1 } from '../hooks'
import { DefaultState } from '../models/DefaultState'



describe('some test', () => {
  it('doesnt updates count', async () => {
    const { result } = renderHook(useQueryV1, {
      initialProps: {
        queryFn: () => Promise.resolve("some data")
      }
    })

    await waitFor(() => (result.current.data !== 'some data') && (() => { throw '' })())
    expect(DefaultState.timesCreated === 1).toBeTruthy()
  })
})