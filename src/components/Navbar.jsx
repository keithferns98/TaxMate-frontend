import { logoutUser } from "../api/authApi";

export default function Navbar({ user }) {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="text-2xl font-serif tracking-tight">
        GST<span className="text-emerald-600">Calc</span>
      </div>

      <div className="flex items-center gap-3">
        {user ? (
          <>
            {user.picture && (
              <img
                src={user.picture}
                alt="avatar"
                referrerPolicy="no-referrer"
                onError={(e) => (e.target.style.display = "none")}
                className="w-8 h-8 rounded-full border border-gray-200"
              />
            )}
            <span className="text-sm text-gray-600">{user.name}</span>
            <button
              onClick={logoutUser}
              className="px-5 py-2 rounded-lg border border-gray-200 text-sm font-medium hover:bg-gray-50 transition"
            >
              Logout
            </button>
          </>
        ) : null}
      </div>
    </nav>
  );
}