export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-6 mt-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center text-sm gap-2">
        <p>© {new Date().getFullYear()} ShopMERN E-Commerce Platform. All rights reserved.</p>
        <p>Powered by MERN Stack & RapidMiner Recommendations</p>
      </div>
    </footer>
  );
}