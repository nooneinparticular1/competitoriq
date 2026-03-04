export type TokenPayload = {
  sub: string;
  role: "admin" | "analyst" | "viewer";
};

export async function signToken(_payload: TokenPayload): Promise<string> {
  void _payload;
  return "";
}

export async function verifyToken(_token: string): Promise<TokenPayload | null> {
  void _token;
  return null;
}
