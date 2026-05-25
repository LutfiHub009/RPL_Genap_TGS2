// components/edit-button.tsx
"use client";

import Link from "next/link";

interface EditButtonProps {
    productId: number;
}

export function EditButton({ productId }: EditButtonProps) {
    return (
        <Link href={`/admin/product/edit/${productId}`}>
            <button className="h-8 w-8 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center shadow-lg transition-all">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 text-white"
                    fill="currentColor"
                >
                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zm18-11.08c.39-.39.39-1.02 0-1.41l-2.34-2.34a.9959.9959 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                </svg>
            </button>
        </Link>
    );
}