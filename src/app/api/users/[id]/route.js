export async function GET(_req, { params }) {
  const res = await fetch(`https://0318ab05abce.ngrok-free.app/api/users/${params.id}`, {
    headers: { "ngrok-skip-browser-warning": "true" }, // bypass ngrok warning <mcreference link="https://0318ab05abce.ngrok-free.app/api/users/:id" index="0">0</mcreference>
    cache: "no-store",
  });
  const data = await res.json().catch(() => null);
  return Response.json(data, { status: res.status });
}

export async function PUT(req, { params }) {
  const payload = await req.json().catch(() => ({}));
  const res = await fetch(`https://0318ab05abce.ngrok-free.app/api/users/${params.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "ngrok-skip-browser-warning": "true", // bypass ngrok warning <mcreference link="https://0318ab05abce.ngrok-free.app/api/users/:id" index="0">0</mcreference>
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  return Response.json(data, { status: res.status });
}

export async function DELETE(_req, { params }) {
  const res = await fetch(`https://0318ab05abce.ngrok-free.app/api/users/${params.id}`, {
    method: "DELETE",
    headers: {
      "ngrok-skip-browser-warning": "true", // bypass ngrok warning <mcreference link="https://0318ab05abce.ngrok-free.app/api/users/:id" index="0">0</mcreference>
    },
  });
  const data = await res.json().catch(() => null);
  return Response.json(data, { status: res.status });
}