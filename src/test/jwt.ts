/** JWT без підпису — клієнт читає лише exp. */
export function createJwt(expiresInSeconds: number): string {
  const payload = {
    sub: "11111111-1111-1111-1111-111111111111",
    exp: Math.floor(Date.now() / 1000) + expiresInSeconds,
  };

  return `header.${btoa(JSON.stringify(payload))}.signature`;
}
