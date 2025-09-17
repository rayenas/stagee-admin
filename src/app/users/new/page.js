import CreateUserClient from "./CreateUserClient";

export const metadata = {
  title: "Create User",
  description: "Add a new user",
};

export default function NewUserPage() {
  return (
    <>
      <a href="/users" className="text-sm text-gray-600 hover:underline">
        ← Back to Users
      </a>

      <header className="mt-4">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Create User
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Fill in the details to add a new user.
        </p>
      </header>

      <section className="mt-8">
        <CreateUserClient />
      </section>
    </>
  );
}