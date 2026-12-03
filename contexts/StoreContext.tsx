import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_SETTINGS } from "@/data/defaults";
import {
  createProduct,
  deleteProductById,
  deleteReviewById,
  fetchProducts,
  fetchReviews,
  fetchSettings,
  insertReview,
  saveSettings,
  updateProductById,
} from "@/lib/data";
import type {
  Product,
  ProductInput,
  Review,
  ReviewInput,
  SettingsInput,
  ShopSettings,
} from "@/lib/types";

interface StoreErrors {
  products: string | null;
  reviews: string | null;
  settings: string | null;
}

interface StoreLoading {
  products: boolean;
  reviews: boolean;
  settings: boolean;
}

interface ReviewResult {
  ok: boolean;
  error: string | null;
}

interface StoreValue {
  products: Product[];
  reviews: Review[];
  settings: ShopSettings;
  rating: number;
  ratingCount: number;
  errors: StoreErrors;
  loading: StoreLoading;
  adminProducts: Product[];
  adminReviews: Review[];
  refreshProducts: () => Promise<void>;
  refreshReviews: () => Promise<void>;
  refreshSettings: () => Promise<void>;
  addReview: (input: ReviewInput) => Promise<ReviewResult>;
  removeReview: (id: string | number) => Promise<string | null>;
  addProduct: (input: ProductInput) => Promise<string | null>;
  editProduct: (
    id: string | number,
    patch: Partial<ProductInput>,
  ) => Promise<string | null>;
  removeProduct: (id: string | number) => Promise<string | null>;
  updateSettings: (input: SettingsInput) => Promise<string | null>;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [dbProducts, setDbProducts] = useState<Product[]>([]);
  const [dbReviews, setDbReviews] = useState<Review[]>([]);
  const [settings, setSettings] = useState<ShopSettings>(DEFAULT_SETTINGS);
  const [errors, setErrors] = useState<StoreErrors>({
    products: null,
    reviews: null,
    settings: null,
  });
  const [loading, setLoading] = useState<StoreLoading>({
    products: true,
    reviews: true,
    settings: true,
  });

  const refreshProducts = useCallback(async () => {
    setLoading((prev) => ({ ...prev, products: true }));
    const result = await fetchProducts();
    if (!result.error) setDbProducts(result.data);
    setErrors((prev) => ({ ...prev, products: result.error }));
    setLoading((prev) => ({ ...prev, products: false }));
  }, []);

  const refreshReviews = useCallback(async () => {
    setLoading((prev) => ({ ...prev, reviews: true }));
    const result = await fetchReviews();
    if (!result.error) setDbReviews(result.data);
    setErrors((prev) => ({ ...prev, reviews: result.error }));
    setLoading((prev) => ({ ...prev, reviews: false }));
  }, []);

  const refreshSettings = useCallback(async () => {
    setLoading((prev) => ({ ...prev, settings: true }));
    const result = await fetchSettings();
    if (!result.error) setSettings(result.data);
    setErrors((prev) => ({ ...prev, settings: result.error }));
    setLoading((prev) => ({ ...prev, settings: false }));
  }, []);

  useEffect(() => {
    void refreshProducts();
    void refreshReviews();
    void refreshSettings();
  }, [refreshProducts, refreshReviews, refreshSettings]);

  const addReview = useCallback(
    async (input: ReviewInput): Promise<ReviewResult> => {
      const result = await insertReview(input);
      if (!result.error && result.data) {
        setDbReviews((prev) => [result.data as Review, ...prev]);
        return { ok: true, error: null };
      }
      return { ok: false, error: result.error ?? "Не удалось отправить отзыв." };
    },
    [],
  );

  const removeReview = useCallback(async (id: string | number) => {
    const error = await deleteReviewById(id);
    if (!error) setDbReviews((prev) => prev.filter((item) => item.id !== id));
    return error;
  }, []);

  const addProduct = useCallback(
    async (input: ProductInput) => {
      const error = await createProduct(input);
      if (!error) await refreshProducts();
      return error;
    },
    [refreshProducts],
  );

  const editProduct = useCallback(
    async (id: string | number, patch: Partial<ProductInput>) => {
      const error = await updateProductById(id, patch);
      if (!error) {
        setDbProducts((prev) =>
          prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
        );
      }
      return error;
    },
    [],
  );

  const removeProduct = useCallback(async (id: string | number) => {
    const error = await deleteProductById(id);
    if (!error) setDbProducts((prev) => prev.filter((item) => item.id !== id));
    return error;
  }, []);

  const updateSettings = useCallback(
    async (input: SettingsInput) => {
      const result = await saveSettings(input, settings.id);
      if (result.error || !result.data) {
        return result.error ?? "Не удалось сохранить контакты.";
      }
      setSettings(result.data);
      setErrors((prev) => ({ ...prev, settings: null }));
      return null;
    },
    [settings.id],
  );

  const products = dbProducts;
  const reviews = dbReviews;

  const rating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return Math.round((total / reviews.length) * 10) / 10;
  }, [reviews]);

  const value: StoreValue = {
    products,
    reviews,
    settings,
    rating,
    ratingCount: reviews.length,
    errors,
    loading,
    adminProducts: dbProducts,
    adminReviews: dbReviews,
    refreshProducts,
    refreshReviews,
    refreshSettings,
    addReview,
    removeReview,
    addProduct,
    editProduct,
    removeProduct,
    updateSettings,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside StoreProvider");
  return value;
}
