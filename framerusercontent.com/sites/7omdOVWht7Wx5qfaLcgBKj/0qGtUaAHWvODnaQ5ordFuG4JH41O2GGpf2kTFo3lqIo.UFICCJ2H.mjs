import {
    a as Ae
} from "./chunk-AXKMBMHW.mjs";
import {
    a as qt,
    b as Ut,
    c as Xt
} from "./chunk-BWBQSQOZ.mjs";
import {
    $ as _t,
    A as Ct,
    B as Kt,
    C as At,
    D as Gt,
    L as ne,
    N as he,
    P as x,
    S as Ke,
    T as $,
    U as oe,
    V as we,
    W as Ie,
    X as Ne,
    Z as ie,
    _ as jt,
    b as Ce,
    c as s,
    ca as ee,
    d as it,
    ea as d,
    f as st,
    g as re,
    ha as te,
    i as lt,
    j as be,
    k as _,
    l as ae,
    la as Ht,
    m as Wt,
    n as G,
    na as ve,
    o as mt,
    p as C,
    pa as T,
    q as ye,
    qa as O,
    s as e,
    sa as Pe,
    t as m,
    ta as o,
    u as ct,
    ua as se,
    v as J,
    va as Te,
    w as F,
    wa as Qt,
    x as q,
    y as Ot,
    z as zt
} from "./chunk-RVV5RXVY.mjs";
import "./chunk-OMIJPBIF.mjs";
import "./chunk-JR5VT52U.mjs";
import {
    c as u
} from "./chunk-RIUMFBNJ.mjs";
var Ee = t => t;
var Ge = {
    ms: t => 1e3 * t,
    s: t => t / 1e3
};

function ft(t, r) {
    return r ? t * (1e3 / r) : 0
}
var Zt = (t, r, n) => (((1 - 3 * n + 3 * r) * t + (3 * n - 6 * r)) * t + 3 * r) * t,
    Rr = 1e-7,
    Fr = 12;

function Yr(t, r, n, a, i) {
    let c, f, v = 0;
    do f = r + (n - r) / 2, c = Zt(f, a, i) - t, c > 0 ? n = f : r = f; while (Math.abs(c) > Rr && ++v < Fr);
    return f
}

function Re(t, r, n, a) {
    if (t === r && n === a) return Ee;
    let i = c => Yr(c, 0, 1, t, n);
    return c => c === 0 || c === 1 ? c : Zt(i(c), r, a)
}
var ro = {
    ease: Re(.25, .1, .25, 1),
    "ease-in": Re(.42, 0, 1, 1),
    "ease-in-out": Re(.42, 0, .58, 1),
    "ease-out": Re(0, 0, .58, 1)
};

function Dt(t, r) {
    var n = {};
    for (var a in t) Object.prototype.hasOwnProperty.call(t, a) && r.indexOf(a) < 0 && (n[a] = t[a]);
    if (t != null && typeof Object.getOwnPropertySymbols == "function") {
        var i = 0;
        for (a = Object.getOwnPropertySymbols(t); i < a.length; i++) r.indexOf(a[i]) < 0 && Object.prototype.propertyIsEnumerable.call(t, a[i]) && (n[a[i]] = t[a[i]])
    }
    return n
}
var Ve = {};
Object.defineProperty(Ve, "__esModule", {
    value: !0
});
Ve.warning = function () {};
Ve.invariant = function () {};
var so = Ve.__esModule,
    lo = Ve.warning,
    Cr = Ve.invariant;
var Kr = 5;

function je(t, r, n) {
    let a = Math.max(r - Kr, 0);
    return ft(n - t(a), r - a)
}
var Se = {
        stiffness: 100,
        damping: 10,
        mass: 1
    },
    Ar = (t = Se.stiffness, r = Se.damping, n = Se.mass) => r / (2 * Math.sqrt(t * n));

function Gr(t, r, n) {
    return t < r && n >= r || t > r && n <= r
}
var dt = ({
        stiffness: t = Se.stiffness,
        damping: r = Se.damping,
        mass: n = Se.mass,
        from: a = 0,
        to: i = 1,
        velocity: c = 0,
        restSpeed: f = 2,
        restDistance: v = .5
    } = {}) => {
        c = c ? Ge.s(c) : 0;
        let b = {
                done: !1,
                hasReachedTarget: !1,
                current: a,
                target: i
            },
            l = i - a,
            p = Math.sqrt(t / n) / 1e3,
            h = Ar(t, r, n),
            M;
        if (h < 1) {
            let y = p * Math.sqrt(1 - h * h);
            M = k => i - Math.exp(-h * p * k) * ((h * p * l - c) / y * Math.sin(y * k) + l * Math.cos(y * k))
        } else M = y => i - Math.exp(-p * y) * (l + (p * l - c) * y);
        return y => {
            b.current = M(y);
            let k = y === 0 ? c : je(M, y, b.current),
                K = Math.abs(k) <= f,
                Y = Math.abs(i - b.current) <= v;
            return b.done = K && Y, b.hasReachedTarget = Gr(a, i, b.current), b
        }
    },
    Jt = ({
        from: t = 0,
        velocity: r = 0,
        power: n = .8,
        decay: a = .325,
        bounceDamping: i,
        bounceStiffness: c,
        changeTarget: f,
        min: v,
        max: b,
        restDistance: l = .5,
        restSpeed: p
    }) => {
        a = Ge.ms(a);
        let h = {
                hasReachedTarget: !1,
                done: !1,
                current: t,
                target: t
            },
            M = g => v !== void 0 && g < v || b !== void 0 && g > b,
            y = g => v === void 0 ? b : b === void 0 || Math.abs(v - g) < Math.abs(b - g) ? v : b,
            k = n * r,
            K = t + k,
            Y = f === void 0 ? K : f(K);
        h.target = Y, Y !== K && (k = Y - t);
        let L = g => -k * Math.exp(-g / a),
            N = g => Y + L(g),
            B = g => {
                let W = L(g),
                    H = N(g);
                h.done = Math.abs(W) <= l, h.current = h.done ? Y : H
            },
            w, P, z = g => {
                M(h.current) && (w = g, P = dt({
                    from: h.current,
                    to: y(h.current),
                    velocity: je(N, g, h.current),
                    damping: i,
                    stiffness: c,
                    restDistance: l,
                    restSpeed: p
                }))
            };
        return z(0), g => {
            let W = !1;
            return !P && w === void 0 && (W = !0, B(g), z(g)), w !== void 0 && g > w ? (h.hasReachedTarget = !0, P(g - w)) : (h.hasReachedTarget = !1, !W && B(g), h)
        }
    },
    pt = 10,
    jr = 1e4;

function $t(t) {
    let r, n = pt,
        a = t(0),
        i = [a.current];
    for (; !a.done && n < jr;) a = t(n), i.push(a.done ? a.target : a.current), r === void 0 && a.hasReachedTarget && (r = n), n += pt;
    let c = n - pt;
    return i.length === 1 && i.push(a.current), {
        keyframes: i,
        duration: c / 1e3,
        overshootDuration: (r ?? c) / 1e3
    }
}
var _r = ["", "X", "Y", "Z"],
    Hr = ["translate", "scale", "rotate", "skew"];
var er = {
        syntax: "<angle>",
        initialValue: "0deg",
        toDefaultUnit: t => t + "deg"
    },
    Qr = {
        translate: {
            syntax: "<length-percentage>",
            initialValue: "0px",
            toDefaultUnit: t => t + "px"
        },
        rotate: er,
        scale: {
            syntax: "<number>",
            initialValue: 1,
            toDefaultUnit: Ee
        },
        skew: er
    },
    qr = new Map,
    Ur = t => `--motion-${t}`,
    or = ["x", "y", "z"];
Hr.forEach(t => {
    _r.forEach(r => {
        or.push(t + r), qr.set(Ur(t + r), Qr[t])
    })
});
var Bo = new Set(or);
var tr = t => document.createElement("div").animate(t, {
        duration: .001
    }),
    rr = {
        cssRegisterProperty: () => typeof CSS < "u" && Object.hasOwnProperty.call(CSS, "registerProperty"),
        waapi: () => Object.hasOwnProperty.call(Element.prototype, "animate"),
        partialKeyframes: () => {
            try {
                tr({
                    opacity: [1]
                })
            } catch {
                return !1
            }
            return !0
        },
        finished: () => !!tr({
            opacity: [0, 1]
        }).finished
    },
    ht = {},
    Xr = {};
for (let t in rr) Xr[t] = () => (ht[t] === void 0 && (ht[t] = rr[t]()), ht[t]);

function ir(t, r) {
    var n;
    return typeof t == "string" ? r ? ((n = r[t]) !== null && n !== void 0 || (r[t] = document.querySelectorAll(t)), t = r[t]) : t = document.querySelectorAll(t) : t instanceof Element && (t = [t]), Array.from(t || [])
}

function sr(t) {
    let r = new WeakMap;
    return (n = {}) => {
        let a = new Map,
            i = (f = 0, v = 100, b = 0, l = !1) => {
                let p = `${f}-${v}-${b}-${l}`;
                return a.has(p) || a.set(p, t(Object.assign({
                    from: f,
                    to: v,
                    velocity: b,
                    restSpeed: l ?.05 : 2,
                    restDistance: l ?.01 : .5
                }, n))), a.get(p)
            },
            c = f => (r.has(f) || r.set(f, $t(f)), r.get(f));
        return {
            createAnimation: (f, v, b, l, p) => {
                var h, M;
                let y, k = f.length;
                if (b && k <= 2 && f.every(Zr)) {
                    let Y = f[k - 1],
                        L = k === 1 ? null : f[0],
                        N = 0,
                        B = 0,
                        w = p ?.generator;
                    if (w) {
                        let {
                            animation: g,
                            generatorStartTime: W
                        } = p, H = g ?.startTime || W || 0, A = g ?.currentTime || performance.now() - H, Z = w(A).current;
                        B = (h = L) !== null && h !== void 0 ? h : Z, (k === 1 || k === 2 && f[0] === null) && (N = je(me => w(me).current, A, Z))
                    } else B = (M = L) !== null && M !== void 0 ? M : parseFloat(v());
                    let P = i(B, Y, N, l ?.includes("scale")),
                        z = c(P);
                    y = Object.assign(Object.assign({}, z), {
                        easing: "linear"
                    }), p && (p.generator = P, p.generatorStartTime = performance.now())
                } else y = {
                    easing: "ease",
                    duration: c(i(0, 100)).overshootDuration
                };
                return y
            }
        }
    }
}
var Zr = t => typeof t != "string",
    Wo = sr(dt),
    Oo = sr(Jt),
    Dr = {
        any: 0,
        all: 1
    };

function Jr(t, r, {
    root: n,
    margin: a,
    amount: i = "any"
} = {}) {
    if (typeof IntersectionObserver > "u") return () => {};
    let c = ir(t),
        f = new WeakMap,
        v = l => {
            l.forEach(p => {
                let h = f.get(p.target);
                if (p.isIntersecting !== !!h)
                    if (p.isIntersecting) {
                        let M = r(p);
                        typeof M == "function" ? f.set(p.target, M) : b.unobserve(p.target)
                    } else h && (h(p), f.delete(p.target))
            })
        },
        b = new IntersectionObserver(v, {
            root: n,
            rootMargin: a,
            threshold: typeof i == "number" ? i : Dr[i]
        });
    return c.forEach(l => b.observe(l)), () => b.disconnect()
}
var _e = new WeakMap,
    le;

function $r(t, r) {
    if (r) {
        let {
            inlineSize: n,
            blockSize: a
        } = r[0];
        return {
            width: n,
            height: a
        }
    }
    return t instanceof SVGElement && "getBBox" in t ? t.getBBox() : {
        width: t.offsetWidth,
        height: t.offsetHeight
    }
}

function ea({
    target: t,
    contentRect: r,
    borderBoxSize: n
}) {
    var a;
    (a = _e.get(t)) === null || a === void 0 || a.forEach(i => {
        i({
            target: t,
            contentSize: r,
            get size() {
                return $r(t, n)
            }
        })
    })
}

function ta(t) {
    t.forEach(ea)
}

function ra() {
    typeof ResizeObserver < "u" && (le = new ResizeObserver(ta))
}

function aa(t, r) {
    le || ra();
    let n = ir(t);
    return n.forEach(a => {
        let i = _e.get(a);
        i || (i = new Set, _e.set(a, i)), i.add(r), le ?.observe(a)
    }), () => {
        n.forEach(a => {
            let i = _e.get(a);
            i ?.delete(r), i ?.size || le ?.unobserve(a)
        })
    }
}
var He = new Set,
    Fe;

function na() {
    Fe = () => {
        let t = {
                width: u.innerWidth,
                height: u.innerHeight
            },
            r = {
                target: u,
                size: t,
                contentSize: t
            };
        He.forEach(n => n(r))
    }, u.addEventListener("resize", Fe)
}

function oa(t) {
    return He.add(t), Fe || na(), () => {
        He.delete(t), !He.size && Fe && (Fe = void 0)
    }
}

function lr(t, r) {
    return typeof t == "function" ? oa(t) : aa(t, r)
}

function ut(t, r, n) {
    t.dispatchEvent(new CustomEvent(r, {
        detail: {
            originalEvent: n
        }
    }))
}

function ar(t, r, n) {
    t.dispatchEvent(new CustomEvent(r, {
        detail: {
            originalEntry: n
        }
    }))
}
var ia = {
        isActive: t => !!t.inView,
        subscribe: (t, {
            enable: r,
            disable: n
        }, {
            inViewOptions: a = {}
        }) => {
            let {
                once: i
            } = a, c = Dt(a, ["once"]);
            return Jr(t, f => {
                if (r(), ar(t, "viewenter", f), !i) return v => {
                    n(), ar(t, "viewleave", v)
                }
            }, c)
        }
    },
    nr = (t, r, n) => a => {
        (!a.pointerType || a.pointerType === "mouse") && (n(), ut(t, r, a))
    },
    sa = {
        isActive: t => !!t.hover,
        subscribe: (t, {
            enable: r,
            disable: n
        }) => {
            let a = nr(t, "hoverstart", r),
                i = nr(t, "hoverend", n);
            return t.addEventListener("pointerenter", a), t.addEventListener("pointerleave", i), () => {
                t.removeEventListener("pointerenter", a), t.removeEventListener("pointerleave", i)
            }
        }
    },
    la = {
        isActive: t => !!t.press,
        subscribe: (t, {
            enable: r,
            disable: n
        }) => {
            let a = c => {
                    n(), ut(t, "pressend", c), u.removeEventListener("pointerup", a)
                },
                i = c => {
                    r(), ut(t, "pressstart", c), u.addEventListener("pointerup", a)
                };
            return t.addEventListener("pointerdown", i), () => {
                t.removeEventListener("pointerdown", i), u.removeEventListener("pointerup", a)
            }
        }
    },
    ma = {
        inView: ia,
        hover: sa,
        press: la
    },
    zo = ["initial", "animate", ...Object.keys(ma), "exit"];
var ca = 100,
    fa = {
        left: t => `translateX(-${t}px)`,
        right: t => `translateX(${t}px)`,
        top: t => `translateY(-${t}px)`,
        bottom: t => `translateY(${t}px)`
    },
    gt = typeof Animation < "u" && typeof Animation.prototype.updatePlaybackRate == "function";

function Me(t) {
    let {
        slots: r,
        gap: n,
        padding: a,
        paddingPerSide: i,
        paddingTop: c,
        paddingRight: f,
        paddingBottom: v,
        paddingLeft: b,
        speed: l,
        hoverFactor: p,
        direction: h,
        alignment: M,
        sizingOptions: y,
        fadeOptions: k,
        style: K
    } = t, {
        fadeContent: Y,
        overflow: L,
        fadeWidth: N,
        fadeInset: B,
        fadeAlpha: w
    } = k, {
        widthType: P,
        heightType: z
    } = y, g = i ? `${c}px ${f}px ${v}px ${b}px` : `${a}px`, W = he.current() === he.canvas, H = r.filter(Boolean), A = Ce.count(H), Z = A > 0;
    h === !0 && (h = "left");
    let me = h === "left" || h === "right",
        It = Ot(0),
        Oe = fa[h],
        Sr = zt(It, Oe),
        ge = C(null),
        U = G(() => [st(), st()], []),
        [ce, Mr] = ye({
            parent: null,
            children: null
        }),
        Nt = [],
        $e = [],
        Le = 0,
        et = 0;
    W && (Le = A ? Math.floor(10 / A) : 0, et = 1), !W && Z && ce.parent && (Le = Math.round(ce.parent / ce.children * 2) + 1, Le = Math.min(Le, ca), et = 1);
    let Et = lt(() => {
            if (Z && ge.current) {
                let E = me ? ge.current.offsetWidth : ge.current.offsetHeight,
                    R = U[0].current ? me ? U[0].current.offsetLeft : U[0].current.offsetTop : 0,
                    j = (U[1].current ? me ? U[1].current.offsetLeft + U[1].current.offsetWidth : U[1].current.offsetTop + U[1].current.offsetHeight : 0) - R + n;
                Mr({
                    parent: E,
                    children: j
                })
            }
        }, []),
        Rt = W ? {
            contentVisibility: "auto"
        } : {};
    if (Z) {
        if (!W) {
            let E = C(!0);
            _(() => (ct.read(Et), lr(ge.current, ({
                contentSize: R
            }) => {
                !E.current && (R.width || R.height) && ct.read(Et), E.current = !1
            })), [])
        }
        Nt = Ce.map(H, (E, R) => {
            var D, j, fe, pe;
            let de;
            R === 0 && (de = U[0]), R === H.length - 1 && (de = U[1]);
            let xe = {
                width: P ? (D = E.props) === null || D === void 0 ? void 0 : D.width : "100%",
                height: z ? (j = E.props) === null || j === void 0 ? void 0 : j.height : "100%"
            };
            return e(q, {
                inherit: "id",
                children: e("li", {
                    ref: de,
                    style: xe,
                    children: it(E, {
                        style: {
                            ...(fe = E.props) === null || fe === void 0 ? void 0 : fe.style,
                            ...xe,
                            flexShrink: 0,
                            ...Rt
                        },
                        layoutId: E.props.layoutId ? E.props.layoutId + "-original-" + R : void 0
                    }, (pe = E.props) === null || pe === void 0 ? void 0 : pe.children)
                })
            })
        })
    }
    if (!W)
        for (let E = 0; E < Le; E++) $e = [...$e, ...Ce.map(H, (R, D) => {
            var j, fe, pe, de, xe, ot;
            let Er = {
                width: P ? (j = R.props) === null || j === void 0 ? void 0 : j.width : "100%",
                height: z ? (fe = R.props) === null || fe === void 0 ? void 0 : fe.height : "100%",
                willChange: "transform"
            };
            return e(q, {
                inherit: "id",
                children: e("li", {
                    style: Er,
                    "aria-hidden": !0,
                    children: it(R, {
                        key: E + " " + D,
                        style: {
                            ...(pe = R.props) === null || pe === void 0 ? void 0 : pe.style,
                            width: P ? (de = R.props) === null || de === void 0 ? void 0 : de.width : "100%",
                            height: z ? (xe = R.props) === null || xe === void 0 ? void 0 : xe.height : "100%",
                            flexShrink: 0,
                            ...Rt
                        },
                        layoutId: R.props.layoutId ? R.props.layoutId + "-dupe-" + E : void 0
                    }, (ot = R.props) === null || ot === void 0 ? void 0 : ot.children)
                }, E + "li" + D)
            }, E + "lg" + D)
        })];
    let X = ce.children + ce.children * Math.round(ce.parent / ce.children),
        tt = C(null),
        rt = C(null),
        ze = C(0),
        at = C(!1),
        Ft = Kt(),
        Yt = C(null),
        Q = C(null);
    if (!W) {
        let E = Gt(ge);
        gt ? (_(() => {
            if (!(Ft || !X || !l)) return Q.current = Yt.current.animate({
                transform: [Oe(0), Oe(X)]
            }, {
                duration: Math.abs(X) / l * 1e3,
                iterations: 1 / 0,
                easing: "linear"
            }), () => Q.current.cancel()
        }, [p, X, l]), _(() => {
            Q.current && (E && Q.current.playState === "paused" ? Q.current.play() : !E && Q.current.playState === "running" && Q.current.pause())
        }, [E])) : Ct(R => {
            if (!X || Ft || gt) return;
            tt.current === null && (tt.current = R), R = R - tt.current;
            let j = (rt.current === null ? 0 : R - rt.current) * (l / 1e3);
            at.current && (j *= p), ze.current += j, ze.current = At(0, X, ze.current), rt.current = R, E && It.set(ze.current)
        })
    }
    let kr = me ? "to right" : "to bottom",
        Bt = N / 2,
        Lr = 100 - N / 2,
        Ir = ga(B, 0, Bt),
        Nr = 100 - B,
        nt = `linear-gradient(${kr}, rgba(0, 0, 0, ${w}) ${Ir}%, rgba(0, 0, 0, 1) ${Bt}%, rgba(0, 0, 0, 1) ${Lr}%, rgba(0, 0, 0, ${w}) ${Nr}%)`;
    return Z ? e("section", {
        style: {
            ...mr,
            opacity: et,
            WebkitMaskImage: Y ? nt : void 0,
            MozMaskImage: Y ? nt : void 0,
            maskImage: Y ? nt : void 0,
            overflow: L ? "visible" : "hidden",
            padding: g
        },
        ref: ge,
        children: m(F.ul, {
            ref: Yt,
            style: {
                ...mr,
                gap: n,
                top: h === "bottom" && cr(X) ? -X : void 0,
                left: h === "right" && cr(X) ? -X : void 0,
                placeItems: M,
                position: "relative",
                flexDirection: me ? "row" : "column",
                ...K,
                willChange: W ? "auto" : "transform",
                transform: gt ? Oe(0) : Sr
            },
            onMouseEnter: () => {
                at.current = !0, Q.current && (Q.current.playbackRate = p)
            },
            onMouseLeave: () => {
                at.current = !1, Q.current && (Q.current.playbackRate = 1)
            },
            children: [Nt, $e]
        })
    }) : m("section", {
        style: pa,
        children: [e("div", {
            style: da,
            children: "\u2728"
        }), e("p", {
            style: ha,
            children: "Connect to Content"
        }), e("p", {
            style: ua,
            children: "Add layers or components to infinitely loop on your page."
        })]
    })
}
Me.defaultProps = {
    gap: 10,
    padding: 10,
    sizingOptions: {
        widthType: !0,
        heightType: !0
    },
    fadeOptions: {
        fadeContent: !0,
        overflow: !1,
        fadeWidth: 25,
        fadeAlpha: 0,
        fadeInset: 0
    },
    direction: !0
};
Ke(Me, {
    slots: {
        type: x.Array,
        title: "Children",
        control: {
            type: x.ComponentInstance
        }
    },
    speed: {
        type: x.Number,
        title: "Speed",
        min: 0,
        max: 1e3,
        defaultValue: 100,
        unit: "%",
        displayStepper: !0,
        step: 5
    },
    direction: {
        type: x.Enum,
        title: "Direction",
        options: ["left", "right", "top", "bottom"],
        optionIcons: ["direction-left", "direction-right", "direction-up", "direction-down"],
        optionTitles: ["Left", "Right", "Top", "Bottom"],
        defaultValue: "left",
        displaySegmentedControl: !0
    },
    alignment: {
        type: x.Enum,
        title: "Align",
        options: ["flex-start", "center", "flex-end"],
        optionIcons: {
            direction: {
                right: ["align-top", "align-middle", "align-bottom"],
                left: ["align-top", "align-middle", "align-bottom"],
                top: ["align-left", "align-center", "align-right"],
                bottom: ["align-left", "align-center", "align-right"]
            }
        },
        defaultValue: "center",
        displaySegmentedControl: !0
    },
    gap: {
        type: x.Number,
        title: "Gap"
    },
    padding: {
        title: "Padding",
        type: x.FusedNumber,
        toggleKey: "paddingPerSide",
        toggleTitles: ["Padding", "Padding per side"],
        valueKeys: ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"],
        valueLabels: ["T", "R", "B", "L"],
        min: 0
    },
    sizingOptions: {
        type: x.Object,
        title: "Sizing",
        controls: {
            widthType: {
                type: x.Boolean,
                title: "Width",
                enabledTitle: "Auto",
                disabledTitle: "Stretch",
                defaultValue: !0
            },
            heightType: {
                type: x.Boolean,
                title: "Height",
                enabledTitle: "Auto",
                disabledTitle: "Stretch",
                defaultValue: !0
            }
        }
    },
    fadeOptions: {
        type: x.Object,
        title: "Clipping",
        controls: {
            fadeContent: {
                type: x.Boolean,
                title: "Fade",
                defaultValue: !0
            },
            overflow: {
                type: x.Boolean,
                title: "Overflow",
                enabledTitle: "Show",
                disabledTitle: "Hide",
                defaultValue: !1,
                hidden(t) {
                    return t.fadeContent === !0
                }
            },
            fadeWidth: {
                type: x.Number,
                title: "Width",
                defaultValue: 25,
                min: 0,
                max: 100,
                unit: "%",
                hidden(t) {
                    return t.fadeContent === !1
                }
            },
            fadeInset: {
                type: x.Number,
                title: "Inset",
                defaultValue: 0,
                min: 0,
                max: 100,
                unit: "%",
                hidden(t) {
                    return t.fadeContent === !1
                }
            },
            fadeAlpha: {
                type: x.Number,
                title: "Opacity",
                defaultValue: 0,
                min: 0,
                max: 1,
                step: .05,
                hidden(t) {
                    return t.fadeContent === !1
                }
            }
        }
    },
    hoverFactor: {
        type: x.Number,
        title: "Hover",
        min: 0,
        max: 1,
        unit: "x",
        defaultValue: 1,
        step: .1,
        displayStepper: !0,
        description: "Slows down the speed while you are hovering."
    }
});
var mr = {
        display: "flex",
        width: "100%",
        height: "100%",
        maxWidth: "100%",
        maxHeight: "100%",
        placeItems: "center",
        margin: 0,
        padding: 0,
        listStyleType: "none",
        textIndent: "none"
    },
    pa = {
        display: "flex",
        width: "100%",
        height: "100%",
        placeContent: "center",
        placeItems: "center",
        flexDirection: "column",
        color: "#96F",
        background: "rgba(136, 85, 255, 0.1)",
        fontSize: 11,
        overflow: "hidden",
        padding: "20px 20px 30px 20px"
    },
    da = {
        fontSize: 32,
        marginBottom: 10
    },
    ha = {
        margin: 0,
        marginBottom: 10,
        fontWeight: 600,
        textAlign: "center"
    },
    ua = {
        margin: 0,
        opacity: .7,
        maxWidth: 150,
        lineHeight: 1.5,
        textAlign: "center"
    },
    ga = (t, r, n) => Math.min(Math.max(t, r), n),
    cr = t => typeof t == "number" && !isNaN(t);
var Qe = {
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    },
    xt = {
        ...Qe,
        borderRadius: 6,
        background: "rgba(136, 85, 255, 0.3)",
        color: "#85F",
        border: "1px dashed #85F",
        flexDirection: "column"
    },
    bt = {
        onClick: {
            type: x.EventHandler
        },
        onMouseEnter: {
            type: x.EventHandler
        },
        onMouseLeave: {
            type: x.EventHandler
        }
    },
    xa = {
        type: x.Number,
        title: "Font Size",
        min: 2,
        max: 200,
        step: 1,
        displayStepper: !0
    },
    ba = {
        font: {
            type: x.Boolean,
            title: "Font",
            defaultValue: !1,
            disabledTitle: "Default",
            enabledTitle: "Custom"
        },
        fontFamily: {
            type: x.String,
            title: "Family",
            placeholder: "Inter",
            hidden: ({
                font: t
            }) => !t
        },
        fontWeight: {
            type: x.Enum,
            title: "Weight",
            options: [100, 200, 300, 400, 500, 600, 700, 800, 900],
            optionTitles: ["Thin", "Extra-light", "Light", "Regular", "Medium", "Semi-bold", "Bold", "Extra-bold", "Black"],
            hidden: ({
                font: t
            }) => !t
        }
    };

function yt() {
    return G(() => he.current() === he.canvas, [])
}

function wt(t) {
    let {
        borderRadius: r,
        isMixedBorderRadius: n,
        topLeftRadius: a,
        topRightRadius: i,
        bottomRightRadius: c,
        bottomLeftRadius: f
    } = t;
    return G(() => n ? `${a}px ${i}px ${c}px ${f}px` : `${r}px`, [r, n, a, i, c, f])
}
var vt = {
    borderRadius: {
        title: "Radius",
        type: x.FusedNumber,
        toggleKey: "isMixedBorderRadius",
        toggleTitles: ["Radius", "Radius per corner"],
        valueKeys: ["topLeftRadius", "topRightRadius", "bottomRightRadius", "bottomLeftRadius"],
        valueLabels: ["TL", "TR", "BR", "BL"],
        min: 0
    }
};
var va = {
    padding: {
        type: x.FusedNumber,
        toggleKey: "paddingPerSide",
        toggleTitles: ["Padding", "Padding per side"],
        valueKeys: ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"],
        valueLabels: ["T", "R", "B", "L"],
        min: 0,
        title: "Padding"
    }
};
var Vt;
(function (t) {
    t.Normal = "Off", t.Auto = "On", t.Loop = "Loop"
})(Vt || (Vt = {}));
var St;
(function (t) {
    t.High = "High Quality", t.Medium = "Medium Quality", t.Low = "Low Quality", t.Off = "Off"
})(St || (St = {}));
var pr;
(function (t) {
    t.WebP = "webp", t.JPG = "jpg"
})(pr || (pr = {}));

function ke({
    url: t,
    play: r,
    shouldMute: n,
    thumbnail: a,
    isRed: i,
    onClick: c,
    onMouseEnter: f,
    onMouseLeave: v,
    onMouseDown: b,
    onMouseUp: l,
    title: p,
    ...h
}) {
    let M = yt(),
        y = r !== "Off",
        k = M || a !== "Off" && !y,
        [K, Y] = mt(() => !0, !1),
        [L, N] = mt(() => !0, !k),
        [B, w] = ye(!1),
        P = wt(h),
        z = P !== "0px 0px 0px 0px" && P !== "0px";
    if (t === "") return e(Ma, {});
    let g = Ta(t);
    if (g === void 0) return e(ka, {
        message: "Invalid Youtube URL."
    });
    let [W, H] = g, A = H.searchParams;
    A.set("iv_load_policy", "3"), A.set("rel", "0"), A.set("modestbranding", "1"), A.set("playsinline", "1"), L ? (y || k && L) && A.set("autoplay", "1") : A.set("autoplay", "0"), y && n && A.set("mute", "1"), r === "Loop" && (A.set("loop", "1"), A.set("playlist", W)), i || A.set("color", "white");
    let Z = {
        title: p || "Youtube Video",
        allow: "presentation; fullscreen; accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture",
        src: H.href,
        frameBorder: "0",
        onClick: c,
        onMouseEnter: f,
        onMouseLeave: v,
        onMouseDown: b,
        onMouseUp: l
    };
    return m("article", {
        onPointerEnter: () => w(!0),
        onPointerLeave: () => w(!1),
        onPointerOver: Y,
        onKeyDown: N,
        onClick: N,
        style: {
            ...Na,
            borderRadius: P,
            transform: z && (L || M) ? "translateZ(0.000001px)" : "unset",
            cursor: "pointer",
            overflow: "hidden"
        },
        role: "presentation",
        children: [K && e("link", {
            rel: "preconnect",
            href: "https://www.youtube.com"
        }), K && e("link", {
            rel: "preconnect",
            href: "https://www.google.com"
        }), e("div", {
            style: {
                ...Tt,
                background: k ? `center / cover url(${Va(W,a,Sa()?"webp":"jpg")}) no-repeat` : void 0
            }
        }), M ? null : e("iframe", {
            loading: L ? void 0 : "lazy",
            style: L ? Tt : {
                ...Tt,
                display: "none"
            },
            ...Z
        }), L ? null : e(La, {
            onClick: N,
            isHovered: B,
            isRed: i
        })]
    })
}
ke.displayName = "YouTube";
Ke(ke, {
    url: {
        type: x.String,
        title: "Video"
    },
    play: {
        type: x.Enum,
        title: "Autoplay",
        options: Object.values(Vt)
    },
    shouldMute: {
        title: "Mute",
        type: x.Boolean,
        enabledTitle: "Yes",
        disabledTitle: "No",
        hidden(t) {
            return t.play === "Off"
        }
    },
    thumbnail: {
        title: "Thumbnail",
        description: "Showing a thumbnail improves performance.",
        type: x.Enum,
        options: Object.values(St),
        hidden(t) {
            return t.play !== "Off"
        }
    },
    isRed: {
        title: "Color",
        type: x.Boolean,
        enabledTitle: "Red",
        disabledTitle: "White"
    },
    ...vt,
    ...bt
});
var Pa = {
    url: "https://youtu.be/smPos0mJvh8",
    play: "Off",
    shouldMute: !0,
    thumbnail: "Medium Quality",
    isRed: !0
};
ke.defaultProps = Pa;

function Ta(t) {
    let r;
    try {
        r = new URL(t)
    } catch {
        let n = Pt(t);
        return [t, n]
    }
    if (r.hostname === "youtube.com" || r.hostname === "www.youtube.com" || r.hostname === "youtube-nocookie.com" || r.hostname === "www.youtube-nocookie.com") {
        let n = r.pathname.slice(1).split("/");
        if (n[0] === "watch") {
            let a = r.searchParams.get("v"),
                i = Pt(a);
            return [a, i]
        }
        if (n[0] === "embed") return [n[1], r]
    }
    if (r.hostname === "youtu.be") {
        let n = r.pathname.slice(1),
            a = Pt(n);
        return [n, a]
    }
}

function Pt(t) {
    return new URL(`https://www.youtube.com/embed/${t}`)
}

function Va(t, r, n = "jpg") {
    let a = n === "webp",
        i = a ? "https://i.ytimg.com/vi_webp/" : "https://i.ytimg.com/vi/",
        c = a ? "webp" : "jpg";
    switch (r) {
        case "Low Quality":
            return `${i}${t}/hqdefault.${c}`;
        case "Medium Quality":
            return `${i}${t}/sddefault.${c}`;
        case "High Quality":
            return `${i}${t}/maxresdefault.${c}`;
        default:
            return `${i}${t}/0.${c}`
    }
}
var qe;

function Sa() {
    if (!u) return !0;
    if (qe !== void 0) return qe;
    let t = document.createElement("canvas");
    return t.getContext && t.getContext("2d") ? qe = t.toDataURL("image/webp").indexOf("data:image/webp") === 0 : qe = !1
}

function Ma() {
    return e("div", {
        style: {
            ...xt,
            overflow: "hidden"
        },
        children: e("div", {
            style: dr,
            children: "To embed a Youtube video, add the URL to the properties\xA0panel."
        })
    })
}

function ka({
    message: t
}) {
    return e("div", {
        className: "framerInternalUI-errorPlaceholder",
        style: {
            ...Qe,
            overflow: "hidden"
        },
        children: m("div", {
            style: dr,
            children: ["Error: ", t]
        })
    })
}

function La({
    onClick: t,
    isHovered: r,
    isRed: n
}) {
    return e("button", {
        onClick: t,
        "aria-label": "Play",
        style: Ia,
        children: m("svg", {
            height: "100%",
            version: "1.1",
            viewBox: "0 0 68 48",
            width: "100%",
            children: [e("path", {
                d: "M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z",
                fill: r ? n ? "#f00" : "#000" : "#212121",
                fillOpacity: r && n ? 1 : .8,
                style: {
                    transition: "fill .1s cubic-bezier(0.4, 0, 1, 1), fill-opacity .1s cubic-bezier(0.4, 0, 1, 1)"
                }
            }), e("path", {
                d: "M 45,24 27,14 27,34",
                fill: "#fff"
            })]
        })
    })
}
var Ia = {
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 68,
        height: 48,
        padding: 0,
        border: "none",
        background: "transparent",
        cursor: "pointer"
    },
    Na = {
        position: "relative",
        width: "100%",
        height: "100%"
    },
    dr = {
        textAlign: "center",
        minWidth: 140
    },
    Tt = {
        position: "absolute",
        top: 0,
        left: 0,
        height: "100%",
        width: "100%"
    };
var Ea = te(oe(O)),
    Ra = te(oe(F.div)),
    Fa = {
        Ygf4R2u4V: {
            hover: !0
        }
    },
    Ya = "framer-Vw4SK",
    Ba = {
        Ygf4R2u4V: "framer-v-oxi3x0"
    };

function hr(t, ...r) {
    let n = {};
    return r ?.forEach(a => a && Object.assign(n, t[a])), n
}
var Wa = {
        bounce: .2,
        delay: 0,
        duration: .4,
        type: "spring"
    },
    ur = (t, r) => `translate(-50%, -50%) ${r}`,
    Oa = {
        delay: 3.9,
        duration: 1.3,
        ease: [.44, 0, .56, 1],
        type: "tween"
    },
    gr = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Oa,
        x: 0,
        y: 0
    },
    xr = {
        opacity: .001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0
    },
    za = ({
        value: t,
        children: r
    }) => {
        let n = be(J),
            a = t ?? n.transition,
            i = G(() => ({
                ...n,
                transition: a
            }), [JSON.stringify(a)]);
        return e(J.Provider, {
            value: i,
            children: r
        })
    },
    Ca = F.create(s),
    Ka = ({
        height: t,
        id: r,
        width: n,
        ...a
    }) => ({
        ...a
    }),
    Aa = (t, r) => t.layoutDependency ? r.join("-") + t.layoutDependency : r.join("-"),
    Ga = re(function (t, r) {
        let {
            activeLocale: n,
            setLocale: a
        } = ne(), {
            style: i,
            className: c,
            layoutId: f,
            variant: v,
            ...b
        } = Ka(t), {
            baseVariant: l,
            classNames: p,
            clearLoadingGesture: h,
            gestureHandlers: M,
            gestureVariant: y,
            isLoading: k,
            setGestureState: K,
            setVariant: Y,
            variants: L
        } = ve({
            defaultVariant: "Ygf4R2u4V",
            enabledGestures: Fa,
            variant: v,
            variantClassNames: Ba
        }), N = Aa(t, L), B = C(null), w = ae(), P = [], z = we();
        return e(q, {
            id: f ?? w,
            children: e(Ca, {
                animate: L,
                initial: !1,
                children: e(za, {
                    value: Wa,
                    children: e(ee, {
                        href: "https://www.dextools.io/app/en/ether/pair-explorer/0xcomingsoon",
                        nodeId: "Ygf4R2u4V",
                        openInNewTab: !0,
                        children: e(F.a, {
                            ...b,
                            ...M,
                            className: `${$(Ya,...P,"framer-oxi3x0",c,p)} framer-kspvrm`,
                            "data-framer-name": "Variant 1",
                            layoutDependency: N,
                            layoutId: "Ygf4R2u4V",
                            ref: r ?? B,
                            style: {
                                ...i
                            },
                            ...hr({
                                "Ygf4R2u4V-hover": {
                                    "data-framer-name": void 0
                                }
                            }, l, y),
                            children: e(Ra, {
                                __perspectiveFX: !1,
                                __smartComponentFX: !0,
                                __targetOpacity: 1,
                                animate: gr,
                                className: "framer-rwz9qf",
                                "data-border": !0,
                                "data-framer-appear-id": "rwz9qf",
                                "data-framer-name": "Rectangle 12",
                                initial: xr,
                                layoutDependency: N,
                                layoutId: "ARZeYeavT",
                                optimized: !0,
                                style: {
                                    "--border-bottom-width": "4.434372901916504px",
                                    "--border-color": "rgb(0, 0, 0)",
                                    "--border-left-width": "4.434372901916504px",
                                    "--border-right-width": "4.434372901916504px",
                                    "--border-style": "solid",
                                    "--border-top-width": "4.434372901916504px",
                                    backgroundColor: "rgb(255, 255, 255)",
                                    borderBottomLeftRadius: 74.28,
                                    borderBottomRightRadius: 74.28,
                                    borderTopLeftRadius: 74.28,
                                    borderTopRightRadius: 74.28
                                },
                                transformTemplate: ur,
                                variants: {
                                    "Ygf4R2u4V-hover": {
                                        backgroundColor: "rgb(176, 176, 176)"
                                    }
                                },
                                children: e(Ea, {
                                    __fromCanvasComponent: !0,
                                    __perspectiveFX: !1,
                                    __smartComponentFX: !0,
                                    __targetOpacity: 1,
                                    animate: gr,
                                    children: e(s, {
                                        children: e(F.p, {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "33.34px",
                                                "--framer-text-alignment": "center"
                                            },
                                            children: "Chart"
                                        })
                                    }),
                                    className: "framer-eqr6jr",
                                    "data-framer-appear-id": "eqr6jr",
                                    "data-framer-name": "PLAY GAME",
                                    fonts: ["CUSTOM;Pixellari Medium"],
                                    initial: xr,
                                    layoutDependency: N,
                                    layoutId: "Ps8c4cHHa",
                                    optimized: !0,
                                    style: {
                                        "--framer-paragraph-spacing": "0px"
                                    },
                                    transformTemplate: ur,
                                    verticalAlignment: "top",
                                    withExternalLayout: !0,
                                    ...hr({
                                        "Ygf4R2u4V-hover": {
                                            children: e(s, {
                                                children: e(F.p, {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "40.34px",
                                                        "--framer-text-alignment": "center"
                                                    },
                                                    children: "Chart"
                                                })
                                            })
                                        }
                                    }, l, y)
                                })
                            })
                        })
                    })
                })
            })
        })
    }),
    ja = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-Vw4SK.framer-kspvrm, .framer-Vw4SK .framer-kspvrm { display: block; }", ".framer-Vw4SK.framer-oxi3x0 { cursor: pointer; height: 103px; overflow: visible; position: relative; text-decoration: none; width: 344px; }", ".framer-Vw4SK .framer-rwz9qf { aspect-ratio: 4.024295891940741 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 65px); left: 50%; position: absolute; top: 50%; width: 260px; }", ".framer-Vw4SK .framer-eqr6jr { flex: none; height: auto; left: 50%; position: absolute; top: 56%; white-space: pre-wrap; width: 303px; word-break: break-word; word-wrap: break-word; }", ".framer-Vw4SK.framer-v-oxi3x0.hover.framer-oxi3x0 { aspect-ratio: 4.414634146341464 / 1; height: var(--framer-aspect-ratio-supported, 82px); width: 362px; }", ".framer-Vw4SK.framer-v-oxi3x0.hover .framer-rwz9qf { aspect-ratio: 4.019607843137255 / 1; height: var(--framer-aspect-ratio-supported, 75px); left: 49%; top: 46%; width: 300px; }", ".framer-Vw4SK.framer-v-oxi3x0.hover .framer-eqr6jr { left: 50%; top: 54%; width: 353px; }", '.framer-Vw4SK[data-border="true"]::after, .framer-Vw4SK [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; pointer-events: none; }'],
    Ue = ie(Ga, ja, "framer-Vw4SK"),
    Mt = Ue;
Ue.displayName = "Button 2";
Ue.defaultProps = {
    height: 103,
    width: 344
};
se(Ue, [{
    explicitInter: !0,
    fonts: [{
        family: "Pixellari Medium",
        source: "custom",
        url: "/framerusercontent.com/assets/YL8cUgas7bQm4WfLdcWHO7CkmPY.woff2"
    }]
}], {
    supportsExplicitInterCodegen: !0
});
var _a = te(oe(O)),
    Ha = te(oe(F.div)),
    Qa = {
        wYYJKyRBe: {
            hover: !0
        }
    },
    qa = "framer-79039",
    Ua = {
        wYYJKyRBe: "framer-v-1gbbqz6"
    };

function br(t, ...r) {
    let n = {};
    return r ?.forEach(a => a && Object.assign(n, t[a])), n
}
var Xa = {
        bounce: .2,
        delay: 0,
        duration: .4,
        type: "spring"
    },
    yr = (t, r) => `translate(-50%, -50%) ${r}`,
    Za = {
        delay: 3.5,
        duration: 1.3,
        ease: [.44, 0, .56, 1],
        type: "tween"
    },
    wr = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Za,
        x: 0,
        y: 0
    },
    vr = {
        opacity: .001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0
    },
    Da = ({
        value: t,
        children: r
    }) => {
        let n = be(J),
            a = t ?? n.transition,
            i = G(() => ({
                ...n,
                transition: a
            }), [JSON.stringify(a)]);
        return e(J.Provider, {
            value: i,
            children: r
        })
    },
    Ja = F.create(s),
    $a = ({
        height: t,
        id: r,
        width: n,
        ...a
    }) => ({
        ...a
    }),
    en = (t, r) => t.layoutDependency ? r.join("-") + t.layoutDependency : r.join("-"),
    tn = re(function (t, r) {
        let {
            activeLocale: n,
            setLocale: a
        } = ne(), {
            style: i,
            className: c,
            layoutId: f,
            variant: v,
            ...b
        } = $a(t), {
            baseVariant: l,
            classNames: p,
            clearLoadingGesture: h,
            gestureHandlers: M,
            gestureVariant: y,
            isLoading: k,
            setGestureState: K,
            setVariant: Y,
            variants: L
        } = ve({
            defaultVariant: "wYYJKyRBe",
            enabledGestures: Qa,
            variant: v,
            variantClassNames: Ua
        }), N = en(t, L), B = C(null), w = ae(), P = [], z = we();
        return e(q, {
            id: f ?? w,
            children: e(Ja, {
                animate: L,
                initial: !1,
                children: e(Da, {
                    value: Xa,
                    children: e(ee, {
                        href: "https://app.uniswap.org/#/swap?inputCurrency=eth&outputCurrency=0xcomingsoon",
                        nodeId: "wYYJKyRBe",
                        openInNewTab: !0,
                        children: e(F.a, {
                            ...b,
                            ...M,
                            className: `${$(qa,...P,"framer-1gbbqz6",c,p)} framer-8ramxn`,
                            "data-framer-name": "Variant 1",
                            layoutDependency: N,
                            layoutId: "wYYJKyRBe",
                            ref: r ?? B,
                            style: {
                                ...i
                            },
                            ...br({
                                "wYYJKyRBe-hover": {
                                    "data-framer-name": void 0
                                }
                            }, l, y),
                            children: e(Ha, {
                                __perspectiveFX: !1,
                                __smartComponentFX: !0,
                                __targetOpacity: 1,
                                animate: wr,
                                className: "framer-1yocdds",
                                "data-border": !0,
                                "data-framer-appear-id": "1yocdds",
                                "data-framer-name": "Rectangle 12",
                                initial: vr,
                                layoutDependency: N,
                                layoutId: "M1Dx3sTzo",
                                optimized: !0,
                                style: {
                                    "--border-bottom-width": "4.434372901916504px",
                                    "--border-color": "rgb(0, 0, 0)",
                                    "--border-left-width": "4.434372901916504px",
                                    "--border-right-width": "4.434372901916504px",
                                    "--border-style": "solid",
                                    "--border-top-width": "4.434372901916504px",
                                    backgroundColor: "rgb(255, 255, 255)",
                                    borderBottomLeftRadius: 74.28,
                                    borderBottomRightRadius: 74.28,
                                    borderTopLeftRadius: 74.28,
                                    borderTopRightRadius: 74.28
                                },
                                transformTemplate: yr,
                                variants: {
                                    "wYYJKyRBe-hover": {
                                        backgroundColor: "rgb(176, 176, 176)"
                                    }
                                },
                                children: e(_a, {
                                    __fromCanvasComponent: !0,
                                    __perspectiveFX: !1,
                                    __smartComponentFX: !0,
                                    __targetOpacity: 1,
                                    animate: wr,
                                    children: e(s, {
                                        children: e(F.p, {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "33.34px",
                                                "--framer-text-alignment": "center"
                                            },
                                            children: "BUY $ww3"
                                        })
                                    }),
                                    className: "framer-is7wbd",
                                    "data-framer-appear-id": "is7wbd",
                                    "data-framer-name": "PLAY GAME",
                                    fonts: ["CUSTOM;Pixellari Medium"],
                                    initial: vr,
                                    layoutDependency: N,
                                    layoutId: "SmupjF6_F",
                                    optimized: !0,
                                    style: {
                                        "--framer-paragraph-spacing": "0px"
                                    },
                                    transformTemplate: yr,
                                    verticalAlignment: "top",
                                    withExternalLayout: !0,
                                    ...br({
                                        "wYYJKyRBe-hover": {
                                            children: e(s, {
                                                children: e(F.p, {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "40.34px",
                                                        "--framer-text-alignment": "center"
                                                    },
                                                    children: "BUY $ww3"
                                                })
                                            })
                                        }
                                    }, l, y)
                                })
                            })
                        })
                    })
                })
            })
        })
    }),
    rn = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-79039.framer-8ramxn, .framer-79039 .framer-8ramxn { display: block; }", ".framer-79039.framer-1gbbqz6 { cursor: pointer; height: 104px; overflow: visible; position: relative; text-decoration: none; width: 345px; }", ".framer-79039 .framer-1yocdds { aspect-ratio: 4.024295891940741 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 65px); left: 50%; position: absolute; top: 50%; width: 260px; }", ".framer-79039 .framer-is7wbd { flex: none; height: auto; left: 50%; position: absolute; top: 56%; white-space: pre-wrap; width: 303px; word-break: break-word; word-wrap: break-word; }", ".framer-79039.framer-v-1gbbqz6.hover.framer-1gbbqz6 { aspect-ratio: 3.3173076923076925 / 1; height: var(--framer-aspect-ratio-supported, 118px); width: 391px; }", ".framer-79039.framer-v-1gbbqz6.hover .framer-1yocdds { aspect-ratio: 4.019607843137255 / 1; height: var(--framer-aspect-ratio-supported, 75px); left: 50%; top: 49%; width: 300px; }", ".framer-79039.framer-v-1gbbqz6.hover .framer-is7wbd { left: 50%; top: 56%; width: 366px; }", '.framer-79039[data-border="true"]::after, .framer-79039 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; pointer-events: none; }'],
    Xe = ie(tn, rn, "framer-79039"),
    kt = Xe;
Xe.displayName = "Button 1";
Xe.defaultProps = {
    height: 104,
    width: 345
};
se(Xe, [{
    explicitInter: !0,
    fonts: [{
        family: "Pixellari Medium",
        source: "custom",
        url: "/framerusercontent.com/assets/YL8cUgas7bQm4WfLdcWHO7CkmPY.woff2"
    }]
}], {
    supportsExplicitInterCodegen: !0
});
var an = oe(T),
    nn = {
        zuQcqBUSk: {
            pressed: !0
        }
    },
    on = "framer-qlesr",
    sn = {
        zuQcqBUSk: "framer-v-xdmztm"
    };

function ln(t, ...r) {
    let n = {};
    return r ?.forEach(a => a && Object.assign(n, t[a])), n
}
var mn = {
        bounce: .2,
        delay: 0,
        duration: .4,
        type: "spring"
    },
    cn = {
        delay: 0,
        duration: 2,
        ease: [.5, 0, .88, .77],
        type: "tween"
    },
    fn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: -5e3,
        y: -5e3
    },
    pn = ({
        value: t,
        children: r
    }) => {
        let n = be(J),
            a = t ?? n.transition,
            i = G(() => ({
                ...n,
                transition: a
            }), [JSON.stringify(a)]);
        return e(J.Provider, {
            value: i,
            children: r
        })
    },
    dn = F.create(s),
    hn = ({
        height: t,
        id: r,
        width: n,
        ...a
    }) => ({
        ...a
    }),
    un = (t, r) => t.layoutDependency ? r.join("-") + t.layoutDependency : r.join("-"),
    gn = re(function (t, r) {
        let {
            activeLocale: n,
            setLocale: a
        } = ne(), {
            style: i,
            className: c,
            layoutId: f,
            variant: v,
            ...b
        } = hn(t), {
            baseVariant: l,
            classNames: p,
            clearLoadingGesture: h,
            gestureHandlers: M,
            gestureVariant: y,
            isLoading: k,
            setGestureState: K,
            setVariant: Y,
            variants: L
        } = ve({
            defaultVariant: "zuQcqBUSk",
            enabledGestures: nn,
            variant: v,
            variantClassNames: sn
        }), N = un(t, L), B = C(null), w = ae(), P = [], z = we();
        return e(q, {
            id: f ?? w,
            children: e(dn, {
                animate: L,
                initial: !1,
                children: e(pn, {
                    value: mn,
                    children: e(an, {
                        ...b,
                        ...M,
                        background: {
                            alt: "",
                            fit: "fill",
                            intrinsicHeight: 200,
                            intrinsicWidth: 200,
                            loading: o(z ?.y || 0),
                            pixelHeight: 200,
                            pixelWidth: 200,
                            src: "/framerusercontent.com/images/u6A3aSsME4xlOCcHEYn4tQn9M.png"
                        },
                        className: $(on, ...P, "framer-xdmztm", c, p),
                        "data-framer-name": "Variant 1",
                        layoutDependency: N,
                        layoutId: "zuQcqBUSk",
                        ref: r ?? B,
                        style: {
                            ...i
                        },
                        ...ln({
                            "zuQcqBUSk-pressed": {
                                __framer__loop: fn,
                                __framer__loopEffectEnabled: !0,
                                __framer__loopRepeatDelay: 0,
                                __framer__loopRepeatType: "loop",
                                __framer__loopTransition: cn,
                                __perspectiveFX: !1,
                                __smartComponentFX: !0,
                                __targetOpacity: 1,
                                "data-framer-name": void 0
                            }
                        }, l, y)
                    })
                })
            })
        })
    }),
    xn = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-qlesr.framer-125sz9m, .framer-qlesr .framer-125sz9m { display: block; }", ".framer-qlesr.framer-xdmztm { cursor: pointer; height: 50px; overflow: visible; position: relative; width: 50px; }", ".framer-qlesr.framer-v-xdmztm.pressed.framer-xdmztm { aspect-ratio: 1 / 1; height: var(--framer-aspect-ratio-supported, 50px); }"],
    Ze = ie(gn, xn, "framer-qlesr"),
    Lt = Ze;
Ze.displayName = "Rocket Twench Cursor";
Ze.defaultProps = {
    height: 50,
    width: 50
};
se(Ze, [{
    explicitInter: !0,
    fonts: []
}], {
    supportsExplicitInterCodegen: !0
});
var bn = Te(ke),
    yn = Te(Me),
    wn = te(O),
    De = te(T),
    vn = Te(kt),
    Pn = Te(Mt),
    Tn = Te(Lt),
    Vn = {
        M5iRsNHrt: "(min-width: 2293px)",
        mpYcwYHZQ: "(min-width: 1918px) and (max-width: 2292px)",
        Nc9pLMbFI: "(min-width: 810px) and (max-width: 1439px)",
        TT90bygMu: "(max-width: 809px)",
        ygqoKeA4e: "(min-width: 1440px) and (max-width: 1917px)"
    },
    Be = () => typeof document < "u",
    Pr = "framer-IPLYK",
    Sn = {
        M5iRsNHrt: "framer-v-1f09pxs",
        mpYcwYHZQ: "framer-v-8ihev5",
        Nc9pLMbFI: "framer-v-1gr3o8j",
        TT90bygMu: "framer-v-1r4ihcw",
        ygqoKeA4e: "framer-v-j5l42t"
    },
    Mn = {
        damping: 31,
        delay: 0,
        mass: .7,
        stiffness: 97,
        type: "spring"
    },
    I = (t, r) => `translateX(-50%) ${r}`,
    ue = (t, r) => `translateY(-50%) ${r}`,
    kn = {
        delay: 1.5,
        duration: 1.5,
        ease: [.12, .23, .5, 1],
        type: "tween"
    },
    Ln = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: kn,
        x: 0,
        y: 0
    },
    In = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 500
    },
    Nn = {
        delay: 6,
        duration: 2,
        ease: [.5, 0, .88, .77],
        type: "tween"
    },
    Tr = {
        opacity: 1,
        rotate: 9,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Nn,
        x: 0,
        y: 0
    },
    En = {
        opacity: 1,
        rotate: 9,
        rotateX: 0,
        rotateY: 0,
        scale: 1.5,
        skewX: 0,
        skewY: 0,
        x: -1756,
        y: 820
    },
    Rn = {
        opacity: 1,
        rotate: 9,
        rotateX: 0,
        rotateY: 0,
        scale: 1.5,
        skewX: 0,
        skewY: 0,
        x: -2281,
        y: 1200
    },
    Fn = {
        opacity: 1,
        rotate: 9,
        rotateX: 0,
        rotateY: 0,
        scale: 1.5,
        skewX: 0,
        skewY: 0,
        x: -2292,
        y: 1e3
    },
    Vr = {
        opacity: 1,
        rotate: 9,
        rotateX: 0,
        rotateY: 0,
        scale: 1.5,
        skewX: 0,
        skewY: 0,
        x: -1160,
        y: 1e3
    },
    Yn = {
        delay: 0,
        duration: 3,
        ease: [.12, .23, .5, 1],
        type: "tween"
    },
    Bn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Yn,
        x: 0,
        y: 0
    },
    Wn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: .8,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 77
    },
    On = {
        delay: 2.2,
        duration: 1.2,
        ease: [.44, 0, .56, 1],
        type: "tween"
    },
    zn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: On,
        x: 0,
        y: 0
    },
    Cn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 800,
        y: 0
    },
    We = Ae(),
    Kn = {
        1440: "ygqoKeA4e",
        "Desktop 2": "mpYcwYHZQ",
        Desktop: "M5iRsNHrt",
        Phone: "TT90bygMu",
        Tablet: "Nc9pLMbFI"
    },
    An = ({
        height: t,
        id: r,
        width: n,
        ...a
    }) => {
        var i, c;
        return {
            ...a,
            variant: (c = (i = Kn[a.variant]) !== null && i !== void 0 ? i : a.variant) !== null && c !== void 0 ? c : "M5iRsNHrt"
        }
    },
    Gn = {
        alignment: "start",
        component: Lt,
        offset: {
            x: 25,
            y: 20
        },
        placement: "bottom",
        transition: Mn,
        variant: "zuQcqBUSk"
    },
    jn = re(function (t, r) {
        let {
            activeLocale: n,
            setLocale: a
        } = ne(), {
            style: i,
            className: c,
            layoutId: f,
            variant: v,
            ...b
        } = An(t);
        _(() => {
            let w = Ae(void 0, n);
            if (w.robots) {
                let P = document.querySelector('meta[name="robots"]');
                P ? P.setAttribute("content", w.robots) : (P = document.createElement("meta"), P.setAttribute("name", "robots"), P.setAttribute("content", w.robots), document.head.appendChild(P))
            }
        }, [void 0, n]), Wt(() => {
            let w = Ae(void 0, n);
            if (document.title = w.title || "", w.viewport) {
                var P;
                (P = document.querySelector('meta[name="viewport"]')) === null || P === void 0 || P.setAttribute("content", w.viewport)
            }
            let z = w.bodyClassName;
            if (z) {
                let g = document.body;
                g.classList.forEach(W => W.startsWith("framer-body-") && g.classList.remove(W)), g.classList.add(`${w.bodyClassName}-framer-IPLYK`)
            }
            return () => {
                z && document.body.classList.remove(`${w.bodyClassName}-framer-IPLYK`)
            }
        }, [void 0, n]);
        let [l, p] = Ht(v, Vn, !1), h = void 0, M = C(null), y = () => Be() ? !["Nc9pLMbFI", "TT90bygMu"].includes(l) : !0, k = () => Be() ? l !== "TT90bygMu" : !0, K = () => !Be() || l === "Nc9pLMbFI", Y = () => !Be() || l === "ygqoKeA4e", L = () => Be() ? l !== "ygqoKeA4e" : !0, N = ae(), B = [Xt];
        return jt({
            "4uyxj2": Gn
        }), e(_t.Provider, {
            value: {
                primaryVariantId: "M5iRsNHrt",
                variantClassNames: Sn
            },
            children: m(q, {
                id: f ?? N,
                children: [m(F.div, {
                    ...b,
                    className: $(Pr, ...B, "framer-1f09pxs", c),
                    "data-framer-cursor": "4uyxj2",
                    ref: r ?? M,
                    style: {
                        ...i
                    },
                    children: [m("div", {
                        className: "framer-1nmaom6",
                        "data-framer-name": "Footer",
                        name: "Footer",
                        children: [e(d, {
                            breakpoint: l,
                            overrides: {
                                Nc9pLMbFI: {
                                    children: e(s, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "44.51px",
                                                "--framer-text-alignment": "center",
                                                "--framer-text-color": "rgb(255, 255, 255)"
                                            },
                                            children: e(ee, {
                                                href: {
                                                    webPageId: "rESYOhBBb"
                                                },
                                                nodeId: "p3T5jEbaB",
                                                openInNewTab: !0,
                                                smoothScroll: !1,
                                                children: e("a", {
                                                    className: "framer-styles-preset-1wdr3ln",
                                                    "data-styles-preset": "WCfzikJ5T",
                                                    children: "Privacy Policy"
                                                })
                                            })
                                        })
                                    })
                                },
                                TT90bygMu: {
                                    children: e(s, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "31.51px",
                                                "--framer-text-alignment": "center",
                                                "--framer-text-color": "rgb(255, 255, 255)"
                                            },
                                            children: e(ee, {
                                                href: {
                                                    webPageId: "rESYOhBBb"
                                                },
                                                nodeId: "p3T5jEbaB",
                                                openInNewTab: !0,
                                                smoothScroll: !1,
                                                children: e("a", {
                                                    className: "framer-styles-preset-1wdr3ln",
                                                    "data-styles-preset": "WCfzikJ5T",
                                                    children: "Privacy Policy"
                                                })
                                            })
                                        })
                                    })
                                },
                                ygqoKeA4e: {
                                    children: e(s, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "44.51px",
                                                "--framer-text-alignment": "center",
                                                "--framer-text-color": "rgb(255, 255, 255)"
                                            },
                                            children: e(ee, {
                                                href: {
                                                    webPageId: "rESYOhBBb"
                                                },
                                                nodeId: "p3T5jEbaB",
                                                openInNewTab: !0,
                                                smoothScroll: !1,
                                                children: e("a", {
                                                    className: "framer-styles-preset-1wdr3ln",
                                                    "data-styles-preset": "WCfzikJ5T",
                                                    children: "Privacy Policy"
                                                })
                                            })
                                        })
                                    })
                                }
                            },
                            children: e(O, {
                                __fromCanvasComponent: !0,
                                children: e(s, {
                                    children: e("p", {
                                        style: {
                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                            "--framer-font-size": "64.51px",
                                            "--framer-text-alignment": "center",
                                            "--framer-text-color": "rgb(255, 255, 255)"
                                        },
                                        children: e(ee, {
                                            href: {
                                                webPageId: "rESYOhBBb"
                                            },
                                            nodeId: "p3T5jEbaB",
                                            openInNewTab: !0,
                                            smoothScroll: !1,
                                            children: e("a", {
                                                className: "framer-styles-preset-1wdr3ln",
                                                "data-styles-preset": "WCfzikJ5T",
                                                children: "Privacy Policy"
                                            })
                                        })
                                    })
                                }),
                                className: "framer-1jw8txq",
                                "data-framer-name": "Privacy Policy",
                                fonts: ["CUSTOM;Pixellari Medium"],
                                name: "Privacy Policy",
                                transformTemplate: I,
                                verticalAlignment: "top",
                                withExternalLayout: !0
                            })
                        }), e("div", {
                            className: "framer-15inhzi",
                            "data-framer-name": "Footer Text",
                            name: "Footer Text",
                            children: e(d, {
                                breakpoint: l,
                                overrides: {
                                    mpYcwYHZQ: {
                                        children: m(s, {
                                            children: [e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "56.51px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "Battling Everyday To Get Out Of The Twench."
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "56.51px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "$ww32024 - All Rights Reserved."
                                            })]
                                        }),
                                        transformTemplate: I
                                    },
                                    Nc9pLMbFI: {
                                        children: m(s, {
                                            children: [e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "34.51px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "Battling Everyday To Get Out Of The Twench."
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "34.51px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "$ww32024 - All Rights Reserved."
                                            })]
                                        }),
                                        transformTemplate: I
                                    },
                                    TT90bygMu: {
                                        children: m(s, {
                                            children: [e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "34.51px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "Battling Everyday"
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "34.51px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "To Get Out"
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "34.51px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "Of The Twench"
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "34.51px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: e("br", {
                                                    className: "trailing-break"
                                                })
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "34.51px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "$ww32024"
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "34.51px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "All Rights Reserved."
                                            })]
                                        }),
                                        transformTemplate: I
                                    },
                                    ygqoKeA4e: {
                                        children: m(s, {
                                            children: [e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "34.51px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "Battling Everyday To Get Out Of The Twench."
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "34.51px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "$ww32024 - All Rights Reserved."
                                            })]
                                        }),
                                        transformTemplate: I
                                    }
                                },
                                children: e(O, {
                                    __fromCanvasComponent: !0,
                                    children: m(s, {
                                        children: [e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "64.51px",
                                                "--framer-text-alignment": "center",
                                                "--framer-text-color": "rgb(255, 255, 255)"
                                            },
                                            children: "Battling Everyday To Get Out Of The Twench."
                                        }), e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "64.51px",
                                                "--framer-text-alignment": "center",
                                                "--framer-text-color": "rgb(255, 255, 255)"
                                            },
                                            children: "$ww32024 - All Rights Reserved."
                                        })]
                                    }),
                                    className: "framer-av3edz",
                                    "data-framer-name": "Battling Everyday To Get Out Of The Twench. $ww32024 - All Rights Reserved.",
                                    fonts: ["CUSTOM;Pixellari Medium"],
                                    name: "Battling Everyday To Get Out Of The Twench. $ww32024 - All Rights Reserved.",
                                    verticalAlignment: "top",
                                    withExternalLayout: !0
                                })
                            })
                        }), m("div", {
                            className: "framer-gydx4a",
                            children: [e(d, {
                                breakpoint: l,
                                overrides: {
                                    mpYcwYHZQ: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 122,
                                            intrinsicWidth: 412,
                                            loading: o(10480),
                                            pixelHeight: 122,
                                            pixelWidth: 412,
                                            src: "/framerusercontent.com/images/J2T5ZrYLBuCb2jjvUxFGWkVAk.png"
                                        }
                                    },
                                    Nc9pLMbFI: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 122,
                                            intrinsicWidth: 412,
                                            loading: o(10186),
                                            pixelHeight: 122,
                                            pixelWidth: 412,
                                            src: "/framerusercontent.com/images/J2T5ZrYLBuCb2jjvUxFGWkVAk.png"
                                        }
                                    },
                                    TT90bygMu: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 122,
                                            intrinsicWidth: 412,
                                            loading: o(9319),
                                            pixelHeight: 122,
                                            pixelWidth: 412,
                                            src: "/framerusercontent.com/images/J2T5ZrYLBuCb2jjvUxFGWkVAk.png"
                                        },
                                        transformTemplate: I
                                    },
                                    ygqoKeA4e: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 122,
                                            intrinsicWidth: 412,
                                            loading: o(8102),
                                            pixelHeight: 122,
                                            pixelWidth: 412,
                                            src: "/framerusercontent.com/images/J2T5ZrYLBuCb2jjvUxFGWkVAk.png"
                                        }
                                    }
                                },
                                children: e(T, {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        intrinsicHeight: 122,
                                        intrinsicWidth: 412,
                                        loading: o(13228),
                                        pixelHeight: 122,
                                        pixelWidth: 412,
                                        src: "/framerusercontent.com/images/J2T5ZrYLBuCb2jjvUxFGWkVAk.png"
                                    },
                                    className: "framer-1g8wox3",
                                    "data-framer-name": "Google Play Large",
                                    name: "Google Play Large"
                                })
                            }), e(d, {
                                breakpoint: l,
                                overrides: {
                                    mpYcwYHZQ: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 237,
                                            intrinsicWidth: 800,
                                            loading: o(10480),
                                            pixelHeight: 237,
                                            pixelWidth: 800,
                                            sizes: "432px",
                                            src: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png",
                                            srcSet: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png?scale-down-to=512 512w,/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png 800w"
                                        }
                                    },
                                    Nc9pLMbFI: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 237,
                                            intrinsicWidth: 800,
                                            loading: o(10186),
                                            pixelHeight: 237,
                                            pixelWidth: 800,
                                            sizes: "260px",
                                            src: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png",
                                            srcSet: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png?scale-down-to=512 512w,/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png 800w"
                                        }
                                    },
                                    TT90bygMu: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 237,
                                            intrinsicWidth: 800,
                                            loading: o(9437),
                                            pixelHeight: 237,
                                            pixelWidth: 800,
                                            sizes: "260px",
                                            src: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png",
                                            srcSet: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png?scale-down-to=512 512w,/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png 800w"
                                        },
                                        transformTemplate: I
                                    },
                                    ygqoKeA4e: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 237,
                                            intrinsicWidth: 800,
                                            loading: o(8102),
                                            pixelHeight: 237,
                                            pixelWidth: 800,
                                            sizes: "260px",
                                            src: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png",
                                            srcSet: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png?scale-down-to=512 512w,/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png 800w"
                                        }
                                    }
                                },
                                children: e(T, {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        intrinsicHeight: 237,
                                        intrinsicWidth: 800,
                                        loading: o(13228),
                                        pixelHeight: 237,
                                        pixelWidth: 800,
                                        sizes: "543px",
                                        src: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png",
                                        srcSet: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png?scale-down-to=512 512w,/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png 800w"
                                    },
                                    className: "framer-19a5c97",
                                    "data-framer-name": "App Store Large",
                                    name: "App Store Large"
                                })
                            })]
                        })]
                    }), e(d, {
                        breakpoint: l,
                        overrides: {
                            mpYcwYHZQ: {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: o(9192),
                                    sizes: "100vw",
                                    src: "/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png",
                                    srcSet: "/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png?scale-down-to=512 512w,/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png?scale-down-to=1024 1024w,/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png?scale-down-to=2048 2048w,/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png 2293w"
                                }
                            },
                            Nc9pLMbFI: {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: o(9255),
                                    sizes: "100vw",
                                    src: "/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png",
                                    srcSet: "/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png?scale-down-to=512 512w,/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png?scale-down-to=1024 1024w,/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png?scale-down-to=2048 2048w,/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png 2293w"
                                }
                            },
                            TT90bygMu: {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: o(8374),
                                    sizes: "100vw",
                                    src: "/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png",
                                    srcSet: "/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png?scale-down-to=512 512w,/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png?scale-down-to=1024 1024w,/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png?scale-down-to=2048 2048w,/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png 2293w"
                                }
                            },
                            ygqoKeA4e: {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: o(7171),
                                    sizes: "100vw",
                                    src: "/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png",
                                    srcSet: "/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png?scale-down-to=512 512w,/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png?scale-down-to=1024 1024w,/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png?scale-down-to=2048 2048w,/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png 2293w"
                                }
                            }
                        },
                        children: e(T, {
                            background: {
                                alt: "",
                                fit: "fill",
                                loading: o(11296),
                                sizes: "100vw",
                                src: "/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png",
                                srcSet: "/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png?scale-down-to=512 512w,/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png?scale-down-to=1024 1024w,/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png?scale-down-to=2048 2048w,/framerusercontent.com/images/PzHtnBopd1Arg6krs71yqJjpQA.png 2293w"
                            },
                            className: "framer-12jr4tb",
                            "data-framer-name": "Section 7",
                            name: "Section 7",
                            children: e(d, {
                                breakpoint: l,
                                overrides: {
                                    mpYcwYHZQ: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            loading: o(9266),
                                            sizes: "1292px",
                                            src: "/framerusercontent.com/images/j1ixsVy3z9hePm59bAmJ2RQOJNs.png",
                                            srcSet: "/framerusercontent.com/images/j1ixsVy3z9hePm59bAmJ2RQOJNs.png?scale-down-to=1024 984w,/framerusercontent.com/images/j1ixsVy3z9hePm59bAmJ2RQOJNs.png 1524w"
                                        }
                                    },
                                    Nc9pLMbFI: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            loading: o(9406),
                                            sizes: "834px",
                                            src: "/framerusercontent.com/images/j1ixsVy3z9hePm59bAmJ2RQOJNs.png",
                                            srcSet: "/framerusercontent.com/images/j1ixsVy3z9hePm59bAmJ2RQOJNs.png?scale-down-to=1024 984w,/framerusercontent.com/images/j1ixsVy3z9hePm59bAmJ2RQOJNs.png 1524w"
                                        }
                                    },
                                    TT90bygMu: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            loading: o(8681),
                                            sizes: "662px",
                                            src: "/framerusercontent.com/images/j1ixsVy3z9hePm59bAmJ2RQOJNs.png",
                                            srcSet: "/framerusercontent.com/images/j1ixsVy3z9hePm59bAmJ2RQOJNs.png?scale-down-to=1024 984w,/framerusercontent.com/images/j1ixsVy3z9hePm59bAmJ2RQOJNs.png 1524w"
                                        }
                                    },
                                    ygqoKeA4e: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            loading: o(7322),
                                            sizes: "834px",
                                            src: "/framerusercontent.com/images/j1ixsVy3z9hePm59bAmJ2RQOJNs.png",
                                            srcSet: "/framerusercontent.com/images/j1ixsVy3z9hePm59bAmJ2RQOJNs.png?scale-down-to=1024 984w,/framerusercontent.com/images/j1ixsVy3z9hePm59bAmJ2RQOJNs.png 1524w"
                                        }
                                    }
                                },
                                children: e(T, {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: o(11296),
                                        sizes: "2082.1343px",
                                        src: "/framerusercontent.com/images/j1ixsVy3z9hePm59bAmJ2RQOJNs.png",
                                        srcSet: "/framerusercontent.com/images/j1ixsVy3z9hePm59bAmJ2RQOJNs.png?scale-down-to=1024 984w,/framerusercontent.com/images/j1ixsVy3z9hePm59bAmJ2RQOJNs.png 1524w"
                                    },
                                    className: "framer-octr58",
                                    "data-framer-name": "running twench - mobile 1",
                                    name: "running twench - mobile 1",
                                    transformTemplate: I
                                })
                            })
                        })
                    }), e(d, {
                        breakpoint: l,
                        overrides: {
                            mpYcwYHZQ: {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: o(6830),
                                    sizes: "100vw",
                                    src: "/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png",
                                    srcSet: "/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png?scale-down-to=1024 1009w,/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png?scale-down-to=2048 2018w,/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png 2293w"
                                }
                            },
                            Nc9pLMbFI: {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: o(5568),
                                    sizes: "100vw",
                                    src: "/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png",
                                    srcSet: "/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png?scale-down-to=1024 1009w,/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png?scale-down-to=2048 2018w,/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png 2293w"
                                }
                            },
                            TT90bygMu: {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: o(5048),
                                    sizes: "100vw",
                                    src: "/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png",
                                    srcSet: "/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png?scale-down-to=1024 1009w,/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png?scale-down-to=2048 2018w,/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png 2293w"
                                }
                            },
                            ygqoKeA4e: {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: o(4975),
                                    sizes: "100vw",
                                    src: "/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png",
                                    srcSet: "/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png?scale-down-to=1024 1009w,/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png?scale-down-to=2048 2018w,/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png 2293w"
                                }
                            }
                        },
                        children: e(T, {
                            background: {
                                alt: "",
                                fit: "fill",
                                loading: o(8863),
                                sizes: "100vw",
                                src: "/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png",
                                srcSet: "/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png?scale-down-to=1024 1009w,/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png?scale-down-to=2048 2018w,/framerusercontent.com/images/gPg6THfk6xEOQg8QKeAEbs86o.png 2293w"
                            },
                            className: "framer-ogeunm",
                            "data-framer-name": "Section 6",
                            name: "Section 6",
                            children: m("div", {
                                className: "framer-d0eb3d",
                                "data-framer-name": "Roadmap",
                                name: "Roadmap",
                                children: [e(d, {
                                    breakpoint: l,
                                    overrides: {
                                        mpYcwYHZQ: {
                                            children: e(s, {
                                                children: e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "166.85px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "ROAD MAP"
                                                })
                                            })
                                        },
                                        Nc9pLMbFI: {
                                            children: e(s, {
                                                children: e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "132.85px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "ROAD MAP"
                                                })
                                            })
                                        },
                                        TT90bygMu: {
                                            children: m(s, {
                                                children: [e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "114.85px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "ROAD"
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "114.85px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "MAP"
                                                })]
                                            })
                                        },
                                        ygqoKeA4e: {
                                            children: e(s, {
                                                children: e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "172.85px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "ROAD MAP"
                                                })
                                            })
                                        }
                                    },
                                    children: e(O, {
                                        __fromCanvasComponent: !0,
                                        children: e(s, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "210.85px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "ROAD MAP"
                                            })
                                        }),
                                        className: "framer-11zs897",
                                        "data-framer-name": "ROAD MAP",
                                        fonts: ["CUSTOM;Pixellari Medium"],
                                        name: "ROAD MAP",
                                        transformTemplate: I,
                                        verticalAlignment: "top",
                                        withExternalLayout: !0
                                    })
                                }), y() && e(Pe, {
                                    className: "framer-1n8nqgp hidden-1gr3o8j hidden-1r4ihcw",
                                    "data-framer-name": "Vector 2",
                                    fill: "rgba(0,0,0,1)",
                                    intrinsicHeight: 610,
                                    intrinsicWidth: 422,
                                    name: "Vector 2",
                                    svg: `<svg width="422" height="610" viewBox="-6 -6 422 610" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M366.242 0.849609C211.039 31.0561 129.638 59.7588 0.546387 144.712M26.9028 477.461C193.172 507.142 277.812 532.371 409.071 597.164" stroke="white" stroke-width="10.9818" stroke-dasharray="21.96 21.96"/>
</svg>
`,
                                    withExternalLayout: !0
                                }), k() && e(d, {
                                    breakpoint: l,
                                    overrides: {
                                        Nc9pLMbFI: {
                                            style: {
                                                rotate: 62
                                            }
                                        }
                                    },
                                    children: e(Pe, {
                                        className: "framer-bxzjc3 hidden-1r4ihcw",
                                        "data-framer-name": "Vector 1",
                                        fill: "rgba(0,0,0,1)",
                                        intrinsicHeight: 192,
                                        intrinsicWidth: 447,
                                        name: "Vector 1",
                                        svg: `<svg width="447" height="192" viewBox="-6 -6 447 192" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.876099 2.34317C233.572 -9.30333 326.244 32.3773 434.659 179.151" stroke="white" stroke-width="10.9818" stroke-dasharray="21.96 21.96"/>
</svg>
`,
                                        withExternalLayout: !0
                                    })
                                }), K() && e(Pe, {
                                    className: "framer-138a1op hidden-1f09pxs hidden-8ihev5 hidden-j5l42t hidden-1r4ihcw",
                                    "data-framer-name": "Vector 1",
                                    fill: "rgba(0,0,0,1)",
                                    intrinsicHeight: 192,
                                    intrinsicWidth: 447,
                                    name: "Vector 1",
                                    style: {
                                        rotate: -106
                                    },
                                    svg: `<svg width="447" height="192" viewBox="-6 -6 447 192" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.876099 2.34317C233.572 -9.30333 326.244 32.3773 434.659 179.151" stroke="white" stroke-width="10.9818" stroke-dasharray="21.96 21.96"/>
</svg>
`,
                                    withExternalLayout: !0
                                }), K() && e(Pe, {
                                    className: "framer-1d0qrxt hidden-1f09pxs hidden-8ihev5 hidden-j5l42t hidden-1r4ihcw",
                                    "data-framer-name": "Vector 1",
                                    fill: "rgba(0,0,0,1)",
                                    intrinsicHeight: 192,
                                    intrinsicWidth: 447,
                                    name: "Vector 1",
                                    style: {
                                        rotate: 74
                                    },
                                    svg: `<svg width="447" height="192" viewBox="-6 -6 447 192" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.876099 2.34317C233.572 -9.30333 326.244 32.3773 434.659 179.151" stroke="white" stroke-width="10.9818" stroke-dasharray="21.96 21.96"/>
</svg>
`,
                                    withExternalLayout: !0
                                }), m(F.div, {
                                    className: "framer-dyl26u",
                                    "data-framer-name": "Mask group",
                                    name: "Mask group",
                                    style: {
                                        rotate: 9
                                    },
                                    children: [e("div", {
                                        className: "framer-10wkzax",
                                        "data-framer-name": "Rectangle 21",
                                        name: "Rectangle 21"
                                    }), e("div", {
                                        className: "framer-1wutvwp",
                                        "data-framer-name": "Rectangle 17",
                                        name: "Rectangle 17",
                                        children: e(d, {
                                            breakpoint: l,
                                            overrides: {
                                                mpYcwYHZQ: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(7253.783629979511),
                                                        src: "/framerusercontent.com/images/c1adqWDcN2ipx9U0YwV4Ixuk6k.jpg"
                                                    }
                                                },
                                                Nc9pLMbFI: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(6247.783629979511),
                                                        src: "/framerusercontent.com/images/c1adqWDcN2ipx9U0YwV4Ixuk6k.jpg"
                                                    }
                                                },
                                                TT90bygMu: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(5623.783629979511),
                                                        src: "/framerusercontent.com/images/c1adqWDcN2ipx9U0YwV4Ixuk6k.jpg"
                                                    }
                                                },
                                                ygqoKeA4e: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(5301.783629979511),
                                                        src: "/framerusercontent.com/images/c1adqWDcN2ipx9U0YwV4Ixuk6k.jpg"
                                                    }
                                                }
                                            },
                                            children: e(T, {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    loading: o(9308.783629979509),
                                                    src: "/framerusercontent.com/images/c1adqWDcN2ipx9U0YwV4Ixuk6k.jpg"
                                                },
                                                className: "framer-14wd2a6",
                                                "data-framer-name": "photo_2024-10-13_13-44-50",
                                                name: "photo_2024-10-13_13-44-50"
                                            })
                                        })
                                    })]
                                }), m(F.div, {
                                    className: "framer-1m67zff",
                                    "data-framer-name": "Mask group",
                                    name: "Mask group",
                                    style: {
                                        rotate: -9
                                    },
                                    children: [e("div", {
                                        className: "framer-srtvjw",
                                        "data-framer-name": "Rectangle 21",
                                        name: "Rectangle 21"
                                    }), e("div", {
                                        className: "framer-ahcdld",
                                        "data-framer-name": "Rectangle 18",
                                        name: "Rectangle 18",
                                        children: e(d, {
                                            breakpoint: l,
                                            overrides: {
                                                mpYcwYHZQ: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(7694.067293948921),
                                                        src: "/framerusercontent.com/images/dtg4WDcqc1c96Pwd7CIEXYEF4.jpg"
                                                    }
                                                },
                                                Nc9pLMbFI: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(7110.51656931124),
                                                        src: "/framerusercontent.com/images/dtg4WDcqc1c96Pwd7CIEXYEF4.jpg"
                                                    }
                                                },
                                                TT90bygMu: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(6322.016569311239),
                                                        src: "/framerusercontent.com/images/dtg4WDcqc1c96Pwd7CIEXYEF4.jpg"
                                                    }
                                                },
                                                ygqoKeA4e: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(5817.516569311239),
                                                        src: "/framerusercontent.com/images/dtg4WDcqc1c96Pwd7CIEXYEF4.jpg"
                                                    }
                                                }
                                            },
                                            children: e(T, {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    loading: o(9756.51656931124),
                                                    src: "/framerusercontent.com/images/dtg4WDcqc1c96Pwd7CIEXYEF4.jpg"
                                                },
                                                className: "framer-ucxoxk",
                                                "data-framer-name": "photo_2024-10-13_13-45-07",
                                                name: "photo_2024-10-13_13-45-07"
                                            })
                                        })
                                    })]
                                }), m(F.div, {
                                    className: "framer-1w9fhrc",
                                    "data-framer-name": "Mask group",
                                    name: "Mask group",
                                    style: {
                                        rotate: -8
                                    },
                                    children: [e("div", {
                                        className: "framer-qvfzpv",
                                        "data-framer-name": "Rectangle 21",
                                        name: "Rectangle 21"
                                    }), e("div", {
                                        className: "framer-ho8sdf",
                                        "data-framer-name": "Rectangle 20",
                                        name: "Rectangle 20",
                                        children: e(d, {
                                            breakpoint: l,
                                            overrides: {
                                                mpYcwYHZQ: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(8639.588886769303),
                                                        src: "/framerusercontent.com/images/c3IKIzJgkPF7yACwId3fJRKXYnU.jpg"
                                                    }
                                                },
                                                Nc9pLMbFI: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(8662.588886769303),
                                                        src: "/framerusercontent.com/images/c3IKIzJgkPF7yACwId3fJRKXYnU.jpg"
                                                    }
                                                },
                                                TT90bygMu: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(7863.998594174331),
                                                        src: "/framerusercontent.com/images/c3IKIzJgkPF7yACwId3fJRKXYnU.jpg"
                                                    }
                                                },
                                                ygqoKeA4e: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(6675.588886769303),
                                                        src: "/framerusercontent.com/images/c3IKIzJgkPF7yACwId3fJRKXYnU.jpg"
                                                    }
                                                }
                                            },
                                            children: e(T, {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    loading: o(10710.588886769303),
                                                    src: "/framerusercontent.com/images/c3IKIzJgkPF7yACwId3fJRKXYnU.jpg"
                                                },
                                                className: "framer-1q1z5a8",
                                                "data-framer-name": "photo_2024-10-13_13-43-38",
                                                name: "photo_2024-10-13_13-43-38"
                                            })
                                        })
                                    })]
                                }), m(F.div, {
                                    className: "framer-km198c",
                                    "data-framer-name": "Mask group",
                                    name: "Mask group",
                                    style: {
                                        rotate: 9
                                    },
                                    children: [e("div", {
                                        className: "framer-1tmfyr1",
                                        "data-framer-name": "Rectangle 21",
                                        name: "Rectangle 21"
                                    }), e("div", {
                                        className: "framer-1fqm73h",
                                        "data-framer-name": "Rectangle 19",
                                        name: "Rectangle 19",
                                        children: e(d, {
                                            breakpoint: l,
                                            overrides: {
                                                mpYcwYHZQ: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(8189.592340454272),
                                                        src: "/framerusercontent.com/images/Z2vJgwnvFG4kdKfcvXXCubas.jpg"
                                                    }
                                                },
                                                Nc9pLMbFI: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(7996.592340454272),
                                                        src: "/framerusercontent.com/images/Z2vJgwnvFG4kdKfcvXXCubas.jpg"
                                                    }
                                                },
                                                TT90bygMu: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(7131.592340454272),
                                                        src: "/framerusercontent.com/images/Z2vJgwnvFG4kdKfcvXXCubas.jpg"
                                                    }
                                                },
                                                ygqoKeA4e: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: o(6222.592340454272),
                                                        src: "/framerusercontent.com/images/Z2vJgwnvFG4kdKfcvXXCubas.jpg"
                                                    }
                                                }
                                            },
                                            children: e(T, {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    loading: o(10260.592340454272),
                                                    src: "/framerusercontent.com/images/Z2vJgwnvFG4kdKfcvXXCubas.jpg"
                                                },
                                                className: "framer-1103dnp",
                                                "data-framer-name": "photo_2024-10-13_13-43-47",
                                                name: "photo_2024-10-13_13-43-47"
                                            })
                                        })
                                    })]
                                }), e(d, {
                                    breakpoint: l,
                                    overrides: {
                                        Nc9pLMbFI: {
                                            transformTemplate: I
                                        },
                                        TT90bygMu: {
                                            children: m(s, {
                                                children: [e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "63.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "GET OUT"
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "63.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "DA TWENCH!"
                                                })]
                                            }),
                                            transformTemplate: I
                                        }
                                    },
                                    children: e(O, {
                                        __fromCanvasComponent: !0,
                                        children: e(s, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "57.11px",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "GET OUT DA TWENCH!"
                                            })
                                        }),
                                        className: "framer-6pjanq",
                                        "data-framer-name": "GET OUT DA TWENCH!",
                                        fonts: ["CUSTOM;Pixellari Medium"],
                                        name: "GET OUT DA TWENCH!",
                                        verticalAlignment: "top",
                                        withExternalLayout: !0
                                    })
                                }), e(d, {
                                    breakpoint: l,
                                    overrides: {
                                        mpYcwYHZQ: {
                                            children: m(s, {
                                                children: [e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "48.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Growth & Community Rewards"
                                                }), m("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "47.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: [e("span", {
                                                        style: {
                                                            "--framer-font-size": "48.11px"
                                                        },
                                                        children: "\uFEFF\uFEFFExpand Listings "
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "48.11px"
                                                        },
                                                        children: e("br", {})
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "48.11px"
                                                        },
                                                        children: "Token Ecosystem Implementation"
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "48.11px"
                                                        },
                                                        children: e("br", {})
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "48.11px"
                                                        },
                                                        children: "Expansion of Levels"
                                                    })]
                                                })]
                                            })
                                        },
                                        Nc9pLMbFI: {
                                            children: m(s, {
                                                children: [e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Growth & Community Rewards"
                                                }), m("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "45.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: [e("span", {
                                                        style: {
                                                            "--framer-font-size": "46.11px"
                                                        },
                                                        children: "\uFEFF\uFEFFExpand Listings "
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "46.11px"
                                                        },
                                                        children: e("br", {})
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "46.11px"
                                                        },
                                                        children: "Token Ecosystem Implementation"
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "46.11px"
                                                        },
                                                        children: e("br", {})
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "46.11px"
                                                        },
                                                        children: "Expansion of Levels"
                                                    })]
                                                })]
                                            }),
                                            transformTemplate: I
                                        },
                                        TT90bygMu: {
                                            children: m(s, {
                                                children: [e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "29px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Growth & Community"
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "29px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Rewards"
                                                }), m("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "24px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: [e("span", {
                                                        style: {
                                                            "--framer-font-size": "29px"
                                                        },
                                                        children: "\uFEFF\uFEFFExpand Listings "
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "29px"
                                                        },
                                                        children: e("br", {})
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "29px"
                                                        },
                                                        children: "Token Ecosystem "
                                                    })]
                                                }), m("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "24px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: [e("span", {
                                                        style: {
                                                            "--framer-font-size": "29px"
                                                        },
                                                        children: "Implementation"
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "29px"
                                                        },
                                                        children: e("br", {})
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "29px"
                                                        },
                                                        children: "Expansion of Levels"
                                                    })]
                                                })]
                                            }),
                                            transformTemplate: I
                                        },
                                        ygqoKeA4e: {
                                            children: m(s, {
                                                children: [e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Growth & Community Rewards"
                                                }), m("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "45.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: [e("span", {
                                                        style: {
                                                            "--framer-font-size": "46.11px"
                                                        },
                                                        children: "\uFEFF\uFEFFExpand Listings "
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "46.11px"
                                                        },
                                                        children: e("br", {})
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "46.11px"
                                                        },
                                                        children: "Token Ecosystem Implementation"
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "46.11px"
                                                        },
                                                        children: e("br", {})
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "46.11px"
                                                        },
                                                        children: "Expansion of Levels"
                                                    })]
                                                })]
                                            })
                                        }
                                    },
                                    children: e(O, {
                                        __fromCanvasComponent: !0,
                                        children: m(s, {
                                            children: [e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "57.11px",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "Growth & Community Rewards"
                                            }), m("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "57.11px",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: ["\uFEFF\uFEFFExpand Listings ", e("br", {}), "Token Ecosystem Implementation", e("br", {}), "Expansion of Levels"]
                                            })]
                                        }),
                                        className: "framer-1raku13",
                                        "data-framer-name": "Growth & Community Rewards \uFEFF\uFEFFExpand Listings",
                                        fonts: ["CUSTOM;Pixellari Medium"],
                                        name: "Growth & Community Rewards \uFEFF\uFEFFExpand Listings",
                                        verticalAlignment: "top",
                                        withExternalLayout: !0
                                    })
                                }), e(d, {
                                    breakpoint: l,
                                    overrides: {
                                        mpYcwYHZQ: {
                                            children: m(s, {
                                                children: [e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "48.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Hard Work In Da Twench "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "48.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "\uFEFF\uFEFFMigrate to Raydium "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "48.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Strategic Partnerships "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "48.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "\uFEFF\uFEFFTwenchRun Expansions"
                                                })]
                                            })
                                        },
                                        Nc9pLMbFI: {
                                            children: m(s, {
                                                children: [e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Hard Work In Da Twench "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "\uFEFF\uFEFFMigrate to Raydium "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Strategic Partnerships "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "\uFEFF\uFEFFTwenchRun Expansions"
                                                })]
                                            }),
                                            transformTemplate: I
                                        },
                                        TT90bygMu: {
                                            children: m(s, {
                                                children: [e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "31.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Hard Work In Da Twench "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "31.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "\uFEFF\uFEFFMigrate to Raydium "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "31.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Strategic Partnerships "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "31.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "\uFEFF\uFEFFTwenchRun Expansions"
                                                })]
                                            }),
                                            transformTemplate: I
                                        },
                                        ygqoKeA4e: {
                                            children: m(s, {
                                                children: [e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Hard Work In Da Twench "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "\uFEFF\uFEFFMigrate to Raydium "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Strategic Partnerships "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "\uFEFF\uFEFFTwenchRun Expansions"
                                                })]
                                            })
                                        }
                                    },
                                    children: e(O, {
                                        __fromCanvasComponent: !0,
                                        children: m(s, {
                                            children: [e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "57.11px",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "Hard Work In Da Twench "
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "57.11px",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "\uFEFF\uFEFFMigrate to Raydium "
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "57.11px",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "Strategic Partnerships "
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "57.11px",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "\uFEFF\uFEFFTwenchRun Expansions"
                                            })]
                                        }),
                                        className: "framer-1q1pphm",
                                        "data-framer-name": "Hard Work In Da Twench \uFEFF\uFEFFMigrate to Raydium Strategic Partnerships \uFEFF\uFEFFTwench Run Expansions",
                                        fonts: ["CUSTOM;Pixellari Medium"],
                                        name: "Hard Work In Da Twench \uFEFF\uFEFFMigrate to Raydium Strategic Partnerships \uFEFF\uFEFFTwench Run Expansions",
                                        transformTemplate: ue,
                                        verticalAlignment: "top",
                                        withExternalLayout: !0
                                    })
                                }), e(d, {
                                    breakpoint: l,
                                    overrides: {
                                        mpYcwYHZQ: {
                                            children: m(s, {
                                                children: [e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "48.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Build Community, Website, "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "48.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "     & Social Media Accounts"
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "48.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Build TwenchRun GAME "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "48.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Launch On PumpFun"
                                                })]
                                            })
                                        },
                                        Nc9pLMbFI: {
                                            children: m(s, {
                                                children: [e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Build Community, Website, "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "     & Social Media Accounts"
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Build TwenchRun GAME "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Launch On PumpFun"
                                                })]
                                            }),
                                            transformTemplate: I
                                        },
                                        TT90bygMu: {
                                            children: m(s, {
                                                children: [e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "31px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Build Community, Website, "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "31px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "     & Social Media Accounts"
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "31px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Build TwenchRun GAME "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "31px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Launch On PumpFun"
                                                })]
                                            }),
                                            transformTemplate: I
                                        },
                                        ygqoKeA4e: {
                                            children: m(s, {
                                                children: [e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Build Community, Website, "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "     & Social Media Accounts"
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Build TwenchRun GAME "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "46.11px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "Launch On PumpFun"
                                                })]
                                            })
                                        }
                                    },
                                    children: e(O, {
                                        __fromCanvasComponent: !0,
                                        children: m(s, {
                                            children: [e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "57.11px",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "Build Community, Website, "
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "57.11px",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "     & Social Media Accounts"
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "57.11px",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "Build TwenchRun GAME "
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "57.11px",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "Launch On PumpFun"
                                            })]
                                        }),
                                        className: "framer-zosk2u",
                                        "data-framer-name": "Build Community, Website, & Social Media Accounts Build Twench Run GAME Launch On PumpFun",
                                        fonts: ["CUSTOM;Pixellari Medium"],
                                        name: "Build Community, Website, & Social Media Accounts Build Twench Run GAME Launch On PumpFun",
                                        verticalAlignment: "top",
                                        withExternalLayout: !0
                                    })
                                })]
                            })
                        })
                    }), m("div", {
                        className: "framer-1sk19tl",
                        "data-framer-name": "Section 5",
                        name: "Section 5",
                        children: [e(d, {
                            breakpoint: l,
                            overrides: {
                                mpYcwYHZQ: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: o(5025.5),
                                        sizes: "1275px",
                                        src: "/framerusercontent.com/images/wfd4a9mj0norHVMU62IysuccTs.png",
                                        srcSet: "/framerusercontent.com/images/wfd4a9mj0norHVMU62IysuccTs.png?scale-down-to=1024 748w,/framerusercontent.com/images/wfd4a9mj0norHVMU62IysuccTs.png 844w"
                                    }
                                },
                                Nc9pLMbFI: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: o(3812.000312654175),
                                        sizes: "831px",
                                        src: "/framerusercontent.com/images/wfd4a9mj0norHVMU62IysuccTs.png",
                                        srcSet: "/framerusercontent.com/images/wfd4a9mj0norHVMU62IysuccTs.png?scale-down-to=1024 748w,/framerusercontent.com/images/wfd4a9mj0norHVMU62IysuccTs.png 844w"
                                    },
                                    style: {
                                        rotate: 2
                                    },
                                    transformTemplate: void 0
                                },
                                TT90bygMu: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: o(4157.000131508527),
                                        sizes: "410px",
                                        src: "/framerusercontent.com/images/wfd4a9mj0norHVMU62IysuccTs.png",
                                        srcSet: "/framerusercontent.com/images/wfd4a9mj0norHVMU62IysuccTs.png?scale-down-to=1024 748w,/framerusercontent.com/images/wfd4a9mj0norHVMU62IysuccTs.png 844w"
                                    },
                                    style: {
                                        rotate: 2
                                    },
                                    transformTemplate: void 0
                                },
                                ygqoKeA4e: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: o(3540.5000000000005),
                                        sizes: "1000px",
                                        src: "/framerusercontent.com/images/wfd4a9mj0norHVMU62IysuccTs.png",
                                        srcSet: "/framerusercontent.com/images/wfd4a9mj0norHVMU62IysuccTs.png?scale-down-to=1024 748w,/framerusercontent.com/images/wfd4a9mj0norHVMU62IysuccTs.png 844w"
                                    }
                                }
                            },
                            children: e(T, {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: o(6833.500000000001),
                                    sizes: "1402px",
                                    src: "/framerusercontent.com/images/wfd4a9mj0norHVMU62IysuccTs.png",
                                    srcSet: "/framerusercontent.com/images/wfd4a9mj0norHVMU62IysuccTs.png?scale-down-to=1024 748w,/framerusercontent.com/images/wfd4a9mj0norHVMU62IysuccTs.png 844w"
                                },
                                className: "framer-k29zdr",
                                "data-framer-name": "potrait bulletin board - mobile 1",
                                name: "potrait bulletin board - mobile 1",
                                style: {
                                    rotate: -6
                                },
                                transformTemplate: ue,
                                children: e(d, {
                                    breakpoint: l,
                                    overrides: {
                                        mpYcwYHZQ: {
                                            children: e(s, {
                                                children: m("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "44px",
                                                        "--framer-text-alignment": "left"
                                                    },
                                                    children: ["01. CREATE WALLET", e("br", {}), "Download Phantom or your wallet of choice from the app store or Google Play for free. Desktop users, download the Google Chrome extension by going to Phantom.", e("br", {}), e("br", {}), "02. GET SOME SOLANA", e("br", {}), "Have SOLANA in your wallet to swap for $ww3. If you don\u2019t have any SOLANA, you can buy directly from Phantom, transfer from another wallet, or buy on another exchange and send it to your wallet.", e("br", {}), e("br", {}), "03. GO TO JUPITER", e("br", {}), "Connect to Jupiter. Connect to your wallet in chrome. Paste the $ww3 token address, select $ww3, and confirm. When Phantom prompts you for a wallet signature, sign to receive your $ww3 Tokens.", e("br", {}), e("br", {}), "Other Notes About Twench Token", e("br", {}), "- Fair Launch ", e("br", {}), "- One Billion Token Supply", e("br", {}), "- Zero Taxes On Buy/Sell"]
                                                })
                                            })
                                        },
                                        Nc9pLMbFI: {
                                            children: e(s, {
                                                children: m("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "29px",
                                                        "--framer-text-alignment": "left"
                                                    },
                                                    children: [e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: "01. CREATE WALLET"
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: e("br", {})
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: "Download Phantom or your wallet of choice from the app store or Google Play for free. Desktop users, download the Google Chrome extension by going to Phantom."
                                                    }), m("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: [e("br", {}), e("br", {})]
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: "02. GET SOME SOLANA"
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: e("br", {})
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: "Have SOLANA in your wallet to swap for $ww3. If you don\u2019t have any SOLANA, you can buy directly from Phantom, transfer from another wallet, or buy on another exchange and send it to your wallet."
                                                    }), m("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: [e("br", {}), e("br", {})]
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: "03. GO TO JUPITER"
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: e("br", {})
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: "Connect to Jupiter. Connect to your wallet in chrome. Paste the $ww3 token address, select $ww3, and confirm. When Phantom prompts you for a wallet signature, sign to receive your $ww3 Tokens."
                                                    }), m("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: [e("br", {}), e("br", {})]
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: "Other Notes About Twench Token"
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: e("br", {})
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: "- Fair Launch "
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: e("br", {})
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: "- One Billion Token Supply"
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: e("br", {})
                                                    }), e("span", {
                                                        style: {
                                                            "--framer-font-size": "31px"
                                                        },
                                                        children: "- Zero Taxes On Buy/Sell"
                                                    })]
                                                })
                                            })
                                        },
                                        TT90bygMu: {
                                            children: e(s, {
                                                children: m("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "15px",
                                                        "--framer-text-alignment": "left"
                                                    },
                                                    children: ["01. CREATE WALLET", e("br", {}), "Download Phantom or your wallet of choice from the app store or Google Play for free. Desktop users, download the Google Chrome extension by going to Phantom.", e("br", {}), e("br", {}), "02. GET SOME SOLANA", e("br", {}), "Have SOLANA in your wallet to swap for $ww3. If you don\u2019t have any SOLANA, you can buy directly from Phantom, transfer from another wallet, or buy on another exchange and send it to your wallet.", e("br", {}), e("br", {}), "03. GO TO JUPITER", e("br", {}), "Connect to Jupiter. Connect to your wallet in chrome. Paste the $ww3 token address, select $ww3, and confirm. When Phantom prompts you for a wallet signature, sign to receive your $ww3 Tokens.", e("br", {}), e("br", {}), "Other Notes About Twench Token", e("br", {}), "- Fair Launch ", e("br", {}), "- One Billion Token Supply", e("br", {}), "- Zero Taxes On Buy/Sell"]
                                                })
                                            })
                                        },
                                        ygqoKeA4e: {
                                            children: e(s, {
                                                children: m("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "34px",
                                                        "--framer-text-alignment": "left"
                                                    },
                                                    children: ["01. CREATE WALLET", e("br", {}), "Download Phantom or your wallet of choice from the app store or Google Play for free. Desktop users, download the Google Chrome extension by going to Phantom.", e("br", {}), e("br", {}), "02. GET SOME SOLANA", e("br", {}), "Have SOLANA in your wallet to swap for $ww3. If you don\u2019t have any SOLANA, you can buy directly from Phantom, transfer from another wallet, or buy on another exchange and send it to your wallet.", e("br", {}), e("br", {}), "03. GO TO JUPITER", e("br", {}), "Connect to Jupiter. Connect to your wallet in chrome. Paste the $ww3 token address, select $ww3, and confirm. When Phantom prompts you for a wallet signature, sign to receive your $ww3 Tokens.", e("br", {}), e("br", {}), "Other Notes About Twench Token", e("br", {}), "- Fair Launch ", e("br", {}), "- One Billion Token Supply", e("br", {}), "- Zero Taxes On Buy/Sell"]
                                                })
                                            })
                                        }
                                    },
                                    children: e(O, {
                                        __fromCanvasComponent: !0,
                                        children: e(s, {
                                            children: m("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "51px",
                                                    "--framer-text-alignment": "left"
                                                },
                                                children: ["01. CREATE WALLET", e("br", {}), "Download Phantom or your wallet of choice from the app store or Google Play for free. Desktop users, download the Google Chrome extension by going to Phantom.", e("br", {}), e("br", {}), "02. GET SOME SOLANA", e("br", {}), "Have SOLANA in your wallet to swap for $ww3. If you don\u2019t have any SOLANA, you can buy directly from Phantom, transfer from another wallet, or buy on another exchange and send it to your wallet.", e("br", {}), e("br", {}), "03. GO TO JUPITER", e("br", {}), "Connect to Jupiter. Connect to your wallet in chrome. Paste the $ww3 token address, select $ww3, and confirm. When Phantom prompts you for a wallet signature, sign to receive your $ww3 Tokens.", e("br", {}), e("br", {}), "Other Notes About Twench Token", e("br", {}), "- Fair Launch ", e("br", {}), "- One Billion Token Supply", e("br", {}), "- Zero Taxes On Buy/Sell"]
                                            })
                                        }),
                                        className: "framer-10he9jh",
                                        fonts: ["CUSTOM;Pixellari Medium"],
                                        style: {
                                            rotate: -3
                                        },
                                        verticalAlignment: "top",
                                        withExternalLayout: !0
                                    })
                                })
                            })
                        }), e(d, {
                            breakpoint: l,
                            overrides: {
                                mpYcwYHZQ: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: o(5198),
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "822px",
                                        src: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png",
                                        srcSet: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=512 512w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=1024 1024w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=2048 2048w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png 4000w"
                                    }
                                },
                                Nc9pLMbFI: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: o(3642),
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "288px",
                                        src: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png",
                                        srcSet: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=512 512w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=1024 1024w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=2048 2048w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png 4000w"
                                    },
                                    style: {
                                        rotate: 2
                                    }
                                },
                                TT90bygMu: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: o(4008),
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "197px",
                                        src: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png",
                                        srcSet: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=512 512w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=1024 1024w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=2048 2048w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png 4000w"
                                    },
                                    style: {
                                        rotate: 2
                                    }
                                },
                                ygqoKeA4e: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: o(3668),
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "641px",
                                        src: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png",
                                        srcSet: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=512 512w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=1024 1024w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=2048 2048w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png 4000w"
                                    }
                                }
                            },
                            children: e(T, {
                                background: {
                                    alt: "",
                                    fit: "fit",
                                    loading: o(6707),
                                    positionX: "center",
                                    positionY: "center",
                                    sizes: "1000px",
                                    src: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png",
                                    srcSet: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=512 512w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=1024 1024w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=2048 2048w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png 4000w"
                                },
                                className: "framer-f5s71l",
                                "data-framer-name": "Rocket Twench - Mobile 1",
                                name: "Rocket Twench - Mobile 1",
                                style: {
                                    rotate: -6
                                }
                            })
                        }), e(d, {
                            breakpoint: l,
                            overrides: {
                                mpYcwYHZQ: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: o(6078),
                                        sizes: "706px",
                                        src: "/framerusercontent.com/images/jSiKiE5vv92PT1tYzNGaKE93do.png",
                                        srcSet: "/framerusercontent.com/images/jSiKiE5vv92PT1tYzNGaKE93do.png 660w"
                                    }
                                },
                                Nc9pLMbFI: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: o(4848),
                                        sizes: "614px",
                                        src: "/framerusercontent.com/images/jSiKiE5vv92PT1tYzNGaKE93do.png",
                                        srcSet: "/framerusercontent.com/images/jSiKiE5vv92PT1tYzNGaKE93do.png 660w"
                                    },
                                    transformTemplate: void 0
                                },
                                TT90bygMu: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: o(4626),
                                        sizes: "328px",
                                        src: "/framerusercontent.com/images/jSiKiE5vv92PT1tYzNGaKE93do.png",
                                        srcSet: "/framerusercontent.com/images/jSiKiE5vv92PT1tYzNGaKE93do.png 660w"
                                    },
                                    transformTemplate: void 0
                                },
                                ygqoKeA4e: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: o(4350),
                                        sizes: "535px",
                                        src: "/framerusercontent.com/images/jSiKiE5vv92PT1tYzNGaKE93do.png",
                                        srcSet: "/framerusercontent.com/images/jSiKiE5vv92PT1tYzNGaKE93do.png 660w"
                                    }
                                }
                            },
                            children: e(T, {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: o(7844),
                                    sizes: "869px",
                                    src: "/framerusercontent.com/images/jSiKiE5vv92PT1tYzNGaKE93do.png",
                                    srcSet: "/framerusercontent.com/images/jSiKiE5vv92PT1tYzNGaKE93do.png 660w"
                                },
                                className: "framer-ndpaim",
                                "data-framer-name": "Twench Bagged - Mobile 1",
                                name: "Twench Bagged - Mobile 1",
                                transformTemplate: I
                            })
                        }), e(d, {
                            breakpoint: l,
                            overrides: {
                                mpYcwYHZQ: {
                                    children: m(s, {
                                        children: [e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "131.41px",
                                                "--framer-letter-spacing": "-0.04em",
                                                "--framer-line-height": "92.81%",
                                                "--framer-text-alignment": "center"
                                            },
                                            children: "HOW TO BUY "
                                        }), e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "131.41px",
                                                "--framer-letter-spacing": "-0.04em",
                                                "--framer-line-height": "92.81%",
                                                "--framer-text-alignment": "center"
                                            },
                                            children: "$ww3"
                                        })]
                                    })
                                },
                                Nc9pLMbFI: {
                                    children: m(s, {
                                        children: [e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "87.41px",
                                                "--framer-letter-spacing": "-0.04em",
                                                "--framer-line-height": "92.81%",
                                                "--framer-text-alignment": "center"
                                            },
                                            children: "HOW TO BUY "
                                        }), e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "87.41px",
                                                "--framer-letter-spacing": "-0.04em",
                                                "--framer-line-height": "92.81%",
                                                "--framer-text-alignment": "center"
                                            },
                                            children: "$ww3"
                                        })]
                                    })
                                },
                                TT90bygMu: {
                                    children: m(s, {
                                        children: [e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "58.41px",
                                                "--framer-letter-spacing": "-0.04em",
                                                "--framer-line-height": "92.81%",
                                                "--framer-text-alignment": "center"
                                            },
                                            children: "HOW TO BUY "
                                        }), e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "58.41px",
                                                "--framer-letter-spacing": "-0.04em",
                                                "--framer-line-height": "92.81%",
                                                "--framer-text-alignment": "center"
                                            },
                                            children: "$ww3"
                                        })]
                                    })
                                },
                                ygqoKeA4e: {
                                    children: m(s, {
                                        children: [e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "87.41px",
                                                "--framer-letter-spacing": "-0.04em",
                                                "--framer-line-height": "92.81%",
                                                "--framer-text-alignment": "center"
                                            },
                                            children: "HOW TO BUY "
                                        }), e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "87.41px",
                                                "--framer-letter-spacing": "-0.04em",
                                                "--framer-line-height": "92.81%",
                                                "--framer-text-alignment": "center"
                                            },
                                            children: "$ww3"
                                        })]
                                    })
                                }
                            },
                            children: e(O, {
                                __fromCanvasComponent: !0,
                                children: m(s, {
                                    children: [e("p", {
                                        style: {
                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                            "--framer-font-size": "173.41px",
                                            "--framer-letter-spacing": "-0.04em",
                                            "--framer-line-height": "92.81%",
                                            "--framer-text-alignment": "center"
                                        },
                                        children: "HOW TO BUY "
                                    }), e("p", {
                                        style: {
                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                            "--framer-font-size": "173.41px",
                                            "--framer-letter-spacing": "-0.04em",
                                            "--framer-line-height": "92.81%",
                                            "--framer-text-alignment": "center"
                                        },
                                        children: "$ww3"
                                    })]
                                }),
                                className: "framer-1rs7ydp",
                                "data-framer-name": "HOW TO BUY $ww3",
                                fonts: ["CUSTOM;Pixellari Medium"],
                                name: "HOW TO BUY $ww3",
                                transformTemplate: I,
                                verticalAlignment: "top",
                                withExternalLayout: !0
                            })
                        })]
                    }), m("div", {
                        className: "framer-4i3ckt",
                        "data-framer-name": "Video Trailer Section",
                        name: "Video Trailer Section",
                        children: [e("div", {
                            className: "framer-tbm7qq",
                            "data-framer-name": "Video",
                            name: "Video",
                            children: e(d, {
                                breakpoint: l,
                                overrides: {
                                    mpYcwYHZQ: {
                                        children: e(s, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "120.54px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "GAME TRAILER"
                                            })
                                        })
                                    },
                                    Nc9pLMbFI: {
                                        children: e(s, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "97.54px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "GAME TRAILER"
                                            })
                                        })
                                    },
                                    TT90bygMu: {
                                        children: m(s, {
                                            children: [e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "73.54px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "GAME"
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "73.54px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "TRAILER"
                                            })]
                                        })
                                    },
                                    ygqoKeA4e: {
                                        children: e(s, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "97.54px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "GAME TRAILER"
                                            })
                                        })
                                    }
                                },
                                children: e(O, {
                                    __fromCanvasComponent: !0,
                                    children: e(s, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "142.54px",
                                                "--framer-text-alignment": "center",
                                                "--framer-text-color": "rgb(255, 255, 255)"
                                            },
                                            children: "GAME TRAILER"
                                        })
                                    }),
                                    className: "framer-13xr4to",
                                    "data-framer-name": "GAME TRAILER",
                                    fonts: ["CUSTOM;Pixellari Medium"],
                                    name: "GAME TRAILER",
                                    verticalAlignment: "top",
                                    withExternalLayout: !0
                                })
                            })
                        }), e(Ie, {
                            children: e(Ne, {
                                className: "framer-jnn2km-container",
                                children: e(ke, {
                                    borderRadius: 0,
                                    bottomLeftRadius: 0,
                                    bottomRightRadius: 0,
                                    height: "100%",
                                    id: "STyUS1Pvu",
                                    isMixedBorderRadius: !1,
                                    isRed: !0,
                                    layoutId: "STyUS1Pvu",
                                    play: "Off",
                                    shouldMute: !0,
                                    style: {
                                        height: "100%",
                                        width: "100%"
                                    },
                                    thumbnail: "Off",
                                    topLeftRadius: 0,
                                    topRightRadius: 0,
                                    url: "https://www.youtube.com/watch?v=QD9ZzQUtskA",
                                    width: "100%"
                                })
                            })
                        }), e(d, {
                            breakpoint: l,
                            overrides: {
                                mpYcwYHZQ: {
                                    children: e(s, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "118.54px",
                                                "--framer-text-alignment": "center",
                                                "--framer-text-color": "rgb(255, 255, 255)"
                                            },
                                            children: "COMING TO\u2026"
                                        })
                                    })
                                },
                                Nc9pLMbFI: {
                                    children: e(s, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "95.54px",
                                                "--framer-text-alignment": "center",
                                                "--framer-text-color": "rgb(255, 255, 255)"
                                            },
                                            children: "COMING TO\u2026"
                                        })
                                    })
                                },
                                TT90bygMu: {
                                    children: m(s, {
                                        children: [e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "73.54px",
                                                "--framer-text-alignment": "center",
                                                "--framer-text-color": "rgb(255, 255, 255)"
                                            },
                                            children: "COMING"
                                        }), e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "73.54px",
                                                "--framer-text-alignment": "center",
                                                "--framer-text-color": "rgb(255, 255, 255)"
                                            },
                                            children: "TO:"
                                        })]
                                    })
                                },
                                ygqoKeA4e: {
                                    children: e(s, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                "--framer-font-size": "95.54px",
                                                "--framer-text-alignment": "center",
                                                "--framer-text-color": "rgb(255, 255, 255)"
                                            },
                                            children: "COMING TO\u2026"
                                        })
                                    })
                                }
                            },
                            children: e(O, {
                                __fromCanvasComponent: !0,
                                children: e(s, {
                                    children: e("p", {
                                        style: {
                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                            "--framer-font-size": "142.54px",
                                            "--framer-text-alignment": "center",
                                            "--framer-text-color": "rgb(255, 255, 255)"
                                        },
                                        children: "COMING TO\u2026"
                                    })
                                }),
                                className: "framer-hxwad5",
                                "data-framer-name": "COMING SOON TO",
                                fonts: ["CUSTOM;Pixellari Medium"],
                                name: "COMING SOON TO",
                                verticalAlignment: "top",
                                withExternalLayout: !0
                            })
                        }), m("div", {
                            className: "framer-15re2z8",
                            children: [e(d, {
                                breakpoint: l,
                                overrides: {
                                    mpYcwYHZQ: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 122,
                                            intrinsicWidth: 412,
                                            loading: o(4636),
                                            pixelHeight: 122,
                                            pixelWidth: 412,
                                            src: "/framerusercontent.com/images/J2T5ZrYLBuCb2jjvUxFGWkVAk.png"
                                        }
                                    },
                                    Nc9pLMbFI: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 122,
                                            intrinsicWidth: 412,
                                            loading: o(3436),
                                            pixelHeight: 122,
                                            pixelWidth: 412,
                                            src: "/framerusercontent.com/images/J2T5ZrYLBuCb2jjvUxFGWkVAk.png"
                                        }
                                    },
                                    TT90bygMu: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 122,
                                            intrinsicWidth: 412,
                                            loading: o(3769),
                                            pixelHeight: 122,
                                            pixelWidth: 412,
                                            src: "/framerusercontent.com/images/J2T5ZrYLBuCb2jjvUxFGWkVAk.png"
                                        }
                                    },
                                    ygqoKeA4e: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 122,
                                            intrinsicWidth: 412,
                                            loading: o(3222),
                                            pixelHeight: 122,
                                            pixelWidth: 412,
                                            src: "/framerusercontent.com/images/J2T5ZrYLBuCb2jjvUxFGWkVAk.png"
                                        }
                                    }
                                },
                                children: e(T, {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        intrinsicHeight: 122,
                                        intrinsicWidth: 412,
                                        loading: o(6255),
                                        pixelHeight: 122,
                                        pixelWidth: 412,
                                        src: "/framerusercontent.com/images/J2T5ZrYLBuCb2jjvUxFGWkVAk.png"
                                    },
                                    className: "framer-1of88op",
                                    "data-framer-name": "Google Play Large",
                                    name: "Google Play Large",
                                    transformTemplate: I
                                })
                            }), e(d, {
                                breakpoint: l,
                                overrides: {
                                    mpYcwYHZQ: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 237,
                                            intrinsicWidth: 800,
                                            loading: o(4635),
                                            pixelHeight: 237,
                                            pixelWidth: 800,
                                            sizes: "404px",
                                            src: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png",
                                            srcSet: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png?scale-down-to=512 512w,/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png 800w"
                                        }
                                    },
                                    Nc9pLMbFI: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 237,
                                            intrinsicWidth: 800,
                                            loading: o(3435),
                                            pixelHeight: 237,
                                            pixelWidth: 800,
                                            sizes: "351px",
                                            src: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png",
                                            srcSet: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png?scale-down-to=512 512w,/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png 800w"
                                        }
                                    },
                                    TT90bygMu: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 237,
                                            intrinsicWidth: 800,
                                            loading: o(3676),
                                            pixelHeight: 237,
                                            pixelWidth: 800,
                                            sizes: "254px",
                                            src: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png",
                                            srcSet: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png?scale-down-to=512 512w,/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png 800w"
                                        }
                                    },
                                    ygqoKeA4e: {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 237,
                                            intrinsicWidth: 800,
                                            loading: o(3221),
                                            pixelHeight: 237,
                                            pixelWidth: 800,
                                            sizes: "351px",
                                            src: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png",
                                            srcSet: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png?scale-down-to=512 512w,/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png 800w"
                                        }
                                    }
                                },
                                children: e(T, {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        intrinsicHeight: 237,
                                        intrinsicWidth: 800,
                                        loading: o(6254),
                                        pixelHeight: 237,
                                        pixelWidth: 800,
                                        sizes: "543px",
                                        src: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png",
                                        srcSet: "/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png?scale-down-to=512 512w,/framerusercontent.com/images/dluaGaOkOUS3sI8bvRLlV5xgBw.png 800w"
                                    },
                                    className: "framer-18h1bhp",
                                    "data-framer-name": "App Store Large",
                                    name: "App Store Large",
                                    transformTemplate: I
                                })
                            })]
                        })]
                    }), e(d, {
                        breakpoint: l,
                        overrides: {
                            mpYcwYHZQ: {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: o(1104),
                                    sizes: "100vw",
                                    src: "/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png",
                                    srcSet: "/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png?scale-down-to=1024 559w,/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png?scale-down-to=2048 1119w,/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png?scale-down-to=4096 2238w,/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png 2293w"
                                }
                            },
                            Nc9pLMbFI: {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: o(946),
                                    sizes: "100vw",
                                    src: "/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png",
                                    srcSet: "/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png?scale-down-to=1024 559w,/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png?scale-down-to=2048 1119w,/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png?scale-down-to=4096 2238w,/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png 2293w"
                                }
                            },
                            TT90bygMu: {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: o(878),
                                    sizes: "100vw",
                                    src: "/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png",
                                    srcSet: "/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png?scale-down-to=1024 559w,/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png?scale-down-to=2048 1119w,/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png?scale-down-to=4096 2238w,/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png 2293w"
                                }
                            },
                            ygqoKeA4e: {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: o(817),
                                    sizes: "100vw",
                                    src: "/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png",
                                    srcSet: "/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png?scale-down-to=1024 559w,/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png?scale-down-to=2048 1119w,/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png?scale-down-to=4096 2238w,/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png 2293w"
                                }
                            }
                        },
                        children: m(T, {
                            background: {
                                alt: "",
                                fit: "fill",
                                loading: o(1228),
                                sizes: "100vw",
                                src: "/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png",
                                srcSet: "/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png?scale-down-to=1024 559w,/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png?scale-down-to=2048 1119w,/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png?scale-down-to=4096 2238w,/framerusercontent.com/images/k51VSjB25VQXyYNgtIChPScbl9s.png 2293w"
                            },
                            className: "framer-zshfqr",
                            "data-framer-name": "Section 2-3",
                            name: "Section 2-3",
                            children: [m("div", {
                                className: "framer-qyppuh",
                                "data-framer-name": "Section 3",
                                name: "Section 3",
                                children: [m("div", {
                                    className: "framer-a4d81c",
                                    children: [e(Pe, {
                                        className: "framer-ub07di",
                                        "data-framer-name": "Rectangle 33",
                                        fill: "rgba(0,0,0,1)",
                                        intrinsicHeight: 763,
                                        intrinsicWidth: 1705,
                                        name: "Rectangle 33",
                                        svg: `<svg width="1705" height="763" viewBox="0 0 1705 763" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.586914 128.168C0.586914 57.6369 57.764 0.459961 128.295 0.459961H1576.65C1647.18 0.459961 1704.36 57.637 1704.36 128.168V634.601C1704.36 705.132 1647.18 762.309 1576.65 762.309H128.295C57.7638 762.309 0.586914 705.132 0.586914 634.601V128.168Z" fill="#688C65"/>
</svg>
`,
                                        withExternalLayout: !0
                                    }), e(d, {
                                        breakpoint: l,
                                        overrides: {
                                            mpYcwYHZQ: {
                                                children: m(s, {
                                                    children: [e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "42px",
                                                            "--framer-letter-spacing": "-0.02em",
                                                            "--framer-line-height": "1.6em",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "WW3 is a symbol of the daily grind, the relentless pursuit of financial freedom, and the determination to break free from life\u2019s limitations. Unlike other meme coins, WW3 brings a unique charm and relatable spirit through its mascot, a humanoid cat named WW3."
                                                    }), e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "42px",
                                                            "--framer-letter-spacing": "-0.02em",
                                                            "--framer-line-height": "1.6em",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "With WW3, The Goal Is To Create A Strong Community Of Like-Minded Individuals, "
                                                    }), e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "42px",
                                                            "--framer-letter-spacing": "-0.02em",
                                                            "--framer-line-height": "1.6em",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "And Together We Will Escape The WW3!"
                                                    })]
                                                })
                                            },
                                            Nc9pLMbFI: {
                                                children: m(s, {
                                                    children: [e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "27px",
                                                            "--framer-letter-spacing": "-0.02em",
                                                            "--framer-line-height": "1.6em",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "WW3 is a symbol of the daily grind, the relentless pursuit of financial freedom, and the determination to break free from life\u2019s limitations. Unlike other meme coins, WW3 brings a unique charm and relatable spirit through its mascot, a humanoid cat named WW3."
                                                    }), e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "25px",
                                                            "--framer-letter-spacing": "-0.02em",
                                                            "--framer-line-height": "1.6em",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: e("br", {
                                                            className: "trailing-break"
                                                        })
                                                    }), e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "27px",
                                                            "--framer-letter-spacing": "-0.02em",
                                                            "--framer-line-height": "1.6em",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "With WW3, The Goal Is To Create A Strong Community Of Like-Minded Individuals, "
                                                    }), e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "27px",
                                                            "--framer-letter-spacing": "-0.02em",
                                                            "--framer-line-height": "1.6em",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "And Together We Will Escape The WW3!"
                                                    })]
                                                })
                                            },
                                            TT90bygMu: {
                                                children: m(s, {
                                                    children: [e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "27px",
                                                            "--framer-letter-spacing": "-0.02em",
                                                            "--framer-line-height": "1.6em",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "WW3 is a symbol of the daily grind, the relentless pursuit of financial freedom, and the determination to break free from life\u2019s limitations. Unlike other meme coins, WW3 brings a unique charm and relatable spirit through its mascot, a humanoid cat named WW3."
                                                    }), e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "25px",
                                                            "--framer-letter-spacing": "-0.02em",
                                                            "--framer-line-height": "1.6em",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: e("br", {
                                                            className: "trailing-break"
                                                        })
                                                    }), e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "27px",
                                                            "--framer-letter-spacing": "-0.02em",
                                                            "--framer-line-height": "1.6em",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "With WW3, The Goal Is To Create A Strong Community Of Like-Minded Individuals, And "
                                                    }), e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "27px",
                                                            "--framer-letter-spacing": "-0.02em",
                                                            "--framer-line-height": "1.6em",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "Together We Will Escape The WW3!"
                                                    })]
                                                })
                                            },
                                            ygqoKeA4e: {
                                                children: m(s, {
                                                    children: [e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "32px",
                                                            "--framer-letter-spacing": "-0.02em",
                                                            "--framer-line-height": "1.6em",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "WW3 is a symbol of the daily grind, the relentless pursuit of financial freedom, and the determination to break free from life\u2019s limitations. Unlike other meme coins, WW3 brings a unique charm and relatable spirit through its mascot, a humanoid cat named WW3."
                                                    }), e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "32px",
                                                            "--framer-letter-spacing": "-0.02em",
                                                            "--framer-line-height": "1.6em",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "With WW3, The Goal Is To Create A Strong Community Of Like-Minded Individuals, "
                                                    }), e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "32px",
                                                            "--framer-letter-spacing": "-0.02em",
                                                            "--framer-line-height": "1.6em",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "And Together We Will Escape The WW3!"
                                                    })]
                                                })
                                            }
                                        },
                                        children: e(O, {
                                            __fromCanvasComponent: !0,
                                            children: m(s, {
                                                children: [e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "61px",
                                                        "--framer-letter-spacing": "-0.02em",
                                                        "--framer-line-height": "1.6em",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "WW3 is a symbol of the daily grind, the relentless pursuit of financial freedom, and the determination to break free from life\u2019s limitations. Unlike other meme coins, WW3 brings a unique charm and relatable spirit through its mascot, a humanoid cat named WW3."
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "61px",
                                                        "--framer-letter-spacing": "-0.02em",
                                                        "--framer-line-height": "1.6em",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "With WW3, The Goal Is To Create A Strong Community Of Like-Minded Individuals, "
                                                }), e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "61px",
                                                        "--framer-letter-spacing": "-0.02em",
                                                        "--framer-line-height": "1.6em",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "And Together We Will Escape The WW3!"
                                                })]
                                            }),
                                            className: "framer-t45a93",
                                            fonts: ["CUSTOM;Pixellari Medium"],
                                            verticalAlignment: "top",
                                            withExternalLayout: !0
                                        })
                                    })]
                                }), e(d, {
                                    breakpoint: l,
                                    overrides: {
                                        mpYcwYHZQ: {
                                            background: {
                                                alt: "",
                                                fit: "stretch",
                                                loading: o(2713),
                                                positionX: "center",
                                                positionY: "center",
                                                sizes: "932px",
                                                src: "/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png",
                                                srcSet: "/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png?scale-down-to=1024 1004w,/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png?scale-down-to=2048 2009w,/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png 3220w"
                                            }
                                        },
                                        Nc9pLMbFI: {
                                            background: {
                                                alt: "",
                                                fit: "stretch",
                                                loading: o(2297),
                                                positionX: "center",
                                                positionY: "center",
                                                sizes: "446px",
                                                src: "/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png",
                                                srcSet: "/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png?scale-down-to=1024 1004w,/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png?scale-down-to=2048 2009w,/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png 3220w"
                                            }
                                        },
                                        TT90bygMu: {
                                            background: {
                                                alt: "",
                                                fit: "stretch",
                                                loading: o(2646),
                                                positionX: "center",
                                                positionY: "center",
                                                sizes: "389px",
                                                src: "/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png",
                                                srcSet: "/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png?scale-down-to=1024 1004w,/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png?scale-down-to=2048 2009w,/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png 3220w"
                                            }
                                        },
                                        ygqoKeA4e: {
                                            background: {
                                                alt: "",
                                                fit: "stretch",
                                                loading: o(2095),
                                                positionX: "center",
                                                positionY: "center",
                                                sizes: "446px",
                                                src: "/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png",
                                                srcSet: "/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png?scale-down-to=1024 1004w,/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png?scale-down-to=2048 2009w,/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png 3220w"
                                            }
                                        }
                                    },
                                    children: e(T, {
                                        background: {
                                            alt: "",
                                            fit: "stretch",
                                            loading: o(3596),
                                            positionX: "center",
                                            positionY: "center",
                                            sizes: "1274px",
                                            src: "/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png",
                                            srcSet: "/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png?scale-down-to=1024 1004w,/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png?scale-down-to=2048 2009w,/framerusercontent.com/images/6ciBzqsBrOWrpyoSsyrnMM6q5E.png 3220w"
                                        },
                                        className: "framer-c5oyly",
                                        "data-framer-name": "Twench on Bull",
                                        name: "Twench on Bull",
                                        transformTemplate: I
                                    })
                                }), e(d, {
                                    breakpoint: l,
                                    overrides: {
                                        mpYcwYHZQ: {
                                            children: e(s, {
                                                children: e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "192.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)",
                                                        "--framer-text-stroke-color": "rgba(0, 0, 0, 1)",
                                                        "--framer-text-stroke-width": "7px"
                                                    },
                                                    children: "ABOUT"
                                                })
                                            })
                                        },
                                        Nc9pLMbFI: {
                                            children: e(s, {
                                                children: e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "108.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)",
                                                        "--framer-text-stroke-color": "rgba(0, 0, 0, 1)",
                                                        "--framer-text-stroke-width": "3px"
                                                    },
                                                    children: "ABOUT"
                                                })
                                            })
                                        },
                                        TT90bygMu: {
                                            children: e(s, {
                                                children: e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "86.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)",
                                                        "--framer-text-stroke-color": "rgba(0, 0, 0, 1)",
                                                        "--framer-text-stroke-width": "3px"
                                                    },
                                                    children: "ABOUT"
                                                })
                                            })
                                        },
                                        ygqoKeA4e: {
                                            children: e(s, {
                                                children: e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "143.11px",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)",
                                                        "--framer-text-stroke-color": "rgba(0, 0, 0, 1)",
                                                        "--framer-text-stroke-width": "5px"
                                                    },
                                                    children: "ABOUT"
                                                })
                                            })
                                        }
                                    },
                                    children: e(O, {
                                        __fromCanvasComponent: !0,
                                        children: e(s, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "272.11px",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)",
                                                    "--framer-text-stroke-color": "rgba(0, 0, 0, 1)",
                                                    "--framer-text-stroke-width": "12px"
                                                },
                                                children: "ABOUT"
                                            })
                                        }),
                                        className: "framer-1j0yi9h",
                                        "data-framer-name": "ABOUT",
                                        fonts: ["CUSTOM;Pixellari Medium"],
                                        name: "ABOUT",
                                        verticalAlignment: "top",
                                        withExternalLayout: !0
                                    })
                                })]
                            }), m("div", {
                                className: "framer-13ikrq1",
                                "data-framer-name": "Section 2",
                                name: "Section 2",
                                children: [e(d, {
                                    breakpoint: l,
                                    overrides: {
                                        mpYcwYHZQ: {
                                            background: {
                                                alt: "",
                                                fit: "fill",
                                                loading: o(1245.5),
                                                sizes: "837px",
                                                src: "/framerusercontent.com/images/mwblnSbp7RERVEovgqCHRr7e4mU.png",
                                                srcSet: "/framerusercontent.com/images/mwblnSbp7RERVEovgqCHRr7e4mU.png?scale-down-to=512 512w,/framerusercontent.com/images/mwblnSbp7RERVEovgqCHRr7e4mU.png 877w"
                                            },
                                            transformTemplate: void 0
                                        },
                                        Nc9pLMbFI: {
                                            background: {
                                                alt: "",
                                                fit: "fill",
                                                loading: o(1314),
                                                sizes: "429px",
                                                src: "/framerusercontent.com/images/mwblnSbp7RERVEovgqCHRr7e4mU.png",
                                                srcSet: "/framerusercontent.com/images/mwblnSbp7RERVEovgqCHRr7e4mU.png?scale-down-to=512 512w,/framerusercontent.com/images/mwblnSbp7RERVEovgqCHRr7e4mU.png 877w"
                                            },
                                            transformTemplate: void 0
                                        },
                                        TT90bygMu: {
                                            background: {
                                                alt: "",
                                                fit: "fill",
                                                loading: o(1377),
                                                sizes: "298px",
                                                src: "/framerusercontent.com/images/mwblnSbp7RERVEovgqCHRr7e4mU.png",
                                                srcSet: "/framerusercontent.com/images/mwblnSbp7RERVEovgqCHRr7e4mU.png?scale-down-to=512 512w,/framerusercontent.com/images/mwblnSbp7RERVEovgqCHRr7e4mU.png 877w"
                                            },
                                            transformTemplate: void 0
                                        },
                                        ygqoKeA4e: {
                                            background: {
                                                alt: "",
                                                fit: "fill",
                                                loading: o(940),
                                                sizes: "589px",
                                                src: "/framerusercontent.com/images/mwblnSbp7RERVEovgqCHRr7e4mU.png",
                                                srcSet: "/framerusercontent.com/images/mwblnSbp7RERVEovgqCHRr7e4mU.png?scale-down-to=512 512w,/framerusercontent.com/images/mwblnSbp7RERVEovgqCHRr7e4mU.png 877w"
                                            },
                                            transformTemplate: void 0
                                        }
                                    },
                                    children: e(T, {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            loading: o(1350.5000000000005),
                                            sizes: "1147px",
                                            src: "/framerusercontent.com/images/mwblnSbp7RERVEovgqCHRr7e4mU.png",
                                            srcSet: "/framerusercontent.com/images/mwblnSbp7RERVEovgqCHRr7e4mU.png?scale-down-to=512 512w,/framerusercontent.com/images/mwblnSbp7RERVEovgqCHRr7e4mU.png 877w"
                                        },
                                        className: "framer-16zpp0i",
                                        "data-framer-name": "President Twench - tablet 1",
                                        name: "President Twench - tablet 1",
                                        transformTemplate: ue
                                    })
                                }), e("div", {
                                    className: "framer-9krh0w",
                                    "data-framer-name": "Text section 2",
                                    name: "Text section 2",
                                    children: e(d, {
                                        breakpoint: l,
                                        overrides: {
                                            mpYcwYHZQ: {
                                                children: e(s, {
                                                    children: e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "64.16px",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "WW3 is a meme coin that goes beyond jokes and hype, representing resilience, teamwork, and the quest for financial independence. Whether you're a seasoned hustler or someone looking for the next big opportunity, WW3 is designed for those who are ready to escape the trenches and achieve their dreams."
                                                    })
                                                })
                                            },
                                            Nc9pLMbFI: {
                                                children: e(s, {
                                                    children: e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "40.16px",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "WW3 is a meme coin that goes beyond jokes and hype, representing resilience, teamwork, and the quest for financial independence. Whether you're a seasoned hustler or someone looking for the next big opportunity, WW3 is designed for those who are ready to escape the trenches and achieve their dreams."
                                                    })
                                                })
                                            },
                                            TT90bygMu: {
                                                children: e(s, {
                                                    children: e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "29.16px",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "WW3 is a meme coin that goes beyond jokes and hype, representing resilience, teamwork, and the quest for financial independence. Whether you're a seasoned hustler or someone looking for the next big opportunity, WW3 is designed for those who are ready to escape the trenches and achieve their dreams."
                                                    })
                                                })
                                            },
                                            ygqoKeA4e: {
                                                children: e(s, {
                                                    children: e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                            "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                            "--framer-font-size": "49.16px",
                                                            "--framer-text-color": "rgb(255, 255, 255)"
                                                        },
                                                        children: "WW3 is a meme coin that goes beyond jokes and hype, representing resilience, teamwork, and the quest for financial independence. Whether you're a seasoned hustler or someone looking for the next big opportunity, WW3 is designed for those who are ready to escape the trenches and achieve their dreams."
                                                    })
                                                })
                                            }
                                        },
                                        children: e(O, {
                                            __fromCanvasComponent: !0,
                                            children: e(s, {
                                                children: e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "82.16px",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "WW3 is a meme coin that goes beyond jokes and hype, representing resilience, teamwork, and the quest for financial independence. Whether you're a seasoned hustler or someone looking for the next big opportunity, WW3 is designed for those who are ready to escape the trenches and achieve their dreams."
                                                })
                                            }),
                                            className: "framer-15iwoo",
                                            "data-framer-name": "A Token Designed For Those Who Hustle Day And Night, Driven By The Goal Of Financial Freedom. Today Is Our Day To Rise Up And Break Free From The Trenches!",
                                            fonts: ["CUSTOM;Pixellari Medium"],
                                            name: "A Token Designed For Those Who Hustle Day And Night, Driven By The Goal Of Financial Freedom. Today Is Our Day To Rise Up And Break Free From The Trenches!",
                                            verticalAlignment: "top",
                                            withExternalLayout: !0
                                        })
                                    })
                                })]
                            })]
                        })
                    }), e("div", {
                        className: "framer-1i5i4lj",
                        "data-framer-name": "Rolling banner group",
                        name: "Rolling banner group",
                        children: e("div", {
                            className: "framer-1e4lukx",
                            "data-framer-name": "Rectangle 24",
                            name: "Rectangle 24",
                            children: e(Ie, {
                                children: e(Ne, {
                                    className: "framer-664t7b-container",
                                    children: e(Me, {
                                        alignment: "center",
                                        direction: "left",
                                        fadeOptions: {
                                            fadeAlpha: 0,
                                            fadeContent: !0,
                                            fadeInset: 0,
                                            fadeWidth: 40,
                                            overflow: !1
                                        },
                                        gap: 30,
                                        height: "100%",
                                        hoverFactor: 1,
                                        id: "fpY2RjJRd",
                                        layoutId: "fpY2RjJRd",
                                        padding: 11,
                                        paddingBottom: 11,
                                        paddingLeft: 11,
                                        paddingPerSide: !1,
                                        paddingRight: 11,
                                        paddingTop: 11,
                                        sizingOptions: {
                                            heightType: !0,
                                            widthType: !0
                                        },
                                        slots: [m(F.div, {
                                            className: "framer-1gsm8i2",
                                            "data-framer-name": "Rolling banner assets",
                                            name: "Rolling banner assets",
                                            children: [e(T, {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    src: "/framerusercontent.com/images/4bnFK6vJTQsGpqjmVJilYRnywsE.png"
                                                },
                                                className: "framer-k5ewiy",
                                                "data-framer-name": "dextools",
                                                name: "dextools"
                                            }), e(T, {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    src: "/framerusercontent.com/images/bVh7ccXBqbUJwNOmvuwOL5CIlc.png"
                                                },
                                                className: "framer-1iq5sa1",
                                                "data-framer-name": "dexscreener+logo_transparent",
                                                name: "dexscreener+logo_transparent"
                                            })]
                                        }), m(F.div, {
                                            className: "framer-1gsm8i2",
                                            "data-framer-name": "Rolling banner assets",
                                            name: "Rolling banner assets",
                                            children: [e(T, {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    src: "/framerusercontent.com/images/4bnFK6vJTQsGpqjmVJilYRnywsE.png"
                                                },
                                                className: "framer-k5ewiy",
                                                "data-framer-name": "dextools",
                                                name: "dextools"
                                            }), e(T, {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    src: "/framerusercontent.com/images/bVh7ccXBqbUJwNOmvuwOL5CIlc.png"
                                                },
                                                className: "framer-1iq5sa1",
                                                "data-framer-name": "dexscreener+logo_transparent",
                                                name: "dexscreener+logo_transparent"
                                            })]
                                        })],
                                        speed: 100,
                                        style: {
                                            height: "100%",
                                            width: "100%"
                                        },
                                        width: "100%"
                                    })
                                })
                            })
                        })
                    }), m(T, {
                        background: {
                            alt: "",
                            fit: "fill",
                            loading: o(-3),
                            sizes: "100vw",
                            src: "/framerusercontent.com/images/iZKmQaDjW3vgUrAQeYPxZwmhEA.jpg",
                            srcSet: "/framerusercontent.com/images/iZKmQaDjW3vgUrAQeYPxZwmhEA.jpg?scale-down-to=512 512w,/framerusercontent.com/images/iZKmQaDjW3vgUrAQeYPxZwmhEA.jpg?scale-down-to=1024 1024w,/framerusercontent.com/images/iZKmQaDjW3vgUrAQeYPxZwmhEA.jpg 1698w"
                        },
                        className: "framer-1k67jhj",
                        "data-framer-name": "Section 1",
                        name: "Section 1",
                        children: [e("div", {
                            className: "framer-aq5oa3",
                            "data-framer-name": "Twench Logo Text",
                            name: "Twench Logo Text",
                            children: e("div", {
                                className: "framer-1fbbfhf",
                                "data-framer-name": "Frame 7",
                                name: "Frame 7",
                                children: e(d, {
                                    breakpoint: l,
                                    overrides: {
                                        mpYcwYHZQ: {
                                            children: e(s, {
                                                children: e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "346.66px",
                                                        "--framer-letter-spacing": "-0.06em",
                                                        "--framer-line-height": "1.3em",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)",
                                                        "--framer-text-stroke-color": "rgba(0, 0, 0, 1)",
                                                        "--framer-text-stroke-width": "15px"
                                                    },
                                                    children: "$ww3"
                                                })
                                            })
                                        },
                                        Nc9pLMbFI: {
                                            children: e(s, {
                                                children: e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "187.66px",
                                                        "--framer-letter-spacing": "-0.06em",
                                                        "--framer-line-height": "1.3em",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)",
                                                        "--framer-text-stroke-color": "rgba(0, 0, 0, 1)",
                                                        "--framer-text-stroke-width": "9px"
                                                    },
                                                    children: "$ww3"
                                                })
                                            })
                                        },
                                        TT90bygMu: {
                                            children: e(s, {
                                                children: e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "88.66px",
                                                        "--framer-letter-spacing": "-0.06em",
                                                        "--framer-line-height": "1.3em",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)",
                                                        "--framer-text-stroke-color": "rgba(0, 0, 0, 1)",
                                                        "--framer-text-stroke-width": "4px"
                                                    },
                                                    children: "$ww3"
                                                })
                                            })
                                        },
                                        ygqoKeA4e: {
                                            children: e(s, {
                                                children: e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                        "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                        "--framer-font-size": "234.66px",
                                                        "--framer-letter-spacing": "-0.06em",
                                                        "--framer-line-height": "1.3em",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)",
                                                        "--framer-text-stroke-color": "rgba(0, 0, 0, 1)",
                                                        "--framer-text-stroke-width": "11px"
                                                    },
                                                    children: "$ww3"
                                                })
                                            })
                                        }
                                    },
                                    children: e(wn, {
                                        __fromCanvasComponent: !0,
                                        animate: Ln,
                                        children: e(s, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1BpeGVsbGFyaSBNZWRpdW0=",
                                                    "--framer-font-family": '"Pixellari Medium", "Pixellari Medium Placeholder", sans-serif',
                                                    "--framer-font-size": "436.66px",
                                                    "--framer-letter-spacing": "-0.06em",
                                                    "--framer-line-height": "1.3em",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)",
                                                    "--framer-text-stroke-color": "rgba(0, 0, 0, 1)",
                                                    "--framer-text-stroke-width": "19px"
                                                },
                                                children: "$ww3"
                                            })
                                        }),
                                        className: "framer-1qcg652",
                                        "data-framer-appear-id": "1qcg652",
                                        "data-framer-name": "$ww3",
                                        fonts: ["CUSTOM;Pixellari Medium"],
                                        initial: In,
                                        name: "$ww3",
                                        optimized: !0,
                                        verticalAlignment: "top",
                                        withExternalLayout: !0
                                    })
                                })
                            })
                        }), Y() && e(d, {
                            breakpoint: l,
                            overrides: {
                                ygqoKeA4e: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: o(-302.4999999999999),
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "144px",
                                        src: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png",
                                        srcSet: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=512 512w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=1024 1024w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=2048 2048w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png 4000w"
                                    }
                                }
                            },
                            children: e(De, {
                                animate: Tr,
                                background: {
                                    alt: "",
                                    fit: "fit",
                                    positionX: "center",
                                    positionY: "center",
                                    src: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png",
                                    srcSet: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=512 512w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=1024 1024w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=2048 2048w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png 4000w"
                                },
                                className: "framer-cfbzv3 hidden-1f09pxs hidden-8ihev5 hidden-1gr3o8j hidden-1r4ihcw",
                                "data-framer-appear-id": "cfbzv3",
                                "data-framer-name": "Rocket Twench - Mobile 1",
                                initial: En,
                                name: "Rocket Twench - Mobile 1",
                                optimized: !0,
                                style: {
                                    rotate: 9
                                },
                                transformTemplate: ue
                            })
                        }), L() && e(d, {
                            breakpoint: l,
                            overrides: {
                                mpYcwYHZQ: {
                                    initial: Fn
                                },
                                Nc9pLMbFI: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: o(-323.36477115117873),
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "183px",
                                        src: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png",
                                        srcSet: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=512 512w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=1024 1024w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=2048 2048w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png 4000w"
                                    },
                                    initial: Vr,
                                    transformTemplate: ue
                                },
                                TT90bygMu: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: o(-322.99999999999983),
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "183px",
                                        src: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png",
                                        srcSet: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=512 512w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=1024 1024w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=2048 2048w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png 4000w"
                                    },
                                    initial: Vr,
                                    transformTemplate: ue
                                }
                            },
                            children: e(De, {
                                animate: Tr,
                                background: {
                                    alt: "",
                                    fit: "fit",
                                    loading: o(-476.9999999999998),
                                    positionX: "center",
                                    positionY: "center",
                                    sizes: "273px",
                                    src: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png",
                                    srcSet: "/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=512 512w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=1024 1024w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png?scale-down-to=2048 2048w,/framerusercontent.com/images/fu4FXbXroxfV9UmYe3L3od0vns.png 4000w"
                                },
                                className: "framer-1vfx0n2 hidden-j5l42t",
                                "data-framer-appear-id": "1vfx0n2",
                                "data-framer-name": "Rocket Twench - Mobile 1",
                                initial: Rn,
                                name: "Rocket Twench - Mobile 1",
                                optimized: !0,
                                style: {
                                    rotate: 9
                                }
                            })
                        }), e(d, {
                            breakpoint: l,
                            overrides: {
                                mpYcwYHZQ: {
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: o(271),
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "1429px",
                                        src: "/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png",
                                        srcSet: "/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png?scale-down-to=512 512w,/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png?scale-down-to=1024 1024w,/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png?scale-down-to=2048 2048w,/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png 3090w"
                                    }
                                },
                                Nc9pLMbFI: {
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: o(360),
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "971px",
                                        src: "/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png",
                                        srcSet: "/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png?scale-down-to=512 512w,/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png?scale-down-to=1024 1024w,/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png?scale-down-to=2048 2048w,/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png 3090w"
                                    },
                                    transformTemplate: I
                                },
                                TT90bygMu: {
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: o(443),
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "690px",
                                        src: "/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png",
                                        srcSet: "/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png?scale-down-to=512 512w,/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png?scale-down-to=1024 1024w,/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png?scale-down-to=2048 2048w,/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png 3090w"
                                    },
                                    transformTemplate: I
                                },
                                ygqoKeA4e: {
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: o(258),
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "921px",
                                        src: "/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png",
                                        srcSet: "/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png?scale-down-to=512 512w,/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png?scale-down-to=1024 1024w,/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png?scale-down-to=2048 2048w,/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png 3090w"
                                    },
                                    transformTemplate: I
                                }
                            },
                            children: e(De, {
                                animate: Bn,
                                background: {
                                    alt: "",
                                    fit: "stretch",
                                    loading: o(338),
                                    positionX: "center",
                                    positionY: "center",
                                    sizes: "1544px",
                                    src: "/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png",
                                    srcSet: "/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png?scale-down-to=512 512w,/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png?scale-down-to=1024 1024w,/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png?scale-down-to=2048 2048w,/framerusercontent.com/images/WsmstUwj59jTzeXx3fWUaHSpfpw.png 3090w"
                                },
                                className: "framer-4lrtze",
                                "data-framer-appear-id": "4lrtze",
                                "data-framer-name": "tank-01 1 1",
                                initial: Wn,
                                name: "tank-01 1 1",
                                optimized: !0,
                                children: e(d, {
                                    breakpoint: l,
                                    overrides: {
                                        mpYcwYHZQ: {
                                            background: {
                                                alt: "",
                                                fit: "fill",
                                                loading: o(619.5000000000002),
                                                src: "/framerusercontent.com/images/jSeANIet8Fus2EiFrNAKaJw2OE.png"
                                            }
                                        },
                                        Nc9pLMbFI: {
                                            background: {
                                                alt: "",
                                                fit: "fill",
                                                loading: o(559.0000000000001),
                                                src: "/framerusercontent.com/images/jSeANIet8Fus2EiFrNAKaJw2OE.png"
                                            }
                                        },
                                        TT90bygMu: {
                                            background: {
                                                alt: "",
                                                fit: "fill",
                                                loading: o(502.0000000000001),
                                                src: "/framerusercontent.com/images/jSeANIet8Fus2EiFrNAKaJw2OE.png"
                                            }
                                        },
                                        ygqoKeA4e: {
                                            background: {
                                                alt: "",
                                                fit: "fill",
                                                loading: o(440.5000000000001),
                                                src: "/framerusercontent.com/images/jSeANIet8Fus2EiFrNAKaJw2OE.png"
                                            }
                                        }
                                    },
                                    children: e(De, {
                                        animate: zn,
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            loading: o(706.5000000000002),
                                            src: "/framerusercontent.com/images/jSeANIet8Fus2EiFrNAKaJw2OE.png"
                                        },
                                        className: "framer-1gzx6ca",
                                        "data-framer-appear-id": "1gzx6ca",
                                        "data-framer-name": "Twench Stare - tablet 1",
                                        initial: Cn,
                                        name: "Twench Stare - tablet 1",
                                        optimized: !0,
                                        transformTemplate: ue
                                    })
                                })
                            })
                        }), m("div", {
                            className: "framer-u24jq8",
                            "data-framer-name": "Buttons",
                            name: "Buttons",
                            children: [e(d, {
                                breakpoint: l,
                                overrides: {
                                    mpYcwYHZQ: {
                                        y: 484.93006993007003
                                    },
                                    Nc9pLMbFI: {
                                        y: 482.37062937062944
                                    },
                                    TT90bygMu: {
                                        y: 140.00000000000006
                                    },
                                    ygqoKeA4e: {
                                        y: 316.60139860139867
                                    }
                                },
                                children: e(Ie, {
                                    height: 84,
                                    width: "345px",
                                    y: 553.0000000000001,
                                    children: e(Ne, {
                                        className: "framer-1l8r8w3-container",
                                        children: e(kt, {
                                            height: "100%",
                                            id: "mPTFOsINh",
                                            layoutId: "mPTFOsINh",
                                            style: {
                                                height: "100%",
                                                width: "100%"
                                            },
                                            width: "100%"
                                        })
                                    })
                                })
                            }), e(d, {
                                breakpoint: l,
                                overrides: {
                                    mpYcwYHZQ: {
                                        y: 581.9545454545455
                                    },
                                    Nc9pLMbFI: {
                                        y: 561.5909090909091
                                    },
                                    TT90bygMu: {
                                        y: 219.50000000000006
                                    },
                                    ygqoKeA4e: {
                                        y: 404.5909090909092
                                    }
                                },
                                children: e(Ie, {
                                    height: 85,
                                    width: "344px",
                                    y: 666.5000000000001,
                                    children: e(Ne, {
                                        className: "framer-kgl7cy-container",
                                        children: e(Mt, {
                                            height: "100%",
                                            id: "MRZ4youE7",
                                            layoutId: "MRZ4youE7",
                                            style: {
                                                height: "100%",
                                                width: "100%"
                                            },
                                            width: "100%"
                                        })
                                    })
                                })
                            })]
                        })]
                    })]
                }), e("div", {
                    className: $(Pr, ...B),
                    id: "overlay"
                })]
            })
        })
    }),
    _n = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", `.${We.bodyClassName}-framer-IPLYK { background: white; }`, ".framer-IPLYK.framer-l4uhb2, .framer-IPLYK .framer-l4uhb2 { display: block; }", ".framer-IPLYK.framer-1f09pxs { background-color: #ffffff; cursor: default; height: 13696px; overflow: hidden; position: relative; width: 2293px; }", ".framer-IPLYK .framer-1nmaom6 { background-color: #000000; flex: none; height: 510px; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 13186px; }", ".framer-IPLYK .framer-1jw8txq { --framer-paragraph-spacing: 0px; bottom: 36px; flex: none; height: auto; left: 50%; position: absolute; transform: translateX(-50%); white-space: pre; width: auto; }", ".framer-IPLYK .framer-15inhzi { bottom: 129px; flex: none; height: 139px; left: calc(49.97819450501529% - 1299px / 2); overflow: visible; position: absolute; width: 1299px; }", ".framer-IPLYK .framer-av3edz { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 0px; position: absolute; top: 0px; white-space: pre; width: auto; }", ".framer-IPLYK .framer-gydx4a { flex: none; height: 161px; left: calc(50.02180549498476% - 1234px / 2); overflow: hidden; position: absolute; top: 42px; width: 1234px; }", ".framer-IPLYK .framer-1g8wox3 { aspect-ratio: 3.377049180327869 / 1; border-bottom-left-radius: 21px; border-bottom-right-radius: 21px; border-top-left-radius: 21px; border-top-right-radius: 21px; flex: none; height: var(--framer-aspect-ratio-supported, 160px); left: 0px; overflow: visible; position: absolute; top: 0px; width: 540px; }", ".framer-IPLYK .framer-19a5c97 { aspect-ratio: 3.3755274261603376 / 1; border-bottom-left-radius: 21px; border-bottom-right-radius: 21px; border-top-left-radius: 21px; border-top-right-radius: 21px; bottom: 0px; flex: none; overflow: visible; position: absolute; right: 0px; top: 0px; width: var(--framer-aspect-ratio-supported, 544px); }", ".framer-IPLYK .framer-12jr4tb { flex: none; height: 1890px; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 11296px; }", ".framer-IPLYK .framer-octr58 { aspect-ratio: 1.1016948506646302 / 1; bottom: 0px; flex: none; left: 51%; position: absolute; top: 0px; transform: translateX(-50%); width: var(--framer-aspect-ratio-supported, 2082px); }", ".framer-IPLYK .framer-ogeunm { flex: none; height: 2433px; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 8863px; }", ".framer-IPLYK .framer-d0eb3d { flex: none; height: 2208px; left: calc(47.841255996511144% - 1404px / 2); overflow: visible; position: absolute; top: calc(49.15741882449653% - 2208px / 2); width: 1404px; }", ".framer-IPLYK .framer-11zs897 { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 50%; position: absolute; top: 0px; transform: translateX(-50%); white-space: pre; width: auto; }", ".framer-IPLYK .framer-1n8nqgp { bottom: 415px; flex: none; height: 610px; left: calc(46.22507122507125% - 422px / 2); position: absolute; width: 422px; }", ".framer-IPLYK .framer-bxzjc3 { flex: none; height: 192px; left: calc(45.72649572649575% - 447px / 2); position: absolute; top: 732px; width: 447px; }", ".framer-IPLYK .framer-138a1op { flex: none; height: 240px; left: calc(29.843304843304864% - 562px / 2); position: absolute; top: 1634px; width: 562px; }", ".framer-IPLYK .framer-1d0qrxt { flex: none; height: 262px; left: calc(69.30199430199433% - 490px / 2); position: absolute; top: 2532px; width: 490px; }", ".framer-IPLYK .framer-dyl26u { flex: none; height: 424px; left: 124px; overflow: visible; position: absolute; top: 345px; width: 430px; }", ".framer-IPLYK .framer-10wkzax { aspect-ratio: 1.0155437687743087 / 1; background-color: #000000; flex: none; height: var(--framer-aspect-ratio-supported, 424px); left: 0px; position: absolute; top: 0px; width: 430px; }", ".framer-IPLYK .framer-1wutvwp { flex: none; height: 417px; left: 7px; overflow: hidden; position: absolute; top: 0px; width: 417px; }", ".framer-IPLYK .framer-14wd2a6 { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 442px); left: -11px; position: absolute; top: 9px; width: 441px; }", ".framer-IPLYK .framer-1m67zff { flex: none; height: 431px; left: 773px; overflow: visible; position: absolute; top: calc(46.55797101449278% - 431px / 2); width: 431px; }", ".framer-IPLYK .framer-srtvjw, .framer-IPLYK .framer-qvfzpv { aspect-ratio: 1 / 1; background-color: #000000; flex: none; height: var(--framer-aspect-ratio-supported, 431px); left: 0px; position: absolute; top: 0px; width: 430px; }", ".framer-IPLYK .framer-ahcdld, .framer-IPLYK .framer-ho8sdf { flex: none; height: 417px; left: 7px; overflow: hidden; position: absolute; top: 7px; width: 417px; }", ".framer-IPLYK .framer-ucxoxk { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 450px); left: -7px; position: absolute; top: -18px; width: 450px; }", ".framer-IPLYK .framer-1w9fhrc { bottom: 28px; flex: none; height: 431px; left: 791px; overflow: visible; position: absolute; width: 431px; }", ".framer-IPLYK .framer-1q1z5a8 { aspect-ratio: 1.4684210187611724 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 418px); left: -99px; position: absolute; top: 0px; width: 613px; }", ".framer-IPLYK .framer-km198c { bottom: 492px; flex: none; height: 417px; left: 101px; overflow: visible; position: absolute; width: 426px; }", ".framer-IPLYK .framer-1tmfyr1 { aspect-ratio: 1.0052908139154992 / 1; background-color: #000000; flex: none; height: var(--framer-aspect-ratio-supported, 415px); left: 9px; position: absolute; top: 0px; width: 417px; }", ".framer-IPLYK .framer-1fqm73h { flex: none; height: 417px; left: 0px; overflow: hidden; position: absolute; top: 0px; width: 417px; }", ".framer-IPLYK .framer-1103dnp { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 402px); left: 15px; position: absolute; top: 7px; width: 402px; }", ".framer-IPLYK .framer-6pjanq { --framer-paragraph-spacing: 0px; bottom: 206px; flex: none; height: auto; left: 70px; position: absolute; white-space: pre; width: auto; }", ".framer-IPLYK .framer-1raku13 { --framer-paragraph-spacing: 0px; bottom: 563px; flex: none; height: auto; position: absolute; right: 0px; white-space: pre; width: auto; }", ".framer-IPLYK .framer-1q1pphm { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 0px; position: absolute; top: 47%; transform: translateY(-50%); white-space: pre; width: auto; }", ".framer-IPLYK .framer-zosk2u { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 638px; position: absolute; top: 371px; white-space: pre; width: auto; }", ".framer-IPLYK .framer-1sk19tl { background-color: #ffffff; flex: none; height: 2357px; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 6506px; }", ".framer-IPLYK .framer-k29zdr { aspect-ratio: 0.7314286709505273 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 1917px); position: absolute; right: -19px; top: 55%; transform: translateY(-50%); width: 1402px; }", ".framer-IPLYK .framer-10he9jh { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: 1576px; left: calc(49.78601997146935% - 1008px / 2); position: absolute; top: calc(50.02608242044864% - 1576px / 2); white-space: pre-wrap; width: 1008px; word-break: break-word; word-wrap: break-word; }", ".framer-IPLYK .framer-f5s71l { flex: none; height: 1000px; left: -105px; position: absolute; top: calc(29.741196436147664% - 1000px / 2); width: 1000px; }", ".framer-IPLYK .framer-ndpaim { aspect-ratio: 0.9390862834902897 / 1; bottom: 94px; flex: none; height: var(--framer-aspect-ratio-supported, 926px); left: 29%; position: absolute; transform: translateX(-50%); width: 869px; }", ".framer-IPLYK .framer-1rs7ydp { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 50%; position: absolute; top: 60px; transform: translateX(-50%); white-space: pre; width: auto; }", ".framer-IPLYK .framer-4i3ckt { background-color: #000000; flex: none; height: 1612px; left: 0px; overflow: visible; position: absolute; right: 0px; top: 4894px; }", ".framer-IPLYK .framer-tbm7qq { flex: none; height: 156px; left: calc(50.02180549498476% - 986px / 2); overflow: visible; position: absolute; top: 42px; width: 986px; }", ".framer-IPLYK .framer-13xr4to { --framer-paragraph-spacing: 0px; bottom: 0px; flex: none; height: 156px; left: calc(50.00000000000002% - 986px / 2); position: absolute; white-space: pre-wrap; width: 986px; word-break: break-word; word-wrap: break-word; }", ".framer-IPLYK .framer-jnn2km-container { flex: none; height: 840px; left: calc(50.02180549498476% - 1494px / 2); position: absolute; top: 259px; width: 1494px; }", ".framer-IPLYK .framer-hxwad5 { --framer-paragraph-spacing: 0px; bottom: 313px; flex: none; height: 139px; left: calc(49.97819450501529% - 1241px / 2); position: absolute; white-space: pre-wrap; width: 1241px; word-break: break-word; word-wrap: break-word; }", ".framer-IPLYK .framer-15re2z8 { bottom: 91px; flex: none; height: 161px; left: calc(49.89097252507634% - 1141px / 2); overflow: hidden; position: absolute; width: 1141px; }", ".framer-IPLYK .framer-1of88op { aspect-ratio: 3.377049180327869 / 1; border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; bottom: 0px; flex: none; height: var(--framer-aspect-ratio-supported, 160px); left: 25%; overflow: visible; position: absolute; transform: translateX(-50%); width: 540px; }", ".framer-IPLYK .framer-18h1bhp { aspect-ratio: 3.3755274261603376 / 1; border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; bottom: 0px; flex: none; height: var(--framer-aspect-ratio-supported, 161px); left: 75%; overflow: visible; position: absolute; transform: translateX(-50%); width: 543px; }", ".framer-IPLYK .framer-zshfqr { flex: none; height: 3666px; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 1228px; }", ".framer-IPLYK .framer-qyppuh { bottom: 0px; flex: none; height: 2396px; left: 0px; overflow: hidden; position: absolute; right: 0px; }", ".framer-IPLYK .framer-a4d81c { flex: none; height: 972px; left: calc(50.76319232446579% - 2062px / 2); overflow: hidden; position: absolute; top: 295px; width: 2062px; }", ".framer-IPLYK .framer-ub07di { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; }", ".framer-IPLYK .framer-t45a93 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: 85.04398826979472vh; left: calc(49.175557710960256% - min(85%, 84.96605237633365%) / 2); max-height: 85%; max-width: 85%; position: absolute; top: calc(50.00000000000002% - min(85%, 85.04398826979472vh) / 2); white-space: pre-wrap; width: 85%; word-break: break-word; word-wrap: break-word; }", ".framer-IPLYK .framer-c5oyly { -webkit-filter: drop-shadow(82.5479965209961px 20.636999130249023px 9px rgba(0, 0, 0, 0.6)); aspect-ratio: 0.9811320361639198 / 1; bottom: 0px; filter: drop-shadow(82.5479965209961px 20.636999130249023px 9px rgba(0, 0, 0, 0.6)); flex: none; height: var(--framer-aspect-ratio-supported, 1299px); left: 28%; position: absolute; transform: translateX(-50%); width: 1274px; }", ".framer-IPLYK .framer-1j0yi9h { --framer-paragraph-spacing: 0px; flex: none; height: 258px; left: calc(50.76319232446579% - 1020px / 2); position: absolute; top: 0px; white-space: pre-wrap; width: 1020px; word-break: break-word; word-wrap: break-word; }", ".framer-IPLYK .framer-13ikrq1 { background-color: rgba(0, 0, 0, 0.85); flex: none; height: 1270px; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 0px; }", ".framer-IPLYK .framer-16zpp0i { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 1147px); left: 0px; position: absolute; top: 55%; transform: translateY(-50%); width: 1147px; }", ".framer-IPLYK .framer-9krh0w { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0.25); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 29px; height: 1146px; justify-content: center; left: 1005px; overflow: visible; padding: 0px; position: absolute; top: calc(51.417322834645695% - 1146px / 2); width: 55%; }", ".framer-IPLYK .framer-15iwoo { --framer-paragraph-spacing: 0px; flex: none; height: 1088px; position: relative; white-space: pre-wrap; width: 1200px; word-break: break-word; word-wrap: break-word; }", ".framer-IPLYK .framer-1i5i4lj { flex: none; height: 119px; left: calc(49.97819450501529% - 100% / 2); overflow: visible; position: absolute; top: 1109px; width: 100%; }", ".framer-IPLYK .framer-1e4lukx { background-color: #000000; bottom: 0px; flex: none; left: calc(49.97819450501529% - 100% / 2); position: absolute; top: 0px; width: 100%; }", ".framer-IPLYK .framer-664t7b-container { flex: none; height: 108px; left: calc(49.97819450501529% - 85.97675290588677% / 2); position: absolute; top: calc(50.42016806722691% - 108px / 2); width: 86%; }", ".framer-IPLYK .framer-1gsm8i2 { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 54px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }", ".framer-IPLYK .framer-h1hlfq { aspect-ratio: 3.6621620989672112 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 105px); position: relative; width: 382px; }", ".framer-IPLYK .framer-k5ewiy { aspect-ratio: 3.209677485466844 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 88px); position: relative; width: 281px; }", ".framer-IPLYK .framer-ijblwt { aspect-ratio: 4.026666753180557 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 106px); position: relative; width: 426px; }", ".framer-IPLYK .framer-1iq5sa1 { aspect-ratio: 3.960526331703775 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 88px); position: relative; width: 349px; }", ".framer-IPLYK .framer-1k67jhj { flex: none; height: 1112px; left: 0px; overflow: hidden; position: absolute; right: 0px; top: -3px; }", ".framer-IPLYK .framer-aq5oa3 { flex: none; height: 475px; left: calc(50.02180549498476% - 1644px / 2); overflow: visible; position: absolute; top: 81px; width: 1644px; }", ".framer-IPLYK .framer-1fbbfhf { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 33px; height: min-content; justify-content: center; left: 50%; overflow: visible; padding: 0px; position: absolute; top: 50%; transform: translate(-50%, -50%); width: min-content; }", ".framer-IPLYK .framer-1qcg652 { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre; width: auto; }", ".framer-IPLYK .framer-cfbzv3 { aspect-ratio: 0.5290697674418605 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 273px); left: 1540px; position: absolute; top: -23%; transform: translateY(-50%); width: 144px; }", ".framer-IPLYK .framer-1vfx0n2 { flex: none; height: 516px; left: 1943px; position: absolute; top: calc(-19.424460431654655% - 516px / 2); width: 273px; }", ".framer-IPLYK .framer-4lrtze { bottom: 0px; flex: none; height: 771px; left: calc(66.3323157435674% - 1544px / 2); position: absolute; width: 1544px; }", ".framer-IPLYK .framer-1gzx6ca { aspect-ratio: 1.0047169490675545 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 403px); position: absolute; right: 214px; top: 74%; transform: translateY(-50%); width: 405px; }", ".framer-IPLYK .framer-u24jq8 { bottom: 127px; flex: none; left: 325px; overflow: visible; position: absolute; top: 556px; width: 345px; }", ".framer-IPLYK .framer-1l8r8w3-container { flex: none; height: 84px; left: calc(49.85507246376814% - 345px / 2); position: absolute; top: calc(9.790209790209813% - 84px / 2); width: 345px; }", ".framer-IPLYK .framer-kgl7cy-container { flex: none; height: 85px; left: calc(50.14492753623191% - 344px / 2); position: absolute; top: calc(36.36363636363639% - 85px / 2); width: 344px; }", "@supports (background: -webkit-named-image(i)) and (not (scale:1)) { .framer-IPLYK .framer-9krh0w, .framer-IPLYK .framer-1gsm8i2, .framer-IPLYK .framer-1fbbfhf { gap: 0px; } .framer-IPLYK .framer-9krh0w > * { margin: 0px; margin-left: calc(28.662500381469727px / 2); margin-right: calc(28.662500381469727px / 2); } .framer-IPLYK .framer-9krh0w > :first-child, .framer-IPLYK .framer-1gsm8i2 > :first-child, .framer-IPLYK .framer-1fbbfhf > :first-child { margin-left: 0px; } .framer-IPLYK .framer-9krh0w > :last-child, .framer-IPLYK .framer-1gsm8i2 > :last-child, .framer-IPLYK .framer-1fbbfhf > :last-child { margin-right: 0px; } .framer-IPLYK .framer-1gsm8i2 > * { margin: 0px; margin-left: calc(54px / 2); margin-right: calc(54px / 2); } .framer-IPLYK .framer-1fbbfhf > * { margin: 0px; margin-left: calc(32.75862503051758px / 2); margin-right: calc(32.75862503051758px / 2); } }", `@media (min-width: 1918px) and (max-width: 2292px) { .${We.bodyClassName}-framer-IPLYK { background: white; } .framer-IPLYK.framer-1f09pxs { height: 10889px; width: 1918px; } .framer-IPLYK .framer-1nmaom6 { height: 451px; top: 10438px; } .framer-IPLYK .framer-1jw8txq { bottom: 42px; left: 50%; } .framer-IPLYK .framer-15inhzi { bottom: 119px; left: calc(50.00000000000002% - 1222px / 2); width: 1222px; } .framer-IPLYK .framer-av3edz { left: 51%; transform: translateX(-50%); } .framer-IPLYK .framer-gydx4a { left: calc(50.00000000000002% - 1234px / 2); } .framer-IPLYK .framer-1g8wox3 { border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; height: var(--framer-aspect-ratio-supported, 128px); left: 108px; width: 432px; } .framer-IPLYK .framer-19a5c97 { border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; bottom: unset; height: var(--framer-aspect-ratio-supported, 128px); left: 691px; right: unset; width: 432px; } .framer-IPLYK .framer-12jr4tb { height: 1246px; top: 9192px; } .framer-IPLYK .framer-octr58 { height: var(--framer-aspect-ratio-supported, 1173px); left: 51%; top: unset; width: 1292px; } .framer-IPLYK .framer-ogeunm { height: 2362px; top: 6830px; } .framer-IPLYK .framer-d0eb3d { height: 2192px; left: calc(49.947862356621506% - 1439px / 2); top: calc(49.36494496189672% - 2192px / 2); width: 1439px; } .framer-IPLYK .framer-1sk19tl { height: 2047px; top: 4783px; } .framer-IPLYK .framer-k29zdr { height: var(--framer-aspect-ratio-supported, 1743px); top: 54%; width: 1275px; } .framer-IPLYK .framer-10he9jh { height: 1497px; left: calc(48.86274509803924% - 911px / 2); top: calc(52.266207687894465% - 1497px / 2); width: 911px; } .framer-IPLYK .framer-f5s71l { height: 822px; top: 415px; width: 822px; } .framer-IPLYK .framer-ndpaim { bottom: 0px; height: var(--framer-aspect-ratio-supported, 752px); left: 25%; width: 706px; } .framer-IPLYK .framer-1rs7ydp { left: 50%; } .framer-IPLYK .framer-4i3ckt { height: 1120px; top: 3663px; } .framer-IPLYK .framer-tbm7qq { height: 125px; left: calc(50.00000000000002% - 986px / 2); } .framer-IPLYK .framer-13xr4to { height: 125px; } .framer-IPLYK .framer-jnn2km-container { height: 609px; left: calc(48.90510948905112% - 1133px / 2); top: 186px; width: 1133px; } .framer-IPLYK .framer-hxwad5 { bottom: 167px; left: calc(49.947862356621506% - 1241px / 2); } .framer-IPLYK .framer-15re2z8 { bottom: 28px; height: 120px; left: calc(50.00000000000002% - 1174px / 2); width: 1174px; } .framer-IPLYK .framer-1of88op { border-bottom-left-radius: 15px; border-bottom-right-radius: 15px; border-top-left-radius: 15px; border-top-right-radius: 15px; height: var(--framer-aspect-ratio-supported, 119px); left: 32%; width: 402px; } .framer-IPLYK .framer-18h1bhp { border-bottom-left-radius: 14px; border-bottom-right-radius: 14px; border-top-left-radius: 14px; border-top-right-radius: 14px; height: var(--framer-aspect-ratio-supported, 120px); left: 68%; width: 404px; } .framer-IPLYK .framer-zshfqr { height: 2559px; top: 1104px; } .framer-IPLYK .framer-qyppuh { height: 1580px; } .framer-IPLYK .framer-a4d81c { height: 586px; left: calc(50.00000000000002% - 1654px / 2); top: 223px; width: 1654px; } .framer-IPLYK .framer-t45a93 { height: 54.088050314465406vh; left: calc(50.00000000000002% - min(85%, 85.00604594921403%) / 2); top: calc(50.00000000000002% - min(85%, 54.088050314465406vh) / 2); width: 85%; } .framer-IPLYK .framer-c5oyly { height: var(--framer-aspect-ratio-supported, 950px); left: 24%; width: 932px; } .framer-IPLYK .framer-1j0yi9h { left: calc(50.00000000000002% - 1020px / 2); } .framer-IPLYK .framer-13ikrq1 { height: 979px; } .framer-IPLYK .framer-16zpp0i { bottom: 1px; height: var(--framer-aspect-ratio-supported, 837px); top: unset; transform: unset; width: 837px; } .framer-IPLYK .framer-9krh0w { height: 914px; left: 867px; top: calc(51.174668028600635% - 914px / 2); width: 55%; } .framer-IPLYK .framer-15iwoo { height: 847px; order: 0; width: 910px; } .framer-IPLYK .framer-1i5i4lj { left: calc(50.00000000000002% - 100% / 2); top: 985px; } .framer-IPLYK .framer-1e4lukx { left: unset; right: 0px; } .framer-IPLYK .framer-664t7b-container { left: unset; right: 0px; width: 100%; } .framer-IPLYK .framer-1k67jhj { height: 988px; } .framer-IPLYK .framer-aq5oa3 { left: calc(50.00000000000002% - 1644px / 2); top: 3px; } .framer-IPLYK .framer-1vfx0n2 { top: calc(-21.86234817813763% - 516px / 2); } .framer-IPLYK .framer-4lrtze { height: 714px; left: calc(62.72158498435873% - 1429px / 2); width: 1429px; } .framer-IPLYK .framer-1gzx6ca { height: var(--framer-aspect-ratio-supported, 364px); right: 252px; top: 74%; width: 365px; } .framer-IPLYK .framer-u24jq8 { left: 293px; top: 494px; }}`, `@media (min-width: 1440px) and (max-width: 1917px) { .${We.bodyClassName}-framer-IPLYK { background: white; } .framer-IPLYK.framer-1f09pxs { height: 8355px; width: 1440px; } .framer-IPLYK .framer-1nmaom6 { height: 276px; top: 8079px; } .framer-IPLYK .framer-1jw8txq { bottom: 12px; left: 50%; } .framer-IPLYK .framer-15inhzi { bottom: 74px; height: 83px; left: calc(49.93055555555558% - 907px / 2); width: 907px; } .framer-IPLYK .framer-av3edz { bottom: 0px; left: 50%; top: unset; transform: translateX(-50%); } .framer-IPLYK .framer-gydx4a { height: 77px; left: calc(49.37500000000002% - 865px / 2); top: 23px; width: 865px; } .framer-IPLYK .framer-1g8wox3 { border-bottom-left-radius: 10px; border-bottom-right-radius: 10px; border-top-left-radius: 10px; border-top-right-radius: 10px; bottom: 0px; height: unset; left: 94px; width: var(--framer-aspect-ratio-supported, 260px); } .framer-IPLYK .framer-19a5c97 { border-bottom-left-radius: 9px; border-bottom-right-radius: 9px; border-top-left-radius: 9px; border-top-right-radius: 9px; left: 528px; right: unset; width: var(--framer-aspect-ratio-supported, 260px); } .framer-IPLYK .framer-12jr4tb { height: 908px; top: 7171px; } .framer-IPLYK .framer-octr58 { height: var(--framer-aspect-ratio-supported, 757px); left: 50%; top: unset; width: 834px; } .framer-IPLYK .framer-ogeunm { height: 2196px; top: 4975px; } .framer-IPLYK .framer-d0eb3d { height: 2153px; left: calc(50.00000000000002% - 1404px / 2); top: 0px; } .framer-IPLYK .framer-11zs897 { top: 25px; } .framer-IPLYK .framer-bxzjc3 { top: 677px; } .framer-IPLYK .framer-dyl26u { left: 31px; top: 318px; } .framer-IPLYK .framer-1m67zff { left: 794px; top: calc(49.65164886205297% - 431px / 2); } .framer-IPLYK .framer-km198c { bottom: 495px; left: 57px; } .framer-IPLYK .framer-1q1pphm { left: 143px; top: 46%; } .framer-IPLYK .framer-zosk2u { top: 316px; } .framer-IPLYK .framer-1sk19tl { height: 1612px; top: 3363px; } .framer-IPLYK .framer-k29zdr { height: var(--framer-aspect-ratio-supported, 1367px); top: 53%; width: 1000px; } .framer-IPLYK .framer-10he9jh { height: 1122px; left: calc(47.80000000000002% - 674px / 2); top: calc(51.20702267739578% - 1122px / 2); width: 674px; } .framer-IPLYK .framer-f5s71l { height: 641px; left: calc(15.9027777777778% - 641px / 2); top: 305px; width: 641px; } .framer-IPLYK .framer-ndpaim { bottom: 55px; height: var(--framer-aspect-ratio-supported, 570px); left: 23%; width: 535px; } .framer-IPLYK .framer-1rs7ydp { left: 50%; } .framer-IPLYK .framer-4i3ckt { height: 813px; top: 2550px; } .framer-IPLYK .framer-tbm7qq { height: 101px; left: calc(50.00000000000002% - 692px / 2); top: 30px; width: 692px; } .framer-IPLYK .framer-13xr4to { height: 101px; } .framer-IPLYK .framer-jnn2km-container { height: 394px; left: calc(50.00000000000002% - 700px / 2); top: 145px; width: 700px; } .framer-IPLYK .framer-hxwad5 { bottom: 156px; height: 104px; left: calc(49.93055555555558% - 791px / 2); width: 791px; } .framer-IPLYK .framer-15re2z8 { bottom: 38px; height: 104px; left: calc(49.93055555555558% - 805px / 2); width: 805px; } .framer-IPLYK .framer-1of88op { border-bottom-left-radius: 13px; border-bottom-right-radius: 13px; border-top-left-radius: 13px; border-top-right-radius: 13px; height: var(--framer-aspect-ratio-supported, 104px); left: 27%; width: 349px; } .framer-IPLYK .framer-18h1bhp { border-bottom-left-radius: 13px; border-bottom-right-radius: 13px; border-top-left-radius: 13px; border-top-right-radius: 13px; height: var(--framer-aspect-ratio-supported, 104px); left: 73%; width: 351px; } .framer-IPLYK .framer-zshfqr { height: 1733px; top: 817px; } .framer-IPLYK .framer-qyppuh { height: 1021px; } .framer-IPLYK .framer-a4d81c { height: 488px; left: calc(50.00000000000002% - 954px / 2); top: 172px; width: 954px; } .framer-IPLYK .framer-ub07di { bottom: unset; height: 471px; } .framer-IPLYK .framer-t45a93 { height: 80.96085409252669vh; left: calc(48.95178197064992% - min(85%, 84.90566037735849%) / 2); top: calc(51.434426229508226% - min(85%, 80.96085409252669vh) / 2); width: 85%; } .framer-IPLYK .framer-c5oyly { height: var(--framer-aspect-ratio-supported, 455px); left: 29%; width: 446px; } .framer-IPLYK .framer-1j0yi9h { height: 123px; left: calc(50.00000000000002% - 492px / 2); top: 19px; width: 492px; } .framer-IPLYK .framer-13ikrq1 { height: 712px; } .framer-IPLYK .framer-16zpp0i { bottom: 0px; height: var(--framer-aspect-ratio-supported, 589px); top: unset; transform: unset; width: 589px; } .framer-IPLYK .framer-9krh0w { height: 648px; left: 589px; top: calc(51.68539325842699% - 648px / 2); width: 56%; } .framer-IPLYK .framer-15iwoo { height: 650px; order: 0; width: 773px; } .framer-IPLYK .framer-1i5i4lj { height: 99px; left: calc(49.93055555555558% - 99.93055555555556% / 2); top: 718px; width: 100%; } .framer-IPLYK .framer-1e4lukx { left: unset; right: 0px; } .framer-IPLYK .framer-664t7b-container { bottom: 0px; height: unset; left: unset; right: -1px; top: 0px; width: 100%; } .framer-IPLYK .framer-1k67jhj { height: 721px; } .framer-IPLYK .framer-aq5oa3 { left: calc(50.83333333333335% - 1178px / 2); top: 3px; width: 1178px; } .framer-IPLYK .framer-1fbbfhf { left: 50%; top: 21px; transform: translateX(-50%); } .framer-IPLYK .framer-1qcg652 { order: 0; } .framer-IPLYK .framer-cfbzv3 { height: var(--framer-aspect-ratio-supported, 272px); } .framer-IPLYK .framer-4lrtze { aspect-ratio: 2.0025940337224384 / 1; height: var(--framer-aspect-ratio-supported, 460px); left: 68%; transform: translateX(-50%); width: 921px; } .framer-IPLYK .framer-1gzx6ca { height: var(--framer-aspect-ratio-supported, 277px); right: 171px; top: 70%; width: 278px; } .framer-IPLYK .framer-u24jq8 { bottom: 59px; left: 243px; top: 329px; width: 292px; }}`, `@media (min-width: 810px) and (max-width: 1439px) { .${We.bodyClassName}-framer-IPLYK { background: white; } .framer-IPLYK.framer-1f09pxs { height: 10435px; width: 810px; } .framer-IPLYK .framer-1nmaom6 { height: 272px; top: 10163px; } .framer-IPLYK .framer-1jw8txq { bottom: 17px; left: 50%; } .framer-IPLYK .framer-15inhzi { bottom: 79px; height: 83px; left: -49px; right: -48px; width: unset; } .framer-IPLYK .framer-av3edz { bottom: 0px; left: 50%; top: unset; transform: translateX(-50%); } .framer-IPLYK .framer-gydx4a { height: 77px; left: 0px; top: 23px; width: 810px; } .framer-IPLYK .framer-1g8wox3 { border-bottom-left-radius: 13px; border-bottom-right-radius: 13px; border-top-left-radius: 13px; border-top-right-radius: 13px; bottom: 0px; height: unset; left: 61px; width: var(--framer-aspect-ratio-supported, 260px); } .framer-IPLYK .framer-19a5c97 { border-bottom-left-radius: 13px; border-bottom-right-radius: 13px; border-top-left-radius: 13px; border-top-right-radius: 13px; left: 495px; right: unset; width: var(--framer-aspect-ratio-supported, 260px); } .framer-IPLYK .framer-12jr4tb { height: 908px; top: 9255px; } .framer-IPLYK .framer-octr58 { height: var(--framer-aspect-ratio-supported, 757px); left: 50%; top: unset; width: 834px; } .framer-IPLYK .framer-ogeunm { height: 3687px; top: 5568px; } .framer-IPLYK .framer-d0eb3d { height: 3571px; left: -297px; right: -297px; top: 0px; width: unset; } .framer-IPLYK .framer-11zs897 { left: 50%; top: 101px; } .framer-IPLYK .framer-bxzjc3 { height: 305px; left: calc(65.24216524216526% - 490px / 2); top: 713px; width: 490px; } .framer-IPLYK .framer-dyl26u { left: calc(50.00000000000002% - 430px / 2); top: 671px; } .framer-IPLYK .framer-1m67zff { left: calc(47.36467236467239% - 431px / 2); top: calc(49.53794455334643% - 431px / 2); } .framer-IPLYK .framer-1w9fhrc { bottom: 52px; left: calc(49.572649572649595% - 431px / 2); } .framer-IPLYK .framer-km198c { bottom: 732px; left: calc(47.15099715099718% - 426px / 2); } .framer-IPLYK .framer-6pjanq { bottom: 554px; left: 50%; transform: translateX(-50%); } .framer-IPLYK .framer-1raku13 { bottom: 1227px; left: 50%; right: unset; transform: translateX(-50%); } .framer-IPLYK .framer-1q1pphm { left: 50%; top: 1188px; transform: translateX(-50%); } .framer-IPLYK .framer-zosk2u { left: 51%; top: 357px; transform: translateX(-50%); } .framer-IPLYK .framer-1sk19tl { height: 1991px; left: calc(50.00000000000002% - 810px / 2); right: unset; top: 3577px; width: 810px; } .framer-IPLYK .framer-k29zdr { height: var(--framer-aspect-ratio-supported, 1136px); left: -2px; right: -19px; top: 235px; transform: unset; width: unset; } .framer-IPLYK .framer-10he9jh { height: 909px; left: calc(49.458483754512656% - 617px / 2); top: calc(47.44718309859157% - 909px / 2); width: 617px; } .framer-IPLYK .framer-f5s71l { height: 288px; left: calc(86.41975308641977% - 288px / 2); top: 65px; width: 288px; } .framer-IPLYK .framer-ndpaim { aspect-ratio: unset; bottom: 40px; height: 680px; left: calc(50.00000000000002% - 614px / 2); transform: unset; width: 614px; } .framer-IPLYK .framer-1rs7ydp { left: 50%; } .framer-IPLYK .framer-4i3ckt { height: 813px; top: 2764px; } .framer-IPLYK .framer-tbm7qq { height: 101px; left: calc(50.00000000000002% - 692px / 2); top: 30px; width: 692px; } .framer-IPLYK .framer-13xr4to { height: 101px; } .framer-IPLYK .framer-jnn2km-container { height: 394px; left: calc(50.00000000000002% - 700px / 2); top: 145px; width: 700px; } .framer-IPLYK .framer-hxwad5 { bottom: 156px; height: 104px; left: calc(49.876543209876566% - 639px / 2); width: 639px; } .framer-IPLYK .framer-15re2z8 { bottom: 38px; height: 104px; left: calc(49.93055555555558% - 805px / 2); width: 805px; } .framer-IPLYK .framer-1of88op { border-bottom-left-radius: 13px; border-bottom-right-radius: 13px; border-top-left-radius: 13px; border-top-right-radius: 13px; height: var(--framer-aspect-ratio-supported, 104px); left: 27%; width: 349px; } .framer-IPLYK .framer-18h1bhp { border-bottom-left-radius: 13px; border-bottom-right-radius: 13px; border-top-left-radius: 13px; border-top-right-radius: 13px; height: var(--framer-aspect-ratio-supported, 104px); left: 73%; width: 351px; } .framer-IPLYK .framer-zshfqr { height: 1818px; top: 946px; } .framer-IPLYK .framer-qyppuh { height: 1021px; } .framer-IPLYK .framer-a4d81c { height: 488px; left: -48px; right: -96px; top: 123px; width: unset; } .framer-IPLYK .framer-ub07di { bottom: unset; height: 488px; left: calc(47.484276729559774% - 744px / 2); right: unset; width: 744px; } .framer-IPLYK .framer-t45a93 { height: 415px; left: calc(47.37945492662476% - min(810.9px, 639px) / 2); max-height: 414.8px; max-width: 810.9px; top: calc(48.36065573770494% - min(414.8px, 415px) / 2); width: 639px; } .framer-IPLYK .framer-c5oyly { bottom: 12px; height: var(--framer-aspect-ratio-supported, 455px); left: 32%; width: 446px; } .framer-IPLYK .framer-1j0yi9h { height: 123px; left: calc(50.00000000000002% - 492px / 2); width: 492px; } .framer-IPLYK .framer-13ikrq1 { height: 797px; } .framer-IPLYK .framer-16zpp0i { bottom: 0px; height: var(--framer-aspect-ratio-supported, 429px); top: unset; transform: unset; width: 429px; } .framer-IPLYK .framer-9krh0w { height: 688px; left: 287px; top: calc(46.17314930991219% - 688px / 2); width: 65%; } .framer-IPLYK .framer-15iwoo { height: 649px; order: 0; width: 461px; } .framer-IPLYK .framer-1i5i4lj { height: 99px; left: calc(50.00000000000002% - 100% / 2); top: 847px; } .framer-IPLYK .framer-1e4lukx { left: 0px; right: 0px; width: unset; } .framer-IPLYK .framer-664t7b-container { bottom: 0px; height: unset; left: 0px; right: 0px; top: 0px; width: unset; } .framer-IPLYK .framer-1k67jhj { height: 850px; } .framer-IPLYK .framer-aq5oa3 { left: calc(50.83333333333335% - 1178px / 2); top: 3px; width: 1178px; } .framer-IPLYK .framer-1fbbfhf { left: 49%; top: 48%; } .framer-IPLYK .framer-1qcg652 { order: 0; } .framer-IPLYK .framer-1vfx0n2 { aspect-ratio: 0.5290697674418605 / 1; height: var(--framer-aspect-ratio-supported, 346px); left: 767px; top: -17%; transform: translateY(-50%); width: 183px; } .framer-IPLYK .framer-4lrtze { aspect-ratio: 2.0025940337224384 / 1; bottom: 2px; height: var(--framer-aspect-ratio-supported, 485px); left: 49%; transform: translateX(-50%); width: 971px; } .framer-IPLYK .framer-1gzx6ca { height: var(--framer-aspect-ratio-supported, 286px); right: 166px; top: 71%; width: 287px; } .framer-IPLYK .framer-u24jq8 { bottom: 52px; height: 300px; left: 117px; top: unset; width: 241px; }}`, `@media (max-width: 809px) { .${We.bodyClassName}-framer-IPLYK { background: white; } .framer-IPLYK.framer-1f09pxs { height: 9860px; width: 390px; } .framer-IPLYK .framer-1nmaom6 { height: 578px; top: 9282px; } .framer-IPLYK .framer-1jw8txq { bottom: 12px; left: 50%; } .framer-IPLYK .framer-15inhzi { bottom: 60px; height: 83px; left: calc(49.743589743589766% - 359px / 2); width: 359px; } .framer-IPLYK .framer-av3edz { bottom: 0px; left: 50%; top: unset; transform: translateX(-50%); } .framer-IPLYK .framer-gydx4a { height: 218px; left: calc(50.00000000000002% - 318px / 2); top: 14px; width: 318px; } .framer-IPLYK .framer-1g8wox3 { border-bottom-left-radius: 9px; border-bottom-right-radius: 9px; border-top-left-radius: 9px; border-top-right-radius: 9px; height: var(--framer-aspect-ratio-supported, 77px); left: 50%; top: 23px; transform: translateX(-50%); width: 260px; } .framer-IPLYK .framer-19a5c97 { border-bottom-left-radius: 9px; border-bottom-right-radius: 9px; border-top-left-radius: 9px; border-top-right-radius: 9px; height: var(--framer-aspect-ratio-supported, 77px); left: 50%; right: unset; top: unset; transform: translateX(-50%); width: 260px; } .framer-IPLYK .framer-12jr4tb { height: 908px; top: 8374px; } .framer-IPLYK .framer-octr58 { height: var(--framer-aspect-ratio-supported, 601px); left: 56%; top: unset; width: 662px; } .framer-IPLYK .framer-ogeunm { height: 3326px; top: 5048px; } .framer-IPLYK .framer-d0eb3d { bottom: 0px; height: 3316px; left: 0px; top: unset; width: 100%; } .framer-IPLYK .framer-11zs897 { top: 19px; } .framer-IPLYK .framer-dyl26u { left: calc(50.00000000000002% - 430px / 2); top: 557px; } .framer-IPLYK .framer-1m67zff { left: calc(49.743589743589766% - 431px / 2); top: 1275px; } .framer-IPLYK .framer-1w9fhrc { bottom: unset; left: calc(49.743589743589766% - 431px / 2); top: 2799px; } .framer-IPLYK .framer-qvfzpv { left: 50%; transform: translateX(-50%); } .framer-IPLYK .framer-ho8sdf { left: calc(49.88399071925757% - 417.3099365234375px / 2); top: 7px; } .framer-IPLYK .framer-km198c { bottom: unset; left: calc(47.179487179487204% - 426px / 2); top: 2067px; } .framer-IPLYK .framer-6pjanq { bottom: unset; left: 50%; top: 2572px; transform: translateX(-50%); } .framer-IPLYK .framer-1raku13 { bottom: unset; left: 49%; right: unset; top: 1780px; transform: translateX(-50%); } .framer-IPLYK .framer-1q1pphm { left: 50%; top: 1074px; transform: translateX(-50%); } .framer-IPLYK .framer-zosk2u { left: 51%; top: 357px; transform: translateX(-50%); } .framer-IPLYK .framer-1sk19tl { height: 1126px; left: calc(50.00000000000002% - 389px / 2); right: unset; top: 3922px; width: 389px; } .framer-IPLYK .framer-k29zdr { height: var(--framer-aspect-ratio-supported, 561px); left: -2px; right: -19px; top: 235px; transform: unset; width: unset; } .framer-IPLYK .framer-10he9jh { height: 447px; left: calc(49.26829268292685% - 299px / 2); top: calc(46.70231729055261% - 447px / 2); width: 299px; } .framer-IPLYK .framer-f5s71l { height: 197px; left: calc(75.8354755784062% - 197px / 2); top: 86px; width: 197px; } .framer-IPLYK .framer-ndpaim { aspect-ratio: unset; bottom: 59px; height: 363px; left: calc(49.87146529562984% - 328px / 2); transform: unset; width: 328px; } .framer-IPLYK .framer-1rs7ydp { left: 51%; top: 19px; } .framer-IPLYK .framer-4i3ckt { height: 813px; top: 3085px; } .framer-IPLYK .framer-tbm7qq { height: 106px; left: calc(50.00000000000002% - 212px / 2); top: 0px; width: 212px; } .framer-IPLYK .framer-13xr4to { bottom: -79px; height: 167px; left: calc(50.00000000000002% - 302px / 2); width: 302px; } .framer-IPLYK .framer-jnn2km-container { height: 202px; left: calc(50.00000000000002% - 358px / 2); top: 185px; width: 358px; } .framer-IPLYK .framer-hxwad5 { bottom: 223px; height: 183px; left: calc(52.05128205128208% - 373px / 2); width: 373px; } .framer-IPLYK .framer-15re2z8 { border-bottom-left-radius: 9px; border-bottom-right-radius: 9px; border-top-left-radius: 9px; border-top-right-radius: 9px; bottom: 41px; height: 182px; left: calc(51.02564102564104% - 293px / 2); width: 293px; will-change: var(--framer-will-change-override, transform); } .framer-IPLYK .framer-1of88op { border-bottom-left-radius: 9px; border-bottom-right-radius: 9px; border-top-left-radius: 9px; border-top-right-radius: 9px; bottom: 13px; height: var(--framer-aspect-ratio-supported, 75px); left: 48%; width: 254px; } .framer-IPLYK .framer-18h1bhp { border-bottom-left-radius: 9px; border-bottom-right-radius: 9px; border-top-left-radius: 9px; border-top-right-radius: 9px; bottom: unset; height: var(--framer-aspect-ratio-supported, 76px); left: 48%; top: 1px; width: 254px; } .framer-IPLYK .framer-zshfqr { height: 2207px; top: 878px; } .framer-IPLYK .framer-qyppuh { height: 1410px; } .framer-IPLYK .framer-a4d81c { height: 953px; left: calc(49.743589743589766% - 367px / 2); top: 111px; width: 367px; } .framer-IPLYK .framer-ub07di { bottom: unset; height: 883px; left: calc(50.68119891008177% - 370px / 2); right: unset; top: 25px; width: 370px; } .framer-IPLYK .framer-t45a93 { height: 383px; left: calc(50.13623978201637% - min(810.9px, 303px) / 2); max-height: 414.8px; max-width: 810.9px; top: 39px; width: 303px; } .framer-IPLYK .framer-c5oyly { bottom: 43px; height: var(--framer-aspect-ratio-supported, 397px); left: 50%; width: 389px; } .framer-IPLYK .framer-1j0yi9h { height: 96px; left: calc(50.00000000000002% - 302px / 2); top: 15px; width: 302px; } .framer-IPLYK .framer-13ikrq1 { height: 797px; } .framer-IPLYK .framer-16zpp0i { bottom: 0px; height: var(--framer-aspect-ratio-supported, 298px); top: unset; transform: unset; width: 298px; } .framer-IPLYK .framer-9krh0w { height: 541px; left: 4px; top: calc(35.884567126725244% - 541px / 2); width: 98%; } .framer-IPLYK .framer-15iwoo { height: 535px; order: 0; width: 307px; } .framer-IPLYK .framer-1i5i4lj { height: 99px; left: calc(50.00000000000002% - 100% / 2); top: 779px; } .framer-IPLYK .framer-1e4lukx { left: 0px; right: 0px; width: unset; } .framer-IPLYK .framer-664t7b-container { bottom: 0px; height: unset; left: 0px; right: 0px; top: 0px; width: unset; } .framer-IPLYK .framer-1k67jhj { height: 782px; } .framer-IPLYK .framer-aq5oa3 { left: -391px; right: -397px; top: 3px; width: unset; } .framer-IPLYK .framer-1fbbfhf { left: 50%; top: 35px; transform: translateX(-50%); } .framer-IPLYK .framer-1qcg652 { order: 0; } .framer-IPLYK .framer-1vfx0n2 { aspect-ratio: 0.5290697674418605 / 1; height: var(--framer-aspect-ratio-supported, 346px); left: 767px; top: -19%; transform: translateY(-50%); width: 183px; } .framer-IPLYK .framer-4lrtze { aspect-ratio: 2.0025940337224384 / 1; bottom: -9px; height: var(--framer-aspect-ratio-supported, 345px); left: 74%; transform: translateX(-50%); width: 690px; } .framer-IPLYK .framer-1gzx6ca { height: var(--framer-aspect-ratio-supported, 286px); right: 259px; top: 59%; width: 287px; } .framer-IPLYK .framer-u24jq8 { bottom: unset; height: 310px; left: calc(52.05128205128208% - 250px / 2); top: 146px; width: 250px; } .framer-IPLYK .framer-1l8r8w3-container { left: calc(51.60000000000002% - 345px / 2); top: calc(12.580645161290343% - 84px / 2); } .framer-IPLYK .framer-kgl7cy-container { left: calc(52.00000000000002% - 344px / 2); top: calc(38.387096774193566% - 85px / 2); }}`, ...Ut],
    Je = ie(jn, _n, "framer-IPLYK"),
    hl = Je;
Je.displayName = "Do Not Touch";
Je.defaultProps = {
    height: 13696,
    width: 2293
};
se(Je, [{
    explicitInter: !0,
    fonts: [{
        family: "Pixellari Medium",
        source: "custom",
        url: "/framerusercontent.com/assets/YL8cUgas7bQm4WfLdcWHO7CkmPY.woff2"
    }]
}, ...bn, ...yn, ...vn, ...Pn, ...Tn, ...Qt(qt)], {
    supportsExplicitInterCodegen: !0
});
var ul = {
    exports: {
        Props: {
            type: "tsType",
            annotations: {
                framerContractVersion: "1"
            }
        },
        default: {
            type: "reactComponent",
            name: "FramerPOdG6RKlg",
            slots: [],
            annotations: {
                framerComponentViewportWidth: "true",
                framerContractVersion: "1",
                framerCanvasComponentVariantDetails: '{"propertyName":"variant","data":{"default":{"layout":["fixed","fixed"]},"mpYcwYHZQ":{"layout":["fixed","fixed"]},"ygqoKeA4e":{"layout":["fixed","fixed"]},"Nc9pLMbFI":{"layout":["fixed","fixed"]},"TT90bygMu":{"layout":["fixed","fixed"]}}}',
                framerIntrinsicWidth: "2293",
                framerResponsiveScreen: "",
                framerDisplayContentsDiv: "false",
                framerIntrinsicHeight: "13696",
                framerImmutableVariables: "true"
            }
        },
        __FramerMetadata__: {
            type: "variable"
        }
    }
};
export {
    ul as __FramerMetadata__, hl as
    default
};
//# sourceMappingURL=0qGtUaAHWvODnaQ5ordFuG4JH41O2GGpf2kTFo3lqIo.UFICCJ2H.mjs.map