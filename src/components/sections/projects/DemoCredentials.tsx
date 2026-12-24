import { Check, Copy } from "lucide-react";
import { useCopyToClipboard } from "../../../hooks/useCopyToClipboard";

const demoUsers: { role: string; email: string; password: string }[] = [
  {
    role: "Admin",
    email: "rezowan@gmail.com",
    password: "@rezowan123",
  },
  {
    role: "Manager",
    email: "maruf1@gmail.com",
    password: "@maruf123",
  },
  {
    role: "CurrentBillManager",
    email: "tamim@gmail.com",
    password: "@tamim123",
  },
  {
    role: "Member",
    email: "sojib@gmail.com",
    password: "@sojib123",
  },
];

export const DemoCredentials = () => {
  const { copiedValue, copy } = useCopyToClipboard();
  return (
    <div className="grid gap-3 grid-cols-2">
      {demoUsers.map((user) => (
        <div
          key={user.email}
          className="rounded-xl border border-theme-border  p-4"
        >
          <div className="mb-3">
            <h3 className="text-sm font-semibold text-theme-primary">
              {user.role} Account
            </h3>
          </div>

          <div className="space-y-2">
            {/* Email */}
            <button
              type="button"
              onClick={() => copy(user.email)}
              className="group flex w-full items-center justify-between gap-3 rounded-lg border border-current/10 px-3 py-2.5 text-left transition hover:border-theme-accent/40 hover:bg-theme-accent/5"
            >
              <span className="min-w-0">
                <span className="mb-0.5 block text-xs text-theme-muted">
                  Email
                </span>
                <span className="block truncate text-sm font-medium">
                  {user.email}
                </span>
              </span>

              {copiedValue === user.email ? (
                <Check className="size-4 shrink-0 text-theme-accent" />
              ) : (
                <Copy className="size-4 shrink-0 text-theme-muted opacity-50 transition-opacity group-hover:opacity-100" />
              )}
            </button>

            {/* Password */}
            <button
              type="button"
              onClick={() => copy(user.password)}
              className="group flex w-full items-center justify-between gap-3 rounded-lg border border-current/10 px-3 py-2.5 text-left transition hover:border-theme-accent/40 hover:bg-theme-accent/5"
            >
              <span className="min-w-0">
                <span className="mb-0.5 block text-xs text-theme-muted">
                  Password
                </span>
                <span className="block truncate font-mono text-sm font-medium">
                  {user.password}
                </span>
              </span>

              {copiedValue === user.password ? (
                <Check className="size-4 shrink-0 text-theme-accent" />
              ) : (
                <Copy className="size-4 shrink-0 text-theme-muted opacity-50 transition-opacity group-hover:opacity-100" />
              )}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
