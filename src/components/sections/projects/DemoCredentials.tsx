import { Check, Copy } from "lucide-react";
import type { DemoCredential } from "../../../config/projects";
import { useCopyToClipboard } from "../../../hooks/useCopyToClipboard";

interface DemoCredentialsProps {
	credentials: DemoCredential[];
}

export function DemoCredentials({ credentials }: DemoCredentialsProps) {
	const { copiedValue, copy } = useCopyToClipboard();

	return (
		<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
			{credentials.map((user) => (
				<div
					key={user.email}
					className="rounded-xl border border-theme-border p-4"
				>
					<h3 className="mb-3 text-sm font-semibold text-theme-primary">
						{user.role} Account
					</h3>

					{[
						{ label: "Email", value: user.email },
						{ label: "Password", value: user.password },
					].map((item) => (
						<button
							key={item.label}
							type="button"
							onClick={() => copy(item.value)}
							className="group mt-2 flex w-full items-center justify-between gap-3 rounded-lg border border-theme-border px-3 py-2.5 text-left transition hover:border-theme-primary/40"
						>
							<span className="min-w-0">
								<span className="block text-xs text-theme-muted">
									{item.label}
								</span>
								<span className="block truncate text-sm font-medium">
									{item.value}
								</span>
							</span>

							{copiedValue === item.value ? (
								<Check size={16} className="shrink-0 text-theme-primary" />
							) : (
								<Copy size={16} className="shrink-0 text-theme-muted" />
							)}
						</button>
					))}
				</div>
			))}
		</div>
	);
}
