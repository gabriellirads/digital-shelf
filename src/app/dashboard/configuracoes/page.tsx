import { ownStore } from "@/lib/store";
import { saveStore } from "@/actions/catalog";

import { ActionForm } from "@/components/action-form";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default async function Page() {
  const store = await ownStore();

  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">
        Configurações da loja
      </h1>

      <Card>
        <ActionForm action={saveStore}>
          <label>
            Nome da loja

            <Input
              name="name"
              defaultValue={store?.name}
              required
              minLength={2}
            />
          </label>

          <label>
            Endereço do catálogo

            <Input
              name="slug"
              defaultValue={store?.slug}
              placeholder="minha-loja"
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              required
            />
          </label>
        </ActionForm>
      </Card>
    </>
  );
}