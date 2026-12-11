import AsyncStorage from "@react-native-async-storage/async-storage";

// keeps track of who is signed in so each username gets its own past orders

// call this when someone signs in or makes an account
export async function setCurrentUser(username: string) {
  await AsyncStorage.setItem("currentUser", username.trim());
}

// who is signed in ("guest" if no one, like when testing a screen directly)
export async function getCurrentUser(): Promise<string> {
  const saved = await AsyncStorage.getItem("currentUser");
  return saved ? saved : "guest";
}

// each user's orders are saved under their own key, like "orders:demo"
export async function getOrdersKey(): Promise<string> {
  const username = await getCurrentUser();
  return `orders:${username}`;
}

// same idea for the cart and usual items, like "cart:demo"
export async function userKey(name: string): Promise<string> {
  const username = await getCurrentUser();
  return `${name}:${username}`;
}
