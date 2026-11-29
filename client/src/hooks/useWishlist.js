import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  AddWishlist,
  RemoveWishlist,
  ClearWishlist,
} from "../Redux/wishlistSlice.js";
import showToast from "../utils/showToast.js";

export function useWishlist() {
  const dispatch = useDispatch();
  const wishlistItems = useSelector(
    (state) => state.wishlist?.items || state.wishlist || []
  );

  const isInWishlist = useCallback(
    (productId) => {
      if (!Array.isArray(wishlistItems) || !productId) return false;
      return wishlistItems.some(
        (item) => (item._id || item.id) === productId
      );
    },
    [wishlistItems]
  );

  const toggleWishlist = useCallback(
    (product) => {
      const id = product?._id || product?.id;
      if (!id) return;

      if (isInWishlist(id)) {
        dispatch(RemoveWishlist(id));
        showToast(`${product.name} removed from Wishlist`);
      } else {
        dispatch(
          AddWishlist({
            _id: id,
            name: product.name,
            image: product.image,
            price: Number(product.price) || 0,
          })
        );
        showToast(`${product.name} added to Wishlist`);
      }
    },
    [dispatch, isInWishlist]
  );

  const removeFromWishlist = useCallback(
    (id, name = "Item") => {
      if (!id) return;
      dispatch(RemoveWishlist(id));
      showToast(`${name} removed from Wishlist`);
    },
    [dispatch]
  );

  const clearWishlist = useCallback(() => {
    dispatch(ClearWishlist());
    showToast("Wishlist cleared");
  }, [dispatch]);

  return {
    wishlistItems,
    wishlistCount: Array.isArray(wishlistItems) ? wishlistItems.length : 0,
    isInWishlist,
    toggleWishlist,
    removeFromWishlist,
    clearWishlist,
  };
}