import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as MapPin, i as RotateCcw, n as Volume2, o as CalendarPlus, t as VolumeX } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CBanCd82.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MAPS = "https://www.google.com/maps/search/?api=1&query=295-B%20Block%20Multan%20Road%20Sabzazar%20Shadiwal%20Lahore";
var CALENDAR = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Walima%20of%20Muhammad%20Meer%20Hamza%20%26%20Mrs.%20Hamza&dates=20270117T073000Z/20270117T113000Z&location=295-B%20Block%2C%20Multan%20Road%2C%20Sabzazar%20Shadiwal%2C%20Lahore&details=We%20request%20the%20honour%20of%20your%20presence%20at%20the%20Walima.";
var COLORS = [
	"#8eafc9",
	"#d7a8b6",
	"#c4a15a",
	"#6f93b5",
	"#f4d5de"
];
var FOLDS = 12;
function Petals({ active }) {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!active) return;
		const canvas = ref.current;
		if (!canvas) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		let width = 0;
		let height = 0;
		let petals = [];
		let frame = 0;
		const resize = () => {
			width = window.innerWidth;
			height = window.innerHeight;
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.floor(width * dpr);
			canvas.height = Math.floor(height * dpr);
			canvas.style.width = `${width}px`;
			canvas.style.height = `${height}px`;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		};
		const seed = () => {
			const count = Math.min(70, Math.floor(width / 14));
			petals = Array.from({ length: count }, () => ({
				x: Math.random() * width,
				y: Math.random() * height,
				r: 5 + Math.random() * 8,
				speed: .45 + Math.random() * 1.1,
				drift: .4 + Math.random() * 1.2,
				spin: (Math.random() - .5) * .04,
				angle: Math.random() * Math.PI * 2,
				color: COLORS[Math.floor(Math.random() * COLORS.length)] ?? COLORS[0]
			}));
		};
		resize();
		seed();
		const drawPetal = (p) => {
			ctx.save();
			ctx.translate(p.x, p.y);
			ctx.rotate(p.angle);
			ctx.fillStyle = p.color;
			ctx.globalAlpha = .72;
			ctx.beginPath();
			ctx.ellipse(0, 0, p.r, p.r * .55, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
		};
		const tick = () => {
			ctx.clearRect(0, 0, width, height);
			for (const p of petals) {
				p.y += p.speed;
				p.x += Math.sin(p.angle) * .35;
				p.angle += p.spin;
				if (p.y > height + 20) {
					p.y = -20;
					p.x = Math.random() * width;
				}
				if (p.x > width + 20) p.x = -10;
				if (p.x < -20) p.x = width + 10;
				drawPetal(p);
			}
			frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		window.addEventListener("resize", resize);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("resize", resize);
		};
	}, [active]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref,
		className: "petals",
		"aria-hidden": "true"
	});
}
function Curtain({ side, open }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `curtain curtain-${side} ${open ? "is-open" : ""}`,
		"aria-hidden": "true",
		children: Array.from({ length: FOLDS }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "fold" }, index))
	});
}
function Invitation() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [muted, setMuted] = (0, import_react.useState)(false);
	const audioRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const audio = audioRef.current;
		if (!audio) return;
		audio.volume = .55;
		if (open && !muted) audio.play().catch(() => {});
		else {
			audio.pause();
			if (!open) audio.currentTime = 0;
		}
	}, [open, muted]);
	const openInvitation = () => {
		setOpen(true);
		const audio = audioRef.current;
		if (audio && !muted) {
			audio.volume = .55;
			audio.play().catch(() => {});
		}
	};
	const toggleMute = () => {
		const audio = audioRef.current;
		setMuted((value) => {
			const next = !value;
			if (audio) {
				if (next) audio.pause();
				else audio.play().catch(() => {});
			}
			return next;
		});
	};
	const replay = () => {
		setOpen(false);
		setCopied(false);
	};
	const copyAddress = async () => {
		const text = "295-B Block, Multan Road, Sabzazar, Shadiwal, Lahore";
		try {
			await navigator.clipboard.writeText(text);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1800);
		} catch {
			setCopied(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: `stage relative min-h-screen ${open ? "is-open" : "h-dvh overflow-hidden"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
				ref: audioRef,
				src: "/music/theme.wav",
				loop: true,
				preload: "auto"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Petals, { active: open }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rod",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Curtain, {
				side: "left",
				open
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Curtain, {
				side: "right",
				open
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: toggleMute,
				"aria-pressed": muted,
				"aria-label": muted ? "Play music" : "Mute music",
				className: "fixed right-4 bottom-4 z-50 flex min-h-12 min-w-12 items-center justify-center rounded-full bg-navy text-cream shadow-lg",
				children: muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, {
					size: 20,
					"aria-hidden": "true"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {
					size: 20,
					"aria-hidden": "true"
				})
			}),
			!open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center text-cream",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm tracking-widest text-gold-soft uppercase",
						children: "Walima"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "script mt-3 text-7xl text-cream sm:text-8xl",
						children: "Hamza"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "script mt-1 text-4xl text-gold-soft",
						children: "& Mrs. Hamza"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-xs text-lg text-paper",
						children: "Sunday, 17 January 2027 · Lahore"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: openInvitation,
						className: "mt-10 min-h-12 rounded-full bg-gold px-8 text-lg font-medium tracking-wide text-navy-deep shadow-lg",
						children: "Open the curtains"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base text-gold-soft",
						children: "Soft music begins as the curtains open"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "relative z-10 mx-auto w-full max-w-lg px-4 pt-10 pb-20",
				inert: !open ? true : void 0,
				"aria-hidden": !open,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card-sheet px-8 py-16 sm:px-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "card-frame" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							className: "corner corner-tl",
							src: "/florals/tl.jpg",
							alt: ""
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							className: "corner corner-tr",
							src: "/florals/tr.jpg",
							alt: ""
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							className: "corner corner-bl",
							src: "/florals/bl.jpg",
							alt: ""
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							className: "corner corner-br",
							src: "/florals/br.jpg",
							alt: ""
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 flex flex-col items-center text-center text-ink",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "arabic reveal delay-1 text-4xl text-ink sm:text-5xl",
									children: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "reveal delay-2 mt-3 max-w-xs text-lg leading-snug text-ink-soft italic",
									children: "In the Name of Allah, the Most Beneficent, the Most Merciful."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "script reveal delay-3 mt-8 text-6xl text-petal sm:text-7xl",
									children: "Save The Date"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "reveal delay-4 mt-3 text-xl text-ink-soft",
									children: "we request the honour of your presence at the"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "reveal delay-5 mt-4 text-xl tracking-widest text-ink uppercase",
									children: "Walima of"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "script reveal delay-6 mt-4 text-6xl text-ink sm:text-7xl",
									children: "Muhammad Meer"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "script reveal delay-7 text-6xl text-ink sm:text-7xl",
									children: "Hamza"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "script reveal delay-8 my-1 text-5xl text-ink",
									children: "&"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "script reveal delay-9 text-6xl text-ink sm:text-7xl",
									children: "Mrs. Hamza"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "reveal delay-10 mt-10 w-full",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl tracking-widest text-ink-soft",
											children: "January"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-3 grid w-full grid-cols-[1fr_auto_1fr] items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "border-ink/30 border-y py-1 text-lg",
													children: "Sunday"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-5xl leading-none font-semibold sm:text-6xl",
													children: "17"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "border-ink/30 border-y py-1 text-lg",
													children: "12:30 PM"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-2xl tracking-widest",
											children: "2027"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("address", {
									className: "reveal delay-11 mt-8 text-xl leading-relaxed text-ink not-italic",
									children: [
										"295-B Block, Multan Road, Sabzazar",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"Shadiwal, Lahore"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "reveal delay-11 mt-10 flex w-full flex-col gap-3 sm:flex-row sm:justify-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: CALENDAR,
										target: "_blank",
										rel: "noreferrer",
										className: "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy px-5 text-lg text-cream",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarPlus, {
											size: 18,
											"aria-hidden": "true"
										}), "Add to calendar"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: MAPS,
										target: "_blank",
										rel: "noreferrer",
										className: "border-ink/25 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border bg-cream/70 px-5 text-lg text-ink",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
											size: 18,
											"aria-hidden": "true"
										}), "Directions"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: copyAddress,
									className: "reveal delay-11 mt-3 text-base text-ink-soft underline-offset-4 hover:underline",
									children: copied ? "Address copied" : "Copy the address"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: replay,
									className: "mt-8 inline-flex min-h-11 items-center gap-2 text-base tracking-wide text-ink-soft",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
										size: 16,
										"aria-hidden": "true"
									}), "Close the curtains"]
								})
							]
						})
					]
				})
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Invitation, {});
}
//#endregion
export { Home as component };
