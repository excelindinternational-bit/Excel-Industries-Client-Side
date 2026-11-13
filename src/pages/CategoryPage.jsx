import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import NotFound from "./NotFound.jsx";

const CategoryPage = () => {
  const { category, subcategory } = useParams();
  const location = useLocation();
  const productsTopRef = useRef(null);

  const [subCategories, setSubCategories] = useState([]);
  const [selectedSlug, setSelectedSlug] = useState(subcategory || "");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  // Products
  const [products, setProducts] = useState([]);
  const [productsInfo, setProductsInfo] = useState();
  const [productsLoading, setProductsLoading] = useState(false);
  const [page, setPage] = useState(1);

  // ---------- Subcategories ----------
  useEffect(() => {
    const controller = new AbortController();

    async function getSubcategories() {
      setLoading(true);
      setError("");
      setNotFound(false);
      setSubCategories([]);
      setSelectedSlug(subcategory || "");

      try {
        const response = await axios.get(
          `${import.meta.env.VITE_SERVER_URI}/category/${category}`,
          { signal: controller.signal },
        );

        const subcategories = Array.isArray(response.data) ? response.data : [];
        setSubCategories(subcategories);
        const requestedSubcategory = subcategories.find(
          (item) => item.slug === subcategory,
        );
        if (subcategory && !requestedSubcategory) {
          setNotFound(true);
          return;
        }
        setSelectedSlug(requestedSubcategory?.slug || subcategories[0]?.slug || "");
      } catch (requestError) {
        if (!controller.signal.aborted) {
          if (requestError.response?.status === 404) {
            setNotFound(true);
          } else {
            console.error("Failed to load subcategories", requestError);
            setError("Subcategories could not be loaded. Please try again later.");
          }
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    getSubcategories();
    return () => controller.abort();
  }, [category, subcategory]);

  // ---------- Products ----------
  useEffect(() => {
    if (!selectedSlug || loading || notFound) return;
    const controller = new AbortController();

    async function getProducts() {
      setProductsLoading(true);
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_SERVER_URI}/product/${selectedSlug}?page=${page}`,
          { signal: controller.signal },
        );
        setProducts(response.data.data.products);
        setProductsInfo(response.data.data.pagination);
      } catch (err) {
        if (!controller.signal.aborted) {
          console.error(err);
          setProducts([]);
        }
      } finally {
        if (!controller.signal.aborted) setProductsLoading(false);
      }
    }

    getProducts();
    return () => controller.abort();
  }, [selectedSlug, page, loading, notFound]);

  function handleSelect(slug) {
    if (slug === selectedSlug) return;
    setSelectedSlug(slug);
    setPage(1); // always start from page 1 for a new subcategory
  }

  function goToPage(nextPage) {
    setPage(nextPage);
    productsTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const selectedSubcategory =
    subCategories.find((item) => item.slug === selectedSlug) || null;

  const totalPages = productsInfo?.totalPages || 1;

  if (notFound) return <NotFound />;

  return (
    <main className="min-h-screen bg-neutral-50 pb-16 font-['Open_Sans',sans-serif]">
      {/* ---------- Header ---------- */}
      <header className="bg-brand px-4 py-8 text-center text-white sm:py-10">
        <h1 className="text-3xl font-bold capitalize sm:text-4xl">
          {category?.replace(/-/g, " ")}
        </h1>
        <p className="mt-2 text-sm text-white/80 sm:text-base">
          Choose a subcategory to browse products
        </p>
      </header>

      <div className="mx-auto mt-8 grid w-[min(1400px,calc(100%-2rem))] items-start gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
        {/* ---------- Subcategory selector (large image tiles) ---------- */}
        <aside
          aria-label="Subcategories"
          className="rounded-2xl border border-neutral-200 bg-white shadow-sm lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto"
        >
          <div className="border-b border-neutral-200 px-5 py-4">
            <h2 className="text-lg font-semibold text-neutral-900">
              Subcategories
            </h2>
            {!loading && !error && (
              <p className="mt-0.5 text-sm text-neutral-500">
                {subCategories.length}{" "}
                {subCategories.length === 1 ? "category" : "categories"}
              </p>
            )}
          </div>

          {loading ? (
            <ul
              className="grid grid-cols-2 gap-4 p-4 lg:grid-cols-1"
              aria-label="Loading subcategories"
            >
              {Array.from({ length: 4 }, (_, index) => (
                <li key={index} className="animate-pulse">
                  <div className="aspect-16/10 w-full rounded-xl bg-neutral-200" />
                  <div className="mx-auto mt-3 h-4 w-2/3 rounded bg-neutral-200" />
                </li>
              ))}
            </ul>
          ) : error ? (
            <p role="alert" className="px-5 py-6 text-sm text-red-600">
              {error}
            </p>
          ) : subCategories.length === 0 ? (
            <p className="px-5 py-6 text-sm text-neutral-500">
              No subcategories are available in this category yet.
            </p>
          ) : (
            <ul className="grid grid-cols-2 gap-4 p-4 lg:grid-cols-1">
              {subCategories.map((item) => {
                const isSelected = item.slug === selectedSubcategory?.slug;

                return (
                  <li key={item._id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item.slug)}
                      aria-current={isSelected ? "true" : undefined}
                      className={`group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-xl border bg-white text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                        isSelected
                          ? "border-brand ring-2 ring-brand shadow-md"
                          : "border-neutral-200 hover:border-neutral-300 hover:shadow-md"
                      }`}
                    >
                      <div className="aspect-16/10 w-full overflow-hidden bg-neutral-100">
                        {item.subCategory_image?.url ? (
                          <img
                            src={item.subCategory_image.url}
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <span className="flex h-full items-center justify-center text-xs text-neutral-400">
                            No image
                          </span>
                        )}
                      </div>
                      <span
                        className={`block px-3 py-3 text-center text-sm font-semibold leading-snug ${
                          isSelected ? "text-brand" : "text-neutral-800"
                        }`}
                      >
                        {item.name}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>

        {/* ---------- Products ---------- */}
        <section
          ref={productsTopRef}
          aria-label="Products"
          className="scroll-mt-6 rounded-2xl border border-neutral-200 bg-white shadow-sm"
        >
          {selectedSubcategory ? (
            <>
              <div className="flex flex-col gap-3 border-b border-neutral-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <h2 className="text-2xl font-bold text-neutral-900">
                  {selectedSubcategory.name}
                </h2>
                {productsInfo?.totalProducts !== undefined && (
                  <span className="w-fit rounded-full bg-neutral-100 px-3 py-1 text-sm text-neutral-600">
                    {productsInfo.totalProducts}{" "}
                    {productsInfo.totalProducts === 1 ? "product" : "products"}
                  </span>
                )}
              </div>

              <div className="p-5 sm:p-8">
                {productsLoading ? (
                  <ul className="grid grid-cols-2 gap-4 sm:gap-6 xl:grid-cols-3">
                    {Array.from({ length: 8 }, (_, index) => (
                      <li
                        key={index}
                        className="animate-pulse overflow-hidden rounded-xl border border-neutral-200"
                      >
                        <div className="aspect-square bg-neutral-200" />
                        <div className="space-y-2 p-4">
                          <div className="h-3 w-1/3 rounded bg-neutral-200" />
                          <div className="h-4 w-full rounded bg-neutral-200" />
                          <div className="h-9 w-full rounded-lg bg-neutral-200" />
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : products.length >= 1 ? (
                  <>
                    <div className="grid grid-cols-2 gap-4 sm:gap-6 xl:grid-cols-3">
                      {products.map((product) => (
                        <article
                          key={product._id}
                          className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition duration-300 hover:border-neutral-300 hover:shadow-lg"
                        >
                          {/* Large image: contain so nothing gets stretched or cropped */}
                          <Link
                            to={`/product/${product._id}`}
                            state={{ from: location.pathname }}
                            className="block aspect-square w-full overflow-hidden bg-white p-4 sm:p-6"
                            tabIndex={-1}
                            aria-hidden="true"
                          >
                            <img
                              src={product.image}
                              alt=""
                              loading="lazy"
                              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                            />
                          </Link>

                          <div className="flex flex-1 flex-col border-t border-neutral-100 p-4">
                            {product.model_no && (
                              <span className="text-xs font-medium text-neutral-400">
                                {product.model_no}
                              </span>
                            )}
                            <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-neutral-800">
                              {product.name}
                            </h3>

                            <Link
                              to={`/product/${product._id}`}
                              state={{ from: location.pathname }}
                              className="mt-4 block w-full rounded-lg bg-neutral-900 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                            >
                              View details
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>

                    {/* Pagination */}
                    <nav
                      aria-label="Pagination"
                      className="mt-8 flex items-center justify-between gap-3 border-t border-neutral-100 pt-6"
                    >
                      <button
                        type="button"
                        onClick={() => goToPage(page - 1)}
                        disabled={page <= 1}
                        className="cursor-pointer rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                      >
                        Previous
                      </button>
                      <p className="text-sm text-neutral-600">
                        Page {productsInfo?.currentPage ?? page} of {totalPages}
                      </p>
                      <button
                        type="button"
                        onClick={() => goToPage(page + 1)}
                        disabled={page >= totalPages}
                        className="cursor-pointer rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                      >
                        Next
                      </button>
                    </nav>
                  </>
                ) : (
                  <div className="flex h-60 items-center justify-center text-center font-semibold text-brand">
                    Products are coming soon
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex min-h-80 items-center justify-center px-6 text-center">
              <p className="max-w-md text-sm leading-6 text-neutral-500">
                {loading
                  ? "Loading subcategories..."
                  : error
                    ? "Products will appear here once the subcategories load."
                    : "Choose a subcategory to see its products here."}
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default CategoryPage;
