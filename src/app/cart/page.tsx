"use client";

import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import RemoveItemFromCart from "@/src/CartActions/removeCartItem";
import updateCartQuantity from "@/src/CartActions/updateCartQuantity";
import ClearCart from "@/src/CartActions/clearCartTable";
import { CartContext } from "@/src/context/CartContext";
import { CartProductType } from "@/src/types/Cart.type";
import getLoggedUserCart from "@/src/CartActions/etLoggedUserCart";

function calculateTotalItems(items: CartProductType[] = []): number {
  return items.reduce((sum, item) => sum + item.count, 0);
}

export default function Cart() {
  const [products, setProducts] = useState<CartProductType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionType, setActionType] = useState<
    "update" | "remove" | "clear" | null
  >(null);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [cartId, setCartId] = useState("");

  const { setnumberOfCartItem } = useContext(CartContext)!;

  async function getUserCart() {
    try {
      const res = await getLoggedUserCart();
      if (res?.status === "success") {
        const cartProducts: CartProductType[] = res.data.products ?? [];
        setTotal(res.data.totalCartPrice ?? 0);
        setCartId(res.data._id ?? "");
        setProducts(cartProducts);
        setnumberOfCartItem(calculateTotalItems(cartProducts));
      }
    } catch {
      toast.error("Failed to load cart.", {
        position: "top-center",
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function clear() {
    setActionType("clear");
    try {
      const res = await ClearCart();
      if (res?.message === "success") {
        setProducts([]);
        setTotal(0);
        setnumberOfCartItem(0);
        toast.success("Cart cleared successfully", {
          position: "top-center",
          duration: 3000,
        });
      } else {
        toast.error("Couldn't clear cart right now.", {
          position: "top-center",
          duration: 3000,
        });
      }
    } catch {
      toast.error("Couldn't clear cart right now.", {
        position: "top-center",
        duration: 3000,
      });
    } finally {
      setActionType(null);
    }
  }

  async function updateProduct(id: string, nextCount: number) {
    if (nextCount < 1) return;

    setCurrentId(id);
    setActionType("update");
    try {
      const res = await updateCartQuantity(id, String(nextCount));
      if (res?.status === "success") {
        const updatedProducts: CartProductType[] = res.data.products ?? [];
        setProducts(updatedProducts);
        setTotal(res.data.totalCartPrice ?? 0);
        setnumberOfCartItem(calculateTotalItems(updatedProducts));
        toast.success("Quantity updated successfully", {
          position: "top-center",
          duration: 3000,
        });
      } else {
        toast.error("Can't update quantity now!", {
          position: "top-center",
          duration: 3000,
        });
      }
    } catch {
      toast.error("Can't update quantity now!", {
        position: "top-center",
        duration: 3000,
      });
    } finally {
      setActionType(null);
      setCurrentId(null);
    }
  }

  async function deleteProduct(id: string) {
    setCurrentId(id);
    setActionType("remove");
    try {
      const res = await RemoveItemFromCart(id);
      if (res?.status === "success") {
        const updatedProducts: CartProductType[] = res.data.products ?? [];
        setProducts(updatedProducts);
        setTotal(res.data.totalCartPrice ?? 0);
        setnumberOfCartItem(calculateTotalItems(updatedProducts));
        toast.success("Product deleted successfully", {
          position: "top-center",
          duration: 3000,
        });
      } else {
        toast.error("Can't delete product now!", {
          position: "top-center",
          duration: 3000,
        });
      }
    } catch {
      toast.error("Can't delete product now!", {
        position: "top-center",
        duration: 3000,
      });
    } finally {
      setActionType(null);
      setCurrentId(null);
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  if (isLoading) {
    return (
      <h1 className="text-center text-3xl font-bold my-12 text-slate-900">
        Loading...
      </h1>
    );
  }

  const isBusy = actionType !== null;

  return (
    <>
      {products.length > 0 ? (
        <div className="w-full md:w-4/5 lg:w-2/3 mx-auto my-12 px-4">
          <div className="flex justify-end">
            <Button
              type="button"
              disabled={isBusy}
              onClick={clear}
              className="cursor-pointer bg-red-700 hover:bg-red-600 my-4"
            >
              {actionType === "clear" ? "Clearing..." : "Clear ALL"}
            </Button>
          </div>

          <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <h1 className="text-center text-3xl font-bold text-blue-700 my-4">
              Total Cart Price: {total} EGP
            </h1>

            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-6 py-3">
                    Image
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Product
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Qty
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Price
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => {
                  const isRowUpdating =
                    actionType === "update" && currentId === product.product.id;
                  const isRowRemoving =
                    actionType === "remove" && currentId === product.product.id;

                  return (
                    <tr
                      key={product._id}
                      className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                    >
                      <td className="p-4">
                        <Image
                          src={product.product.imageCover}
                          alt={product.product.title}
                          width={128}
                          height={128}
                          className="w-16 md:w-24 h-auto object-cover rounded"
                        />
                      </td>

                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                        {product.product.title}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            disabled={isBusy || product.count <= 1}
                            onClick={() =>
                              updateProduct(
                                product.product.id,
                                product.count - 1,
                              )
                            }
                            className="inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            <svg
                              className="w-3 h-3"
                              aria-hidden="true"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 18 2"
                            >
                              <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M1 1h16"
                              />
                            </svg>
                          </button>

                          <div className="min-w-6 text-center">
                            {isRowUpdating ? (
                              <i
                                className="fas fa-spinner fa-spin"
                                aria-hidden="true"
                              />
                            ) : (
                              <span>{product.count}</span>
                            )}
                          </div>

                          <button
                            type="button"
                            aria-label="Increase quantity"
                            disabled={isBusy}
                            onClick={() =>
                              updateProduct(
                                product.product.id,
                                product.count + 1,
                              )
                            }
                            className="inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            <svg
                              className="w-3 h-3"
                              aria-hidden="true"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 18 18"
                            >
                              <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M9 1v16M1 9h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </td>

                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                        {product.price * product.count} EGP
                      </td>

                      <td className="px-6 py-4">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => deleteProduct(product.product.id)}
                          className="font-medium text-red-600 dark:text-red-500 hover:underline cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isRowRemoving ? "Removing..." : "Remove"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <Link href={cartId ? `/checkout/${cartId}` : "/checkout"}>
            <Button
              type="button"
              disabled={isBusy}
              className="bg-blue-700 text-white w-full cursor-pointer my-4 p-6 hover:bg-blue-600"
            >
              Checkout Now
            </Button>
          </Link>
        </div>
      ) : (
        <h1 className="text-center text-3xl font-bold my-12 text-red-600">
          No products added yet!
        </h1>
      )}
    </>
  );
}
