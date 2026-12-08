"use client";

import { useMemo, useState } from "react";
import {
  Search,
  X,
  PackageSearch,
  ImageOff,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";

// Tipagem das categorias
type Category = {
  id: string;
  name: string;
};

// Tipagem dos produtos
type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string | null;
  categoryId: string;
  categoryName: string;
};

type CatalogSearchProps = {
  slug: string;
  products: Product[];
  categories: Category[];
};

// Ignora acentos, letras maiúsculas e espaços extras.
function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// Estilização dos botões de categorias
function categoryButtonClass(active: boolean) {
  return `
    rounded-md border border-green-800
    px-4 py-2 text-sm font-medium
    transition-colors cursor-pointer
    ${
      active
        ? "bg-green-800 text-white hover:bg-green-900"
        : "bg-white text-green-800 hover:bg-green-50"
    }
  `;
}

export function CatalogSearch({
  slug,
  products,
  categories,
}: CatalogSearchProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  // Filtra automaticamente os produtos.
  const filteredProducts = useMemo(() => {
    const words = normalize(search)
      .split(/\s+/)
      .filter(Boolean);

    return products.filter((product) => {
      const productName = normalize(product.name);

      const matchesSearch = words.every((word) =>
        productName.includes(word)
      );

      const matchesCategory =
        category === "" ||
        product.categoryId === category;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  // Limpa todos os filtros.
  function clearFilters() {
    setSearch("");
    setCategory("");
  }

  const hasFilters =
    search.trim() !== "" || category !== "";

  return (
    <div className="space-y-6">

      {/* Área de pesquisa */}
      <Card className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row">

          {/* Pesquisa por nome */}
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute
              left-3 top-1/2 h-5 w-5
              -translate-y-1/2 text-muted-foreground"
            />

            <Input
              type="search"
              aria-label="Pesquisar produtos"
              placeholder="O que você está procurando?"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              className="pl-10"
            />
          </div>

          {/* Filtro por categoria */}
          <select
            aria-label="Filtrar por categoria"
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
            className="rounded-md border border-border
            bg-background px-4 py-2 sm:w-56"
          >
            <option value="">
              Todas as categorias
            </option>

            {categories.map((item) => (
              <option
                key={item.id}
                value={item.id}
              >
                {item.name}
              </option>
            ))}
          </select>

          {/* Botão para limpar filtros */}
          {hasFilters && (
            <button
              type="button"
              className="flex items-center justify-center
              gap-2 rounded-md border border-green-800
              bg-white px-4 py-2 text-sm font-medium
              text-green-800 transition-colors
              hover:bg-green-50 cursor-pointer"
              onClick={clearFilters}
            >
              <X className="h-4 w-4" />
              Limpar
            </button>
          )}
        </div>
      </Card>

      {/* Atalhos de categorias */}
      <div className="flex flex-wrap gap-2">

        <button
          type="button"
          aria-pressed={category === ""}
          className={categoryButtonClass(category === "")}
          onClick={() => setCategory("")}
        >
          Todos
        </button>

        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={category === item.id}
            className={categoryButtonClass(
              category === item.id
            )}
            onClick={() => setCategory(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>

      {/* Quantidade de produtos encontrados */}
      <div
        aria-live="polite"
        className="text-sm text-muted-foreground"
      >
        {filteredProducts.length === 1
          ? "1 produto encontrado"
          : `${filteredProducts.length} produtos encontrados`}
      </div>

      {/* Lista de produtos */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

        {filteredProducts.map((product) => (
          <Card
            key={product.id}
            className="flex flex-col overflow-hidden
            p-4 transition-shadow hover:shadow-lg"
          >

            {/* Imagem do produto */}
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="mb-4 h-52 w-full rounded-md
                object-contain bg-muted"
              />
            ) : (
              <div
                className="mb-4 flex h-52 items-center
                justify-center rounded-md bg-muted"
              >
                <ImageOff
                  className="h-12 w-12 text-muted-foreground"
                />
              </div>
            )}

            {/* Categoria */}
            <span
              className="mb-2 text-xs text-muted-foreground"
            >
              {product.categoryName}
            </span>

            {/* Nome do produto */}
            <h2 className="text-lg font-semibold">
              {product.name}
            </h2>

            {/* Descrição */}
            <p
              className="mt-2 line-clamp-2 text-sm
              text-muted-foreground"
            >
              {product.description}
            </p>

            {/* Preço */}
            <p className="my-4 text-xl font-bold text-green-800">
              {product.price.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </p>

            {/* Botão de detalhes */}
            <Link
              href={`/catalogo/${slug}/${product.id}`}
              className="mt-auto rounded-md bg-green-800
              px-4 py-2 text-center text-sm font-medium
              text-white transition-colors hover:bg-green-900"
            >
              Ver detalhes
            </Link>

          </Card>
        ))}
      </div>

      {/* Nenhum produto encontrado */}
      {filteredProducts.length === 0 && (
        <div
          className="flex flex-col items-center
          py-16 text-center"
        >
          <PackageSearch
            className="mb-4 h-16 w-16 text-muted-foreground"
          />

          <h2 className="text-xl font-semibold">
            Nenhum produto encontrado
          </h2>

          <p className="mt-2 text-muted-foreground">
            {hasFilters
              ? "Tente pesquisar outro nome ou selecionar outra categoria."
              : "Ainda não existem produtos publicados neste catálogo."}
          </p>

          {hasFilters && (
            <button
              type="button"
              className="mt-4 rounded-md bg-green-800
              px-4 py-2 text-sm font-medium text-white
              transition-colors hover:bg-green-900
              cursor-pointer"
              onClick={clearFilters}
            >
              Mostrar todos os produtos
            </button>
          )}
        </div>
      )}
    </div>
  );
}