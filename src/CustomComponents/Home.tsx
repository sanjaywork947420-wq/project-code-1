import React from 'react'
import { Button } from "@/components/ui/button"
import Button1 from './Button1'
import SmallForm from './Form/SmallForm'

  import LoginForm from './Form/LoginForm'
export default function Home() {
  function onclick(){
    alert("hellow orld")
  }
  return (
    <div>
      <div className="flex  min-h-svh flex-col items-center justify-center">
      {/* <Button1 onClick1={onclick}></Button1> */}

      <SmallForm/>
      
    </div>
    </div>
  )
}
