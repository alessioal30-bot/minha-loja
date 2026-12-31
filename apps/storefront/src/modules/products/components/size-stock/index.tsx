type SizeVariant = {
  title?: string | null
  manage_inventory?: boolean | null
  inventory_quantity?: number | null
}

const order = ["PP", "P", "M", "G", "GG", "XG", "XGG", "UN"]

export default function SizeStock({ handle, variants }: {
  handle?: string | null
  variants?: SizeVariant[] | null
}) {
  if (!handle || !/^(missis-moda|maria-rica|joao-rico)-/.test(handle)) return null
  const rank = (label: string) => order.includes(label) ? order.indexOf(label) : 100
  const sizes = [...(variants ?? [])].sort((a, b) =>
    rank(a.title ?? "") - rank(b.title ?? "") || (a.title ?? "").localeCompare(b.title ?? "", "pt-BR", { numeric: true }))
  if (!sizes.length) return <p className="text-xs text-slate-600">Consultar disponibilidade</p>
  return (
    <ul aria-label="Estoque por tamanho" className="my-2 flex flex-wrap gap-1 text-xs">
      {sizes.map((variant, index) => {
        const quantity = variant.manage_inventory && typeof variant.inventory_quantity === "number"
          ? Math.max(0, variant.inventory_quantity) : null
        return (
          <li key={index} className={"rounded-md px-2 py-1 " + (quantity === 0 ? "bg-red-50 text-red-800" : "bg-sky-50 text-[#071d49]")}>
            <strong>{variant.title === "UN" ? "Único" : variant.title}</strong>
            {" · "}{quantity === null ? "Consultar" : quantity === 0 ? "Esgotado" : quantity + " un."}
          </li>
        )
      })}
    </ul>
  )
}
