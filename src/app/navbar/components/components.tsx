type ButtonExitProps = {
  text: string
}

type TituloWebProps = {
  text: string
}

export function ButtonExit({ text }: ButtonExitProps) {
  return (
    <button className="text-white flex bg-red-500 rounded-lg px-4 py-2">
      {text}
    </button>
  )
}

export function TituloWeb({ text }: TituloWebProps) {
  return <h1 className="text-2xl font-bold text-black">{text}</h1>
}
