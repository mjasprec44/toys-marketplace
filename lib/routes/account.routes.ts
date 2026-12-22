export const ACCOUNT_ROUTES = {
  ROOT: "/account",
  PROFILE: "/account/profile",
  ADDRESSES: "/account/addresses",
  ORDERS: "/account/orders",
  ORDER: (id: string) => `/account/orders/${id}`,
  WISHLIST: "/account/wishlist",
} as const;
