import { CardProduct } from "@/components/card-product";
import { getCookie } from "@/lib/helper";

export interface AllProductResponse {
  status: boolean;
  message: string;
  data: Product[];
}

export interface Product {
  id: number;
  nama_barang: string;
  deskripsi: string;
  stok: number;
  harga: number;
  image: string;
}

/** membuat fungsi loading data product */
async function getProducts(): Promise<Product[]> {
  try {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admin/getbarang`;
    const response = await fetch(url, {
      method: `GET`,
      headers: {
        authorization: `Bearer ${await getCookie(`token`)}`,
      },
    });
    const responseData = await response.json();

    if (!response.ok) {
      return [];
    }
    return responseData?.data as Product[];
  } catch (error) {
    console.log(error);
    return [];
  }
}

export default async function ProductPage() {
  const product = await getProducts();

  return (
    <div className="p-4">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h1 className="text-xl font-semibold">Daftar Produk</h1>
        <a href="/admin/product/add" className="hidden sm:inline-block">
          <button className="rounded-4xl bg-primary px-3 py-2 text-sm text-white">Tambah Produk</button>
        </a>
      </div>

      {product.length === 0 ? (
        <div className="rounded-lg border border-dashed border-muted p-6 text-center text-sm text-muted-foreground">
          Tidak ada produk. Silakan tambahkan produk baru.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {product.map((p) => (
            <CardProduct
              key={p.id}
              id={p.id}
              name={p.nama_barang}
              description={p.deskripsi}
              image={p.image}
              price={p.harga}
              stok={p.stok}
            />
          ))}
        </div>
      )}
    </div>
  );
}
