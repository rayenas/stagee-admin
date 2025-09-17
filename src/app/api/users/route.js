export async function POST(req) {
  const payload = await req.json().catch(() => ({}));

  const res = await fetch("https://0318ab05abce.ngrok-free.app/api/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "ngrok-skip-browser-warning": "true",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => null);
  return Response.json(data, { status: res.status });
}

export async function GET() {
  const res = await fetch("https://0318ab05abce.ngrok-free.app/api/users", {
    cache: "no-store",
    headers: { "ngrok-skip-browser-warning": "true" },
  });
  const data = await res.json().catch(() => null);
  return Response.json(data, { status: res.status });
}