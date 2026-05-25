import React from 'react'

export default function Page() {
	const userName = 'Pengguna'

	return (
		<main className="flex min-h-screen flex-col items-center justify-center p-8">
			<div className="w-full max-w-4xl">
				<h1 className="text-4xl font-extrabold mb-2">Selamat datang, {userName}!</h1>
				<p className="text-lg text-gray-600">Ini adalah dashboard Anda. Semoga harimu menyenangkan!</p>
			</div>
		</main>
	)
}

