import React from 'react'

type Props = {
    className?: string ,
    children?: React.ReactNode
}

export default function IconBox({className , children}: Props) {
  return (
    <div className={`${className} grid place-items-center bg-[#293445]  `} >{children}</div>
  )
}