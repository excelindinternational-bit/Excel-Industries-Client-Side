import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";

function ProductDetails() {
  const { productId } = useParams();
  const location = useLocation();
  const backToProducts = location.state?.from || "/";
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [productQuantity, setproductQuantity] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function fetchProductDetails() {
      setLoading(true);
      setError("");

      try {
        // The API returns the product in the shared response's `data` field.
        const response = await axios.get(
          `${import.meta.env.VITE_SERVER_URI}/product/details/${productId}`,
          { signal: controller.signal },
        );
        setProduct(response.data.data);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          console.error("Failed to load product details", requestError);
          setError(
            requestError.response?.data?.message ||
              "Product details could not be loaded. Please try again later.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchProductDetails();
    CheckProductsInQuote();
    return () => controller.abort();
  }, [productId]);

  function CheckProductsInQuote() {
    let productItems = JSON.parse(
      localStorage.getItem("Product Details") || "[]",
    );
    console.log(productItems);

    let isItemExist = productItems.find((item) => item.productId == productId);
    if (isItemExist) return setproductQuantity(isItemExist.quantity);
  }

  function updateQunatity(e) {
    let productItems = JSON.parse(
      localStorage.getItem("Product Details") || "[]",
    );
    console.log(productQuantity);
    if (e == "-")
      setproductQuantity((prev) => {
        if (prev == 1)
          return productItems.filter((e) => e.productId != productId);
        else return prev - 1;
      });
    if (e == "+") setproductQuantity((prev) => prev + 1);
    let ProductDetails = {
      productId,
      quantity: productQuantity,
    };
    localStorage.setItem("Product Details", JSON.stringify([{ProductDetails}]));
  }

  function addToQuote() {
    let productItems = JSON.parse(
      localStorage.getItem("Product Details") || "[]",
    );

    let isItemExist = productItems.find((item) => item.productId == productId);
    if (isItemExist) return setproductQuantity(isItemExist.quantity);

    let theNxtQty = 1;
    setproductQuantity(theNxtQty);
    localStorage.setItem(
      "Product Details",
      JSON.stringify([
        {
          productId: productId,
          quantity: theNxtQty,
        },
      ]),
    );
  }

  if (loading) {
    return (
      <main className="mx-auto min-h-[50vh] w-[min(1100px,calc(100%-2rem))] py-12">
        <p role="status" className="text-center text-neutral-500">
          Loading product specifications...
        </p>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="mx-auto min-h-[50vh] w-[min(1100px,calc(100%-2rem))] py-12">
        <p role="alert" className="text-center text-red-600">
          {error || "Product not found."}
        </p>
        <div className="mt-5 text-center">
          <Link
            to={backToProducts}
            className="font-semibold text-brand hover:underline"
          >
            Back to products
          </Link>
        </div>
      </main>
    );
  }

  const specifications = Array.isArray(product.description)
    ? product.description
    : product.description
      ? [product.description]
      : [];

  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-10 font-['Open_sans',sans-serif] sm:py-14">
      <div className="mx-auto w-[min(1100px,100%)]">
        <Link
          to={backToProducts}
          className="mb-6 inline-flex font-semibold text-neutral-600 transition-colors hover:text-brand"
        >
          &larr; Back to products
        </Link>

        <article className="grid overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm md:grid-cols-2">
          <div className="flex min-h-80 items-center justify-center bg-neutral-100 p-6 sm:min-h-[480px]">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="max-h-[440px] w-full object-contain"
              />
            ) : (
              <p className="text-neutral-400">Product image unavailable</p>
            )}
          </div>

          <div className="p-6 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand">
              Product specifications
            </p>
            <h1 className="mt-3 text-3xl font-bold text-neutral-900 sm:text-4xl">
              {product.name}
            </h1>

            <dl className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
              {product.model_no && (
                <div className="flex flex-wrap justify-between gap-2 py-4">
                  <dt className="font-semibold text-neutral-600">
                    Model number
                  </dt>
                  <dd className="text-neutral-900">{product.model_no}</dd>
                </div>
              )}
              {product.subCategory_Id?.name && (
                <div className="flex flex-wrap justify-between gap-2 py-4">
                  <dt className="font-semibold text-neutral-600">Category</dt>
                  <dd className="text-neutral-900">
                    {product.subCategory_Id.name}
                  </dd>
                </div>
              )}
            </dl>

            <section className="mt-8" aria-labelledby="specifications-heading">
              <h2
                id="specifications-heading"
                className="text-xl font-bold text-neutral-900"
              >
                Specifications
              </h2>
              {specifications.length > 0 ? (
                <ul className="mt-4 space-y-3">
                  {specifications.map((specification, index) => (
                    <li
                      key={`${index}-${specification}`}
                      className="flex gap-3 text-neutral-700"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                      <span>{specification}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-neutral-500">
                  Specifications are not available for this product yet.
                </p>
              )}
            </section>
            {productQuantity == 0 ? (
              <div className="form w-full mt-6 flex">
                <button
                  onClick={() => addToQuote()}
                  className="bg-brand cursor-pointer hover:bg-red-700 w-40 h-10 py-2 rounded text-white font-semibold px-3"
                >
                  <span>Add To Quote</span>
                </button>
              </div>
            ) : (
              <div className="w-full mt-6 flex">
                <button
                  onClick={() => updateQunatity("-")}
                  className="bg-brand cursor-pointer hover:bg-red-700 w-8 h-10 py-2 rounded text-white font-semibold px-3"
                >
                  -
                </button>
                <span className="w-5 text-center py-2">{productQuantity}</span>
                <button
                  onClick={() => updateQunatity("+")}
                  className="bg-brand cursor-pointer hover:bg-red-700 w-8 h-10 py-2 rounded text-white font-semibold px-3"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </article>
      </div>
    </main>
  );
}

export default ProductDetails;
