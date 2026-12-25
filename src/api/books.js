
export async function fetchBooks() {
    const res = await fetch("/api/books")
    if (!res.ok) throw new Error(`Failed to load books: ${res.status}`);
    return res.json()
}