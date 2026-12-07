/* The three pictures the point cloud of the start page turns through: generic diagrams in separate frames, specialized
	tools joined at one centre, and a handshake under a rising sun. Each is a list of strokes in a box of -1.6..1.6 by
	-1..1; a stroke is [x1, y1, x2, y2, weight], and the weight says how densely it is dotted. */

export type Stroke = [x1: number, y1: number, x2: number, y2: number, weight: number];

const stroke = (strokes: Stroke[], x1: number, y1: number, x2: number, y2: number, w = 1): void => {
	strokes.push([x1, y1, x2, y2, w]);
};
const frame = (strokes: Stroke[], cx: number, cy: number, w: number, h: number, wt = 1): void => {
	const l = cx - w / 2;
	const r = cx + w / 2;
	const t = cy - h / 2;
	const b = cy + h / 2;
	stroke(strokes, l, t, r, t, wt);
	stroke(strokes, r, t, r, b, wt);
	stroke(strokes, r, b, l, b, wt);
	stroke(strokes, l, b, l, t, wt);
};
const arc = (
	strokes: Stroke[],
	cx: number,
	cy: number,
	rx: number,
	ry: number,
	from: number,
	to: number,
	n = 14,
	wt = 1,
): void => {
	for (let i = 0; i < n; i++) {
		const p = from + ((to - from) * i) / n;
		const q = from + ((to - from) * (i + 1)) / n;
		stroke(strokes, cx + rx * Math.cos(p), cy + ry * Math.sin(p), cx + rx * Math.cos(q), cy + ry * Math.sin(q), wt);
	}
};
type Point = [x: number, y: number];
const line = (strokes: Stroke[], points: Point[], wt = 1): void => {
	for (let i = 1; i < points.length; i++)
		stroke(strokes, points[i - 1][0], points[i - 1][1], points[i][0], points[i][1], wt);
};
const ring = (strokes: Stroke[], cx: number, cy: number, r: number, wt = 1): void =>
	arc(strokes, cx, cy, r, r, 0, Math.PI * 2, 14, wt);
const arrow = (strokes: Stroke[], x1: number, y1: number, x2: number, y2: number): void => {
	stroke(strokes, x1, y1, x2, y2, 0.8);
	const d = Math.atan2(y2 - y1, x2 - x1);
	for (const k of [-0.45, 0.45]) stroke(strokes, x2, y2, x2 - 0.08 * Math.cos(d + k), y2 - 0.08 * Math.sin(d + k), 1.2);
};

/* the same generic boxes and arrows, in three separate frames */
export function shapeGeneric(): Stroke[] {
	const s: Stroke[] = [];
	for (const cx of [-1.08, 0, 1.08]) {
		frame(s, cx, 0, 0.94, 1.7, 0.7);
		for (const [x, y] of [
			[cx, -0.52],
			[cx - 0.2, 0.05],
			[cx + 0.2, 0.05],
			[cx, 0.6],
		])
			frame(s, x, y, 0.3, 0.2);
		arrow(s, cx - 0.06, -0.42, cx - 0.17, -0.07);
		arrow(s, cx + 0.06, -0.42, cx + 0.17, -0.07);
		arrow(s, cx - 0.17, 0.15, cx - 0.06, 0.48);
		arrow(s, cx + 0.17, 0.15, cx + 0.06, 0.48);
	}
	return s;
}

/* four tools, each shaped for its task, joined at one agreed centre */
export function shapeSpecialized(): Stroke[] {
	const s: Stroke[] = [];
	ring(s, 0, 0, 0.16, 1.3);
	ring(s, 0, 0, 0.07);
	line(s, [
		[-0.05, 0.0],
		[-0.01, 0.04],
		[0.06, -0.04],
	]);
	/* a hype curve, top left */
	const curve: Point[] = [];
	for (let i = 0; i <= 24; i++) {
		const x = i / 24;
		curve.push([
			-1.5 + x * 0.95,
			-0.28 - 0.5 * Math.exp(-((x - 0.22) ** 2) / 0.012) + 0.22 * Math.exp(-((x - 0.5) ** 2) / 0.02) - 0.18 * x,
		]);
	}
	line(s, curve);
	stroke(s, -1.52, -0.16, -0.52, -0.16, 0.6);
	/* a tree, top right */
	ring(s, 1.02, -0.78, 0.06);
	stroke(s, 1.02, -0.72, 1.02, -0.6, 0.8);
	stroke(s, 0.74, -0.6, 1.3, -0.6, 0.8);
	for (const x of [0.74, 1.02, 1.3]) {
		stroke(s, x, -0.6, x, -0.46, 0.8);
		ring(s, x, -0.4, 0.06);
	}
	/* a timeline, bottom left */
	stroke(s, -1.52, 0.72, -0.5, 0.72, 1);
	for (const [x, y] of [
		[-1.4, 0.34],
		[-1.12, 0.5],
		[-0.86, 0.3],
		[-0.62, 0.44],
	]) {
		stroke(s, x, 0.72, x, y + 0.06, 0.6);
		frame(s, x + 0.08, y, 0.2, 0.1, 0.8);
	}
	/* a gauge, bottom right */
	arc(s, 1.02, 0.72, 0.42, 0.42, Math.PI, Math.PI * 2, 16, 1.2);
	for (let k = 0; k <= 4; k++) {
		const a = Math.PI + (Math.PI * k) / 4;
		stroke(s, 1.02 + Math.cos(a) * 0.32, 0.72 + Math.sin(a) * 0.32, 1.02 + Math.cos(a) * 0.4, 0.72 + Math.sin(a) * 0.4, 0.6);
	}
	stroke(s, 1.02, 0.72, 1.24, 0.44, 1.1);
	/* what they agree on */
	for (const [x, y] of [
		[-0.5, -0.32],
		[0.72, -0.48],
		[-0.46, 0.56],
		[0.62, 0.52],
	]) {
		const d = Math.hypot(x, y);
		stroke(s, (x * 0.24) / d, (y * 0.24) / d, x * 0.9, y * 0.9, 0.55);
	}
	return s;
}


/* Insight: a handshake between a person and a machine, under a rising sun. The person's hand is one smooth outline and
	flowing lines run into it; the machine's is four straight-edged fingers, and circuit traces run into it. */
export function shapeHandshake(): Stroke[] {
	const strokes: Stroke[] = [];
	const oy = 0.5;
	const put = (points: Point[], wt: number, place: (point: Point) => Point): void =>
		line(
			strokes,
			points.map(place).map(([x, y]): Point => [x, y + oy]),
			wt,
		);
	/* the clasp is drawn larger than the lines that run into it */
	const hand = (points: Point[], wt = 1.3): void => put(points, wt, ([x, y]) => [x * 1.45, y * 1.45]);
	const out = (x: number): number => Math.sign(x) * (0.58 + (Math.abs(x) - 0.36) * 0.85);
	const wire = (points: Point[]): void => put(points, 0.9, ([x, y]) => [out(x), y * 1.35]);
	const dot = (x: number, y: number): void => arc(strokes, out(x), y * 1.35 + oy, 0.04, 0.04, 0, Math.PI * 2, 10, 1.3);
	const bend = (p0: Point, p1: Point, p2: Point, n = 8): Point[] =>
		Array.from({ length: n + 1 }, (_, i): Point => {
			const t = i / n;
			return [
				(1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
				(1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
			];
		});
	const round = (cx: number, cy: number, r: number, from: number, to: number, n = 6): Point[] =>
		Array.from({ length: n + 1 }, (_, i): Point => {
			const a = from + ((to - from) * i) / n;
			return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
		});
	/* the sun on its horizon, well above the clasp */
	const hy = -0.3;
	stroke(strokes, -1.55, hy, -0.46, hy, 0.8);
	stroke(strokes, 0.46, hy, 1.55, hy, 0.8);
	arc(strokes, 0, hy, 0.33, 0.33, Math.PI, Math.PI * 2, 18, 1.1);
	for (let i = 0; i <= 6; i++) {
		const a = Math.PI + (Math.PI * (i + 0.5)) / 7;
		const far = 0.58 + (i % 2 ? 0 : 0.08);
		stroke(strokes, Math.cos(a) * 0.44, hy + Math.sin(a) * 0.44, Math.cos(a) * far, hy + Math.sin(a) * far, 0.7);
	}
	/* the person's hand, from the left: the thumb hooked over the top, three knuckles below */
	hand([
		[-0.36, -0.22],
		[-0.12, -0.22],
		...bend([-0.12, -0.22], [-0.04, -0.2], [0.04, -0.1]).slice(1),
		...round(0, -0.06, 0.057, -Math.PI / 4, Math.PI * 0.75).slice(1),
		...bend([-0.04, -0.02], [-0.08, -0.06], [-0.1, -0.08]).slice(1),
		[-0.3, 0.12],
	]);
	for (let i = 0; i < 3; i++) hand(round(-0.275 + i * 0.062, 0.145 + i * 0.062, 0.044, Math.PI * 1.25, Math.PI * 0.25));
	/* the machine's hand, from the right: four fingers laid over the person's */
	const u = Math.SQRT1_2;
	for (let i = 0; i < 4; i++) {
		const cx = 0.25 - i * 0.085;
		const cy = 0.02 + i * 0.085;
		const a = 0.12;
		const b = 0.034;
		hand([
			[cx - a * u + b * u, cy - a * u - b * u],
			[cx + a * u + b * u, cy + a * u - b * u],
			[cx + a * u - b * u, cy + a * u + b * u],
			[cx - a * u - b * u, cy - a * u + b * u],
			[cx - a * u + b * u, cy - a * u - b * u],
		]);
	}
	hand([
		[0.06, -0.22],
		[0.36, -0.22],
	]);
	/* what each side brings: flowing lines from the person, circuit traces from the machine */
	const flow = (x0: number, y0: number, x1: number, y1: number): void => {
		wire(
			Array.from({ length: 15 }, (_, i): Point => {
				const t = i / 14;
				const e = t * t * (3 - 2 * t);
				return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * e + Math.sin(t * Math.PI * 2) * 0.03];
			}),
		);
		dot(x1 - 0.045, y1);
	};
	flow(-0.4, -0.22, -1.46, -0.16);
	flow(-0.42, -0.08, -1.12, -0.03);
	flow(-0.44, 0.06, -1.4, 0.12);
	flow(-0.42, 0.2, -1.05, 0.3);
	const trace = (points: Point[]): void => {
		wire(points);
		const end = points[points.length - 1];
		dot(end[0] + 0.045, end[1]);
	};
	trace([
		[0.4, -0.22],
		[0.78, -0.22],
		[0.88, -0.12],
		[1.42, -0.12],
	]);
	trace([
		[0.5, -0.22],
		[0.6, -0.32],
		[1.0, -0.32],
	]);
	trace([
		[0.5, 0],
		[1.14, 0],
	]);
	trace([
		[0.5, 0.12],
		[0.98, 0.12],
		[1.08, 0.22],
		[1.4, 0.22],
	]);
	trace([
		[0.36, 0.26],
		[0.72, 0.26],
		[0.8, 0.34],
		[1.0, 0.34],
	]);
	return strokes;
}
