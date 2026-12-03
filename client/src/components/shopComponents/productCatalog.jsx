import { useEffect, useState } from 'react'
import api from '../../api/api'

export default function ProductCatalog() {
    const [categories, setCategories] = useState([])
    const [category, setCategory] = useState('')
    const [query, setQuery] = useState('')
    const [search, setSearch] = useState('')
    const [page, setPage] = useState(1)
    const [attempt, setAttempt] = useState(0)
    const [result, setResult] = useState(null)
    const [error, setError] = useState(false)

    useEffect(() => {
        const request = new AbortController()
        api.get('/categories', { signal: request.signal }).then(({ data }) => {
            if (Array.isArray(data)) setCategories(data)
        }).catch(() => {})
        return () => request.abort()
    }, [attempt])

    useEffect(() => {
        const request = new AbortController()
        api.get('/products', {
            params: { page, q: search, category: category || undefined },
            signal: request.signal,
        }).then(({ data }) => {
            if (request.signal.aborted) return
            if (!Array.isArray(data?.products)) throw new Error('Invalid catalog response')
            setResult(data)
        }).catch(() => {
            if (!request.signal.aborted) setError(true)
        })
        return () => request.abort()
    }, [page, search, category, attempt])

    function refresh() {
        setResult(null)
        setError(false)
        setAttempt((current) => current + 1)
    }

    function submit(event) {
        event.preventDefault()
        setSearch(query.trim())
        setPage(1)
        refresh()
    }

    return (
        <section id="products" className="catalog-section" aria-labelledby="products-title">
            <h3 id="products-title">Browse products</h3>
            <form className="store-form catalog-filters" onSubmit={submit}>
                <label>Search products<input type="search" value={query} maxLength={100} onChange={(event) => setQuery(event.target.value)} /></label>
                {categories.length > 0 && (
                    <label>Category
                        <select value={category} onChange={(event) => {
                            setCategory(event.target.value)
                            setPage(1)
                            refresh()
                        }}>
                            <option value="">All categories</option>
                            {categories.map(({ id, name }) => <option value={id} key={id}>{name}</option>)}
                        </select>
                    </label>
                )}
                <button type="submit" className="primary-button">Search</button>
            </form>
            {error && (
                <div className="catalog-state" role="alert">
                    <p>The product catalog is temporarily unavailable.</p>
                    <button className="text-button" type="button" onClick={refresh}>Try again</button>
                </div>
            )}
            {!result && !error && <p className="catalog-state" role="status">Loading products…</p>}
            {result?.products.length === 0 && <p className="catalog-state" role="status">No products match these filters.</p>}
            {result?.products.length > 0 && (
                <>
                    <ul className="product-grid">
                        {result.products.map((product) => <ProductCard key={product.id} product={product} />)}
                    </ul>
                    {result.totalPages > 1 && (
                        <div className="catalog-pagination">
                            <button type="button" disabled={page === 1} onClick={() => { setPage(page - 1); refresh() }}>Previous</button>
                            <span>Page {page} of {result.totalPages}</span>
                            <button type="button" disabled={page >= result.totalPages} onClick={() => { setPage(page + 1); refresh() }}>Next</button>
                        </div>
                    )}
                </>
            )}
        </section>
    )
}

const currency = import.meta.env.VITE_STORE_CURRENCY
const money = /^[A-Z]{3}$/.test(currency || '')
    ? new Intl.NumberFormat(undefined, { style: 'currency', currency })
    : null

function ProductCard({ product }) {
    const [imageFailed, setImageFailed] = useState(false)
    const image = /^https:\/\//i.test(product.image || '') ? product.image : null

    return (
        <li className="product-card">
            {image && !imageFailed && <img src={image} alt="" loading="lazy" onError={() => setImageFailed(true)} />}
            <div>
                <h4>{product.name}</h4>
                {money && <p className="product-price">{money.format(product.price)}</p>}
                <p>{product.stock > 0 ? 'In stock' : 'Out of stock'}</p>
                {product.description && (
                    <details><summary>Product details</summary><p>{product.description}</p></details>
                )}
            </div>
        </li>
    )
}
