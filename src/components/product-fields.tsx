import { Input } from "@/components/ui/input";

type ProductFieldsProps = {
  categories: {
    id: string;
    name: string;
  }[];

  product?: {
    name: string;
    description: string;
    price: string;
    categoryId: string;
    imageUrl: string | null;
    status: string;
  };
};

export function ProductFields({
  categories,
  product,
}: ProductFieldsProps) {
  return (
    <>
      <label>
        Nome
        <Input
          name="name"
          required
          defaultValue={product?.name}
        />
      </label>

      <label>
        Descrição
        <textarea
          className="block w-full rounded border border-border p-2"
          name="description"
          required
          defaultValue={product?.description}
        />
      </label>

      <label>
        Preço (R$)
        <Input
          name="price"
          type="number"
          min="0"
          max="99999999.99"
          step="0.01"
          required
          defaultValue={product?.price}
        />
      </label>

      <label>
        Categoria
        <select
          className="block w-full rounded border border-border p-2"
          name="categoryId"
          required
          defaultValue={product?.categoryId}
        >
          {categories.map((category) => (
            <option
              key={category.id}
              value={category.id}
            >
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-2">
        {product?.imageUrl && (
          <>
            <img
              src={product.imageUrl}
              alt="Foto atual"
              className="h-32 w-32 rounded object-cover"
              referrerPolicy="no-referrer"
            />

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="removePhoto"
              />
              Remover foto atual
            </label>
          </>
        )}

        <label>
          {product?.imageUrl
            ? "Substituir foto (opcional)"
            : "Anexar foto (opcional)"}

          <Input
            name="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
          />
        </label>

        <p className="text-sm text-muted-foreground">
          JPG, PNG ou WebP, até 750 KB.
          Uma nova foto substitui a anterior.
        </p>
      </div>

      <label>
        Status
        <select
          className="block w-full rounded border border-border p-2"
          name="status"
          defaultValue={product?.status ?? "DRAFT"}
        >
          <option value="DRAFT">
            Rascunho
          </option>

          <option value="PUBLISHED">
            Publicado
          </option>
        </select>
      </label>
    </>
  );
}