export default function Footer() {
  return (
    <footer className="fixed bottom-[12px] left-0 w-full border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-4 text-center">
        <p className="text-sm text-gray-600">
          © {new Date().getFullYear()} Brand. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
