export function cn(...args) {
	return args
		.flatMap((x) => {
			if (!x) return [];
			if (typeof x === "string") return [x];
			if (Array.isArray(x)) return x;
			if (typeof x === "object") {
				return Object.entries(x)
					.filter(([, v]) => Boolean(v))
					.map(([k]) => k);
			}
			return [];
		})
		.join(" ")
		.trim();
}

