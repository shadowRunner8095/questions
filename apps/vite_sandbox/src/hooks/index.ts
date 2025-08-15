import { useCallback, useEffect, useMemo, useState } from "react";
import { DefaultState } from '../models/DefaultState'
import { FetchState } from "../models/FetchState";

interface Options<T>{
  initialData?: T ;
  queryFn: (singnal: AbortSignal)=>Promise<T>
}

export function useQueryV1<T>({initialData, queryFn}: Options<T>){
  const [state, setState] = useState(new DefaultState<T>(false, initialData));
  const abortController = useMemo(()=> new AbortController(), [])

  const innerFetch = useCallback(async ()=>{
    setState(({data})=>new FetchState(true, data))

    const result = await queryFn(abortController.signal)
  
    setState(new FetchState(false, result))
  }, [queryFn, abortController])

  useEffect(()=>{
    innerFetch();
  
    return ()=>{
      abortController.abort()
    }
  }, [queryFn, abortController, innerFetch])

  return {...state, refetch: innerFetch}
}



export function useQueryV2<T = unknown>({initialData, queryFn}: Options<T>){
  const [isFetching, setIsFetching] = useState(false)
  const [ data, setData ] = useState(initialData)

   const abortController = useMemo(()=> new AbortController(), [])

   const innerFetch = useCallback(async ()=>{
    setIsFetching(true)

    const result = await queryFn(abortController.signal)

    setData(result)
    setIsFetching(false)
  }, [abortController.signal, queryFn])

  useEffect(()=>{
    innerFetch()

    return ()=>{
      abortController.abort()
    }
  }, [innerFetch, abortController])

  return {
    isFetching,
    data,

  }

}