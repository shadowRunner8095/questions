import { useState } from "react"
import { DefaultUser } from "../models/DefaultUser"
import { useQueryV1 } from "../hooks"
import { DefaultState } from "../models/DefaultState"

async function fakeFetch(abortSignal?: AbortSignal){

  return new Promise<DefaultUser>((res, rej)=>{
    abortSignal?.addEventListener('abort', (e)=>{
      rej(e)
    })

    setTimeout(()=>res({
      name: 'new name',
      email: 'newemail@e.com'
    }), 2000)
  })
}

export function User(){
  const [options] = useState(()=>({
    initialData: new DefaultUser("user", "user@email.com"),
    queryFn:fakeFetch
  }))

  const { data, refetch } = useQueryV1(options)


  return <div>
    <div>
      <p>User name</p>
      <p>{data?.email}</p>
    </div>
    <div>
      <p>User email</p>
      <p>{data?.name}</p>
    </div>
    <button onClick={refetch}>
      Update
    </button>
    <div>Times created should not go up</div>
    <div>{DefaultState.timesCreated}</div>
  </div>
}
