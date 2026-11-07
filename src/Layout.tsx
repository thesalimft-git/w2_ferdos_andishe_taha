import Topbar from "./partials/Topbar";

export default function Layout({ children }: { children: any }) {
  return (
    <main className="flex">
      <Topbar />
      <div className="mt-10 w-full">
        {children}
      </div>
    </main>
  );
}