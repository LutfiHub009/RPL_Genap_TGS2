import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

type Props = {
    name?: string
    description?: string
    price?: number
    stok?: number
    id?: number
    image?: string
}

export function CardProduct(props: Props) {
    const priceLabel = props.price
        ? new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(props.price)
        : "-"

    return (
        <Card className="relative mx-auto w-full max-w-sm pt-0">
            <div className="absolute inset-0 z-30 aspect-video bg-black/25" />
            <Image
                src={`${process.env.NEXT_PUBLIC_BASE_URL_IMAGE}/${props.image}`}
                alt={props.name || "Product Image"}
                width={100}
                height={100}
                className="relative z-20 aspect-video w-full object-cover"
            />

            <div className="absolute top-3 left-3 z-40">
                <Badge variant="secondary">{priceLabel}</Badge>
            </div>
            {typeof props.stok === "number" && (
                <div className="absolute top-3 right-3 z-40">
                    <Badge variant={props.stok > 0 ? "default" : "destructive"}>{props.stok} stok</Badge>
                </div>
            )}

            <CardHeader>
                <CardTitle className="line-clamp-2">{props.name}</CardTitle>
                <CardDescription className="line-clamp-3 text-sm text-muted-foreground">
                    {props.description}
                </CardDescription>
            </CardHeader>

            <CardFooter className="gap-2">
                <Link href={`/admin/product/edit/${props.id ?? ""}`} className="w-full">
                    <Button asChild className="w-full" size="sm">
                        <span>Edit</span>
                    </Button>
                </Link>

                <Button variant="destructive" size="sm" className="w-full">
                    Delete
                </Button>
            </CardFooter>
        </Card>
    )
}