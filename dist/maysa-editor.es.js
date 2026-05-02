var kd = Object.defineProperty;
var Ad = (n, t, e) => t in n ? kd(n, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : n[t] = e;
var T = (n, t, e) => Ad(n, typeof t != "symbol" ? t + "" : t, e);
import Fd, { createContext as eu, useContext as Od, useMemo as Cr, useLayoutEffect as wr, useEffect as Se, useState as Bt, useRef as Rd, Suspense as $d, forwardRef as tu, useCallback as Yr, Component as Pd, createElement as Vs } from "react";
import { flushSync as Ld, createPortal as Md } from "react-dom";
var Gs = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, Rr = { exports: {} }, Xn = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Zs;
function Dd() {
  if (Zs) return Xn;
  Zs = 1;
  var n = Symbol.for("react.transitional.element"), t = Symbol.for("react.fragment");
  function e(r, i, o) {
    var s = null;
    if (o !== void 0 && (s = "" + o), i.key !== void 0 && (s = "" + i.key), "key" in i) {
      o = {};
      for (var l in i)
        l !== "key" && (o[l] = i[l]);
    } else o = i;
    return i = o.ref, {
      $$typeof: n,
      type: r,
      key: s,
      ref: i !== void 0 ? i : null,
      props: o
    };
  }
  return Xn.Fragment = t, Xn.jsx = e, Xn.jsxs = e, Xn;
}
var Qn = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Xs;
function Id() {
  return Xs || (Xs = 1, process.env.NODE_ENV !== "production" && (function() {
    function n(F) {
      if (F == null) return null;
      if (typeof F == "function")
        return F.$$typeof === R ? null : F.displayName || F.name || null;
      if (typeof F == "string") return F;
      switch (F) {
        case p:
          return "Fragment";
        case m:
          return "Profiler";
        case b:
          return "StrictMode";
        case v:
          return "Suspense";
        case w:
          return "SuspenseList";
        case k:
          return "Activity";
      }
      if (typeof F == "object")
        switch (typeof F.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), F.$$typeof) {
          case _:
            return "Portal";
          case S:
            return F.displayName || "Context";
          case y:
            return (F._context.displayName || "Context") + ".Consumer";
          case x:
            var B = F.render;
            return F = F.displayName, F || (F = B.displayName || B.name || "", F = F !== "" ? "ForwardRef(" + F + ")" : "ForwardRef"), F;
          case E:
            return B = F.displayName || null, B !== null ? B : n(F.type) || "Memo";
          case C:
            B = F._payload, F = F._init;
            try {
              return n(F(B));
            } catch {
            }
        }
      return null;
    }
    function t(F) {
      return "" + F;
    }
    function e(F) {
      try {
        t(F);
        var B = !1;
      } catch {
        B = !0;
      }
      if (B) {
        B = console;
        var te = B.error, K = typeof Symbol == "function" && Symbol.toStringTag && F[Symbol.toStringTag] || F.constructor.name || "Object";
        return te.call(
          B,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          K
        ), t(F);
      }
    }
    function r(F) {
      if (F === p) return "<>";
      if (typeof F == "object" && F !== null && F.$$typeof === C)
        return "<...>";
      try {
        var B = n(F);
        return B ? "<" + B + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function i() {
      var F = L.A;
      return F === null ? null : F.getOwner();
    }
    function o() {
      return Error("react-stack-top-frame");
    }
    function s(F) {
      if (M.call(F, "key")) {
        var B = Object.getOwnPropertyDescriptor(F, "key").get;
        if (B && B.isReactWarning) return !1;
      }
      return F.key !== void 0;
    }
    function l(F, B) {
      function te() {
        ee || (ee = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          B
        ));
      }
      te.isReactWarning = !0, Object.defineProperty(F, "key", {
        get: te,
        configurable: !0
      });
    }
    function a() {
      var F = n(this.type);
      return ge[F] || (ge[F] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), F = this.props.ref, F !== void 0 ? F : null;
    }
    function u(F, B, te, K, oe, se) {
      var Q = te.ref;
      return F = {
        $$typeof: g,
        type: F,
        key: B,
        props: te,
        _owner: K
      }, (Q !== void 0 ? Q : null) !== null ? Object.defineProperty(F, "ref", {
        enumerable: !1,
        get: a
      }) : Object.defineProperty(F, "ref", { enumerable: !1, value: null }), F._store = {}, Object.defineProperty(F._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(F, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(F, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: oe
      }), Object.defineProperty(F, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: se
      }), Object.freeze && (Object.freeze(F.props), Object.freeze(F)), F;
    }
    function c(F, B, te, K, oe, se) {
      var Q = B.children;
      if (Q !== void 0)
        if (K)
          if (I(Q)) {
            for (K = 0; K < Q.length; K++)
              d(Q[K]);
            Object.freeze && Object.freeze(Q);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else d(Q);
      if (M.call(B, "key")) {
        Q = n(F);
        var be = Object.keys(B).filter(function(He) {
          return He !== "key";
        });
        K = 0 < be.length ? "{key: someKey, " + be.join(": ..., ") + ": ...}" : "{key: someKey}", Ee[Q + K] || (be = 0 < be.length ? "{" + be.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          K,
          Q,
          be,
          Q
        ), Ee[Q + K] = !0);
      }
      if (Q = null, te !== void 0 && (e(te), Q = "" + te), s(B) && (e(B.key), Q = "" + B.key), "key" in B) {
        te = {};
        for (var Te in B)
          Te !== "key" && (te[Te] = B[Te]);
      } else te = B;
      return Q && l(
        te,
        typeof F == "function" ? F.displayName || F.name || "Unknown" : F
      ), u(
        F,
        Q,
        te,
        i(),
        oe,
        se
      );
    }
    function d(F) {
      f(F) ? F._store && (F._store.validated = 1) : typeof F == "object" && F !== null && F.$$typeof === C && (F._payload.status === "fulfilled" ? f(F._payload.value) && F._payload.value._store && (F._payload.value._store.validated = 1) : F._store && (F._store.validated = 1));
    }
    function f(F) {
      return typeof F == "object" && F !== null && F.$$typeof === g;
    }
    var h = Fd, g = Symbol.for("react.transitional.element"), _ = Symbol.for("react.portal"), p = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), m = Symbol.for("react.profiler"), y = Symbol.for("react.consumer"), S = Symbol.for("react.context"), x = Symbol.for("react.forward_ref"), v = Symbol.for("react.suspense"), w = Symbol.for("react.suspense_list"), E = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), k = Symbol.for("react.activity"), R = Symbol.for("react.client.reference"), L = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, M = Object.prototype.hasOwnProperty, I = Array.isArray, q = console.createTask ? console.createTask : function() {
      return null;
    };
    h = {
      react_stack_bottom_frame: function(F) {
        return F();
      }
    };
    var ee, ge = {}, G = h.react_stack_bottom_frame.bind(
      h,
      o
    )(), fe = q(r(o)), Ee = {};
    Qn.Fragment = p, Qn.jsx = function(F, B, te) {
      var K = 1e4 > L.recentlyCreatedOwnerStacks++;
      return c(
        F,
        B,
        te,
        !1,
        K ? Error("react-stack-top-frame") : G,
        K ? q(r(F)) : fe
      );
    }, Qn.jsxs = function(F, B, te) {
      var K = 1e4 > L.recentlyCreatedOwnerStacks++;
      return c(
        F,
        B,
        te,
        !0,
        K ? Error("react-stack-top-frame") : G,
        K ? q(r(F)) : fe
      );
    };
  })()), Qn;
}
var Qs;
function Kd() {
  return Qs || (Qs = 1, process.env.NODE_ENV === "production" ? Rr.exports = Dd() : Rr.exports = Id()), Rr.exports;
}
var j = Kd();
const nu = eu(null);
function zd(n, t) {
  return { getTheme: function() {
    return t ?? null;
  } };
}
function at() {
  const n = Od(nu);
  return n == null && (function(t, ...e) {
    const r = new URL("https://lexical.dev/docs/error"), i = new URLSearchParams();
    i.append("code", t);
    for (const o of e) i.append("v", o);
    throw r.search = i.toString(), Error(`Minified Lexical error #${t}; visit ${r.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
  })(8), n;
}
function O(n, ...t) {
  const e = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
  r.append("code", n);
  for (const i of t) r.append("v", i);
  throw e.search = r.toString(), Error(`Minified Lexical error #${n}; visit ${e.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
function ru(n, ...t) {
  const e = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
  r.append("code", n);
  for (const i of t) r.append("v", i);
  e.search = r.toString(), console.warn(`Minified Lexical warning #${n}; visit ${e.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
const ut = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Bd = ut && "documentMode" in document ? document.documentMode : null, rt = ut && /Mac|iPod|iPhone|iPad/.test(navigator.platform), Wt = ut && /^(?!.*Seamonkey)(?=.*Firefox).*/i.test(navigator.userAgent), ri = !(!ut || !("InputEvent" in window) || Bd) && "getTargetRanges" in new window.InputEvent("input"), Ei = ut && /Version\/[\d.]+.*Safari/.test(navigator.userAgent), Er = ut && /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream, Wd = ut && /Android/.test(navigator.userAgent), iu = ut && /^(?=.*Chrome).*/i.test(navigator.userAgent), vo = ut && Wd && iu, Ti = ut && /AppleWebKit\/[\d.]+/.test(navigator.userAgent) && rt && !iu, Ud = 0, jd = 1, Hd = 2, ou = 128, Jd = 1, Yd = 2, qd = 3, Vd = 4, Gd = 5, Zd = 6, gr = Ei || Er || Ti ? " " : "​", Ni = `

`, fs = Wt ? " " : gr, Ut = { bold: 1, capitalize: 1024, code: 16, highlight: ou, italic: 2, lowercase: 256, strikethrough: 4, subscript: 32, superscript: 64, underline: 8, uppercase: 512 }, Xd = { directionless: 1, unmergeable: 2 }, Co = { center: 2, end: 6, justify: 4, left: 1, right: 3, start: 5 }, Qd = { [Yd]: "center", [Zd]: "end", [Vd]: "justify", [Jd]: "left", [qd]: "right", [Gd]: "start" }, ef = { normal: 0, segmented: 2, token: 1 }, tf = { [Ud]: "normal", [Hd]: "segmented", [jd]: "token" }, el = "$config";
function su(n, t, e, r, i, o) {
  let s = n.getFirstChild();
  for (; s !== null; ) {
    const l = s.__key;
    s.__parent === t && (N(s) && su(s, l, e, r, i, o), e.has(l) || o.delete(l), i.push(l)), s = s.getNextSibling();
  }
}
let wo = !1, gs = 0;
function nf(n) {
  gs = n.timeStamp;
}
function Xi(n, t, e) {
  const r = n.nodeName === "BR", i = t.__lexicalLineBreak;
  return i && (n === i || r && n.previousSibling === i) || r && Ui(n, e) !== void 0;
}
function rf(n, t, e) {
  const r = De(Ge(e));
  let i = null, o = null;
  r !== null && r.anchorNode === n && (i = r.anchorOffset, o = r.focusOffset);
  const s = n.nodeValue;
  s !== null && Rs(t, s, i, o, !1);
}
function of(n, t, e) {
  if (A(n)) {
    const r = n.anchor.getNode();
    if (r.is(e) && n.format !== r.getFormat()) return !1;
  }
  return $t(t) && e.isAttached();
}
function sf(n, t, e, r) {
  for (let i = n; i && !dg(i); i = kr(i)) {
    const o = Ui(i, t);
    if (o !== void 0) {
      const s = de(o, e);
      if (s) return X(s) || !ie(i) ? void 0 : [i, s];
    } else if (i === r) return [r, sc(e)];
  }
}
function lu(n, t, e) {
  wo = !0;
  const r = performance.now() - gs > 100;
  try {
    pt(n, () => {
      const i = $() || (function(f) {
        return f.getEditorState().read(() => {
          const h = $();
          return h !== null ? h.clone() : null;
        });
      })(n), o = /* @__PURE__ */ new Map(), s = n.getRootElement(), l = n._editorState, a = n._blockCursorElement;
      let u = !1, c = "";
      for (let f = 0; f < t.length; f++) {
        const h = t[f], g = h.type, _ = h.target, p = sf(_, n, l, s);
        if (!p) continue;
        const [b, m] = p;
        if (g === "characterData") r && P(m) && $t(_) && of(i, _, m) && rf(_, m, n);
        else if (g === "childList") {
          u = !0;
          const y = h.addedNodes;
          for (let v = 0; v < y.length; v++) {
            const w = y[v], E = ic(w), C = w.parentNode;
            if (C != null && w !== a && E === null && !Xi(w, C, n)) {
              if (Wt) {
                const k = (ie(w) ? w.innerText : null) || w.nodeValue;
                k && (c += k);
              }
              C.removeChild(w);
            }
          }
          const S = h.removedNodes, x = S.length;
          if (x > 0) {
            let v = 0;
            for (let w = 0; w < x; w++) {
              const E = S[w];
              (Xi(E, _, n) || a === E) && (_.appendChild(E), v++);
            }
            x !== v && o.set(b, m);
          }
        }
      }
      if (o.size > 0) for (const [f, h] of o) h.reconcileObservedMutation(f, n);
      const d = e.takeRecords();
      if (d.length > 0) {
        for (let f = 0; f < d.length; f++) {
          const h = d[f], g = h.addedNodes, _ = h.target;
          for (let p = 0; p < g.length; p++) {
            const b = g[p], m = b.parentNode;
            m == null || b.nodeName !== "BR" || Xi(b, _, n) || m.removeChild(b);
          }
        }
        e.takeRecords();
      }
      i !== null && (u && he(i), Wt && cc(n) && i.insertRawText(c));
    });
  } finally {
    wo = !1;
  }
}
function au(n) {
  const t = n._observer;
  t !== null && lu(n, t.takeRecords(), t);
}
function uu(n) {
  (function(t) {
    gs === 0 && Ge(t).addEventListener("textInput", nf, !0);
  })(n), n._observer = new MutationObserver((t, e) => {
    lu(n, t, e);
  });
}
let lf = class {
  constructor(t, e) {
    T(this, "key");
    T(this, "parse");
    T(this, "unparse");
    T(this, "isEqual");
    T(this, "defaultValue");
    this.key = t, this.parse = e.parse.bind(e), this.unparse = (e.unparse || ff).bind(e), this.isEqual = (e.isEqual || Object.is).bind(e), this.defaultValue = this.parse(void 0);
  }
};
function af(n, t) {
  return new lf(n, t);
}
function uf(n) {
  const t = /* @__PURE__ */ new Map(), e = /* @__PURE__ */ new Set();
  for (let r = typeof n == "function" ? n : n.replace; r.prototype && r.prototype.getType !== void 0; r = Object.getPrototypeOf(r)) {
    const { ownNodeConfig: i } = ji(r);
    if (i && i.stateConfigs) for (const o of i.stateConfigs) {
      let s;
      "stateConfig" in o ? (s = o.stateConfig, o.flat && e.add(s.key)) : s = o, t.set(s.key, s);
    }
  }
  return { flatKeys: e, sharedConfigMap: t };
}
let cf = class cu {
  constructor(t, e, r = void 0, i = /* @__PURE__ */ new Map(), o = void 0) {
    T(this, "node");
    T(this, "knownState");
    T(this, "unknownState");
    T(this, "sharedNodeState");
    T(this, "size");
    this.node = t, this.sharedNodeState = e, this.unknownState = r, this.knownState = i;
    const { sharedConfigMap: s } = this.sharedNodeState, l = o !== void 0 ? o : (function(a, u, c) {
      let d = c.size;
      if (u) for (const f in u) {
        const h = a.get(f);
        h && c.has(h) || d++;
      }
      return d;
    })(s, r, i);
    this.size = l;
  }
  getValue(t) {
    const e = this.knownState.get(t);
    if (e !== void 0) return e;
    this.sharedNodeState.sharedConfigMap.set(t.key, t);
    let r = t.defaultValue;
    if (this.unknownState && t.key in this.unknownState) {
      const i = this.unknownState[t.key];
      i !== void 0 && (r = t.parse(i)), this.updateFromKnown(t, r);
    }
    return r;
  }
  getInternalState() {
    return [this.unknownState, this.knownState];
  }
  toJSON() {
    const t = { ...this.unknownState }, e = {};
    for (const [r, i] of this.knownState) r.isEqual(i, r.defaultValue) ? delete t[r.key] : t[r.key] = r.unparse(i);
    for (const r of this.sharedNodeState.flatKeys) r in t && (e[r] = t[r], delete t[r]);
    return tl(t) && (e.$ = t), e;
  }
  getWritable(t) {
    if (this.node === t) return this;
    const { sharedNodeState: e, unknownState: r } = this, i = new Map(this.knownState);
    return new cu(t, e, (function(o, s, l) {
      let a;
      if (l) for (const [u, c] of Object.entries(l)) {
        const d = o.get(u);
        d ? s.has(d) || s.set(d, d.parse(c)) : (a = a || {}, a[u] = c);
      }
      return a;
    })(e.sharedConfigMap, i, r), i, this.size);
  }
  updateFromKnown(t, e) {
    const r = t.key;
    this.sharedNodeState.sharedConfigMap.set(r, t);
    const { knownState: i, unknownState: o } = this;
    i.has(t) || o && r in o || (o && (delete o[r], this.unknownState = tl(o)), this.size++), i.set(t, e);
  }
  updateFromUnknown(t, e) {
    const r = this.sharedNodeState.sharedConfigMap.get(t);
    r ? this.updateFromKnown(r, r.parse(e)) : (this.unknownState = this.unknownState || {}, t in this.unknownState || this.size++, this.unknownState[t] = e);
  }
  updateFromJSON(t) {
    const { knownState: e } = this;
    for (const r of e.keys()) e.set(r, r.defaultValue);
    if (this.size = e.size, this.unknownState = void 0, t) for (const [r, i] of Object.entries(t)) this.updateFromUnknown(r, i);
  }
};
function df(n) {
  const t = n.getWritable(), e = t.__state ? t.__state.getWritable(t) : new cf(t, du(t));
  return t.__state = e, e;
}
function du(n) {
  return n.__state ? n.__state.sharedNodeState : Qu(yn(), n.getType()).sharedNodeState;
}
function tl(n) {
  if (n) for (const t in n) return n;
}
function ff(n) {
  return n;
}
function nl(n, t, e) {
  for (const [r, i] of t.knownState) {
    if (n.has(r.key)) continue;
    n.add(r.key);
    const o = e ? e.getValue(r) : r.defaultValue;
    if (o !== i && !r.isEqual(o, i)) return !0;
  }
  return !1;
}
function rl(n, t, e) {
  const { unknownState: r } = t, i = e ? e.unknownState : void 0;
  if (r) {
    for (const [o, s] of Object.entries(r))
      if (!n.has(o) && (n.add(o), s !== (i ? i[o] : void 0)))
        return !0;
  }
  return !1;
}
function il(n, t) {
  const e = n.__state;
  return e && e.node === n ? e.getWritable(t) : e;
}
function ol(n, t) {
  const e = n.__mode, r = n.__format, i = n.__style, o = t.__mode, s = t.__format, l = t.__style, a = n.__state, u = t.__state;
  return (e === null || e === o) && (r === null || r === s) && (i === null || i === l) && (n.__state === null || a === u || (function(c, d) {
    if (c === d) return !0;
    if (c && d && c.size !== d.size) return !1;
    const f = /* @__PURE__ */ new Set();
    return !(c && nl(f, c, d) || d && nl(f, d, c) || c && rl(f, c, d) || d && rl(f, d, c));
  })(a, u));
}
function sl(n, t) {
  const e = n.mergeWithSibling(t), r = ue()._normalizedNodes;
  return r.add(n.__key), r.add(t.__key), e;
}
function ll(n) {
  let t, e, r = n;
  if (r.__text !== "" || !r.isSimpleText() || r.isUnmergeable()) {
    for (; (t = r.getPreviousSibling()) !== null && P(t) && t.isSimpleText() && !t.isUnmergeable(); ) {
      if (t.__text !== "") {
        if (ol(t, r)) {
          r = sl(t, r);
          break;
        }
        break;
      }
      t.remove();
    }
    for (; (e = r.getNextSibling()) !== null && P(e) && e.isSimpleText() && !e.isUnmergeable(); ) {
      if (e.__text !== "") {
        if (ol(r, e)) {
          r = sl(r, e);
          break;
        }
        break;
      }
      e.remove();
    }
  } else r.remove();
}
function jt(n) {
  return al(n.anchor), al(n.focus), n;
}
function al(n) {
  for (; n.type === "element"; ) {
    const t = n.getNode(), e = n.offset;
    let r, i;
    if (e === t.getChildrenSize() ? (r = t.getChildAtIndex(e - 1), i = !0) : (r = t.getChildAtIndex(e), i = !1), P(r)) {
      n.set(r.__key, i ? r.getTextContentSize() : 0, "text", !0);
      break;
    }
    if (!N(r)) break;
    n.set(r.__key, i ? r.getChildrenSize() : 0, "element", !0);
  }
}
let sn, Re, hr, ki, Eo, To, ln, ot, No, pr, Ce = "", ct = null, Xt = null, Tn = !1, ii = !1;
function oi(n, t) {
  const e = ln.get(n);
  if (t !== null) {
    const r = Oo(n);
    r.parentNode === t && t.removeChild(r);
  }
  if (ot.has(n) || Re._keyToDOMMap.delete(n), N(e)) {
    const r = li(e, ln);
    ko(r, 0, r.length - 1, null);
  }
  e !== void 0 && $s(pr, hr, ki, e, "destroyed");
}
function ko(n, t, e, r) {
  for (let i = t; i <= e; ++i) {
    const o = n[i];
    o !== void 0 && oi(o, r);
  }
}
function Zt(n, t) {
  n.setProperty("text-align", t);
}
const gf = "40px";
function fu(n, t) {
  const e = sn.theme.indent;
  if (typeof e == "string") {
    const i = n.classList.contains(e);
    t > 0 && !i ? n.classList.add(e) : t < 1 && i && n.classList.remove(e);
  }
  if (t === 0) return void n.style.setProperty("padding-inline-start", "");
  const r = getComputedStyle(Re._rootElement || n).getPropertyValue("--lexical-indent-base-value") || gf;
  n.style.setProperty("padding-inline-start", `calc(${t} * ${r})`);
}
function gu(n, t) {
  const e = n.style;
  t === 0 ? Zt(e, "") : t === 1 ? Zt(e, "left") : t === 2 ? Zt(e, "center") : t === 3 ? Zt(e, "right") : t === 4 ? Zt(e, "justify") : t === 5 ? Zt(e, "start") : t === 6 && Zt(e, "end");
}
function Ao(n, t) {
  const e = (function(r) {
    const i = r.__dir;
    if (i !== null) return i;
    if (ve(r)) return null;
    const o = r.getParentOrThrow();
    return ve(o) && o.__dir === null ? "auto" : null;
  })(t);
  e !== null ? n.dir = e : n.removeAttribute("dir");
}
function si(n, t) {
  const e = ot.get(n);
  e === void 0 && O(60);
  const r = e.createDOM(sn, Re);
  if ((function(i, o, s) {
    const l = s._keyToDOMMap;
    (function(a, u, c) {
      const d = `__lexicalKey_${u._key}`;
      a[d] = c;
    })(o, s, i), l.set(i, o);
  })(n, r, Re), P(e) ? r.setAttribute("data-lexical-text", "true") : X(e) && r.setAttribute("data-lexical-decorator", "true"), N(e)) {
    const i = e.__indent, o = e.__size;
    if (Ao(r, e), i !== 0 && fu(r, i), o !== 0) {
      const l = o - 1;
      Fo(li(e, ot), e, 0, l, e.getDOMSlot(r));
    }
    const s = e.__format;
    s !== 0 && gu(r, s), e.isInline() || hu(null, e, r);
  } else {
    const i = e.getTextContent();
    if (X(e)) {
      const o = e.decorate(Re, sn);
      o !== null && pu(n, o), r.contentEditable = "false";
    }
    Ce += i;
  }
  return t !== null && t.insertChild(r), $s(pr, hr, ki, e, "created"), r;
}
function Fo(n, t, e, r, i) {
  const o = Ce;
  Ce = "";
  let s = e;
  for (; s <= r; ++s) {
    si(n[s], i);
    const l = ot.get(n[s]);
    l !== null && P(l) ? ct === null && (ct = l.getFormat(), Xt = l.getStyle()) : N(l) && s < r && !l.isInline() && (Ce += Ni);
  }
  i.element.__lexicalTextContent = Ce, Ce = o + Ce;
}
function ul(n, t) {
  if (n) {
    const e = n.__last;
    if (e) {
      const r = t.get(e);
      if (r) return ht(r) ? "line-break" : X(r) && r.isInline() ? "decorator" : null;
    }
    return "empty";
  }
  return null;
}
function hu(n, t, e) {
  const r = ul(n, ln), i = ul(t, ot);
  r !== i && t.getDOMSlot(e).setManagedLineBreak(i);
}
function hf(n, t, e) {
  var r;
  ct = null, Xt = null, (function(i, o, s) {
    const l = Ce, a = i.__size, u = o.__size;
    Ce = "";
    const c = s.element;
    if (a === 1 && u === 1) {
      const d = i.__first, f = o.__first;
      if (d === f) qr(d, c);
      else {
        const g = Oo(d), _ = si(f, null);
        try {
          c.replaceChild(_, g);
        } catch (p) {
          if (typeof p == "object" && p != null) {
            const b = `${p.toString()} Parent: ${c.tagName}, new child: {tag: ${_.tagName} key: ${f}}, old child: {tag: ${g.tagName}, key: ${d}}.`;
            throw new Error(b);
          }
          throw p;
        }
        oi(d, null);
      }
      const h = ot.get(f);
      P(h) && ct === null && (ct = h.getFormat(), Xt = h.getStyle());
    } else {
      const d = li(i, ln), f = li(o, ot);
      if (d.length !== a && O(227), f.length !== u && O(228), a === 0) u !== 0 && Fo(f, 0, 0, u - 1, s);
      else if (u === 0) {
        if (a !== 0) {
          const h = s.after == null && s.before == null && s.element.__lexicalLineBreak == null;
          ko(d, 0, a - 1, h ? null : c), h && (c.textContent = "");
        }
      } else (function(h, g, _, p, b, m) {
        const y = p - 1, S = b - 1;
        let x, v, w = m.getFirstChild(), E = 0, C = 0;
        for (; E <= y && C <= S; ) {
          const L = g[E], M = _[C];
          if (L === M) w = Qi(qr(M, m.element)), E++, C++;
          else {
            if (v === void 0 && (v = cl(_, C)), x === void 0) x = cl(g, E);
            else if (!x.has(L)) {
              E++;
              continue;
            }
            if (!v.has(L)) {
              w = Qi(Oo(L)), oi(L, m.element), E++, x.delete(L);
              continue;
            }
            if (x.has(M)) {
              const q = zn(Re, M);
              q !== w && m.withBefore(w).insertChild(q), w = Qi(qr(M, m.element)), E++, C++;
            } else si(M, m.withBefore(w)), C++;
          }
          const I = ot.get(M);
          I !== null && P(I) ? ct === null && (ct = I.getFormat(), Xt = I.getStyle()) : N(I) && C <= S && !I.isInline() && (Ce += Ni);
        }
        const k = E > y, R = C > S;
        if (k && !R) {
          const L = _[S + 1], M = L === void 0 ? null : Re.getElementByKey(L);
          Fo(_, 0, C, S, m.withBefore(M));
        } else R && !k && ko(g, E, y, m.element);
      })(0, d, f, a, u, s);
    }
    c.__lexicalTextContent = Ce, Ce = l + Ce;
  })(n, t, t.getDOMSlot(e)), r = t, ct == null || ct === r.__textFormat || ii || r.setTextFormat(ct), (function(i) {
    Xt == null || Xt === i.__textStyle || ii || i.setTextStyle(Xt);
  })(t);
}
function li(n, t) {
  const e = [];
  let r = n.__first;
  for (; r !== null; ) {
    const i = t.get(r);
    i === void 0 && O(101), e.push(r), r = i.__next;
  }
  return e;
}
function qr(n, t) {
  const e = ln.get(n);
  let r = ot.get(n);
  e !== void 0 && r !== void 0 || O(61);
  const i = Tn || To.has(n) || Eo.has(n), o = zn(Re, n);
  if (e === r && !i) {
    let s;
    if (N(e)) {
      const l = o.__lexicalTextContent;
      typeof l == "string" ? s = l : (s = e.getTextContent(), o.__lexicalTextContent = s);
    } else s = e.getTextContent();
    return Ce += s, o;
  }
  if (e !== r && i && $s(pr, hr, ki, r, "updated"), r.updateDOM(e, o, sn)) {
    const s = si(n, null);
    return t === null && O(62), t.replaceChild(s, o), oi(n, null), s;
  }
  if (N(e)) {
    N(r) || O(334, n);
    const s = r.__indent;
    (Tn || s !== e.__indent) && fu(o, s);
    const l = r.__format;
    if ((Tn || l !== e.__format) && gu(o, l), i) hf(e, r, o), ve(r) || r.isInline() || hu(e, r, o);
    else {
      const a = o.__lexicalTextContent;
      let u;
      typeof a == "string" ? u = a : (u = e.getTextContent(), o.__lexicalTextContent = u), Ce += u;
    }
    if ((Tn || r.__dir !== e.__dir) && (Ao(o, r), ve(r) && !Tn)) for (const a of r.getChildren()) N(a) && Ao(zn(Re, a.getKey()), a);
  } else {
    const s = r.getTextContent();
    if (X(r)) {
      const l = r.decorate(Re, sn);
      l !== null && pu(n, l);
    }
    Ce += s;
  }
  if (!ii && ve(r) && r.__cachedText !== Ce) {
    const s = r.getWritable();
    s.__cachedText = Ce, r = s;
  }
  return o;
}
function pu(n, t) {
  let e = Re._pendingDecorators;
  const r = Re._decorators;
  if (e === null) {
    if (r[n] === t) return;
    e = oc(Re);
  }
  e[n] = t;
}
function Qi(n) {
  let t = n.nextSibling;
  return t !== null && t === Re._blockCursorElement && (t = t.nextSibling), t;
}
function cl(n, t) {
  const e = /* @__PURE__ */ new Set();
  for (let r = t; r < n.length; r++) e.add(n[r]);
  return e;
}
function pf(n, t, e, r, i, o) {
  Ce = "", Tn = r === 2, Re = e, sn = e._config, hr = e._nodes, ki = Re._listeners.mutation, Eo = i, To = o, ln = n._nodeMap, ot = t._nodeMap, ii = t._readOnly, No = new Map(e._keyToDOMMap);
  const s = /* @__PURE__ */ new Map();
  return pr = s, qr("root", null), Re = void 0, hr = void 0, Eo = void 0, To = void 0, ln = void 0, ot = void 0, sn = void 0, No = void 0, pr = void 0, s;
}
function Oo(n) {
  const t = No.get(n);
  return t === void 0 && O(75, n), t;
}
function z(n) {
  return { type: n };
}
const Mt = z("SELECTION_CHANGE_COMMAND"), mu = z("SELECTION_INSERT_CLIPBOARD_NODES_COMMAND"), hs = z("CLICK_COMMAND"), _u = z("BEFORE_INPUT_COMMAND"), yu = z("INPUT_COMMAND"), bu = z("COMPOSITION_START_COMMAND"), Su = z("COMPOSITION_END_COMMAND"), Kt = z("DELETE_CHARACTER_COMMAND"), On = z("INSERT_LINE_BREAK_COMMAND"), an = z("INSERT_PARAGRAPH_COMMAND"), nn = z("CONTROLLED_TEXT_INSERTION_COMMAND"), Ai = z("PASTE_COMMAND"), Ro = z("REMOVE_TEXT_COMMAND"), In = z("DELETE_WORD_COMMAND"), un = z("DELETE_LINE_COMMAND"), ft = z("FORMAT_TEXT_COMMAND"), Fi = z("UNDO_COMMAND"), Oi = z("REDO_COMMAND"), xu = z("KEYDOWN_COMMAND"), ps = z("KEY_ARROW_RIGHT_COMMAND"), mf = z("MOVE_TO_END"), Ri = z("KEY_ARROW_LEFT_COMMAND"), _f = z("MOVE_TO_START"), $i = z("KEY_ARROW_UP_COMMAND"), Pi = z("KEY_ARROW_DOWN_COMMAND"), ai = z("KEY_ENTER_COMMAND"), ms = z("KEY_SPACE_COMMAND"), _s = z("KEY_BACKSPACE_COMMAND"), Li = z("KEY_ESCAPE_COMMAND"), ys = z("KEY_DELETE_COMMAND"), bs = z("KEY_TAB_COMMAND"), yf = z("INSERT_TAB_COMMAND"), bf = z("INDENT_CONTENT_COMMAND"), dl = z("OUTDENT_CONTENT_COMMAND"), vu = z("DROP_COMMAND"), ui = z("FORMAT_ELEMENT_COMMAND"), Cu = z("DRAGSTART_COMMAND"), wu = z("DRAGOVER_COMMAND"), Sf = z("DRAGEND_COMMAND"), Mi = z("COPY_COMMAND"), Di = z("CUT_COMMAND"), ci = z("SELECT_ALL_COMMAND"), xf = z("CLEAR_EDITOR_COMMAND"), vf = z("CLEAR_HISTORY_COMMAND"), $r = z("CAN_REDO_COMMAND"), Pr = z("CAN_UNDO_COMMAND"), Eu = z("FOCUS_COMMAND"), Cf = z("BLUR_COMMAND"), wf = z("KEY_MODIFIER_COMMAND"), St = Object.freeze({}), $o = [["keydown", function(n, t) {
  mr = n.timeStamp, Tu = n.key, !t.isComposing() && D(t, xu, n);
}], ["pointerdown", function(n, t) {
  const e = n.target, r = n.pointerType;
  it(e) && r !== "touch" && r !== "pen" && n.button === 0 && pt(t, () => {
    ec(e) || (Mo = !0);
  });
}], ["compositionstart", function(n, t) {
  D(t, bu, n);
}], ["compositionend", function(n, t) {
  Wt ? ir = !0 : Er || !Ei && !Ti ? D(t, Su, n) : (Vr = !0, Gr = n.data);
}], ["input", function(n, t) {
  n.stopPropagation(), pt(t, () => {
    t.dispatchCommand(yu, n);
  }, { event: n }), Nn = null;
}], ["click", function(n, t) {
  pt(t, () => {
    const e = $(), r = De(Ge(t)), i = yt();
    if (r) {
      if (A(e)) {
        const o = e.anchor, s = o.getNode();
        if (o.type === "element" && o.offset === 0 && e.isCollapsed() && !ve(s) && me().getChildrenSize() === 1 && s.getTopLevelElementOrThrow().isEmpty() && i !== null && e.is(i)) r.removeAllRanges(), e.dirty = !0;
        else if (n.detail === 3 && !e.isCollapsed() && s !== e.focus.getNode()) {
          const l = H(s, (a) => N(a) && !a.isInline());
          N(l) && l.select(0);
        }
      } else if (n.pointerType === "touch" || n.pointerType === "pen") {
        const o = r.anchorNode;
        (ie(o) || $t(o)) && he(zi(i, r, t, n));
      }
    }
    D(t, hs, n);
  });
}], ["cut", St], ["copy", St], ["dragstart", St], ["dragover", St], ["dragend", St], ["paste", St], ["focus", St], ["blur", St], ["drop", St]];
ri && $o.push(["beforeinput", (n, t) => (function(e, r) {
  const i = e.inputType;
  i === "deleteCompositionText" || Wt && cc(r) || i !== "insertCompositionText" && D(r, _u, e);
})(n, t)]);
let mr = 0, Tu = null, Nu = 0, Nn = null;
const Po = /* @__PURE__ */ new WeakMap(), di = /* @__PURE__ */ new WeakMap();
let Lo = !1, Mo = !1, lr = !1, ir = !1, Vr = !1, Gr = "", Qt = null, ku = [0, "", 0, "root", 0];
function Au(n, t, e, r, i) {
  const o = n.anchor, s = n.focus, l = o.getNode(), a = ue(), u = De(Ge(a)), c = u !== null ? u.anchorNode : null, d = o.key, f = a.getElementByKey(d), h = e.length;
  return d !== s.key || !P(l) || (!i && (!ri || Nu < r + 50) || l.isDirty() && h < 2 || lc(e)) && o.offset !== s.offset && !l.isComposing() || wt(l) || l.isDirty() && h > 1 || (i || !ri) && f !== null && !l.isComposing() && c !== Kn(f) || u !== null && t !== null && (!t.collapsed || t.startContainer !== u.anchorNode || t.startOffset !== u.anchorOffset) || !l.isComposing() && (l.getFormat() !== n.format || l.getStyle() !== n.style) || (function(g, _) {
    if (_.isSegmented()) return !0;
    if (!g.isCollapsed()) return !1;
    const p = g.anchor.offset, b = _.getParentOrThrow(), m = rn(_);
    return p === 0 ? !_.canInsertTextBefore() || !b.canInsertTextBefore() && !_.isComposing() || m || (function(y) {
      const S = y.getPreviousSibling();
      return (P(S) || N(S) && S.isInline()) && !S.canInsertTextAfter();
    })(_) : p === _.getTextContentSize() && (!_.canInsertTextAfter() || !b.canInsertTextAfter() && !_.isComposing() || m);
  })(n, l);
}
function fl(n, t) {
  return $t(n) && n.nodeValue !== null && t !== 0 && t !== n.nodeValue.length;
}
function gl(n, t, e) {
  const { anchorNode: r, anchorOffset: i, focusNode: o, focusOffset: s } = n;
  Lo && (Lo = !1, fl(r, i) && fl(o, s) && !Qt) || pt(t, () => {
    if (!e) return void he(null);
    if (!Nr(t, r, o)) return;
    let l = $();
    if (Qt && A(l) && l.isCollapsed()) {
      const a = l.anchor, u = Qt.anchor;
      (a.key === u.key && a.offset === u.offset + 1 || a.offset === 1 && u.getNode().is(a.getNode().getPreviousSibling())) && (l = Qt.clone(), he(l));
    }
    if (Qt = null, A(l)) {
      const a = l.anchor, u = a.getNode();
      if (l.isCollapsed()) {
        n.type === "Range" && n.anchorNode === n.focusNode && (l.dirty = !0);
        const c = Ge(t).event, d = c ? c.timeStamp : performance.now(), [f, h, g, _, p] = ku, b = me(), m = t.isComposing() === !1 && b.getTextContent() === "";
        if (d < p + 200 && a.offset === g && a.key === _) Zr(l, f, h);
        else if (a.type === "text") P(u) || O(141), Fu(l, u);
        else if (a.type === "element" && !m) {
          N(u) || O(259);
          const y = a.getNode();
          y.isEmpty() ? (function(S, x) {
            const v = x.getTextFormat(), w = x.getTextStyle();
            Zr(S, v, w);
          })(l, y) : Zr(l, 0, "");
        }
      } else {
        const c = a.key, d = l.focus.key, f = l.getNodes(), h = f.length, g = l.isBackward(), _ = g ? s : i, p = g ? i : s, b = g ? d : c, m = g ? c : d;
        let y = 2047, S = !1;
        for (let x = 0; x < h; x++) {
          const v = f[x], w = v.getTextContentSize();
          if (P(v) && w !== 0 && !(x === 0 && v.__key === b && _ === w || x === h - 1 && v.__key === m && p === 0) && (S = !0, y &= v.getFormat(), y === 0)) break;
        }
        l.format = S ? y : 0;
      }
    }
    D(t, Mt, void 0);
  });
}
function Zr(n, t, e) {
  n.format === t && n.style === e || (n.format = t, n.style = e, n.dirty = !0);
}
function Fu(n, t) {
  Zr(n, t.getFormat(), t.getStyle());
}
function Ou(n) {
  if (!n.getTargetRanges) return null;
  const t = n.getTargetRanges();
  return t.length === 0 ? null : t[0];
}
function Ef(n) {
  const t = n.inputType, e = Ou(n), r = ue(), i = $();
  if (t === "deleteContentBackward") {
    if (i === null) {
      const d = yt();
      if (!A(d)) return !0;
      he(d.clone());
    }
    if (A(i)) {
      const d = i.anchor.key === i.focus.key;
      if (o = n.timeStamp, Tu === "MediaLast" && o < mr + 30 && r.isComposing() && d) {
        if (Oe(null), mr = 0, setTimeout(() => {
          pt(r, () => {
            Oe(null);
          });
        }, 30), A(i)) {
          const f = i.anchor.getNode();
          f.markDirty(), P(f) || O(142), Fu(i, f);
        }
      } else {
        Oe(null), n.preventDefault();
        const f = i.anchor.getNode(), h = f.getTextContent(), g = f.canInsertTextAfter(), _ = i.anchor.offset === 0 && i.focus.offset === h.length;
        let p = vo && d && !_ && g;
        if (p && i.isCollapsed() && (p = !X(Uo(i.anchor, !0))), !p) {
          D(r, Kt, !0);
          const b = $();
          vo && A(b) && b.isCollapsed() && (Qt = b, setTimeout(() => Qt = null));
        }
      }
      return !0;
    }
  }
  var o;
  if (!A(i)) return !0;
  const s = n.data;
  Nn !== null && Os(!1, r, Nn), i.dirty && Nn === null || !i.isCollapsed() || ve(i.anchor.getNode()) || e === null || i.applyDOMRange(e), Nn = null;
  const l = i.anchor, a = i.focus, u = l.getNode(), c = a.getNode();
  if (t === "insertText" || t === "insertTranspose") {
    if (s === `
`) n.preventDefault(), D(r, On, !1);
    else if (s === Ni) n.preventDefault(), D(r, an, void 0);
    else if (s == null && n.dataTransfer) {
      const d = n.dataTransfer.getData("text/plain");
      n.preventDefault(), i.insertRawText(d);
    } else s != null && Au(i, e, s, n.timeStamp, !0) ? (n.preventDefault(), D(r, nn, s)) : Nn = s;
    return Nu = n.timeStamp, !0;
  }
  switch (n.preventDefault(), t) {
    case "insertFromYank":
    case "insertFromDrop":
    case "insertReplacementText":
      D(r, nn, n);
      break;
    case "insertFromComposition":
      Oe(null), D(r, nn, n);
      break;
    case "insertLineBreak":
      Oe(null), D(r, On, !1);
      break;
    case "insertParagraph":
      Oe(null), lr && !Er ? (lr = !1, D(r, On, !1)) : D(r, an, void 0);
      break;
    case "insertFromPaste":
    case "insertFromPasteAsQuotation":
      D(r, Ai, n);
      break;
    case "deleteByComposition":
      (function(d, f) {
        return d !== f || N(d) || N(f) || !rn(d) || !rn(f);
      })(u, c) && D(r, Ro, n);
      break;
    case "deleteByDrag":
    case "deleteByCut":
      D(r, Ro, n);
      break;
    case "deleteContent":
      D(r, Kt, !1);
      break;
    case "deleteWordBackward":
      D(r, In, !0);
      break;
    case "deleteWordForward":
      D(r, In, !1);
      break;
    case "deleteHardLineBackward":
    case "deleteSoftLineBackward":
      D(r, un, !0);
      break;
    case "deleteContentForward":
    case "deleteHardLineForward":
    case "deleteSoftLineForward":
      D(r, un, !1);
      break;
    case "formatStrikeThrough":
      D(r, ft, "strikethrough");
      break;
    case "formatBold":
      D(r, ft, "bold");
      break;
    case "formatItalic":
      D(r, ft, "italic");
      break;
    case "formatUnderline":
      D(r, ft, "underline");
      break;
    case "historyUndo":
      D(r, Fi, void 0);
      break;
    case "historyRedo":
      D(r, Oi, void 0);
  }
  return !0;
}
function Tf(n) {
  if (ie(n.target) && ec(n.target)) return !0;
  const t = ue(), e = $(), r = n.data, i = Ou(n);
  if (r != null && A(e) && Au(e, i, r, n.timeStamp, !1)) {
    ir && (fi(t, r), ir = !1);
    const o = e.anchor.getNode(), s = De(Ge(t));
    if (s === null) return !0;
    const l = e.isBackward(), a = l ? e.anchor.offset : e.focus.offset, u = l ? e.focus.offset : e.anchor.offset;
    ri && !e.isCollapsed() && P(o) && s.anchorNode !== null && o.getTextContent().slice(0, a) + r + o.getTextContent().slice(a + u) === uc(s.anchorNode) || D(t, nn, r);
    const c = r.length;
    Wt && c > 1 && n.inputType === "insertCompositionText" && !t.isComposing() && (e.anchor.offset -= c), vo && t.isComposing() && (mr = 0, Oe(null));
  } else
    Os(!1, t, r !== null ? r : void 0), ir && (fi(t, r || void 0), ir = !1);
  return (function() {
    Fe();
    const o = ue();
    au(o);
  })(), !0;
}
function Nf(n) {
  const t = ue(), e = $();
  if (A(e) && !t.isComposing()) {
    const r = e.anchor, i = e.anchor.getNode();
    Oe(r.key), _r(Mu), (n.timeStamp < mr + 30 || r.type === "element" || !e.isCollapsed() || i.getFormat() !== e.format || P(i) && i.getStyle() !== e.style) && D(t, nn, fs);
  }
  return !0;
}
function kf(n) {
  return fi(ue(), n.data), _r(Du), !0;
}
function fi(n, t) {
  const e = n._compositionKey;
  if (Oe(null), e !== null && t != null) {
    if (t === "") {
      const r = de(e), i = Kn(n.getElementByKey(e));
      if (i !== null && i.nodeValue !== null && P(r)) {
        const o = De(Ge(n));
        let s = null, l = null;
        o !== null && o.anchorNode === i && (s = o.anchorOffset, l = o.focusOffset), Rs(r, i.nodeValue, s, l, !0);
      }
      return;
    }
    if (t[t.length - 1] === `
`) {
      const r = $();
      if (A(r) || Ae(r)) {
        if (A(r)) {
          const i = r.focus;
          r.anchor.set(i.key, i.offset, i.type);
        }
        return void D(n, ai, null);
      }
    }
  }
  Os(!0, n, t);
}
function Af(n) {
  const t = ue();
  if (n.key == null) return !0;
  if (Vr) {
    if (Kl(n)) return pt(t, () => {
      fi(t, Gr);
    }), Vr = !1, Gr = "", !0;
    Vr = !1, Gr = "";
  }
  if ((function(e) {
    return re(e, "ArrowRight", { shiftKey: "any" });
  })(n)) D(t, ps, n);
  else if ((function(e) {
    return re(e, "ArrowRight", vt);
  })(n)) D(t, mf, n);
  else if ((function(e) {
    return re(e, "ArrowLeft", { shiftKey: "any" });
  })(n)) D(t, Ri, n);
  else if ((function(e) {
    return re(e, "ArrowLeft", vt);
  })(n)) D(t, _f, n);
  else if ((function(e) {
    return re(e, "ArrowUp", { altKey: "any", shiftKey: "any" });
  })(n)) D(t, $i, n);
  else if ((function(e) {
    return re(e, "ArrowDown", { altKey: "any", shiftKey: "any" });
  })(n)) D(t, Pi, n);
  else if ((function(e) {
    return re(e, "Enter", { altKey: "any", ctrlKey: "any", metaKey: "any", shiftKey: !0 });
  })(n)) lr = !0, D(t, ai, n);
  else if ((function(e) {
    return e.key === " ";
  })(n)) D(t, ms, n);
  else if ((function(e) {
    return rt && re(e, "o", { ctrlKey: !0 });
  })(n)) n.preventDefault(), lr = !0, D(t, On, !0);
  else if ((function(e) {
    return re(e, "Enter", { altKey: "any", ctrlKey: "any", metaKey: "any" });
  })(n)) lr = !1, D(t, ai, n);
  else if ((function(e) {
    return re(e, "Backspace", { shiftKey: "any" }) || rt && re(e, "h", { ctrlKey: !0 });
  })(n)) Kl(n) ? D(t, _s, n) : (n.preventDefault(), D(t, Kt, !0));
  else if ((function(e) {
    return e.key === "Escape";
  })(n)) D(t, Li, n);
  else if ((function(e) {
    return re(e, "Delete", {}) || rt && re(e, "d", { ctrlKey: !0 });
  })(n)) (function(e) {
    return e.key === "Delete";
  })(n) ? D(t, ys, n) : (n.preventDefault(), D(t, Kt, !1));
  else if ((function(e) {
    return re(e, "Backspace", Il);
  })(n)) n.preventDefault(), D(t, In, !0);
  else if ((function(e) {
    return re(e, "Delete", Il);
  })(n)) n.preventDefault(), D(t, In, !1);
  else if ((function(e) {
    return rt && re(e, "Backspace", { metaKey: !0 });
  })(n)) n.preventDefault(), D(t, un, !0);
  else if ((function(e) {
    return rt && (re(e, "Delete", { metaKey: !0 }) || re(e, "k", { ctrlKey: !0 }));
  })(n)) n.preventDefault(), D(t, un, !1);
  else if ((function(e) {
    return re(e, "b", vt);
  })(n)) n.preventDefault(), D(t, ft, "bold");
  else if ((function(e) {
    return re(e, "u", vt);
  })(n)) n.preventDefault(), D(t, ft, "underline");
  else if ((function(e) {
    return re(e, "i", vt);
  })(n)) n.preventDefault(), D(t, ft, "italic");
  else if ((function(e) {
    return re(e, "Tab", { shiftKey: "any" });
  })(n)) D(t, bs, n);
  else if ((function(e) {
    return re(e, "z", vt);
  })(n)) n.preventDefault(), D(t, Fi, void 0);
  else if ((function(e) {
    return rt ? re(e, "z", { metaKey: !0, shiftKey: !0 }) : re(e, "y", { ctrlKey: !0 }) || re(e, "z", { ctrlKey: !0, shiftKey: !0 });
  })(n)) n.preventDefault(), D(t, Oi, void 0);
  else {
    const e = t._editorState._selection;
    e === null || A(e) ? zl(n) && (n.preventDefault(), D(t, ci, n)) : (function(r) {
      return re(r, "c", vt);
    })(n) ? (n.preventDefault(), D(t, Mi, n)) : (function(r) {
      return re(r, "x", vt);
    })(n) ? (n.preventDefault(), D(t, Di, n)) : zl(n) && (n.preventDefault(), D(t, ci, n));
  }
  return (function(e) {
    return e.ctrlKey || e.shiftKey || e.altKey || e.metaKey;
  })(n) && t.dispatchCommand(wf, n), !0;
}
function Ru(n) {
  let t = n.__lexicalEventHandles;
  return t === void 0 && (t = [], n.__lexicalEventHandles = t), t;
}
const Rn = /* @__PURE__ */ new Map();
function $u(n) {
  const t = lg(n.target);
  if (t === null) return;
  const e = As(t.anchorNode);
  if (e === null) return;
  Mo && (Mo = !1, pt(e, () => {
    const a = yt(), u = t.anchorNode;
    (ie(u) || $t(u)) && he(zi(a, t, e, n));
  }));
  const r = Fs(e), i = r[r.length - 1], o = i._key, s = Rn.get(o), l = s || i;
  l !== e && gl(t, l, !1), gl(t, e, !0), e !== i ? Rn.set(o, e) : s && Rn.delete(o);
}
function hl(n) {
  n._lexicalHandled = !0;
}
function pl(n) {
  return n._lexicalHandled === !0;
}
function Ff(n) {
  const t = Po.get(n);
  if (t === void 0) return;
  const e = di.get(t);
  if (e === void 0) return;
  const r = e - 1;
  r >= 0 || O(164), Po.delete(n), di.set(t, r), r === 0 && t.removeEventListener("selectionchange", $u);
  const i = Wi(n);
  ks(i) ? ((function(s) {
    if (s._parentEditor !== null) {
      const l = Fs(s), a = l[l.length - 1]._key;
      Rn.get(a) === s && Rn.delete(a);
    } else Rn.delete(s._key);
  })(i), n.__lexicalEditor = null) : i && O(198);
  const o = Ru(n);
  for (let s = 0; s < o.length; s++) o[s]();
  n.__lexicalEventHandles = [];
}
function Do(n, t, e) {
  Fe();
  const r = n.__key, i = n.getParent();
  if (i === null) return;
  const o = (function(l) {
    const a = $();
    if (!A(a) || !N(l)) return a;
    const { anchor: u, focus: c } = a, d = u.getNode(), f = c.getNode();
    return jo(d, l) && u.set(l.__key, 0, "element"), jo(f, l) && c.set(l.__key, 0, "element"), a;
  })(n);
  let s = !1;
  if (A(o) && t) {
    const l = o.anchor, a = o.focus;
    l.key === r && (pi(l, n, i, n.getPreviousSibling(), n.getNextSibling()), s = !0), a.key === r && (pi(a, n, i, n.getPreviousSibling(), n.getNextSibling()), s = !0);
  } else Ae(o) && t && n.isSelected() && n.selectPrevious();
  if (A(o) && t && !s) {
    const l = n.getIndexWithinParent();
    on(n), hi(o, i, l, -1);
  } else on(n);
  e || ze(i) || i.canBeEmpty() || !i.isEmpty() || Do(i, t), t && o && ve(i) && i.isEmpty() && i.selectEnd();
}
const Pu = Symbol.for("ephemeral");
function gi(n) {
  return n[Pu] || !1;
}
class st {
  constructor(t) {
    T(this, "__type");
    T(this, "__key");
    T(this, "__parent");
    T(this, "__prev");
    T(this, "__next");
    T(this, "__state");
    this.__type = this.constructor.getType(), this.__parent = null, this.__prev = null, this.__next = null, Object.defineProperty(this, "__state", { configurable: !0, enumerable: !1, value: void 0, writable: !0 }), rc(this, t);
  }
  static getType() {
    const { ownNodeType: t } = ji(this);
    return t === void 0 && O(64, this.name), t;
  }
  static clone(t) {
    O(65, this.name);
  }
  $config() {
    return {};
  }
  config(t, e) {
    const r = e.extends || Object.getPrototypeOf(this.constructor);
    return Object.assign(e, { extends: r, type: t }), { [t]: e };
  }
  afterCloneFrom(t) {
    this.__key === t.__key ? (this.__parent = t.__parent, this.__next = t.__next, this.__prev = t.__prev, this.__state = t.__state) : t.__state && (this.__state = t.__state.getWritable(this));
  }
  getType() {
    return this.__type;
  }
  isInline() {
    O(137, this.constructor.name);
  }
  isAttached() {
    let t = this.__key;
    for (; t !== null; ) {
      if (t === "root") return !0;
      const e = de(t);
      if (e === null) break;
      t = e.__parent;
    }
    return !1;
  }
  isSelected(t) {
    const e = t || $();
    if (e == null) return !1;
    const r = e.getNodes().some((i) => i.__key === this.__key);
    if (P(this)) return r;
    if (A(e) && e.anchor.type === "element" && e.focus.type === "element") {
      if (e.isCollapsed()) return !1;
      const i = this.getParent();
      if (X(this) && this.isInline() && i) {
        const o = e.isBackward() ? e.focus : e.anchor;
        if (i.is(o.getNode()) && o.offset === i.getChildrenSize() && this.is(i.getLastChild())) return !1;
      }
    }
    return r;
  }
  getKey() {
    return this.__key;
  }
  getIndexWithinParent() {
    const t = this.getParent();
    if (t === null) return -1;
    let e = t.getFirstChild(), r = 0;
    for (; e !== null; ) {
      if (this.is(e)) return r;
      r++, e = e.getNextSibling();
    }
    return -1;
  }
  getParent() {
    const t = this.getLatest().__parent;
    return t === null ? null : de(t);
  }
  getParentOrThrow() {
    const t = this.getParent();
    return t === null && O(66, this.__key), t;
  }
  getTopLevelElement() {
    let t = this;
    for (; t !== null; ) {
      const e = t.getParent();
      if (ze(e)) return N(t) || t === this && X(t) || O(194), t;
      t = e;
    }
    return null;
  }
  getTopLevelElementOrThrow() {
    const t = this.getTopLevelElement();
    return t === null && O(67, this.__key), t;
  }
  getParents() {
    const t = [];
    let e = this.getParent();
    for (; e !== null; ) t.push(e), e = e.getParent();
    return t;
  }
  getParentKeys() {
    const t = [];
    let e = this.getParent();
    for (; e !== null; ) t.push(e.__key), e = e.getParent();
    return t;
  }
  getPreviousSibling() {
    const t = this.getLatest().__prev;
    return t === null ? null : de(t);
  }
  getPreviousSiblings() {
    const t = [], e = this.getParent();
    if (e === null) return t;
    let r = e.getFirstChild();
    for (; r !== null && !r.is(this); ) t.push(r), r = r.getNextSibling();
    return t;
  }
  getNextSibling() {
    const t = this.getLatest().__next;
    return t === null ? null : de(t);
  }
  getNextSiblings() {
    const t = [];
    let e = this.getNextSibling();
    for (; e !== null; ) t.push(e), e = e.getNextSibling();
    return t;
  }
  getCommonAncestor(t) {
    const e = N(this) ? this : this.getParent(), r = N(t) ? t : t.getParent(), i = e && r ? Qr(e, r) : null;
    return i ? i.commonAncestor : null;
  }
  is(t) {
    return t != null && this.__key === t.__key;
  }
  isBefore(t) {
    const e = Qr(this, t);
    return e !== null && (e.type === "descendant" || (e.type === "branch" ? _c(e) === -1 : (e.type !== "same" && e.type !== "ancestor" && O(279), !1)));
  }
  isParentOf(t) {
    const e = Qr(this, t);
    return e !== null && e.type === "ancestor";
  }
  getNodesBetween(t) {
    const e = this.isBefore(t), r = [], i = /* @__PURE__ */ new Set();
    let o = this;
    for (; o !== null; ) {
      const s = o.__key;
      if (i.has(s) || (i.add(s), r.push(o)), o === t) break;
      const l = N(o) ? e ? o.getFirstChild() : o.getLastChild() : null;
      if (l !== null) {
        o = l;
        continue;
      }
      const a = e ? o.getNextSibling() : o.getPreviousSibling();
      if (a !== null) {
        o = a;
        continue;
      }
      const u = o.getParentOrThrow();
      if (i.has(u.__key) || r.push(u), u === t) break;
      let c = null, d = u;
      do {
        if (d === null && O(68), c = e ? d.getNextSibling() : d.getPreviousSibling(), d = d.getParent(), d === null) break;
        c !== null || i.has(d.__key) || r.push(d);
      } while (c === null);
      o = c;
    }
    return e || r.reverse(), r;
  }
  isDirty() {
    const t = ue()._dirtyLeaves;
    return t !== null && t.has(this.__key);
  }
  getLatest() {
    if (gi(this)) return this;
    const t = de(this.__key);
    return t === null && O(113), t;
  }
  getWritable() {
    if (gi(this)) return this;
    Fe();
    const t = qt(), e = ue(), r = t._nodeMap, i = this.__key, o = this.getLatest(), s = e._cloneNotNeeded, l = $();
    if (l !== null && l.setCachedNodes(null), s.has(i)) return _i(o), o;
    const a = hc(o);
    return s.add(i), _i(a), r.set(i, a), a;
  }
  getTextContent() {
    return "";
  }
  getTextContentSize() {
    return this.getTextContent().length;
  }
  createDOM(t, e) {
    O(70);
  }
  updateDOM(t, e, r) {
    O(71);
  }
  exportDOM(t) {
    return { element: this.createDOM(t._config, t) };
  }
  exportJSON() {
    const t = this.__state ? this.__state.toJSON() : void 0;
    return { type: this.__type, version: 1, ...t };
  }
  static importJSON(t) {
    O(18, this.name);
  }
  updateFromJSON(t) {
    return (function(e, r) {
      const i = e.getWritable(), o = r.$;
      let s = o;
      for (const l of du(i).flatKeys) l in r && (s !== void 0 && s !== o || (s = { ...o }), s[l] = r[l]);
      return (i.__state || s) && df(e).updateFromJSON(s), i;
    })(this, t);
  }
  static transform() {
    return null;
  }
  remove(t) {
    Do(this, !0, t);
  }
  replace(t, e) {
    Fe();
    let r = $();
    r !== null && (r = r.clone()), oo(this, t);
    const i = this.getLatest(), o = this.__key, s = t.__key, l = t.getWritable(), a = this.getParentOrThrow().getWritable(), u = a.__size;
    on(l);
    const c = i.getPreviousSibling(), d = i.getNextSibling(), f = i.__prev, h = i.__next, g = i.__parent;
    if (Do(i, !1, !0), c === null ? a.__first = s : c.getWritable().__next = s, l.__prev = f, d === null ? a.__last = s : d.getWritable().__prev = s, l.__next = h, l.__parent = g, a.__size = u, e && (N(this) && N(l) || O(139), this.getChildren().forEach((_) => {
      l.append(_);
    })), A(r)) {
      he(r);
      const _ = r.anchor, p = r.focus;
      _.key === o && bl(_, l), p.key === o && bl(p, l);
    }
    return Dt() === o && Oe(s), l;
  }
  insertAfter(t, e = !0) {
    Fe(), oo(this, t);
    const r = this.getWritable(), i = t.getWritable(), o = i.getParent(), s = $();
    let l = !1, a = !1;
    if (o !== null) {
      const h = t.getIndexWithinParent();
      if (on(i), A(s)) {
        const g = o.__key, _ = s.anchor, p = s.focus;
        l = _.type === "element" && _.key === g && _.offset === h + 1, a = p.type === "element" && p.key === g && p.offset === h + 1;
      }
    }
    const u = this.getNextSibling(), c = this.getParentOrThrow().getWritable(), d = i.__key, f = r.__next;
    if (u === null ? c.__last = d : u.getWritable().__prev = d, c.__size++, r.__next = d, i.__next = f, i.__prev = r.__key, i.__parent = r.__parent, e && A(s)) {
      const h = this.getIndexWithinParent();
      hi(s, c, h + 1);
      const g = c.__key;
      l && s.anchor.set(g, h + 2, "element"), a && s.focus.set(g, h + 2, "element");
    }
    return t;
  }
  insertBefore(t, e = !0) {
    Fe(), oo(this, t);
    const r = this.getWritable(), i = t.getWritable(), o = i.__key;
    on(i);
    const s = this.getPreviousSibling(), l = this.getParentOrThrow().getWritable(), a = r.__prev, u = this.getIndexWithinParent();
    s === null ? l.__first = o : s.getWritable().__next = o, l.__size++, r.__prev = o, i.__prev = a, i.__next = r.__key, i.__parent = r.__parent;
    const c = $();
    return e && A(c) && hi(c, this.getParentOrThrow(), u), t;
  }
  isParentRequired() {
    return !1;
  }
  createParentElementNode() {
    return V();
  }
  selectStart() {
    return this.selectPrevious();
  }
  selectEnd() {
    return this.selectNext(0, 0);
  }
  selectPrevious(t, e) {
    Fe();
    const r = this.getPreviousSibling(), i = this.getParentOrThrow();
    if (r === null) return i.select(0, 0);
    if (N(r)) return r.select();
    if (!P(r)) {
      const o = r.getIndexWithinParent() + 1;
      return i.select(o, o);
    }
    return r.select(t, e);
  }
  selectNext(t, e) {
    Fe();
    const r = this.getNextSibling(), i = this.getParentOrThrow();
    if (r === null) return i.select();
    if (N(r)) return r.select(0, 0);
    if (!P(r)) {
      const o = r.getIndexWithinParent();
      return i.select(o, o);
    }
    return r.select(t, e);
  }
  markDirty() {
    this.getWritable();
  }
  reconcileObservedMutation(t, e) {
    this.markDirty();
  }
}
T(st, "importDOM");
const Io = "historic", Of = "history-push", $n = "history-merge", Rf = "paste", $f = "collaboration", Pf = "skip-scroll-into-view", Lu = "skip-dom-selection", Ko = "skip-selection-focus", Mu = "composition-start", Du = "composition-end";
class Bn extends st {
  static getType() {
    return "linebreak";
  }
  static clone(t) {
    return new Bn(t.__key);
  }
  constructor(t) {
    super(t);
  }
  getTextContent() {
    return `
`;
  }
  createDOM() {
    return document.createElement("br");
  }
  updateDOM() {
    return !1;
  }
  isInline() {
    return !0;
  }
  static importDOM() {
    return { br: (t) => (function(e) {
      const r = e.parentElement;
      if (r !== null && yi(r)) {
        const i = r.firstChild;
        if (i === e || i.nextSibling === e && Lr(i)) {
          const o = r.lastChild;
          if (o === e || o.previousSibling === e && Lr(o)) return !0;
        }
      }
      return !1;
    })(t) || (function(e) {
      const r = e.parentElement;
      if (r !== null && yi(r)) {
        const i = r.firstChild;
        if (i === e || i.nextSibling === e && Lr(i)) return !1;
        const o = r.lastChild;
        if (o === e || o.previousSibling === e && Lr(o)) return !0;
      }
      return !1;
    })(t) ? null : { conversion: Lf, priority: 0 } };
  }
  static importJSON(t) {
    return Ft().updateFromJSON(t);
  }
}
function Lf(n) {
  return { node: Ft() };
}
function Ft() {
  return je(new Bn());
}
function ht(n) {
  return n instanceof Bn;
}
function Lr(n) {
  return $t(n) && /^( |\t|\r?\n)+$/.test(n.textContent || "");
}
function eo(n, t) {
  return 16 & t ? "code" : t & ou ? "mark" : 32 & t ? "sub" : 64 & t ? "sup" : null;
}
function to(n, t) {
  return 1 & t ? "strong" : 2 & t ? "em" : "span";
}
function Iu(n, t, e, r, i) {
  const o = r.classList;
  let s = Pn(i, "base");
  s !== void 0 && o.add(...s), s = Pn(i, "underlineStrikethrough");
  let l = !1;
  const a = 8 & t && 4 & t;
  s !== void 0 && (8 & e && 4 & e ? (l = !0, a || o.add(...s)) : a && o.remove(...s));
  for (const u in Ut) {
    const c = Ut[u];
    if (s = Pn(i, u), s !== void 0) if (e & c) {
      if (l && (u === "underline" || u === "strikethrough")) {
        t & c && o.remove(...s);
        continue;
      }
      ((t & c) === 0 || a && u === "underline" || u === "strikethrough") && o.add(...s);
    } else t & c && o.remove(...s);
  }
}
function Ku(n, t, e) {
  const r = t.firstChild, i = e.isComposing(), o = n + (i ? gr : "");
  if (r == null) t.textContent = o;
  else {
    const s = r.nodeValue;
    if (s !== o) if (i || Wt) {
      const [l, a, u] = (function(c, d) {
        const f = c.length, h = d.length;
        let g = 0, _ = 0;
        for (; g < f && g < h && c[g] === d[g]; ) g++;
        for (; _ + g < f && _ + g < h && c[f - _ - 1] === d[h - _ - 1]; ) _++;
        return [g, f - g - _, d.slice(g, h - _)];
      })(s, o);
      a !== 0 && r.deleteData(l, a), r.insertData(l, u);
    } else r.nodeValue = o;
  }
}
function ml(n, t, e, r, i, o) {
  Ku(i, n, t);
  const s = o.theme.text;
  s !== void 0 && Iu(0, 0, r, n, s);
}
function Mr(n, t) {
  const e = document.createElement(t);
  return e.appendChild(n), e;
}
class bt extends st {
  constructor(e = "", r) {
    super(r);
    T(this, "__text");
    T(this, "__format");
    T(this, "__style");
    T(this, "__mode");
    T(this, "__detail");
    this.__text = e, this.__format = 0, this.__style = "", this.__mode = 0, this.__detail = 0;
  }
  static getType() {
    return "text";
  }
  static clone(e) {
    return new bt(e.__text, e.__key);
  }
  afterCloneFrom(e) {
    super.afterCloneFrom(e), this.__text = e.__text, this.__format = e.__format, this.__style = e.__style, this.__mode = e.__mode, this.__detail = e.__detail;
  }
  getFormat() {
    return this.getLatest().__format;
  }
  getDetail() {
    return this.getLatest().__detail;
  }
  getMode() {
    const e = this.getLatest();
    return tf[e.__mode];
  }
  getStyle() {
    return this.getLatest().__style;
  }
  isToken() {
    return this.getLatest().__mode === 1;
  }
  isComposing() {
    return this.__key === Dt();
  }
  isSegmented() {
    return this.getLatest().__mode === 2;
  }
  isDirectionless() {
    return !!(1 & this.getLatest().__detail);
  }
  isUnmergeable() {
    return !!(2 & this.getLatest().__detail);
  }
  hasFormat(e) {
    const r = Ut[e];
    return (this.getFormat() & r) !== 0;
  }
  isSimpleText() {
    return this.__type === "text" && this.__mode === 0;
  }
  getTextContent() {
    return this.getLatest().__text;
  }
  getFormatFlags(e, r) {
    return mi(this.getLatest().__format, e, r);
  }
  canHaveFormat() {
    return !0;
  }
  isInline() {
    return !0;
  }
  createDOM(e, r) {
    const i = this.__format, o = eo(0, i), s = to(0, i), l = o === null ? s : o, a = document.createElement(l);
    let u = a;
    this.hasFormat("code") && a.setAttribute("spellcheck", "false"), o !== null && (u = document.createElement(s), a.appendChild(u)), ml(u, this, 0, i, this.__text, e);
    const c = this.__style;
    return c !== "" && (a.style.cssText = c), a;
  }
  updateDOM(e, r, i) {
    const o = this.__text, s = e.__format, l = this.__format, a = eo(0, s), u = eo(0, l), c = to(0, s), d = to(0, l);
    if ((a === null ? c : a) !== (u === null ? d : u)) return !0;
    if (a === u && c !== d) {
      const p = r.firstChild;
      p == null && O(48);
      const b = document.createElement(d);
      return ml(b, this, 0, l, o, i), r.replaceChild(b, p), !1;
    }
    let f = r;
    u !== null && a !== null && (f = r.firstChild, f == null && O(49)), Ku(o, f, this);
    const h = i.theme.text;
    h !== void 0 && s !== l && Iu(0, s, l, f, h);
    const g = e.__style, _ = this.__style;
    return g !== _ && (r.style.cssText = _), !1;
  }
  static importDOM() {
    return { "#text": () => ({ conversion: Kf, priority: 0 }), b: () => ({ conversion: Df, priority: 0 }), code: () => ({ conversion: xt, priority: 0 }), em: () => ({ conversion: xt, priority: 0 }), i: () => ({ conversion: xt, priority: 0 }), mark: () => ({ conversion: xt, priority: 0 }), s: () => ({ conversion: xt, priority: 0 }), span: () => ({ conversion: Mf, priority: 0 }), strong: () => ({ conversion: xt, priority: 0 }), sub: () => ({ conversion: xt, priority: 0 }), sup: () => ({ conversion: xt, priority: 0 }), u: () => ({ conversion: xt, priority: 0 }) };
  }
  static importJSON(e) {
    return _e().updateFromJSON(e);
  }
  updateFromJSON(e) {
    return super.updateFromJSON(e).setTextContent(e.text).setFormat(e.format).setDetail(e.detail).setMode(e.mode).setStyle(e.style);
  }
  exportDOM(e) {
    let { element: r } = super.exportDOM(e);
    return ie(r) || O(132), r.style.whiteSpace = "pre-wrap", this.hasFormat("lowercase") ? r.style.textTransform = "lowercase" : this.hasFormat("uppercase") ? r.style.textTransform = "uppercase" : this.hasFormat("capitalize") && (r.style.textTransform = "capitalize"), this.hasFormat("bold") && (r = Mr(r, "b")), this.hasFormat("italic") && (r = Mr(r, "i")), this.hasFormat("strikethrough") && (r = Mr(r, "s")), this.hasFormat("underline") && (r = Mr(r, "u")), { element: r };
  }
  exportJSON() {
    return { detail: this.getDetail(), format: this.getFormat(), mode: this.getMode(), style: this.getStyle(), text: this.getTextContent(), ...super.exportJSON() };
  }
  selectionTransform(e, r) {
  }
  setFormat(e) {
    const r = this.getWritable();
    return r.__format = typeof e == "string" ? Ut[e] : e, r;
  }
  setDetail(e) {
    const r = this.getWritable();
    return r.__detail = typeof e == "string" ? Xd[e] : e, r;
  }
  setStyle(e) {
    const r = this.getWritable();
    return r.__style = e, r;
  }
  toggleFormat(e) {
    const r = mi(this.getFormat(), e, null);
    return this.setFormat(r);
  }
  toggleDirectionless() {
    const e = this.getWritable();
    return e.__detail ^= 1, e;
  }
  toggleUnmergeable() {
    const e = this.getWritable();
    return e.__detail ^= 2, e;
  }
  setMode(e) {
    const r = ef[e];
    if (this.__mode === r) return this;
    const i = this.getWritable();
    return i.__mode = r, i;
  }
  setTextContent(e) {
    if (this.__text === e) return this;
    const r = this.getWritable();
    return r.__text = e, r;
  }
  select(e, r) {
    Fe();
    let i = e, o = r;
    const s = $(), l = this.getTextContent(), a = this.__key;
    if (typeof l == "string") {
      const u = l.length;
      i === void 0 && (i = u), o === void 0 && (o = u);
    } else i = 0, o = 0;
    if (!A(s)) return Wu(a, i, a, o, "text", "text");
    {
      const u = Dt();
      u !== s.anchor.key && u !== s.focus.key || Oe(a), s.setTextNodeRange(this, i, this, o);
    }
    return s;
  }
  selectStart() {
    return this.select(0, 0);
  }
  selectEnd() {
    const e = this.getTextContentSize();
    return this.select(e, e);
  }
  spliceText(e, r, i, o) {
    const s = this.getWritable(), l = s.__text, a = i.length;
    let u = e;
    u < 0 && (u = a + u, u < 0 && (u = 0));
    const c = $();
    if (o && A(c)) {
      const f = e + a;
      c.setTextNodeRange(s, f, s, f);
    }
    const d = l.slice(0, u) + i + l.slice(u + r);
    return s.__text = d, s;
  }
  canInsertTextBefore() {
    return !0;
  }
  canInsertTextAfter() {
    return !0;
  }
  splitText(...e) {
    Fe();
    const r = this.getLatest(), i = r.getTextContent();
    if (i === "") return [];
    const o = r.__key, s = Dt(), l = i.length;
    e.sort((C, k) => C - k), e.push(l);
    const a = [], u = e.length;
    for (let C = 0, k = 0; C < l && k <= u; k++) {
      const R = e[k];
      R > C && (a.push(i.slice(C, R)), C = R);
    }
    const c = a.length;
    if (c === 1) return [r];
    const d = a[0], f = r.getParent();
    let h;
    const g = r.getFormat(), _ = r.getStyle(), p = r.__detail;
    let b = !1, m = null, y = null;
    const S = $();
    if (A(S)) {
      const [C, k] = S.isBackward() ? [S.focus, S.anchor] : [S.anchor, S.focus];
      C.type === "text" && C.key === o && (m = C), k.type === "text" && k.key === o && (y = k);
    }
    r.isSegmented() ? (h = _e(d), h.__format = g, h.__style = _, h.__detail = p, h.__state = il(r, h), b = !0) : h = r.setTextContent(d);
    const x = [h];
    for (let C = 1; C < c; C++) {
      const k = _e(a[C]);
      k.__format = g, k.__style = _, k.__detail = p, k.__state = il(r, k);
      const R = k.__key;
      s === o && Oe(R), x.push(k);
    }
    const v = m ? m.offset : null, w = y ? y.offset : null;
    let E = 0;
    for (const C of x) {
      if (!m && !y) break;
      const k = E + C.getTextContentSize();
      if (m !== null && v !== null && v <= k && v >= E && (m.set(C.getKey(), v - E, "text"), v < k && (m = null)), y !== null && w !== null && w <= k && w >= E) {
        y.set(C.getKey(), w - E, "text");
        break;
      }
      E = k;
    }
    if (f !== null) {
      (function(R) {
        const L = R.getPreviousSibling(), M = R.getNextSibling();
        L !== null && _i(L), M !== null && _i(M);
      })(this);
      const C = f.getWritable(), k = this.getIndexWithinParent();
      b ? (C.splice(k, 0, x), this.remove()) : C.splice(k, 1, x), A(S) && hi(S, f, k, c - 1);
    }
    return x;
  }
  mergeWithSibling(e) {
    const r = e === this.getPreviousSibling();
    r || e === this.getNextSibling() || O(50);
    const i = this.__key, o = e.__key, s = this.__text, l = s.length;
    Dt() === o && Oe(i);
    const a = $();
    if (A(a)) {
      const f = a.anchor, h = a.focus;
      f !== null && f.key === o && Tl(f, r, i, e, l), h !== null && h.key === o && Tl(h, r, i, e, l);
    }
    const u = e.__text, c = r ? u + s : s + u;
    this.setTextContent(c);
    const d = this.getWritable();
    return e.remove(), d;
  }
  isTextEntity() {
    return !1;
  }
}
function Mf(n) {
  return { forChild: Ss(n.style), node: null };
}
function Df(n) {
  const t = n, e = t.style.fontWeight === "normal";
  return { forChild: Ss(t.style, e ? void 0 : "bold"), node: null };
}
const _l = /* @__PURE__ */ new WeakMap();
function If(n) {
  if (!ie(n)) return !1;
  if (n.nodeName === "PRE") return !0;
  const t = n.style.whiteSpace;
  return typeof t == "string" && t.startsWith("pre");
}
function Kf(n) {
  const t = n;
  n.parentElement === null && O(129);
  let e = t.textContent || "";
  if ((function(r) {
    let i, o = r.parentNode;
    const s = [r];
    for (; o !== null && (i = _l.get(o)) === void 0 && !If(o); ) s.push(o), o = o.parentNode;
    const l = i === void 0 ? o : i;
    for (let a = 0; a < s.length; a++) _l.set(s[a], l);
    return l;
  })(t) !== null) {
    const r = e.split(/(\r?\n|\t)/), i = [], o = r.length;
    for (let s = 0; s < o; s++) {
      const l = r[s];
      l === `
` || l === `\r
` ? i.push(Ft()) : l === "	" ? i.push(Un()) : l !== "" && i.push(_e(l));
    }
    return { node: i };
  }
  if (e = e.replace(/\r/g, "").replace(/[ \t\n]+/g, " "), e === "") return { node: null };
  if (e[0] === " ") {
    let r = t, i = !0;
    for (; r !== null && (r = yl(r, !1)) !== null; ) {
      const o = r.textContent || "";
      if (o.length > 0) {
        /[ \t\n]$/.test(o) && (e = e.slice(1)), i = !1;
        break;
      }
    }
    i && (e = e.slice(1));
  }
  if (e[e.length - 1] === " ") {
    let r = t, i = !0;
    for (; r !== null && (r = yl(r, !0)) !== null; )
      if ((r.textContent || "").replace(/^( |\t|\r?\n)+/, "").length > 0) {
        i = !1;
        break;
      }
    i && (e = e.slice(0, e.length - 1));
  }
  return e === "" ? { node: null } : { node: _e(e) };
}
function yl(n, t) {
  let e = n;
  for (; ; ) {
    let r;
    for (; (r = t ? e.nextSibling : e.previousSibling) === null; ) {
      const o = e.parentElement;
      if (o === null) return null;
      e = o;
    }
    if (e = r, ie(e)) {
      const o = e.style.display;
      if (o === "" && !Yo(e) || o !== "" && !o.startsWith("inline")) return null;
    }
    let i = e;
    for (; (i = t ? e.firstChild : e.lastChild) !== null; ) e = i;
    if ($t(e)) return e;
    if (e.nodeName === "BR") return null;
  }
}
const zf = { code: "code", em: "italic", i: "italic", mark: "highlight", s: "strikethrough", strong: "bold", sub: "subscript", sup: "superscript", u: "underline" };
function xt(n) {
  const t = zf[n.nodeName.toLowerCase()];
  return t === void 0 ? { node: null } : { forChild: Ss(n.style, t), node: null };
}
function _e(n = "") {
  return je(new bt(n));
}
function P(n) {
  return n instanceof bt;
}
function Ss(n, t) {
  const e = n.fontWeight, r = n.textDecoration.split(" "), i = e === "700" || e === "bold", o = r.includes("line-through"), s = n.fontStyle === "italic", l = r.includes("underline"), a = n.verticalAlign;
  return (u) => (P(u) && (i && !u.hasFormat("bold") && u.toggleFormat("bold"), o && !u.hasFormat("strikethrough") && u.toggleFormat("strikethrough"), s && !u.hasFormat("italic") && u.toggleFormat("italic"), l && !u.hasFormat("underline") && u.toggleFormat("underline"), a !== "sub" || u.hasFormat("subscript") || u.toggleFormat("subscript"), a !== "super" || u.hasFormat("superscript") || u.toggleFormat("superscript"), t && !u.hasFormat(t) && u.toggleFormat(t)), u);
}
class Wn extends bt {
  static getType() {
    return "tab";
  }
  static clone(t) {
    return new Wn(t.__key);
  }
  constructor(t) {
    super("	", t), this.__detail = 2;
  }
  static importDOM() {
    return null;
  }
  createDOM(t) {
    const e = super.createDOM(t), r = Pn(t.theme, "tab");
    return r !== void 0 && e.classList.add(...r), e;
  }
  static importJSON(t) {
    return Un().updateFromJSON(t);
  }
  setTextContent(t) {
    return t !== "	" && t !== "" && ru(126), super.setTextContent("	");
  }
  spliceText(t, e, r, i) {
    return r === "" && e === 0 || r === "	" && e === 1 || O(286), this;
  }
  setDetail(t) {
    return t !== 2 && O(127), this;
  }
  setMode(t) {
    return t !== "normal" && O(128), this;
  }
  canInsertTextBefore() {
    return !1;
  }
  canInsertTextAfter() {
    return !1;
  }
}
function Un() {
  return je(new Wn());
}
function Ii(n) {
  return n instanceof Wn;
}
class Bf {
  constructor(t, e, r) {
    T(this, "key");
    T(this, "offset");
    T(this, "type");
    T(this, "_selection");
    this._selection = null, this.key = t, this.offset = e, this.type = r;
  }
  is(t) {
    return this.key === t.key && this.offset === t.offset && this.type === t.type;
  }
  isBefore(t) {
    return this.key === t.key ? this.offset < t.offset : mc(Le(et(this, "next")), Le(et(t, "next"))) < 0;
  }
  getNode() {
    const t = de(this.key);
    return t === null && O(20), t;
  }
  set(t, e, r, i) {
    const o = this._selection, s = this.key;
    i && this.key === t && this.offset === e && this.type === r || (this.key = t, this.offset = e, this.type = r, jn() || (Dt() === s && Oe(t), o !== null && (o.setCachedNodes(null), o.dirty = !0)));
  }
}
function Ue(n, t, e) {
  return new Bf(n, t, e);
}
function no(n, t) {
  let e = t.__key, r = n.offset, i = "element";
  if (P(t)) {
    i = "text";
    const o = t.getTextContentSize();
    r > o && (r = o);
  } else if (!N(t)) {
    const o = t.getNextSibling();
    if (P(o)) e = o.__key, r = 0, i = "text";
    else {
      const s = t.getParent();
      s && (e = s.__key, r = t.getIndexWithinParent() + 1);
    }
  }
  n.set(e, r, i);
}
function bl(n, t) {
  if (N(t)) {
    const e = t.getLastDescendant();
    N(e) || P(e) ? no(n, e) : no(n, t);
  } else no(n, t);
}
class Ki {
  constructor(t) {
    T(this, "_nodes");
    T(this, "_cachedNodes");
    T(this, "dirty");
    this._cachedNodes = null, this._nodes = t, this.dirty = !1;
  }
  getCachedNodes() {
    return this._cachedNodes;
  }
  setCachedNodes(t) {
    this._cachedNodes = t;
  }
  is(t) {
    if (!Ae(t)) return !1;
    const e = this._nodes, r = t._nodes;
    return e.size === r.size && Array.from(e).every((i) => r.has(i));
  }
  isCollapsed() {
    return !1;
  }
  isBackward() {
    return !1;
  }
  getStartEndPoints() {
    return null;
  }
  add(t) {
    this.dirty = !0, this._nodes.add(t), this._cachedNodes = null;
  }
  delete(t) {
    this.dirty = !0, this._nodes.delete(t), this._cachedNodes = null;
  }
  clear() {
    this.dirty = !0, this._nodes.clear(), this._cachedNodes = null;
  }
  has(t) {
    return this._nodes.has(t);
  }
  clone() {
    return new Ki(new Set(this._nodes));
  }
  extract() {
    return this.getNodes();
  }
  insertRawText(t) {
  }
  insertText() {
  }
  insertNodes(t) {
    const e = this.getNodes(), r = e.length, i = e[r - 1];
    let o;
    if (P(i)) o = i.select();
    else {
      const s = i.getIndexWithinParent() + 1;
      o = i.getParentOrThrow().select(s, s);
    }
    o.insertNodes(t);
    for (let s = 0; s < r; s++) e[s].remove();
  }
  getNodes() {
    const t = this._cachedNodes;
    if (t !== null) return t;
    const e = this._nodes, r = [];
    for (const i of e) {
      const o = de(i);
      o !== null && r.push(o);
    }
    return jn() || (this._cachedNodes = r), r;
  }
  getTextContent() {
    const t = this.getNodes();
    let e = "";
    for (let r = 0; r < t.length; r++) e += t[r].getTextContent();
    return e;
  }
  deleteNodes() {
    const t = this.getNodes();
    if (($() || yt()) === this && t[0]) {
      const e = pe(t[0], "next");
      yc(Jt(e, e));
    }
    for (const e of t) e.remove();
  }
}
function A(n) {
  return n instanceof _n;
}
class _n {
  constructor(t, e, r, i) {
    T(this, "format");
    T(this, "style");
    T(this, "anchor");
    T(this, "focus");
    T(this, "_cachedNodes");
    T(this, "dirty");
    this.anchor = t, this.focus = e, t._selection = this, e._selection = this, this._cachedNodes = null, this.format = r, this.style = i, this.dirty = !1;
  }
  getCachedNodes() {
    return this._cachedNodes;
  }
  setCachedNodes(t) {
    this._cachedNodes = t;
  }
  is(t) {
    return !!A(t) && this.anchor.is(t.anchor) && this.focus.is(t.focus) && this.format === t.format && this.style === t.style;
  }
  isCollapsed() {
    return this.anchor.is(this.focus);
  }
  getNodes() {
    const t = this._cachedNodes;
    if (t !== null) return t;
    const e = (function(r) {
      const i = [], [o, s] = r.getTextSlices();
      o && i.push(o.caret.origin);
      const l = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
      for (const u of r) if (Be(u)) {
        const { origin: c } = u;
        i.length === 0 ? l.add(c) : (a.add(c), i.push(c));
      } else {
        const { origin: c } = u;
        N(c) && a.has(c) || i.push(c);
      }
      if (s && i.push(s.caret.origin), Ht(r.focus) && N(r.focus.origin) && r.focus.getNodeAtCaret() === null) for (let u = Pe(r.focus.origin, "previous"); Be(u) && l.has(u.origin) && !u.origin.isEmpty() && u.origin.is(i[i.length - 1]); u = hn(u)) l.delete(u.origin), i.pop();
      for (; i.length > 1; ) {
        const u = i[i.length - 1];
        if (!N(u) || a.has(u) || u.isEmpty() || l.has(u)) break;
        i.pop();
      }
      if (i.length === 0 && r.isCollapsed()) {
        const u = Le(r.anchor), c = Le(r.anchor.getFlipped()), d = (h) => mt(h) ? h.origin : h.getNodeAtCaret(), f = d(u) || d(c) || (r.anchor.getNodeAtCaret() ? u.origin : c.origin);
        i.push(f);
      }
      return i;
    })(bc(Jl(this), "next"));
    return jn() || (this._cachedNodes = e), e;
  }
  setTextNodeRange(t, e, r, i) {
    this.anchor.set(t.__key, e, "text"), this.focus.set(r.__key, i, "text");
  }
  getTextContent() {
    const t = this.getNodes();
    if (t.length === 0) return "";
    const e = t[0], r = t[t.length - 1], i = this.anchor, o = this.focus, s = i.isBefore(o), [l, a] = zo(this);
    let u = "", c = !0;
    for (let d = 0; d < t.length; d++) {
      const f = t[d];
      if (N(f) && !f.isInline()) c || (u += `
`), c = !f.isEmpty();
      else if (c = !1, P(f)) {
        let h = f.getTextContent();
        f === e ? f === r ? i.type === "element" && o.type === "element" && o.offset !== i.offset || (h = l < a ? h.slice(l, a) : h.slice(a, l)) : h = s ? h.slice(l) : h.slice(a) : f === r && (h = s ? h.slice(0, a) : h.slice(0, l)), u += h;
      } else !X(f) && !ht(f) || f === r && this.isCollapsed() || (u += f.getTextContent());
    }
    return u;
  }
  applyDOMRange(t) {
    const e = ue(), r = e.getEditorState()._selection, i = Bu(t.startContainer, t.startOffset, t.endContainer, t.endOffset, e, r);
    if (i === null) return;
    const [o, s] = i;
    this.anchor.set(o.key, o.offset, o.type, !0), this.focus.set(s.key, s.offset, s.type, !0), jt(this);
  }
  clone() {
    const t = this.anchor, e = this.focus;
    return new _n(Ue(t.key, t.offset, t.type), Ue(e.key, e.offset, e.type), this.format, this.style);
  }
  toggleFormat(t) {
    this.format = mi(this.format, t, null), this.dirty = !0;
  }
  setFormat(t) {
    this.format = t, this.dirty = !0;
  }
  setStyle(t) {
    this.style = t, this.dirty = !0;
  }
  hasFormat(t) {
    const e = Ut[t];
    return (this.format & e) !== 0;
  }
  insertRawText(t) {
    const e = t.split(/(\r?\n|\t)/), r = [], i = e.length;
    for (let o = 0; o < i; o++) {
      const s = e[o];
      s === `
` || s === `\r
` ? r.push(Ft()) : s === "	" ? r.push(Un()) : r.push(_e(s));
    }
    this.insertNodes(r);
  }
  insertText(t) {
    const e = this.anchor, r = this.focus, i = this.format, o = this.style;
    let s = e, l = r;
    !this.isCollapsed() && r.isBefore(e) && (s = r, l = e), s.type === "element" && (function(p, b, m, y) {
      const S = p.getNode(), x = S.getChildAtIndex(p.offset), v = _e();
      if (v.setFormat(m), v.setStyle(y), Yn(x)) x.splice(0, 0, [v]);
      else {
        const w = ve(S) ? V().append(v) : v;
        x === null ? S.append(w) : x.insertBefore(w);
      }
      p.is(b) && b.set(v.__key, 0, "text"), p.set(v.__key, 0, "text");
    })(s, l, i, o), l.type === "element" && Xe(l, Le(et(l, "next")));
    const a = s.offset;
    let u = l.offset;
    const c = this.getNodes(), d = c.length;
    let f = c[0];
    P(f) || O(26);
    const h = f.getTextContent().length, g = f.getParentOrThrow();
    let _ = c[d - 1];
    if (d === 1 && l.type === "element" && (u = h, l.set(s.key, u, "text")), this.isCollapsed() && a === h && (wt(f) || !f.canInsertTextAfter() || !g.canInsertTextAfter() && f.getNextSibling() === null)) {
      let p = f.getNextSibling();
      if (P(p) && p.canInsertTextBefore() && !wt(p) || (p = _e(), p.setFormat(i), p.setStyle(o), g.canInsertTextAfter() ? f.insertAfter(p) : g.insertAfter(p)), p.select(0, 0), f = p, t !== "") return void this.insertText(t);
    } else if (this.isCollapsed() && a === 0 && (wt(f) || !f.canInsertTextBefore() || !g.canInsertTextBefore() && f.getPreviousSibling() === null)) {
      let p = f.getPreviousSibling();
      if (P(p) && !wt(p) || (p = _e(), p.setFormat(i), g.canInsertTextBefore() ? f.insertBefore(p) : g.insertBefore(p)), p.select(), f = p, t !== "") return void this.insertText(t);
    } else if (f.isSegmented() && a !== h) {
      const p = _e(f.getTextContent());
      p.setFormat(i), f.replace(p), f = p;
    } else if (!this.isCollapsed() && t !== "") {
      const p = _.getParent();
      if (!g.canInsertTextBefore() || !g.canInsertTextAfter() || N(p) && (!p.canInsertTextBefore() || !p.canInsertTextAfter())) return this.insertText(""), zu(this.anchor, this.focus), void this.insertText(t);
    }
    if (d === 1) {
      if (rn(f)) {
        const y = _e(t);
        return y.select(), void f.replace(y);
      }
      const p = f.getFormat(), b = f.getStyle();
      if (a !== u || p === i && b === o) {
        if (Ii(f)) {
          const y = _e(t);
          return y.setFormat(i), y.setStyle(o), y.select(), void f.replace(y);
        }
      } else {
        if (f.getTextContent() !== "") {
          const y = _e(t);
          if (y.setFormat(i), y.setStyle(o), y.select(), a === 0) f.insertBefore(y, !1);
          else {
            const [S] = f.splitText(a);
            S.insertAfter(y, !1);
          }
          return void (y.isComposing() && this.anchor.type === "text" && (this.anchor.offset -= t.length));
        }
        f.setFormat(i), f.setStyle(o);
      }
      const m = u - a;
      f = f.spliceText(a, m, t, !0), f.getTextContent() === "" ? f.remove() : this.anchor.type === "text" && (this.format = p, this.style = b, f.isComposing() && (this.anchor.offset -= t.length));
    } else {
      const p = /* @__PURE__ */ new Set([...f.getParentKeys(), ..._.getParentKeys()]), b = N(f) ? f : f.getParentOrThrow();
      let m = N(_) ? _ : _.getParentOrThrow(), y = _;
      if (!b.is(m) && m.isInline()) do
        y = m, m = m.getParentOrThrow();
      while (m.isInline());
      if (l.type === "text" && (u !== 0 || _.getTextContent() === "") || l.type === "element" && _.getIndexWithinParent() < u) if (P(_) && !rn(_) && u !== _.getTextContentSize()) {
        if (_.isSegmented()) {
          const E = _e(_.getTextContent());
          _.replace(E), _ = E;
        }
        ve(l.getNode()) || l.type !== "text" || (_ = _.spliceText(0, u, "")), p.add(_.__key);
      } else {
        const E = _.getParentOrThrow();
        E.canBeEmpty() || E.getChildrenSize() !== 1 ? _.remove() : E.remove();
      }
      else p.add(_.__key);
      const S = m.getChildren(), x = new Set(c), v = b.is(m), w = b.isInline() && f.getNextSibling() === null ? b : f;
      for (let E = S.length - 1; E >= 0; E--) {
        const C = S[E];
        if (C.is(f) || N(C) && C.isParentOf(f)) break;
        C.isAttached() && (!x.has(C) || C.is(y) ? v || w.insertAfter(C, !1) : C.remove());
      }
      if (!v) {
        let E = m, C = null;
        for (; E !== null; ) {
          const k = E.getChildren(), R = k.length;
          (R === 0 || k[R - 1].is(C)) && (p.delete(E.__key), C = E), E = E.getParent();
        }
      }
      if (rn(f)) if (a === h) f.select();
      else {
        const E = _e(t);
        E.select(), f.replace(E);
      }
      else f = f.spliceText(a, h - a, t, !0), f.getTextContent() === "" ? f.remove() : this.anchor.type === "text" && (this.format = f.getFormat(), this.style = f.getStyle(), f.isComposing() && (this.anchor.offset -= t.length));
      for (let E = 1; E < d; E++) {
        const C = c[E], k = C.__key;
        p.has(k) || C.remove();
      }
    }
  }
  removeText() {
    const t = $() === this;
    ei(this, Sg(Jl(this))), t && $() !== this && he(this);
  }
  formatText(t, e = null) {
    if (this.isCollapsed()) return this.toggleFormat(t), void Oe(null);
    const r = this.getNodes(), i = [];
    for (const S of r) P(S) && i.push(S);
    const o = (S) => {
      r.forEach((x) => {
        if (N(x)) {
          const v = x.getFormatFlags(t, S);
          x.setTextFormat(v);
        }
      });
    }, s = i.length;
    if (s === 0) return this.toggleFormat(t), Oe(null), void o(e);
    const l = this.anchor, a = this.focus, u = this.isBackward(), c = u ? a : l, d = u ? l : a;
    let f = 0, h = i[0], g = c.type === "element" ? 0 : c.offset;
    if (c.type === "text" && g === h.getTextContentSize() && (f = 1, h = i[1], g = 0), h == null) return;
    const _ = h.getFormatFlags(t, e);
    o(_);
    const p = s - 1;
    let b = i[p];
    const m = d.type === "text" ? d.offset : b.getTextContentSize();
    if (h.is(b)) {
      if (g === m) return;
      if (wt(h) || g === 0 && m === h.getTextContentSize()) h.setFormat(_);
      else {
        const S = h.splitText(g, m), x = g === 0 ? S[0] : S[1];
        x.setFormat(_), c.type === "text" && c.set(x.__key, 0, "text"), d.type === "text" && d.set(x.__key, m - g, "text");
      }
      return void (this.format = _);
    }
    g === 0 || wt(h) || ([, h] = h.splitText(g), g = 0), h.setFormat(_);
    const y = b.getFormatFlags(t, _);
    m > 0 && (m === b.getTextContentSize() || wt(b) || ([b] = b.splitText(m)), b.setFormat(y));
    for (let S = f + 1; S < p; S++) {
      const x = i[S], v = x.getFormatFlags(t, y);
      x.setFormat(v);
    }
    c.type === "text" && c.set(h.__key, g, "text"), d.type === "text" && d.set(b.__key, m, "text"), this.format = _ | y;
  }
  insertNodes(t) {
    if (t.length === 0) return;
    if (this.isCollapsed() || this.removeText(), this.anchor.key === "root") {
      this.insertParagraph();
      const g = $();
      return A(g) || O(134), g.insertNodes(t);
    }
    const e = (this.isBackward() ? this.focus : this.anchor).getNode(), r = H(e, Lt), i = t[t.length - 1];
    if (N(r) && "__language" in r) {
      if ("__language" in t[0]) this.insertText(t[0].getTextContent());
      else {
        const g = ro(this);
        r.splice(g, 0, t), i.selectEnd();
      }
      return;
    }
    if (!t.some((g) => (N(g) || X(g)) && !g.isInline())) {
      N(r) || O(211, e.constructor.name, e.getType());
      const g = ro(this);
      return r.splice(g, 0, t), void i.selectEnd();
    }
    const o = (function(g) {
      const _ = V();
      let p = null;
      for (let b = 0; b < g.length; b++) {
        const m = g[b], y = ht(m);
        if (y || X(m) && m.isInline() || N(m) && m.isInline() || P(m) || m.isParentRequired()) {
          if (p === null && (p = m.createParentElementNode(), _.append(p), y)) continue;
          p !== null && p.append(m);
        } else _.append(m), p = null;
      }
      return _;
    })(t), s = o.getLastDescendant(), l = o.getChildren(), a = !N(r) || !r.isEmpty() ? this.insertParagraph() : null, u = l[l.length - 1];
    let c = l[0];
    var d;
    N(d = c) && Lt(d) && !d.isEmpty() && N(r) && (!r.isEmpty() || r.canMergeWhenEmpty()) && (N(r) || O(211, e.constructor.name, e.getType()), r.append(...c.getChildren()), c = l[1]), c && (r === null && O(212, e.constructor.name, e.getType()), (function(g, _) {
      const p = _.getParentOrThrow().getLastChild();
      let b = _;
      const m = [_];
      for (; b !== p; ) b.getNextSibling() || O(140), b = b.getNextSibling(), m.push(b);
      let y = g;
      for (const S of m) y = y.insertAfter(S);
    })(r, c));
    const f = H(s, Lt);
    a && N(f) && (a.canMergeWhenEmpty() || Lt(u)) && (f.append(...a.getChildren()), a.remove()), N(r) && r.isEmpty() && r.remove(), s.selectEnd();
    const h = N(r) ? r.getLastChild() : null;
    ht(h) && f !== r && h.remove();
  }
  insertParagraph() {
    if (this.anchor.key === "root") {
      const s = V();
      return me().splice(this.anchor.offset, 0, [s]), s.select(), s;
    }
    const t = ro(this), e = H(this.anchor.getNode(), Lt);
    N(e) || O(213);
    const r = e.getChildAtIndex(t), i = r ? [r, ...r.getNextSiblings()] : [], o = e.insertNewAfter(this, !1);
    return o ? (o.append(...i), o.selectStart(), o) : null;
  }
  insertLineBreak(t) {
    const e = Ft();
    if (this.insertNodes([e]), t) {
      const r = e.getParentOrThrow(), i = e.getIndexWithinParent();
      r.select(i, i);
    }
  }
  extract() {
    const t = [...this.getNodes()], e = t.length;
    let r = t[0], i = t[e - 1];
    const [o, s] = zo(this), l = this.isBackward(), [a, u] = l ? [this.focus, this.anchor] : [this.anchor, this.focus], [c, d] = l ? [s, o] : [o, s];
    if (e === 0) return [];
    if (e === 1) {
      if (P(r) && !this.isCollapsed()) {
        const f = r.splitText(c, d), h = c === 0 ? f[0] : f[1];
        return h ? (a.set(h.getKey(), 0, "text"), u.set(h.getKey(), h.getTextContentSize(), "text"), [h]) : [];
      }
      return [r];
    }
    if (P(r) && (c === r.getTextContentSize() ? t.shift() : c !== 0 && ([, r] = r.splitText(c), t[0] = r, a.set(r.getKey(), 0, "text"))), P(i)) {
      const f = i.getTextContent().length;
      d === 0 ? t.pop() : d !== f && ([i] = i.splitText(d), t[t.length - 1] = i, u.set(i.getKey(), i.getTextContentSize(), "text"));
    }
    return t;
  }
  modify(t, e, r) {
    if (kl(this, t, e, r)) return;
    const i = t === "move", o = ue(), s = De(Ge(o));
    if (!s) return;
    const l = o._blockCursorElement, a = o._rootElement, u = this.focus.getNode();
    if (a === null || l === null || !N(u) || u.isInline() || u.canBeEmpty() || Ho(l, o, a), this.dirty) {
      let c = zn(o, this.anchor.key), d = zn(o, this.focus.key);
      this.anchor.type === "text" && (c = Kn(c)), this.focus.type === "text" && (d = Kn(d)), c && d && ju(s, c, this.anchor.offset, d, this.focus.offset);
    }
    if ((function(c, d, f, h) {
      c.modify(d, f, h);
    })(s, t, e ? "backward" : "forward", r), s.rangeCount > 0) {
      const c = s.getRangeAt(0), d = this.anchor.getNode(), f = ve(d) ? d : og(d);
      if (this.applyDOMRange(c), this.dirty = !0, !i) {
        const h = this.getNodes(), g = [];
        let _ = !1;
        for (let p = 0; p < h.length; p++) {
          const b = h[p];
          jo(b, f) ? g.push(b) : _ = !0;
        }
        if (_ && g.length > 0) if (e) {
          const p = g[0];
          N(p) ? p.selectStart() : p.getParentOrThrow().selectStart();
        } else {
          const p = g[g.length - 1];
          N(p) ? p.selectEnd() : p.getParentOrThrow().selectEnd();
        }
        s.anchorNode === c.startContainer && s.anchorOffset === c.startOffset || (function(p) {
          const b = p.focus, m = p.anchor, y = m.key, S = m.offset, x = m.type;
          m.set(b.key, b.offset, b.type, !0), b.set(y, S, x, !0);
        })(this);
      }
    }
    r === "lineboundary" && kl(this, t, e, r, "decorators");
  }
  forwardDeletion(t, e, r) {
    if (!r && (t.type === "element" && N(e) && t.offset === e.getChildrenSize() || t.type === "text" && t.offset === e.getTextContentSize())) {
      const i = e.getParent(), o = e.getNextSibling() || (i === null ? null : i.getNextSibling());
      if (N(o) && o.isShadowRoot()) return !0;
    }
    return !1;
  }
  deleteCharacter(t) {
    const e = this.isCollapsed();
    if (this.isCollapsed()) {
      const r = this.anchor;
      let i = r.getNode();
      if (this.forwardDeletion(r, i, t)) return;
      const o = br(et(r, t ? "previous" : "next"));
      if (o.getTextSlices().every((l) => l === null || l.distance === 0)) {
        let l = { type: "initial" };
        for (const a of o.iterNodeCarets("shadowRoot")) if (Be(a)) {
          if (!a.origin.isInline()) {
            if (a.origin.isShadowRoot()) {
              if (l.type === "merge-block") break;
              if (N(o.anchor.origin) && o.anchor.origin.isEmpty()) {
                const u = Le(a);
                ei(this, Jt(u, u)), o.anchor.origin.remove();
              }
              return;
            }
            l.type !== "merge-next-block" && l.type !== "merge-block" || (l = { block: l.block, caret: a, type: "merge-block" });
          }
        } else {
          if (l.type === "merge-block") break;
          if (Ht(a)) {
            if (N(a.origin)) {
              if (a.origin.isInline()) {
                if (!a.origin.isParentOf(o.anchor.origin)) break;
              } else l = { block: a.origin, type: "merge-next-block" };
              continue;
            }
            if (X(a.origin)) {
              if (!a.origin.isIsolated()) if (l.type === "merge-next-block" && (a.origin.isKeyboardSelectable() || !a.origin.isInline()) && N(o.anchor.origin) && o.anchor.origin.isEmpty()) {
                o.anchor.origin.remove();
                const u = Uu();
                u.add(a.origin.getKey()), he(u);
              } else a.origin.remove();
              return;
            }
            break;
          }
        }
        if (l.type === "merge-block") {
          const { caret: a, block: u } = l;
          return ei(this, Jt(!a.origin.isEmpty() && u.isEmpty() ? qn(pe(u, a.direction)) : o.anchor, a)), this.removeText();
        }
      }
      const s = this.focus;
      if (this.modify("extend", t, "character"), this.isCollapsed()) {
        if (t && r.offset === 0 && xl(this, r.getNode())) return;
      } else {
        const l = s.type === "text" ? s.getNode() : null;
        if (i = r.type === "text" ? r.getNode() : null, l !== null && l.isSegmented()) {
          const a = s.offset, u = l.getTextContentSize();
          if (l.is(i) || t && a !== u || !t && a !== 0) return void vl(l, t, a);
        } else if (i !== null && i.isSegmented()) {
          const a = r.offset, u = i.getTextContentSize();
          if (i.is(l) || t && a !== 0 || !t && a !== u) return void vl(i, t, a);
        }
        (function(a, u) {
          const c = a.anchor, d = a.focus, f = c.getNode(), h = d.getNode();
          if (f === h && c.type === "text" && d.type === "text") {
            const g = c.offset, _ = d.offset, p = g < _, b = p ? g : _, m = p ? _ : g, y = m - 1;
            b !== y && (function(S) {
              return !(lc(S) || Wf(S));
            })(f.getTextContent().slice(b, m)) && (u ? d.set(d.key, y, d.type) : c.set(c.key, y, c.type));
          }
        })(this, t);
      }
    }
    if (this.removeText(), t && !e && this.isCollapsed() && this.anchor.type === "element" && this.anchor.offset === 0) {
      const r = this.anchor.getNode();
      r.isEmpty() && ve(r.getParent()) && r.getPreviousSibling() === null && xl(this, r);
    }
  }
  deleteLine(t) {
    this.isCollapsed() && this.modify("extend", t, "lineboundary"), this.isCollapsed() ? this.deleteCharacter(t) : this.removeText();
  }
  deleteWord(t) {
    if (this.isCollapsed()) {
      const e = this.anchor, r = e.getNode();
      if (this.forwardDeletion(e, r, t)) return;
      this.modify("extend", t, "word");
    }
    this.removeText();
  }
  isBackward() {
    return this.focus.isBefore(this.anchor);
  }
  getStartEndPoints() {
    return [this.anchor, this.focus];
  }
}
function Ae(n) {
  return n instanceof Ki;
}
function Sl(n) {
  const t = n.offset;
  if (n.type === "text") return t;
  const e = n.getNode();
  return t === e.getChildrenSize() ? e.getTextContent().length : 0;
}
function zo(n) {
  const t = n.getStartEndPoints();
  if (t === null) return [0, 0];
  const [e, r] = t;
  return e.type === "element" && r.type === "element" && e.key === r.key && e.offset === r.offset ? [0, 0] : [Sl(e), Sl(r)];
}
function xl(n, t) {
  for (let e = t; e; e = e.getParent()) {
    if (N(e)) {
      if (e.collapseAtStart(n)) return !0;
      if (ze(e)) break;
    }
    if (e.getPreviousSibling()) break;
  }
  return !1;
}
const Wf = (() => {
  try {
    const n = new RegExp("\\p{Emoji}", "u"), t = n.test.bind(n);
    if (t("❤️") && t("#️⃣") && t("👍")) return t;
  } catch {
  }
  return () => !1;
})();
function vl(n, t, e) {
  const r = n, i = r.getTextContent().split(/(?=\s)/g), o = i.length;
  let s = 0, l = 0;
  for (let u = 0; u < o; u++) {
    const c = u === o - 1;
    if (l = s, s += i[u].length, t && s === e || s > e || c) {
      i.splice(u, 1), c && (l = void 0);
      break;
    }
  }
  const a = i.join("").trim();
  a === "" ? r.remove() : (r.setTextContent(a), r.select(l, l));
}
function Cl(n, t, e, r) {
  let i, o = t;
  if (ie(n)) {
    let s = !1;
    const l = n.childNodes, a = l.length, u = r._blockCursorElement;
    o === a && (s = !0, o = a - 1);
    let c = l[o], d = !1;
    if (c === u) c = l[o + 1], d = !0;
    else if (u !== null) {
      const f = u.parentNode;
      n === f && t > Array.prototype.indexOf.call(f.children, u) && o--;
    }
    if (i = Fn(c), P(i)) o = _t(i, s ? "next" : "previous");
    else {
      let f = Fn(n);
      if (f === null) return null;
      if (N(f)) {
        const h = r.getElementByKey(f.getKey());
        h === null && O(214), [f, o] = f.getDOMSlot(h).resolveChildIndex(f, h, n, t), N(f) || O(215), s && o >= f.getChildrenSize() && (o = Math.max(0, f.getChildrenSize() - 1));
        let _ = f.getChildAtIndex(o);
        if (N(_) && (function(p, b, m) {
          const y = p.getParent();
          return m === null || y === null || !y.canBeEmpty() || y !== m.getNode();
        })(_, 0, e)) {
          const p = s ? _.getLastDescendant() : _.getFirstDescendant();
          p === null ? f = _ : (_ = p, f = N(_) ? _ : _.getParentOrThrow()), o = 0;
        }
        P(_) ? (i = _, f = null, o = _t(_, s ? "next" : "previous")) : _ !== f && s && !d && (N(f) || O(216), o = Math.min(f.getChildrenSize(), o + 1));
      } else {
        const h = f.getIndexWithinParent();
        o = t === 0 && X(f) && Fn(n) === f ? h : h + 1, f = f.getParentOrThrow();
      }
      if (N(f)) return Ue(f.__key, o, "element");
    }
  } else i = Fn(n);
  return P(i) ? Ue(i.__key, _t(i, o, "clamp"), "text") : null;
}
function wl(n, t, e) {
  const r = n.offset, i = n.getNode();
  if (r === 0) {
    const o = i.getPreviousSibling(), s = i.getParent();
    if (t) {
      if ((e || !t) && o === null && N(s) && s.isInline()) {
        const l = s.getPreviousSibling();
        P(l) && n.set(l.__key, l.getTextContent().length, "text");
      }
    } else N(o) && !e && o.isInline() ? n.set(o.__key, o.getChildrenSize(), "element") : P(o) && n.set(o.__key, o.getTextContent().length, "text");
  } else if (r === i.getTextContent().length) {
    const o = i.getNextSibling(), s = i.getParent();
    if (t && N(o) && o.isInline()) n.set(o.__key, 0, "element");
    else if ((e || t) && o === null && N(s) && s.isInline() && !s.canInsertTextAfter()) {
      const l = s.getNextSibling();
      P(l) && n.set(l.__key, 0, "text");
    }
  }
}
function zu(n, t, e) {
  if (n.type === "text" && t.type === "text") {
    const r = n.isBefore(t), i = n.is(t);
    wl(n, r, i), wl(t, !r, i), i && t.set(n.key, n.offset, n.type);
  }
}
function Bu(n, t, e, r, i, o) {
  if (n === null || e === null || !Nr(i, n, e)) return null;
  const s = Cl(n, t, A(o) ? o.anchor : null, i);
  if (s === null) return null;
  const l = Cl(e, r, A(o) ? o.focus : null, i);
  if (l === null) return null;
  if (s.type === "element" && l.type === "element") {
    const a = Fn(n), u = Fn(e);
    if (X(a) && X(u)) return null;
  }
  return zu(s, l), [s, l];
}
function Bo(n) {
  return N(n) && !n.isInline();
}
function Wu(n, t, e, r, i, o) {
  const s = qt(), l = new _n(Ue(n, t, i), Ue(e, r, o), 0, "");
  return l.dirty = !0, s._selection = l, l;
}
function xs() {
  const n = Ue("root", 0, "element"), t = Ue("root", 0, "element");
  return new _n(n, t, 0, "");
}
function Uu() {
  return new Ki(/* @__PURE__ */ new Set());
}
function Uf(n, t) {
  return zi(null, n, t, null);
}
function zi(n, t, e, r) {
  const i = e._window;
  if (i === null) return null;
  const o = r || i.event, s = o ? o.type : void 0, l = s === "selectionchange", a = !wo && (l || s === "beforeinput" || s === "compositionstart" || s === "compositionend" || s === "click" && o && o.detail === 3 || s === "drop" || s === void 0);
  let u, c, d, f;
  if (A(n) && !a) return n.clone();
  if (t === null) return null;
  if (u = t.anchorNode, c = t.focusNode, d = t.anchorOffset, f = t.focusOffset, (l || s === void 0) && A(n) && !Nr(e, u, c)) return n.clone();
  const h = Bu(u, d, c, f, e, n);
  if (h === null) return null;
  const [g, _] = h;
  let p = 0, b = "";
  if (A(n)) {
    const m = n.anchor;
    if (g.key === m.key) p = n.format, b = n.style;
    else {
      const y = g.getNode();
      P(y) ? (p = y.getFormat(), b = y.getStyle()) : N(y) && (p = y.getTextFormat(), b = y.getTextStyle());
    }
  }
  return new _n(g, _, p, b);
}
function $() {
  return qt()._selection;
}
function yt() {
  return ue()._editorState._selection;
}
function hi(n, t, e, r = 1) {
  const i = n.anchor, o = n.focus, s = i.getNode(), l = o.getNode();
  if (!t.is(s) && !t.is(l)) return;
  const a = t.__key;
  if (n.isCollapsed()) {
    const u = i.offset;
    if (e <= u && r > 0 || e < u && r < 0) {
      const c = Math.max(0, u + r);
      i.set(a, c, "element"), o.set(a, c, "element"), El(n);
    }
  } else {
    const u = n.isBackward(), c = u ? o : i, d = c.getNode(), f = u ? i : o, h = f.getNode();
    if (t.is(d)) {
      const g = c.offset;
      (e <= g && r > 0 || e < g && r < 0) && c.set(a, Math.max(0, g + r), "element");
    }
    if (t.is(h)) {
      const g = f.offset;
      (e <= g && r > 0 || e < g && r < 0) && f.set(a, Math.max(0, g + r), "element");
    }
  }
  El(n);
}
function El(n) {
  const t = n.anchor, e = t.offset, r = n.focus, i = r.offset, o = t.getNode(), s = r.getNode();
  if (n.isCollapsed()) {
    if (!N(o)) return;
    const l = o.getChildrenSize(), a = e >= l, u = a ? o.getChildAtIndex(l - 1) : o.getChildAtIndex(e);
    if (P(u)) {
      let c = 0;
      a && (c = u.getTextContentSize()), t.set(u.__key, c, "text"), r.set(u.__key, c, "text");
    }
    return;
  }
  if (N(o)) {
    const l = o.getChildrenSize(), a = e >= l, u = a ? o.getChildAtIndex(l - 1) : o.getChildAtIndex(e);
    if (P(u)) {
      let c = 0;
      a && (c = u.getTextContentSize()), t.set(u.__key, c, "text");
    }
  }
  if (N(s)) {
    const l = s.getChildrenSize(), a = i >= l, u = a ? s.getChildAtIndex(l - 1) : s.getChildAtIndex(i);
    if (P(u)) {
      let c = 0;
      a && (c = u.getTextContentSize()), r.set(u.__key, c, "text");
    }
  }
}
function pi(n, t, e, r, i) {
  let o = null, s = 0, l = null;
  r !== null ? (o = r.__key, P(r) ? (s = r.getTextContentSize(), l = "text") : N(r) && (s = r.getChildrenSize(), l = "element")) : i !== null && (o = i.__key, P(i) ? l = "text" : N(i) && (l = "element")), o !== null && l !== null ? n.set(o, s, l) : (s = t.getIndexWithinParent(), s === -1 && (s = e.getChildrenSize()), n.set(e.__key, s, "element"));
}
function Tl(n, t, e, r, i) {
  n.type === "text" ? n.set(e, n.offset + (t ? 0 : i), "text") : n.offset > r.getIndexWithinParent() && n.set(n.key, n.offset - 1, "element");
}
function ju(n, t, e, r, i) {
  try {
    n.setBaseAndExtent(t, e, r, i);
  } catch {
  }
}
function Nl(n, t, e) {
  const r = zn(n, t.getKey());
  if (N(t)) {
    const i = t.getDOMSlot(r);
    return [i.element, e + i.getFirstChildOffset()];
  }
  return [r, e];
}
function jf(n, t, e, r, i, o, s) {
  const l = r.anchorNode, a = r.focusNode, u = r.anchorOffset, c = r.focusOffset, d = document.activeElement;
  if (i.has($f) && d !== o || d !== null && Ns(d)) return;
  if (!A(t)) return void (n !== null && Nr(e, l, a) && r.removeAllRanges());
  const f = t.anchor, h = t.focus, g = f.getNode(), _ = h.getNode(), [p, b] = Nl(e, g, f.offset), [m, y] = Nl(e, _, h.offset), S = t.format, x = t.style, v = t.isCollapsed();
  let w = p, E = m, C = !1;
  var k, R, L, M, I;
  if (f.type === "text" ? (w = Kn(p), C = g.getFormat() !== S || g.getStyle() !== x) : A(n) && n.anchor.type === "text" && (C = !0), h.type === "text" && (E = Kn(m)), w !== null && E !== null && (v && (n === null || C || A(n) && (n.format !== S || n.style !== x)) && (k = S, R = x, L = b, M = f.key, I = performance.now(), ku = [k, R, L, M, I]), u !== b || c !== y || l !== w || a !== E || r.type === "Range" && v || (d !== null && o.contains(d) || i.has(Ko) || o.focus({ preventScroll: !0 }), f.type === "element"))) {
    if (ju(r, w, b, E, y), !Wt || !t.isCollapsed() || o === null || i.has(Ko) || document.activeElement !== null && o.contains(document.activeElement) || o.focus({ preventScroll: !0 }), !i.has(Pf) && t.isCollapsed() && o !== null && o === document.activeElement) {
      const q = A(t) && t.anchor.type === "element" ? w.childNodes[b] || null : r.rangeCount > 0 ? r.getRangeAt(0) : null;
      if (q !== null) {
        let ee;
        if (q instanceof Text) {
          const ge = document.createRange();
          ge.selectNode(q), ee = ge.getBoundingClientRect();
        } else ee = q.getBoundingClientRect();
        (function(ge, G, fe) {
          const Ee = dc(fe), F = Ps(Ee);
          if (Ee === null || F === null) return;
          let { top: B, bottom: te } = G, K = 0, oe = 0, se = fe;
          for (; se !== null; ) {
            const Q = se === Ee.body;
            if (Q) K = 0, oe = Ge(ge).innerHeight;
            else {
              const Te = se.getBoundingClientRect();
              K = Te.top, oe = Te.bottom;
            }
            let be = 0;
            if (B < K ? be = -(K - B) : te > oe && (be = te - oe), be !== 0) if (Q) F.scrollBy(0, be);
            else {
              const Te = se.scrollTop;
              se.scrollTop += be;
              const He = se.scrollTop - Te;
              B -= He, te -= He;
            }
            if (Q) break;
            se = kr(se);
          }
        })(e, ee, o);
      }
    }
    Lo = !0;
  }
}
function Hf(n) {
  let t = $() || yt();
  t === null && (t = me().selectEnd()), t.insertNodes(n);
}
function ro(n) {
  let t = n;
  n.isCollapsed() || t.removeText();
  const e = $();
  A(e) && (t = e), A(t) || O(161);
  const r = t.anchor;
  let i = r.getNode(), o = r.offset;
  for (; !Lt(i); ) {
    const s = i;
    if ([i, o] = Jf(i, o), s.is(i)) break;
  }
  return o;
}
function Jf(n, t) {
  const e = n.getParent();
  if (!e) {
    const i = V();
    return me().append(i), i.select(), [me(), 0];
  }
  if (P(n)) {
    const i = n.splitText(t);
    if (i.length === 0) return [e, n.getIndexWithinParent()];
    const o = t === 0 ? 0 : 1;
    return [e, i[0].getIndexWithinParent() + o];
  }
  if (!N(n) || t === 0) return [e, n.getIndexWithinParent()];
  const r = n.getChildAtIndex(t);
  if (r) {
    const i = new _n(Ue(n.__key, t, "element"), Ue(n.__key, t, "element"), 0, ""), o = n.insertNewAfter(i);
    o && o.append(r, ...r.getNextSiblings());
  }
  return [e, n.getIndexWithinParent() + 1];
}
function kl(n, t, e, r, i = "decorators-and-blocks") {
  if (t === "move" && r === "character" && !n.isCollapsed()) {
    const [c, d] = e === n.isBackward() ? [n.focus, n.anchor] : [n.anchor, n.focus];
    return d.set(c.key, c.offset, c.type), !0;
  }
  const o = et(n.focus, e ? "previous" : "next"), s = r === "lineboundary", l = t === "move";
  let a = o, u = i === "decorators-and-blocks";
  if (!Ks(a)) {
    for (const c of a) {
      u = !1;
      const { origin: d } = c;
      if (!X(d) || d.isIsolated() || (a = c, !s || !d.isInline())) break;
    }
    if (u) for (const c of br(o).iterNodeCarets(t === "extend" ? "shadowRoot" : "root")) {
      if (Be(c)) c.origin.isInline() || (a = c);
      else {
        if (N(c.origin)) continue;
        X(c.origin) && !c.origin.isInline() && (a = c);
      }
      break;
    }
  }
  if (a === o) return !1;
  if (l && !s && X(a.origin) && a.origin.isKeyboardSelectable()) {
    const c = Uu();
    return c.add(a.origin.getKey()), he(c), !0;
  }
  return a = Le(a), l && Xe(n.anchor, a), Xe(n.focus, a), u || !s;
}
let Ne = null, ke = null, We = !1, io = !1, Xr = 0;
const Al = { characterData: !0, childList: !0, subtree: !0 };
function jn() {
  return We || Ne !== null && Ne._readOnly;
}
function Fe() {
  We && O(13);
}
function Hu() {
  Xr > 99 && O(14);
}
function qt() {
  return Ne === null && O(195, Ju()), Ne;
}
function ue() {
  return ke === null && O(196, Ju()), ke;
}
function Ju() {
  let n = 0;
  const t = /* @__PURE__ */ new Set(), e = cn.version;
  if (typeof window < "u") for (const i of document.querySelectorAll("[contenteditable]")) {
    const o = Wi(i);
    if (ks(o)) n++;
    else if (o) {
      let s = String(o.constructor.version || "<0.17.1");
      s === e && (s += " (separately built, likely a bundler configuration issue)"), t.add(s);
    }
  }
  let r = ` Detected on the page: ${n} compatible editor(s) with version ${e}`;
  return t.size && (r += ` and incompatible editors with versions ${Array.from(t).join(", ")}`), r;
}
function Yf() {
  return ke;
}
function Fl(n, t, e) {
  const r = t.__type, i = Qu(n, r);
  let o = e.get(r);
  o === void 0 && (o = Array.from(i.transforms), e.set(r, o));
  const s = o.length;
  for (let l = 0; l < s && (o[l](t), t.isAttached()); l++) ;
}
function Ol(n, t) {
  return n !== void 0 && n.__key !== t && n.isAttached();
}
function Yu(n, t) {
  if (!t) return;
  const e = n._updateTags;
  let r = t;
  Array.isArray(t) || (r = [t]);
  for (const i of r) e.add(i);
}
function qf(n) {
  return vs(n, ue()._nodes);
}
function vs(n, t) {
  const e = n.type, r = t.get(e);
  r === void 0 && O(17, e);
  const i = r.klass;
  n.type !== i.getType() && O(18, i.name);
  const o = i.importJSON(n), s = n.children;
  if (N(o) && Array.isArray(s)) for (let l = 0; l < s.length; l++) {
    const a = vs(s[l], t);
    o.append(a);
  }
  return o;
}
function Rl(n, t, e) {
  const r = Ne, i = We, o = ke;
  Ne = t, We = !0, ke = n;
  try {
    return e();
  } finally {
    Ne = r, We = i, ke = o;
  }
}
function Et(n, t) {
  const e = n._pendingEditorState, r = n._rootElement, i = n._headless || r === null;
  if (e === null) return;
  const o = n._editorState, s = o._selection, l = e._selection, a = n._dirtyType !== 0, u = Ne, c = We, d = ke, f = n._updating, h = n._observer;
  let g = null;
  if (n._pendingEditorState = null, n._editorState = e, !i && a && h !== null) {
    ke = n, Ne = e, We = !1, n._updating = !0;
    try {
      const v = n._dirtyType, w = n._dirtyElements, E = n._dirtyLeaves;
      h.disconnect(), g = pf(o, e, n, v, w, E);
    } catch (v) {
      if (v instanceof Error && n._onError(v), io) throw v;
      return Zu(n, null, r, e), uu(n), n._dirtyType = 2, io = !0, Et(n, o), void (io = !1);
    } finally {
      h.observe(r, Al), n._updating = f, Ne = u, We = c, ke = d;
    }
  }
  e._readOnly || (e._readOnly = !0);
  const _ = n._dirtyLeaves, p = n._dirtyElements, b = n._normalizedNodes, m = n._updateTags, y = n._deferred;
  a && (n._dirtyType = 0, n._cloneNotNeeded.clear(), n._dirtyLeaves = /* @__PURE__ */ new Set(), n._dirtyElements = /* @__PURE__ */ new Map(), n._normalizedNodes = /* @__PURE__ */ new Set(), n._updateTags = /* @__PURE__ */ new Set()), (function(v, w) {
    const E = v._decorators;
    let C = v._pendingDecorators || E;
    const k = w._nodeMap;
    let R;
    for (R in C) k.has(R) || (C === E && (C = oc(v)), delete C[R]);
  })(n, e);
  const S = i ? null : De(Ge(n));
  if (n._editable && S !== null && (a || l === null || l.dirty || !l.is(s)) && r !== null && !m.has(Lu)) {
    ke = n, Ne = e;
    try {
      if (h !== null && h.disconnect(), a || l === null || l.dirty) {
        const v = n._blockCursorElement;
        v !== null && Ho(v, n, r), jf(s, l, n, S, m, r);
      }
      (function(v, w, E) {
        let C = v._blockCursorElement;
        if (A(E) && E.isCollapsed() && E.anchor.type === "element" && w.contains(document.activeElement)) {
          const k = E.anchor, R = k.getNode(), L = k.offset;
          let M = !1, I = null;
          if (L === R.getChildrenSize())
            so(R.getChildAtIndex(L - 1)) && (M = !0);
          else {
            const q = R.getChildAtIndex(L);
            if (q !== null && so(q)) {
              const ee = q.getPreviousSibling();
              (ee === null || so(ee)) && (M = !0, I = v.getElementByKey(q.__key));
            }
          }
          if (M) {
            const q = v.getElementByKey(R.__key);
            return C === null && (v._blockCursorElement = C = (function(ee) {
              const ge = ee.theme, G = document.createElement("div");
              G.contentEditable = "false", G.setAttribute("data-lexical-cursor", "true");
              let fe = ge.blockCursor;
              if (fe !== void 0) {
                if (typeof fe == "string") {
                  const Ee = Yt(fe);
                  fe = ge.blockCursor = Ee;
                }
                fe !== void 0 && G.classList.add(...fe);
              }
              return G;
            })(v._config)), w.style.caretColor = "transparent", void (I === null ? q.appendChild(C) : q.insertBefore(C, I));
          }
        }
        C !== null && Ho(C, v, w);
      })(n, r, l);
    } finally {
      h !== null && h.observe(r, Al), ke = d, Ne = u;
    }
  }
  g !== null && (function(v, w, E, C, k) {
    const R = Array.from(v._listeners.mutation), L = R.length;
    for (let M = 0; M < L; M++) {
      const [I, q] = R[M];
      for (const ee of q) {
        const ge = w.get(ee);
        ge !== void 0 && I(ge, { dirtyLeaves: C, prevEditorState: k, updateTags: E });
      }
    }
  })(n, g, m, _, o), A(l) || l === null || s !== null && s.is(l) || n.dispatchCommand(Mt, void 0);
  const x = n._pendingDecorators;
  x !== null && (n._decorators = x, n._pendingDecorators = null, ar("decorator", n, !0, x)), (function(v, w, E) {
    const C = Ml(w), k = Ml(E);
    C !== k && ar("textcontent", v, !0, k);
  })(n, t || o, e), ar("update", n, !0, { dirtyElements: p, dirtyLeaves: _, editorState: e, mutatedNodes: g, normalizedNodes: b, prevEditorState: t || o, tags: m }), (function(v, w) {
    if (v._deferred = [], w.length !== 0) {
      const E = v._updating;
      v._updating = !0;
      try {
        for (let C = 0; C < w.length; C++) w[C]();
      } finally {
        v._updating = E;
      }
    }
  })(n, y), (function(v) {
    const w = v._updates;
    if (w.length !== 0) {
      const E = w.shift();
      if (E) {
        const [C, k] = E;
        Bi(v, C, k);
      }
    }
  })(n);
}
function ar(n, t, e, ...r) {
  const i = t._updating;
  t._updating = e;
  try {
    const o = Array.from(t._listeners[n]);
    for (let s = 0; s < o.length; s++) o[s].apply(null, r);
  } finally {
    t._updating = i;
  }
}
function $l(n, t) {
  const e = n._updates;
  let r = t || !1;
  for (; e.length !== 0; ) {
    const i = e.shift();
    if (i) {
      const [o, s] = i, l = n._pendingEditorState;
      let a;
      s !== void 0 && (a = s.onUpdate, s.skipTransforms && (r = !0), s.discrete && (l === null && O(191), l._flushSync = !0), a && n._deferred.push(a), Yu(n, s.tag)), l == null ? Bi(n, o, s) : o();
    }
  }
  return r;
}
function Bi(n, t, e) {
  const r = n._updateTags;
  let i, o = !1, s = !1;
  e !== void 0 && (i = e.onUpdate, Yu(n, e.tag), o = e.skipTransforms || !1, s = e.discrete || !1), i && n._deferred.push(i);
  const l = n._editorState;
  let a = n._pendingEditorState, u = !1;
  (a === null || a._readOnly) && (a = n._pendingEditorState = Vu(a || l), u = !0), a._flushSync = s;
  const c = Ne, d = We, f = ke, h = n._updating;
  Ne = a, We = !1, n._updating = !0, ke = n;
  const g = n._headless || n.getRootElement() === null;
  Es(null);
  try {
    u && (g ? l._selection !== null && (a._selection = l._selection.clone()) : a._selection = (function(m, y) {
      const S = m.getEditorState()._selection, x = De(Ge(m));
      return A(S) || S == null ? zi(S, x, m, y) : S.clone();
    })(n, e && e.event || null));
    const p = n._compositionKey;
    t(), o = $l(n, o), (function(m, y) {
      const S = y.getEditorState()._selection, x = m._selection;
      if (A(x)) {
        const v = x.anchor, w = x.focus;
        let E;
        if (v.type === "text" && (E = v.getNode(), E.selectionTransform(S, x)), w.type === "text") {
          const C = w.getNode();
          E !== C && C.selectionTransform(S, x);
        }
      }
    })(a, n), n._dirtyType !== 0 && (o ? (function(m, y) {
      const S = y._dirtyLeaves, x = m._nodeMap;
      for (const v of S) {
        const w = x.get(v);
        P(w) && w.isAttached() && w.isSimpleText() && !w.isUnmergeable() && ll(w);
      }
    })(a, n) : (function(m, y) {
      const S = y._dirtyLeaves, x = y._dirtyElements, v = m._nodeMap, w = Dt(), E = /* @__PURE__ */ new Map();
      let C = S, k = C.size, R = x, L = R.size;
      for (; k > 0 || L > 0; ) {
        if (k > 0) {
          y._dirtyLeaves = /* @__PURE__ */ new Set();
          for (const M of C) {
            const I = v.get(M);
            P(I) && I.isAttached() && I.isSimpleText() && !I.isUnmergeable() && ll(I), I !== void 0 && Ol(I, w) && Fl(y, I, E), S.add(M);
          }
          if (C = y._dirtyLeaves, k = C.size, k > 0) {
            Xr++;
            continue;
          }
        }
        y._dirtyLeaves = /* @__PURE__ */ new Set(), y._dirtyElements = /* @__PURE__ */ new Map(), R.delete("root") && R.set("root", !0);
        for (const M of R) {
          const I = M[0], q = M[1];
          if (x.set(I, q), !q) continue;
          const ee = v.get(I);
          ee !== void 0 && Ol(ee, w) && Fl(y, ee, E);
        }
        C = y._dirtyLeaves, k = C.size, R = y._dirtyElements, L = R.size, Xr++;
      }
      y._dirtyLeaves = S, y._dirtyElements = x;
    })(a, n), $l(n), (function(m, y, S, x) {
      const v = m._nodeMap, w = y._nodeMap, E = [];
      for (const [C] of x) {
        const k = w.get(C);
        k !== void 0 && (k.isAttached() || (N(k) && su(k, C, v, w, E, x), v.has(C) || x.delete(C), E.push(C)));
      }
      for (const C of E) w.delete(C);
      for (const C of S) {
        const k = w.get(C);
        k === void 0 || k.isAttached() || (v.has(C) || S.delete(C), w.delete(C));
      }
    })(l, a, n._dirtyLeaves, n._dirtyElements)), p !== n._compositionKey && (a._flushSync = !0);
    const b = a._selection;
    if (A(b)) {
      const m = a._nodeMap, y = b.anchor.key, S = b.focus.key;
      m.get(y) !== void 0 && m.get(S) !== void 0 || O(19);
    } else Ae(b) && b._nodes.size === 0 && (a._selection = null);
  } catch (p) {
    return p instanceof Error && n._onError(p), n._pendingEditorState = l, n._dirtyType = 2, n._cloneNotNeeded.clear(), n._dirtyLeaves = /* @__PURE__ */ new Set(), n._dirtyElements.clear(), void Et(n);
  } finally {
    Ne = c, We = d, ke = f, n._updating = h, Xr = 0;
  }
  n._dirtyType !== 0 || n._deferred.length > 0 || (function(p, b) {
    const m = b.getEditorState()._selection, y = p._selection;
    if (y !== null) {
      if (y.dirty || !y.is(m)) return !0;
    } else if (m !== null) return !0;
    return !1;
  })(a, n) ? a._flushSync ? (a._flushSync = !1, Et(n)) : u && eg(() => {
    Et(n);
  }) : (a._flushSync = !1, u && (r.clear(), n._deferred = [], n._pendingEditorState = null));
}
function pt(n, t, e) {
  ke === n && e === void 0 ? t() : Bi(n, t, e);
}
class ur {
  constructor(t, e, r) {
    T(this, "element");
    T(this, "before");
    T(this, "after");
    this.element = t, this.before = e || null, this.after = r || null;
  }
  withBefore(t) {
    return new ur(this.element, t, this.after);
  }
  withAfter(t) {
    return new ur(this.element, this.before, t);
  }
  withElement(t) {
    return this.element === t ? this : new ur(t, this.before, this.after);
  }
  insertChild(t) {
    const e = this.before || this.getManagedLineBreak();
    return e !== null && e.parentElement !== this.element && O(222), this.element.insertBefore(t, e), this;
  }
  removeChild(t) {
    return t.parentElement !== this.element && O(223), this.element.removeChild(t), this;
  }
  replaceChild(t, e) {
    return e.parentElement !== this.element && O(224), this.element.replaceChild(t, e), this;
  }
  getFirstChild() {
    const t = this.after ? this.after.nextSibling : this.element.firstChild;
    return t === this.before || t === this.getManagedLineBreak() ? null : t;
  }
  getManagedLineBreak() {
    return this.element.__lexicalLineBreak || null;
  }
  setManagedLineBreak(t) {
    if (t === null) this.removeManagedLineBreak();
    else {
      const e = t === "decorator" && (Ti || Er || Ei);
      this.insertManagedLineBreak(e);
    }
  }
  removeManagedLineBreak() {
    const t = this.getManagedLineBreak();
    if (t) {
      const e = this.element, r = t.nodeName === "IMG" ? t.nextSibling : null;
      r && e.removeChild(r), e.removeChild(t), e.__lexicalLineBreak = void 0;
    }
  }
  insertManagedLineBreak(t) {
    const e = this.getManagedLineBreak();
    if (e) {
      if (t === (e.nodeName === "IMG")) return;
      this.removeManagedLineBreak();
    }
    const r = this.element, i = this.before, o = document.createElement("br");
    if (r.insertBefore(o, i), t) {
      const s = document.createElement("img");
      s.setAttribute("data-lexical-linebreak", "true"), s.style.cssText = "display: inline !important; border: 0px !important; margin: 0px !important;", s.alt = "", r.insertBefore(s, o), r.__lexicalLineBreak = s;
    } else r.__lexicalLineBreak = o;
  }
  getFirstChildOffset() {
    let t = 0;
    for (let e = this.after; e !== null; e = e.previousSibling) t++;
    return t;
  }
  resolveChildIndex(t, e, r, i) {
    if (r === this.element) {
      const a = this.getFirstChildOffset();
      return [t, Math.min(a + t.getChildrenSize(), Math.max(a, i))];
    }
    const o = Pl(e, r);
    o.push(i);
    const s = Pl(e, this.element);
    let l = t.getIndexWithinParent();
    for (let a = 0; a < s.length; a++) {
      const u = o[a], c = s[a];
      if (u === void 0 || u < c) break;
      if (u > c) {
        l += 1;
        break;
      }
    }
    return [t.getParentOrThrow(), l];
  }
}
function Pl(n, t) {
  const e = [];
  let r = t;
  for (; r !== n && r !== null; r = r.parentNode) {
    let i = 0;
    for (let o = r.previousSibling; o !== null; o = o.previousSibling) i++;
    e.push(i);
  }
  return r !== n && O(225), e.reverse();
}
class Me extends st {
  constructor(e) {
    super(e);
    T(this, "__first");
    T(this, "__last");
    T(this, "__size");
    T(this, "__format");
    T(this, "__style");
    T(this, "__indent");
    T(this, "__dir");
    T(this, "__textFormat");
    T(this, "__textStyle");
    this.__first = null, this.__last = null, this.__size = 0, this.__format = 0, this.__style = "", this.__indent = 0, this.__dir = null, this.__textFormat = 0, this.__textStyle = "";
  }
  afterCloneFrom(e) {
    super.afterCloneFrom(e), this.__key === e.__key && (this.__first = e.__first, this.__last = e.__last, this.__size = e.__size), this.__indent = e.__indent, this.__format = e.__format, this.__style = e.__style, this.__dir = e.__dir, this.__textFormat = e.__textFormat, this.__textStyle = e.__textStyle;
  }
  getFormat() {
    return this.getLatest().__format;
  }
  getFormatType() {
    const e = this.getFormat();
    return Qd[e] || "";
  }
  getStyle() {
    return this.getLatest().__style;
  }
  getIndent() {
    return this.getLatest().__indent;
  }
  getChildren() {
    const e = [];
    let r = this.getFirstChild();
    for (; r !== null; ) e.push(r), r = r.getNextSibling();
    return e;
  }
  getChildrenKeys() {
    const e = [];
    let r = this.getFirstChild();
    for (; r !== null; ) e.push(r.__key), r = r.getNextSibling();
    return e;
  }
  getChildrenSize() {
    return this.getLatest().__size;
  }
  isEmpty() {
    return this.getChildrenSize() === 0;
  }
  isDirty() {
    const e = ue()._dirtyElements;
    return e !== null && e.has(this.__key);
  }
  isLastChild() {
    const e = this.getLatest(), r = this.getParentOrThrow().getLastChild();
    return r !== null && r.is(e);
  }
  getAllTextNodes() {
    const e = [];
    let r = this.getFirstChild();
    for (; r !== null; ) {
      if (P(r) && e.push(r), N(r)) {
        const i = r.getAllTextNodes();
        e.push(...i);
      }
      r = r.getNextSibling();
    }
    return e;
  }
  getFirstDescendant() {
    let e = this.getFirstChild();
    for (; N(e); ) {
      const r = e.getFirstChild();
      if (r === null) break;
      e = r;
    }
    return e;
  }
  getLastDescendant() {
    let e = this.getLastChild();
    for (; N(e); ) {
      const r = e.getLastChild();
      if (r === null) break;
      e = r;
    }
    return e;
  }
  getDescendantByIndex(e) {
    const r = this.getChildren(), i = r.length;
    if (e >= i) {
      const s = r[i - 1];
      return N(s) && s.getLastDescendant() || s || null;
    }
    const o = r[e];
    return N(o) && o.getFirstDescendant() || o || null;
  }
  getFirstChild() {
    const e = this.getLatest().__first;
    return e === null ? null : de(e);
  }
  getFirstChildOrThrow() {
    const e = this.getFirstChild();
    return e === null && O(45, this.__key), e;
  }
  getLastChild() {
    const e = this.getLatest().__last;
    return e === null ? null : de(e);
  }
  getLastChildOrThrow() {
    const e = this.getLastChild();
    return e === null && O(96, this.__key), e;
  }
  getChildAtIndex(e) {
    const r = this.getChildrenSize();
    let i, o;
    if (e < r / 2) {
      for (i = this.getFirstChild(), o = 0; i !== null && o <= e; ) {
        if (o === e) return i;
        i = i.getNextSibling(), o++;
      }
      return null;
    }
    for (i = this.getLastChild(), o = r - 1; i !== null && o >= e; ) {
      if (o === e) return i;
      i = i.getPreviousSibling(), o--;
    }
    return null;
  }
  getTextContent() {
    let e = "";
    const r = this.getChildren(), i = r.length;
    for (let o = 0; o < i; o++) {
      const s = r[o];
      e += s.getTextContent(), N(s) && o !== i - 1 && !s.isInline() && (e += Ni);
    }
    return e;
  }
  getTextContentSize() {
    let e = 0;
    const r = this.getChildren(), i = r.length;
    for (let o = 0; o < i; o++) {
      const s = r[o];
      e += s.getTextContentSize(), N(s) && o !== i - 1 && !s.isInline() && (e += 2);
    }
    return e;
  }
  getDirection() {
    return this.getLatest().__dir;
  }
  getTextFormat() {
    return this.getLatest().__textFormat;
  }
  hasFormat(e) {
    if (e !== "") {
      const r = Co[e];
      return (this.getFormat() & r) !== 0;
    }
    return !1;
  }
  hasTextFormat(e) {
    const r = Ut[e];
    return (this.getTextFormat() & r) !== 0;
  }
  getFormatFlags(e, r) {
    return mi(this.getLatest().__textFormat, e, r);
  }
  getTextStyle() {
    return this.getLatest().__textStyle;
  }
  select(e, r) {
    Fe();
    const i = $();
    let o = e, s = r;
    const l = this.getChildrenSize();
    if (!this.canBeEmpty()) {
      if (e === 0 && r === 0) {
        const u = this.getFirstChild();
        if (P(u) || N(u)) return u.select(0, 0);
      } else if (!(e !== void 0 && e !== l || r !== void 0 && r !== l)) {
        const u = this.getLastChild();
        if (P(u) || N(u)) return u.select();
      }
    }
    o === void 0 && (o = l), s === void 0 && (s = l);
    const a = this.__key;
    return A(i) ? (i.anchor.set(a, o, "element"), i.focus.set(a, s, "element"), i.dirty = !0, i) : Wu(a, o, a, s, "element", "element");
  }
  selectStart() {
    const e = this.getFirstDescendant();
    return e ? e.selectStart() : this.select();
  }
  selectEnd() {
    const e = this.getLastDescendant();
    return e ? e.selectEnd() : this.select();
  }
  clear() {
    const e = this.getWritable();
    return this.getChildren().forEach((r) => r.remove()), e;
  }
  append(...e) {
    return this.splice(this.getChildrenSize(), 0, e);
  }
  setDirection(e) {
    const r = this.getWritable();
    return r.__dir = e, r;
  }
  setFormat(e) {
    return this.getWritable().__format = e !== "" ? Co[e] : 0, this;
  }
  setStyle(e) {
    return this.getWritable().__style = e || "", this;
  }
  setTextFormat(e) {
    const r = this.getWritable();
    return r.__textFormat = e, r;
  }
  setTextStyle(e) {
    const r = this.getWritable();
    return r.__textStyle = e, r;
  }
  setIndent(e) {
    return this.getWritable().__indent = e, this;
  }
  splice(e, r, i) {
    gi(this) && O(324, this.__key, this.__type);
    const o = this.getChildrenSize(), s = this.getWritable();
    e + r <= o || O(226, String(e), String(r), String(o));
    const l = s.__key, a = [], u = [], c = this.getChildAtIndex(e + r);
    let d = null, f = o - r + i.length;
    if (e !== 0) if (e === o) d = this.getLastChild();
    else {
      const g = this.getChildAtIndex(e);
      g !== null && (d = g.getPreviousSibling());
    }
    if (r > 0) {
      let g = d === null ? this.getFirstChild() : d.getNextSibling();
      for (let _ = 0; _ < r; _++) {
        g === null && O(100);
        const p = g.getNextSibling(), b = g.__key;
        on(g.getWritable()), u.push(b), g = p;
      }
    }
    let h = d;
    for (const g of i) {
      h !== null && g.is(h) && (d = h = h.getPreviousSibling());
      const _ = g.getWritable();
      _.__parent === l && f--, on(_);
      const p = g.__key;
      if (h === null) s.__first = p, _.__prev = null;
      else {
        const b = h.getWritable();
        b.__next = p, _.__prev = b.__key;
      }
      g.__key === l && O(76), _.__parent = l, a.push(p), h = g;
    }
    if (e + r === o)
      h !== null && (h.getWritable().__next = null, s.__last = h.__key);
    else if (c !== null) {
      const g = c.getWritable();
      if (h !== null) {
        const _ = h.getWritable();
        g.__prev = h.__key, _.__next = c.__key;
      } else g.__prev = null;
    }
    if (s.__size = f, u.length) {
      const g = $();
      if (A(g)) {
        const _ = new Set(u), p = new Set(a), { anchor: b, focus: m } = g;
        Ll(b, _, p) && pi(b, b.getNode(), this, d, c), Ll(m, _, p) && pi(m, m.getNode(), this, d, c), f !== 0 || this.canBeEmpty() || ze(this) || this.remove();
      }
    }
    return s;
  }
  getDOMSlot(e) {
    return new ur(e);
  }
  exportDOM(e) {
    const { element: r } = super.exportDOM(e);
    if (ie(r)) {
      const i = this.getIndent();
      i > 0 && (r.style.paddingInlineStart = 40 * i + "px");
      const o = this.getDirection();
      o && (r.dir = o);
    }
    return { element: r };
  }
  exportJSON() {
    const e = { children: [], direction: this.getDirection(), format: this.getFormatType(), indent: this.getIndent(), ...super.exportJSON() }, r = this.getTextFormat(), i = this.getTextStyle();
    return r === 0 && i === "" || ze(this) || this.getChildren().some(P) || (r !== 0 && (e.textFormat = r), i !== "" && (e.textStyle = i)), e;
  }
  updateFromJSON(e) {
    return super.updateFromJSON(e).setFormat(e.format).setIndent(e.indent).setDirection(e.direction).setTextFormat(e.textFormat || 0).setTextStyle(e.textStyle || "");
  }
  insertNewAfter(e, r) {
    return null;
  }
  canIndent() {
    return !0;
  }
  collapseAtStart(e) {
    return !1;
  }
  excludeFromCopy(e) {
    return !1;
  }
  canReplaceWith(e) {
    return !0;
  }
  canInsertAfter(e) {
    return !0;
  }
  canBeEmpty() {
    return !0;
  }
  canInsertTextBefore() {
    return !0;
  }
  canInsertTextAfter() {
    return !0;
  }
  isInline() {
    return !1;
  }
  isShadowRoot() {
    return !1;
  }
  canMergeWith(e) {
    return !1;
  }
  extractWithChild(e, r, i) {
    return !1;
  }
  canMergeWhenEmpty() {
    return !1;
  }
  reconcileObservedMutation(e, r) {
    const i = this.getDOMSlot(e);
    let o = i.getFirstChild();
    for (let s = this.getFirstChild(); s; s = s.getNextSibling()) {
      const l = r.getElementByKey(s.getKey());
      l !== null && (o == null ? (i.insertChild(l), o = l) : o !== l && i.replaceChild(l, o), o = o.nextSibling);
    }
  }
}
function N(n) {
  return n instanceof Me;
}
function Ll(n, t, e) {
  let r = n.getNode();
  for (; r; ) {
    const i = r.__key;
    if (t.has(i) && !e.has(i)) return !0;
    r = r.getParent();
  }
  return !1;
}
class qu extends st {
  decorate(t, e) {
    return null;
  }
  isIsolated() {
    return !1;
  }
  isInline() {
    return !0;
  }
  isKeyboardSelectable() {
    return !0;
  }
}
function X(n) {
  return n instanceof qu;
}
class Hn extends Me {
  constructor() {
    super("root");
    T(this, "__cachedText");
    this.__cachedText = null;
  }
  static getType() {
    return "root";
  }
  static clone() {
    return new Hn();
  }
  getTopLevelElementOrThrow() {
    O(51);
  }
  getTextContent() {
    const e = this.__cachedText;
    return !jn() && ue()._dirtyType !== 0 || e === null ? super.getTextContent() : e;
  }
  remove() {
    O(52);
  }
  replace(e) {
    O(53);
  }
  insertBefore(e) {
    O(54);
  }
  insertAfter(e) {
    O(55);
  }
  updateDOM(e, r) {
    return !1;
  }
  splice(e, r, i) {
    for (const o of i) N(o) || X(o) || O(282);
    return super.splice(e, r, i);
  }
  static importJSON(e) {
    return me().updateFromJSON(e);
  }
  collapseAtStart() {
    return !0;
  }
}
function ve(n) {
  return n instanceof Hn;
}
function Vu(n) {
  return new Tr(new Map(n._nodeMap));
}
function Cs() {
  return new Tr(/* @__PURE__ */ new Map([["root", new Hn()]]));
}
function Gu(n) {
  const t = n.exportJSON(), e = n.constructor;
  if (t.type !== e.getType() && O(130, e.name), N(n)) {
    const r = t.children;
    Array.isArray(r) || O(59, e.name);
    const i = n.getChildren();
    for (let o = 0; o < i.length; o++) {
      const s = Gu(i[o]);
      r.push(s);
    }
  }
  return t;
}
function Vf(n) {
  return n instanceof Tr;
}
class Tr {
  constructor(t, e) {
    T(this, "_nodeMap");
    T(this, "_selection");
    T(this, "_flushSync");
    T(this, "_readOnly");
    this._nodeMap = t, this._selection = e || null, this._flushSync = !1, this._readOnly = !1;
  }
  isEmpty() {
    return this._nodeMap.size === 1 && this._selection === null;
  }
  read(t, e) {
    return Rl(e && e.editor || null, this, t);
  }
  clone(t) {
    const e = new Tr(this._nodeMap, t === void 0 ? this._selection : t);
    return e._readOnly = !0, e;
  }
  toJSON() {
    return Rl(null, this, () => ({ root: Gu(me()) }));
  }
}
class ws extends Me {
  static getType() {
    return "artificial";
  }
  createDOM(t) {
    return document.createElement("div");
  }
}
class Jn extends Me {
  static getType() {
    return "paragraph";
  }
  static clone(t) {
    return new Jn(t.__key);
  }
  createDOM(t) {
    const e = document.createElement("p"), r = Pn(t.theme, "paragraph");
    return r !== void 0 && e.classList.add(...r), e;
  }
  updateDOM(t, e, r) {
    return !1;
  }
  static importDOM() {
    return { p: (t) => ({ conversion: Gf, priority: 0 }) };
  }
  exportDOM(t) {
    const { element: e } = super.exportDOM(t);
    if (ie(e)) {
      this.isEmpty() && e.append(document.createElement("br"));
      const r = this.getFormatType();
      r && (e.style.textAlign = r);
    }
    return { element: e };
  }
  static importJSON(t) {
    return V().updateFromJSON(t);
  }
  exportJSON() {
    const t = super.exportJSON();
    if (t.textFormat === void 0 || t.textStyle === void 0) {
      const e = this.getChildren().find(P);
      e ? (t.textFormat = e.getFormat(), t.textStyle = e.getStyle()) : (t.textFormat = this.getTextFormat(), t.textStyle = this.getTextStyle());
    }
    return t;
  }
  insertNewAfter(t, e) {
    const r = V();
    r.setTextFormat(t.format), r.setTextStyle(t.style);
    const i = this.getDirection();
    return r.setDirection(i), r.setFormat(this.getFormatType()), r.setStyle(this.getStyle()), this.insertAfter(r, e), r;
  }
  collapseAtStart() {
    const t = this.getChildren();
    if (t.length === 0 || P(t[0]) && t[0].getTextContent().trim() === "") {
      if (this.getNextSibling() !== null) return this.selectNext(), this.remove(), !0;
      if (this.getPreviousSibling() !== null) return this.selectPrevious(), this.remove(), !0;
    }
    return !1;
  }
}
function Gf(n) {
  const t = V();
  if (n.style && (t.setFormat(n.style.textAlign), Ls(n, t)), t.getFormatType() === "") {
    const e = n.getAttribute("align");
    e && e && e in Co && t.setFormat(e);
  }
  return { node: t };
}
function V() {
  return je(new Jn());
}
function Yn(n) {
  return n instanceof Jn;
}
const J = 0, Ke = 1, Ze = 3, Zf = 4;
function Zu(n, t, e, r) {
  const i = n._keyToDOMMap;
  i.clear(), n._editorState = Cs(), n._pendingEditorState = r, n._compositionKey = null, n._dirtyType = 0, n._cloneNotNeeded.clear(), n._dirtyLeaves = /* @__PURE__ */ new Set(), n._dirtyElements.clear(), n._normalizedNodes = /* @__PURE__ */ new Set(), n._updateTags = /* @__PURE__ */ new Set(), n._updates = [], n._blockCursorElement = null;
  const o = n._observer;
  o !== null && (o.disconnect(), n._observer = null), t !== null && (t.textContent = ""), e !== null && (e.textContent = "", i.set("root", e));
}
function Xf(n) {
  const t = /* @__PURE__ */ new Set(), e = /* @__PURE__ */ new Set();
  let r = n;
  for (; r; ) {
    const { ownNodeConfig: i } = ji(r), o = r.transform;
    if (!e.has(o)) {
      e.add(o);
      const s = r.transform();
      s && t.add(s);
    }
    if (i) {
      const s = i.$transform;
      s && t.add(s), r = i.extends;
    } else {
      const s = Object.getPrototypeOf(r);
      r = s.prototype instanceof st && s !== st ? s : void 0;
    }
  }
  return t;
}
function Xu(n) {
  const t = n || {}, e = Yf(), r = t.theme || {}, i = n === void 0 ? e : t.parentEditor || null, o = t.disableEvents || !1, s = Cs(), l = t.namespace || (i !== null ? i._config.namespace : ac()), a = t.editorState, u = [Hn, bt, Bn, Wn, Jn, ws, ...t.nodes || []], { onError: c, html: d } = t, f = t.editable === void 0 || t.editable;
  let h;
  if (n === void 0 && e !== null) h = e._nodes;
  else {
    h = /* @__PURE__ */ new Map();
    for (let _ = 0; _ < u.length; _++) {
      let p = u[_], b = null, m = null;
      if (typeof p != "function") {
        const x = p;
        p = x.replace, b = x.with, m = x.withKlass || null;
      }
      ji(p);
      const y = p.getType(), S = Xf(p);
      h.set(y, { exportDOM: d && d.export ? d.export.get(p) : void 0, klass: p, replace: b, replaceWithKlass: m, sharedNodeState: uf(u[_]), transforms: S });
    }
  }
  const g = new cn(s, i, h, { disableEvents: o, namespace: l, theme: r }, c || console.error, (function(_, p) {
    const b = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), y = (S) => {
      Object.keys(S).forEach((x) => {
        let v = b.get(x);
        v === void 0 && (v = [], b.set(x, v)), v.push(S[x]);
      });
    };
    return _.forEach((S) => {
      const x = S.klass.importDOM;
      if (x == null || m.has(x)) return;
      m.add(x);
      const v = x.call(S.klass);
      v !== null && y(v);
    }), p && y(p), b;
  })(h, d ? d.import : void 0), f, n);
  return a !== void 0 && (g._pendingEditorState = a, g._dirtyType = 2), (function(_) {
    _.registerCommand(_u, Ef, J), _.registerCommand(yu, Tf, J), _.registerCommand(bu, Nf, J), _.registerCommand(Su, kf, J), _.registerCommand(xu, Af, J);
  })(g), g;
}
class cn {
  constructor(t, e, r, i, o, s, l, a) {
    T(this, "_headless");
    T(this, "_parentEditor");
    T(this, "_rootElement");
    T(this, "_editorState");
    T(this, "_pendingEditorState");
    T(this, "_compositionKey");
    T(this, "_deferred");
    T(this, "_keyToDOMMap");
    T(this, "_updates");
    T(this, "_updating");
    T(this, "_listeners");
    T(this, "_commands");
    T(this, "_nodes");
    T(this, "_decorators");
    T(this, "_pendingDecorators");
    T(this, "_config");
    T(this, "_dirtyType");
    T(this, "_cloneNotNeeded");
    T(this, "_dirtyLeaves");
    T(this, "_dirtyElements");
    T(this, "_normalizedNodes");
    T(this, "_updateTags");
    T(this, "_observer");
    T(this, "_key");
    T(this, "_onError");
    T(this, "_htmlConversions");
    T(this, "_window");
    T(this, "_editable");
    T(this, "_blockCursorElement");
    T(this, "_createEditorArgs");
    this._createEditorArgs = a, this._parentEditor = e, this._rootElement = null, this._editorState = t, this._pendingEditorState = null, this._compositionKey = null, this._deferred = [], this._keyToDOMMap = /* @__PURE__ */ new Map(), this._updates = [], this._updating = !1, this._listeners = { decorator: /* @__PURE__ */ new Set(), editable: /* @__PURE__ */ new Set(), mutation: /* @__PURE__ */ new Map(), root: /* @__PURE__ */ new Set(), textcontent: /* @__PURE__ */ new Set(), update: /* @__PURE__ */ new Set() }, this._commands = /* @__PURE__ */ new Map(), this._config = i, this._nodes = r, this._decorators = {}, this._pendingDecorators = null, this._dirtyType = 0, this._cloneNotNeeded = /* @__PURE__ */ new Set(), this._dirtyLeaves = /* @__PURE__ */ new Set(), this._dirtyElements = /* @__PURE__ */ new Map(), this._normalizedNodes = /* @__PURE__ */ new Set(), this._updateTags = /* @__PURE__ */ new Set(), this._observer = null, this._key = ac(), this._onError = o, this._htmlConversions = s, this._editable = l, this._headless = e !== null && e._headless, this._window = null, this._blockCursorElement = null;
  }
  isComposing() {
    return this._compositionKey != null;
  }
  registerUpdateListener(t) {
    const e = this._listeners.update;
    return e.add(t), () => {
      e.delete(t);
    };
  }
  registerEditableListener(t) {
    const e = this._listeners.editable;
    return e.add(t), () => {
      e.delete(t);
    };
  }
  registerDecoratorListener(t) {
    const e = this._listeners.decorator;
    return e.add(t), () => {
      e.delete(t);
    };
  }
  registerTextContentListener(t) {
    const e = this._listeners.textcontent;
    return e.add(t), () => {
      e.delete(t);
    };
  }
  registerRootListener(t) {
    const e = this._listeners.root;
    return t(this._rootElement, null), e.add(t), () => {
      t(null, this._rootElement), e.delete(t);
    };
  }
  registerCommand(t, e, r) {
    r === void 0 && O(35);
    const i = this._commands;
    i.has(t) || i.set(t, [/* @__PURE__ */ new Set(), /* @__PURE__ */ new Set(), /* @__PURE__ */ new Set(), /* @__PURE__ */ new Set(), /* @__PURE__ */ new Set()]);
    const o = i.get(t);
    o === void 0 && O(36, String(t));
    const s = o[r];
    return s.add(e), () => {
      s.delete(e), o.every((l) => l.size === 0) && i.delete(t);
    };
  }
  registerMutationListener(t, e, r) {
    const i = this.resolveRegisteredNodeAfterReplacements(this.getRegisteredNode(t)).klass, o = this._listeners.mutation;
    let s = o.get(e);
    s === void 0 && (s = /* @__PURE__ */ new Set(), o.set(e, s)), s.add(i);
    const l = r && r.skipInitialization;
    return l !== void 0 && l || this.initializeMutationListener(e, i), () => {
      s.delete(i), s.size === 0 && o.delete(e);
    };
  }
  getRegisteredNode(t) {
    const e = this._nodes.get(t.getType());
    return e === void 0 && O(37, t.name), e;
  }
  resolveRegisteredNodeAfterReplacements(t) {
    for (; t.replaceWithKlass; ) t = this.getRegisteredNode(t.replaceWithKlass);
    return t;
  }
  initializeMutationListener(t, e) {
    const r = this._editorState, i = Ul(r).get(e.getType());
    if (!i) return;
    const o = /* @__PURE__ */ new Map();
    for (const s of i.keys()) o.set(s, "created");
    o.size > 0 && t(o, { dirtyLeaves: /* @__PURE__ */ new Set(), prevEditorState: r, updateTags: /* @__PURE__ */ new Set(["registerMutationListener"]) });
  }
  registerNodeTransformToKlass(t, e) {
    const r = this.getRegisteredNode(t);
    return r.transforms.add(e), r;
  }
  registerNodeTransform(t, e) {
    const r = this.registerNodeTransformToKlass(t, e), i = [r], o = r.replaceWithKlass;
    if (o != null) {
      const s = this.registerNodeTransformToKlass(o, e);
      i.push(s);
    }
    return (function(s, l) {
      const a = Ul(s.getEditorState()), u = [];
      for (const c of l) {
        const d = a.get(c);
        d && u.push(d);
      }
      u.length !== 0 && s.update(() => {
        for (const c of u) for (const d of c.keys()) {
          const f = de(d);
          f && f.markDirty();
        }
      }, s._pendingEditorState === null ? { tag: $n } : void 0);
    })(this, i.map((s) => s.klass.getType())), () => {
      i.forEach((s) => s.transforms.delete(e));
    };
  }
  hasNode(t) {
    return this._nodes.has(t.getType());
  }
  hasNodes(t) {
    return t.every(this.hasNode.bind(this));
  }
  dispatchCommand(t, e) {
    return D(this, t, e);
  }
  getDecorators() {
    return this._decorators;
  }
  getRootElement() {
    return this._rootElement;
  }
  getKey() {
    return this._key;
  }
  setRootElement(t) {
    const e = this._rootElement;
    if (t !== e) {
      const r = Pn(this._config.theme, "root"), i = this._pendingEditorState || this._editorState;
      if (this._rootElement = t, Zu(this, e, t, i), e !== null && (this._config.disableEvents || Ff(e), r != null && e.classList.remove(...r)), t !== null) {
        const o = Ps(t), s = t.style;
        s.userSelect = "text", s.whiteSpace = "pre-wrap", s.wordBreak = "break-word", t.setAttribute("data-lexical-editor", "true"), this._window = o, this._dirtyType = 2, uu(this), this._updateTags.add($n), Et(this), this._config.disableEvents || (function(l, a) {
          const u = l.ownerDocument;
          Po.set(l, u);
          const c = di.get(u) ?? 0;
          c < 1 && u.addEventListener("selectionchange", $u), di.set(u, c + 1), l.__lexicalEditor = a;
          const d = Ru(l);
          for (let f = 0; f < $o.length; f++) {
            const [h, g] = $o[f], _ = typeof g == "function" ? (p) => {
              pl(p) || (hl(p), (a.isEditable() || h === "click") && g(p, a));
            } : (p) => {
              if (pl(p)) return;
              hl(p);
              const b = a.isEditable();
              switch (h) {
                case "cut":
                  return b && D(a, Di, p);
                case "copy":
                  return D(a, Mi, p);
                case "paste":
                  return b && D(a, Ai, p);
                case "dragstart":
                  return b && D(a, Cu, p);
                case "dragover":
                  return b && D(a, wu, p);
                case "dragend":
                  return b && D(a, Sf, p);
                case "focus":
                  return b && D(a, Eu, p);
                case "blur":
                  return b && D(a, Cf, p);
                case "drop":
                  return b && D(a, vu, p);
              }
            };
            l.addEventListener(h, _), d.push(() => {
              l.removeEventListener(h, _);
            });
          }
        })(t, this), r != null && t.classList.add(...r);
      } else this._window = null, this._updateTags.add($n), Et(this);
      ar("root", this, !1, t, e);
    }
  }
  getElementByKey(t) {
    return this._keyToDOMMap.get(t) || null;
  }
  getEditorState() {
    return this._editorState;
  }
  setEditorState(t, e) {
    t.isEmpty() && O(38);
    let r = t;
    r._readOnly && (r = Vu(t), r._selection = t._selection ? t._selection.clone() : null), au(this);
    const i = this._pendingEditorState, o = this._updateTags, s = e !== void 0 ? e.tag : null;
    i === null || i.isEmpty() || (s != null && o.add(s), Et(this)), this._pendingEditorState = r, this._dirtyType = 2, this._dirtyElements.set("root", !1), this._compositionKey = null, s != null && o.add(s), this._updating || Et(this);
  }
  parseEditorState(t, e) {
    return (function(r, i, o) {
      const s = Cs(), l = Ne, a = We, u = ke, c = i._dirtyElements, d = i._dirtyLeaves, f = i._cloneNotNeeded, h = i._dirtyType;
      i._dirtyElements = /* @__PURE__ */ new Map(), i._dirtyLeaves = /* @__PURE__ */ new Set(), i._cloneNotNeeded = /* @__PURE__ */ new Set(), i._dirtyType = 0, Ne = s, We = !1, ke = i, Es(null);
      try {
        const g = i._nodes;
        vs(r.root, g), o && o(), s._readOnly = !0;
      } catch (g) {
        g instanceof Error && i._onError(g);
      } finally {
        i._dirtyElements = c, i._dirtyLeaves = d, i._cloneNotNeeded = f, i._dirtyType = h, Ne = l, We = a, ke = u;
      }
      return s;
    })(typeof t == "string" ? JSON.parse(t) : t, this, e);
  }
  read(t) {
    return Et(this), this.getEditorState().read(t, { editor: this });
  }
  update(t, e) {
    (function(r, i, o) {
      r._updating ? r._updates.push([i, o]) : Bi(r, i, o);
    })(this, t, e);
  }
  focus(t, e = {}) {
    const r = this._rootElement;
    r !== null && (r.setAttribute("autocapitalize", "off"), pt(this, () => {
      const i = $(), o = me();
      i !== null ? i.dirty || he(i.clone()) : o.getChildrenSize() !== 0 && (e.defaultSelection === "rootStart" ? o.selectStart() : o.selectEnd()), _r("focus"), rg(() => {
        r.removeAttribute("autocapitalize"), t && t();
      });
    }), this._pendingEditorState === null && r.removeAttribute("autocapitalize"));
  }
  blur() {
    const t = this._rootElement;
    t !== null && t.blur();
    const e = De(this._window);
    e !== null && e.removeAllRanges();
  }
  isEditable() {
    return this._editable;
  }
  setEditable(t) {
    this._editable !== t && (this._editable = t, ar("editable", this, !0, t));
  }
  toJSON() {
    return { editorState: this._editorState.toJSON() };
  }
}
T(cn, "version");
cn.version = "0.41.0+prod.esm";
let Wo = null;
function Es(n) {
  Wo = n;
}
let Qf = 1;
function Qu(n, t) {
  const e = Ts(n, t);
  return e === void 0 && O(30, t), e;
}
function Ts(n, t) {
  return n._nodes.get(t);
}
const eg = typeof queueMicrotask == "function" ? queueMicrotask : (n) => {
  Promise.resolve().then(n);
};
function ec(n) {
  return X($e(n));
}
function Ns(n) {
  const t = document.activeElement;
  if (!ie(t)) return !1;
  const e = t.nodeName;
  return X($e(n)) && (e === "INPUT" || e === "TEXTAREA" || t.contentEditable === "true" && Wi(t) == null);
}
function Nr(n, t, e) {
  const r = n.getRootElement();
  try {
    return r !== null && r.contains(t) && r.contains(e) && t !== null && !Ns(t) && As(t) === n;
  } catch {
    return !1;
  }
}
function ks(n) {
  return n instanceof cn;
}
function As(n) {
  let t = n;
  for (; t != null; ) {
    const e = Wi(t);
    if (ks(e)) return e;
    t = kr(t);
  }
  return null;
}
function Wi(n) {
  return n ? n.__lexicalEditor : null;
}
function rn(n) {
  return Ii(n) || n.isToken();
}
function wt(n) {
  return rn(n) || n.isSegmented();
}
function $t(n) {
  return it(n) && n.nodeType === 3;
}
function tc(n) {
  return it(n) && n.nodeType === 9;
}
function Kn(n) {
  let t = n;
  for (; t != null; ) {
    if ($t(t)) return t;
    t = t.firstChild;
  }
  return null;
}
function mi(n, t, e) {
  const r = Ut[t];
  if (e !== null && (n & r) === (e & r)) return n;
  let i = n ^ r;
  return t === "subscript" ? i &= -65 : t === "superscript" ? i &= -33 : t === "lowercase" ? (i &= -513, i &= -1025) : t === "uppercase" ? (i &= -257, i &= -1025) : t === "capitalize" && (i &= -257, i &= -513), i;
}
function nc(n) {
  return P(n) || ht(n) || X(n);
}
function rc(n, t) {
  const e = (function() {
    const s = Wo;
    return Wo = null, s;
  })();
  if ((t = t || e && e.__key) != null) return void (n.__key = t);
  Fe(), Hu();
  const r = ue(), i = qt(), o = "" + Qf++;
  i._nodeMap.set(o, n), N(n) ? r._dirtyElements.set(o, !0) : r._dirtyLeaves.add(o), r._cloneNotNeeded.add(o), r._dirtyType = 1, n.__key = o;
}
function on(n) {
  const t = n.getParent();
  if (t !== null) {
    const e = n.getWritable(), r = t.getWritable(), i = n.getPreviousSibling(), o = n.getNextSibling(), s = o !== null ? o.__key : null, l = i !== null ? i.__key : null, a = i !== null ? i.getWritable() : null, u = o !== null ? o.getWritable() : null;
    i === null && (r.__first = s), o === null && (r.__last = l), a !== null && (a.__next = s), u !== null && (u.__prev = l), e.__prev = null, e.__next = null, e.__parent = null, r.__size--;
  }
}
function _i(n) {
  Hu(), gi(n) && O(323, n.__key, n.__type);
  const t = n.getLatest(), e = t.__parent, r = qt(), i = ue(), o = r._nodeMap, s = i._dirtyElements;
  e !== null && (function(a, u, c) {
    let d = a;
    for (; d !== null; ) {
      if (c.has(d)) return;
      const f = u.get(d);
      if (f === void 0) break;
      c.set(d, !1), d = f.__parent;
    }
  })(e, o, s);
  const l = t.__key;
  i._dirtyType = 1, N(n) ? s.set(l, !0) : i._dirtyLeaves.add(l);
}
function Oe(n) {
  Fe();
  const t = ue(), e = t._compositionKey;
  if (n !== e) {
    if (t._compositionKey = n, e !== null) {
      const r = de(e);
      r !== null && r.getWritable();
    }
    if (n !== null) {
      const r = de(n);
      r !== null && r.getWritable();
    }
  }
}
function Dt() {
  return jn() ? null : ue()._compositionKey;
}
function de(n, t) {
  const e = (t || qt())._nodeMap.get(n);
  return e === void 0 ? null : e;
}
function ic(n, t) {
  const e = Ui(n, ue());
  return e !== void 0 ? de(e, t) : null;
}
function Ui(n, t) {
  return n[`__lexicalKey_${t._key}`];
}
function $e(n, t) {
  let e = n;
  for (; e != null; ) {
    const r = ic(e, t);
    if (r !== null) return r;
    e = kr(e);
  }
  return null;
}
function oc(n) {
  const t = n._decorators, e = Object.assign({}, t);
  return n._pendingDecorators = e, e;
}
function Ml(n) {
  return n.read(() => me().getTextContent());
}
function me() {
  return sc(qt());
}
function sc(n) {
  return n._nodeMap.get("root");
}
function he(n) {
  Fe();
  const t = qt();
  n !== null && (n.dirty = !0, n.setCachedNodes(null)), t._selection = n;
}
function Fn(n) {
  const t = ue(), e = (function(r, i) {
    let o = r;
    for (; o != null; ) {
      const s = Ui(o, i);
      if (s !== void 0) return s;
      o = kr(o);
    }
    return null;
  })(n, t);
  return e === null ? n === t.getRootElement() ? de("root") : null : de(e);
}
function lc(n) {
  return /[\uD800-\uDBFF][\uDC00-\uDFFF]/g.test(n);
}
function Fs(n) {
  const t = [];
  let e = n;
  for (; e !== null; ) t.push(e), e = e._parentEditor;
  return t;
}
function ac() {
  return Math.random().toString(36).replace(/[^a-z]+/g, "").substring(0, 5);
}
function uc(n) {
  return $t(n) ? n.nodeValue : null;
}
function Os(n, t, e) {
  const r = De(Ge(t));
  if (r === null) return;
  const i = r.anchorNode;
  let { anchorOffset: o, focusOffset: s } = r;
  if (i !== null) {
    let l = uc(i);
    const a = $e(i);
    if (l !== null && P(a)) {
      if ((l === gr || l === fs) && e) {
        const u = e.length;
        l = e, o = u, s = u;
      }
      l !== null && Rs(a, l, o, s, n);
    }
  }
}
function Rs(n, t, e, r, i) {
  let o = n;
  if (o.isAttached() && (i || !o.isDirty())) {
    const s = o.isComposing();
    let l = t;
    if ((s || i) && (t.endsWith(gr) && (l = t.slice(0, -gr.length)), i)) {
      const u = fs;
      let c;
      for (; (c = l.indexOf(u)) !== -1; ) l = l.slice(0, c) + l.slice(c + u.length), e !== null && e > c && (e = Math.max(c, e - u.length)), r !== null && r > c && (r = Math.max(c, r - u.length));
    }
    const a = o.getTextContent();
    if (i || l !== a) {
      if (l === "") {
        if (Oe(null), Ei || Er || Ti) o.remove();
        else {
          const _ = ue();
          setTimeout(() => {
            _.update(() => {
              o.isAttached() && o.remove();
            });
          }, 20);
        }
        return;
      }
      const u = o.getParent(), c = yt(), d = o.getTextContentSize(), f = Dt(), h = o.getKey();
      if (o.isToken() || f !== null && h === f && !s || A(c) && (u !== null && !u.canInsertTextBefore() && c.anchor.offset === 0 || c.anchor.key === n.__key && c.anchor.offset === 0 && !o.canInsertTextBefore() && !s || c.focus.key === n.__key && c.focus.offset === d && !o.canInsertTextAfter() && !s)) return void o.markDirty();
      const g = $();
      if (!A(g) || e === null || r === null) return void Dl(o, l, g);
      if (g.setTextNodeRange(o, e, o, r), o.isSegmented()) {
        const _ = _e(o.getTextContent());
        o.replace(_), o = _;
      }
      Dl(o, l, g);
    }
  }
}
function Dl(n, t, e) {
  if (n.setTextContent(t), A(e)) {
    const r = n.getKey();
    for (const i of ["anchor", "focus"]) {
      const o = e[i];
      o.type === "text" && o.key === r && (o.offset = _t(n, o.offset, "clamp"));
    }
  }
}
function Dr(n, t, e) {
  const r = t[e] || !1;
  return r === "any" || r === n[e];
}
function tg(n, t) {
  return Dr(n, t, "altKey") && Dr(n, t, "ctrlKey") && Dr(n, t, "shiftKey") && Dr(n, t, "metaKey");
}
function re(n, t, e) {
  if (!tg(n, e)) return !1;
  if (n.key.toLowerCase() === t.toLowerCase()) return !0;
  if (t.length > 1 || n.key.length === 1 && n.key.charCodeAt(0) <= 127) return !1;
  const r = "Key" + t.toUpperCase();
  return n.code === r;
}
const vt = { ctrlKey: !rt, metaKey: rt }, Il = { altKey: rt, ctrlKey: !rt };
function Kl(n) {
  return n.key === "Backspace";
}
function zl(n) {
  return re(n, "a", vt);
}
function ng(n) {
  const t = me();
  if (A(n)) {
    const e = n.anchor, r = n.focus, i = e.getNode().getTopLevelElementOrThrow().getParentOrThrow();
    return e.set(i.getKey(), 0, "element"), r.set(i.getKey(), i.getChildrenSize(), "element"), jt(n), n;
  }
  {
    const e = t.select(0, t.getChildrenSize());
    return he(jt(e)), e;
  }
}
function Pn(n, t) {
  n.__lexicalClassNameCache === void 0 && (n.__lexicalClassNameCache = {});
  const e = n.__lexicalClassNameCache, r = e[t];
  if (r !== void 0) return r;
  const i = n[t];
  if (typeof i == "string") {
    const o = Yt(i);
    return e[t] = o, o;
  }
  return i;
}
function $s(n, t, e, r, i) {
  if (e.size === 0) return;
  const o = r.__type, s = r.__key, l = t.get(o);
  l === void 0 && O(33, o);
  const a = l.klass;
  let u = n.get(a);
  u === void 0 && (u = /* @__PURE__ */ new Map(), n.set(a, u));
  const c = u.get(s), d = c === "destroyed" && i === "created";
  (c === void 0 || d) && u.set(s, d ? "updated" : i);
}
function Bl(n, t, e) {
  const r = n.getParent();
  let i = e, o = n;
  return r !== null && (t && e === 0 ? (i = o.getIndexWithinParent(), o = r) : t || e !== o.getChildrenSize() || (i = o.getIndexWithinParent() + 1, o = r)), o.getChildAtIndex(t ? i - 1 : i);
}
function Uo(n, t) {
  const e = n.offset;
  if (n.type === "element")
    return Bl(n.getNode(), t, e);
  {
    const r = n.getNode();
    if (t && e === 0 || !t && e === r.getTextContentSize()) {
      const i = t ? r.getPreviousSibling() : r.getNextSibling();
      return i === null ? Bl(r.getParentOrThrow(), t, r.getIndexWithinParent() + (t ? 0 : 1)) : i;
    }
  }
  return null;
}
function cc(n) {
  const t = Ge(n).event, e = t && t.inputType;
  return e === "insertFromPaste" || e === "insertFromPasteAsQuotation";
}
function D(n, t, e) {
  return (function(r, i, o) {
    const s = Fs(r);
    for (let l = 4; l >= 0; l--) for (let a = 0; a < s.length; a++) {
      const u = s[a], c = u._commands.get(i);
      if (c !== void 0) {
        const d = c[l];
        if (d !== void 0) {
          const f = Array.from(d), h = f.length;
          let g = !1;
          if (pt(u, () => {
            for (let _ = 0; _ < h; _++) if (f[_](o, r)) return void (g = !0);
          }), g) return g;
        }
      }
    }
    return !1;
  })(n, t, e);
}
function zn(n, t) {
  const e = n._keyToDOMMap.get(t);
  return e === void 0 && O(75, t), e;
}
function kr(n) {
  const t = n.assignedSlot || n.parentElement;
  return Jo(t) ? t.host : t;
}
function dc(n) {
  return tc(n) ? n : ie(n) ? n.ownerDocument : null;
}
function _r(n) {
  Fe(), ue()._updateTags.add(n);
}
function rg(n) {
  Fe(), ue()._deferred.push(n);
}
function jo(n, t) {
  let e = n.getParent();
  for (; e !== null; ) {
    if (e.is(t)) return !0;
    e = e.getParent();
  }
  return !1;
}
function Ps(n) {
  const t = dc(n);
  return t ? t.defaultView : null;
}
function Ge(n) {
  const t = n._window;
  return t === null && O(78), t;
}
function ig(n) {
  return N(n) && n.isInline() || X(n) && n.isInline();
}
function og(n) {
  let t = n.getParentOrThrow();
  for (; t !== null; ) {
    if (ze(t)) return t;
    t = t.getParentOrThrow();
  }
  return t;
}
function ze(n) {
  return ve(n) || N(n) && n.isShadowRoot();
}
function fc(n) {
  const t = n.constructor.clone(n);
  return rc(t, null), t.afterCloneFrom(n), t;
}
function je(n) {
  const t = ue(), e = n.getType(), r = Ts(t, e);
  r === void 0 && O(200, n.constructor.name, e);
  const { replace: i, replaceWithKlass: o } = r;
  if (i !== null) {
    const s = i(n), l = s.constructor;
    return o !== null ? s instanceof o || O(201, o.name, o.getType(), l.name, l.getType(), n.constructor.name, e) : s instanceof n.constructor && l !== n.constructor || O(202, l.name, l.getType(), n.constructor.name, e), s.__key === n.__key && O(203, n.constructor.name, e, l.name, l.getType()), s;
  }
  return n;
}
function oo(n, t) {
  !ve(n.getParent()) || N(t) || X(t) || O(99);
}
function sg(n) {
  const t = de(n);
  return t === null && O(63, n), t;
}
function so(n) {
  return (X(n) || N(n) && !n.canBeEmpty()) && !n.isInline();
}
function Ho(n, t, e) {
  e.style.removeProperty("caret-color"), t._blockCursorElement = null;
  const r = n.parentElement;
  r !== null && r.removeChild(n);
}
function De(n) {
  return ut ? (n || window).getSelection() : null;
}
function lg(n) {
  const t = Ps(n);
  return t ? t.getSelection() : null;
}
function gc(n) {
  return ie(n) && n.tagName === "A";
}
function ie(n) {
  return it(n) && n.nodeType === 1;
}
function it(n) {
  return typeof n == "object" && n !== null && "nodeType" in n && typeof n.nodeType == "number";
}
function Jo(n) {
  return it(n) && n.nodeType === 11;
}
function Yo(n) {
  const t = new RegExp(/^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|mark|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var|#text)$/, "i");
  return n.nodeName.match(t) !== null;
}
function yi(n) {
  const t = new RegExp(/^(address|article|aside|blockquote|canvas|dd|div|dl|dt|fieldset|figcaption|figure|footer|form|h1|h2|h3|h4|h5|h6|header|hr|li|main|nav|noscript|ol|p|pre|section|table|td|tfoot|ul|video)$/, "i");
  return n.nodeName.match(t) !== null;
}
function Lt(n) {
  if (X(n) && !n.isInline()) return !0;
  if (!N(n) || ze(n)) return !1;
  const t = n.getFirstChild(), e = t === null || ht(t) || P(t) || t.isInline();
  return !n.isInline() && n.canBeEmpty() !== !1 && e;
}
function yn() {
  return ue();
}
const Wl = /* @__PURE__ */ new WeakMap(), ag = /* @__PURE__ */ new Map();
function Ul(n) {
  if (!n._readOnly && n.isEmpty()) return ag;
  n._readOnly || O(192);
  let t = Wl.get(n);
  return t || (t = (function(e) {
    const r = /* @__PURE__ */ new Map();
    for (const [i, o] of e._nodeMap) {
      const s = o.__type;
      let l = r.get(s);
      l || (l = /* @__PURE__ */ new Map(), r.set(s, l)), l.set(i, o);
    }
    return r;
  })(n), Wl.set(n, t)), t;
}
function hc(n) {
  const t = n.constructor.clone(n);
  return t.afterCloneFrom(n), t;
}
function ug(n) {
  return (t = hc(n))[Pu] = !0, t;
  var t;
}
function Ls(n, t) {
  const e = parseInt(n.style.paddingInlineStart, 10) || 0, r = Math.round(e / 40);
  t.setIndent(r);
}
function cg(n) {
  n.__lexicalUnmanaged = !0;
}
function dg(n) {
  return n.__lexicalUnmanaged === !0;
}
function er(n, t) {
  return (function(e, r) {
    return Object.prototype.hasOwnProperty.call(e, r);
  })(n, t) && n[t] !== st[t];
}
function ji(n) {
  const t = el in n.prototype ? n.prototype[el]() : void 0, e = (function(s) {
    if (!(s === st || s.prototype instanceof st)) {
      let l = "<unknown>", a = "<unknown>";
      try {
        l = s.getType();
      } catch {
      }
      try {
        cn.version && (a = JSON.parse(cn.version));
      } catch {
      }
      O(290, s.name, l, a);
    }
    return s === qu || s === Me || s === st;
  })(n), r = !e && er(n, "getType") ? n.getType() : void 0;
  let i, o = r;
  if (t) if (r) i = t[r];
  else for (const [s, l] of Object.entries(t)) o = s, i = l;
  if (!e && o && (er(n, "getType") || (n.getType = () => o), er(n, "clone") || (n.clone = (s) => (Es(s), new n())), er(n, "importJSON") || (n.importJSON = i && i.$importJSON || ((s) => new n().updateFromJSON(s))), !er(n, "importDOM") && i)) {
    const { importDOM: s } = i;
    s && (n.importDOM = () => s);
  }
  return { ownNodeConfig: i, ownNodeType: o };
}
function fg(n) {
  const t = yn();
  return Fe(), new (t.resolveRegisteredNodeAfterReplacements(t.getRegisteredNode(n))).klass();
}
const H = (n, t) => {
  let e = n;
  for (; e != null && !ve(e); ) {
    if (t(e)) return e;
    e = e.getParent();
  }
  return null;
}, gg = { next: "previous", previous: "next" };
class Ms {
  constructor(t) {
    T(this, "origin");
    this.origin = t;
  }
  [Symbol.iterator]() {
    return Hi({ hasNext: Ht, initial: this.getAdjacentCaret(), map: (t) => t, step: (t) => t.getAdjacentCaret() });
  }
  getAdjacentCaret() {
    return pe(this.getNodeAtCaret(), this.direction);
  }
  getSiblingCaret() {
    return pe(this.origin, this.direction);
  }
  remove() {
    const t = this.getNodeAtCaret();
    return t && t.remove(), this;
  }
  replaceOrInsert(t, e) {
    const r = this.getNodeAtCaret();
    return t.is(this.origin) || t.is(r) || (r === null ? this.insert(t) : r.replace(t, e)), this;
  }
  splice(t, e, r = "next") {
    const i = r === this.direction ? e : Array.from(e).reverse();
    let o = this;
    const s = this.getParentAtCaret(), l = /* @__PURE__ */ new Map();
    for (let a = o.getAdjacentCaret(); a !== null && l.size < t; a = a.getAdjacentCaret()) {
      const u = a.origin.getWritable();
      l.set(u.getKey(), u);
    }
    for (const a of i) {
      if (l.size > 0) {
        const u = o.getNodeAtCaret();
        if (u) {
          if (l.delete(u.getKey()), l.delete(a.getKey()), !(u.is(a) || o.origin.is(a))) {
            const c = a.getParent();
            c && c.is(s) && a.remove(), u.replace(a);
          }
        } else u === null && O(263, Array.from(l).join(" "));
      } else o.insert(a);
      o = pe(a, this.direction);
    }
    for (const a of l.values()) a.remove();
    return this;
  }
}
class yr extends Ms {
  constructor() {
    super(...arguments);
    T(this, "type", "child");
  }
  getLatest() {
    const e = this.origin.getLatest();
    return e === this.origin ? this : Pe(e, this.direction);
  }
  getParentCaret(e = "root") {
    return pe(Ds(this.getParentAtCaret(), e), this.direction);
  }
  getFlipped() {
    const e = bn(this.direction);
    return pe(this.getNodeAtCaret(), e) || Pe(this.origin, e);
  }
  getParentAtCaret() {
    return this.origin;
  }
  getChildCaret() {
    return this;
  }
  isSameNodeCaret(e) {
    return e instanceof yr && this.direction === e.direction && this.origin.is(e.origin);
  }
  isSamePointCaret(e) {
    return this.isSameNodeCaret(e);
  }
}
const hg = { root: ve, shadowRoot: ze };
function bn(n) {
  return gg[n];
}
function Ds(n, t = "root") {
  return hg[t](n) ? null : n;
}
class dn extends Ms {
  constructor() {
    super(...arguments);
    T(this, "type", "sibling");
  }
  getLatest() {
    const e = this.origin.getLatest();
    return e === this.origin ? this : pe(e, this.direction);
  }
  getSiblingCaret() {
    return this;
  }
  getParentAtCaret() {
    return this.origin.getParent();
  }
  getChildCaret() {
    return N(this.origin) ? Pe(this.origin, this.direction) : null;
  }
  getParentCaret(e = "root") {
    return pe(Ds(this.getParentAtCaret(), e), this.direction);
  }
  getFlipped() {
    const e = bn(this.direction);
    return pe(this.getNodeAtCaret(), e) || Pe(this.origin.getParentOrThrow(), e);
  }
  isSamePointCaret(e) {
    return e instanceof dn && this.direction === e.direction && this.origin.is(e.origin);
  }
  isSameNodeCaret(e) {
    return (e instanceof dn || e instanceof fn) && this.direction === e.direction && this.origin.is(e.origin);
  }
}
class fn extends Ms {
  constructor(e, r) {
    super(e);
    T(this, "type", "text");
    T(this, "offset");
    this.offset = r;
  }
  getLatest() {
    const e = this.origin.getLatest();
    return e === this.origin ? this : gn(e, this.direction, this.offset);
  }
  getParentAtCaret() {
    return this.origin.getParent();
  }
  getChildCaret() {
    return null;
  }
  getParentCaret(e = "root") {
    return pe(Ds(this.getParentAtCaret(), e), this.direction);
  }
  getFlipped() {
    return gn(this.origin, bn(this.direction), this.offset);
  }
  isSamePointCaret(e) {
    return e instanceof fn && this.direction === e.direction && this.origin.is(e.origin) && this.offset === e.offset;
  }
  isSameNodeCaret(e) {
    return (e instanceof dn || e instanceof fn) && this.direction === e.direction && this.origin.is(e.origin);
  }
  getSiblingCaret() {
    return pe(this.origin, this.direction);
  }
}
function mt(n) {
  return n instanceof fn;
}
function Ht(n) {
  return n instanceof dn;
}
function Be(n) {
  return n instanceof yr;
}
const pg = { next: class extends fn {
  constructor() {
    super(...arguments);
    T(this, "direction", "next");
  }
  getNodeAtCaret() {
    return this.origin.getNextSibling();
  }
  insert(t) {
    return this.origin.insertAfter(t), this;
  }
}, previous: class extends fn {
  constructor() {
    super(...arguments);
    T(this, "direction", "previous");
  }
  getNodeAtCaret() {
    return this.origin.getPreviousSibling();
  }
  insert(t) {
    return this.origin.insertBefore(t), this;
  }
} }, mg = { next: class extends dn {
  constructor() {
    super(...arguments);
    T(this, "direction", "next");
  }
  getNodeAtCaret() {
    return this.origin.getNextSibling();
  }
  insert(t) {
    return this.origin.insertAfter(t), this;
  }
}, previous: class extends dn {
  constructor() {
    super(...arguments);
    T(this, "direction", "previous");
  }
  getNodeAtCaret() {
    return this.origin.getPreviousSibling();
  }
  insert(t) {
    return this.origin.insertBefore(t), this;
  }
} }, _g = { next: class extends yr {
  constructor() {
    super(...arguments);
    T(this, "direction", "next");
  }
  getNodeAtCaret() {
    return this.origin.getFirstChild();
  }
  insert(t) {
    return this.origin.splice(0, 0, [t]), this;
  }
}, previous: class extends yr {
  constructor() {
    super(...arguments);
    T(this, "direction", "previous");
  }
  getNodeAtCaret() {
    return this.origin.getLastChild();
  }
  insert(t) {
    return this.origin.splice(this.origin.getChildrenSize(), 0, [t]), this;
  }
} };
function pe(n, t) {
  return n ? new mg[t](n) : null;
}
function gn(n, t, e) {
  return n ? new pg[t](n, _t(n, e)) : null;
}
function _t(n, t, e = "error") {
  const r = n.getTextContentSize();
  let i = t === "next" ? r : t === "previous" ? 0 : t;
  return (i < 0 || i > r) && (e !== "clamp" && ru(284, String(t), String(r), n.getKey()), i = i < 0 ? 0 : r), i;
}
function jl(n, t) {
  return new bg(n, t);
}
function Pe(n, t) {
  return N(n) ? new _g[t](n) : null;
}
function yg(n) {
  return n && n.getChildCaret() || n;
}
function hn(n) {
  return n && yg(n.getAdjacentCaret());
}
class Is {
  constructor(t, e, r) {
    T(this, "type", "node-caret-range");
    T(this, "direction");
    T(this, "anchor");
    T(this, "focus");
    this.anchor = t, this.focus = e, this.direction = r;
  }
  getLatest() {
    const t = this.anchor.getLatest(), e = this.focus.getLatest();
    return t === this.anchor && e === this.focus ? this : new Is(t, e, this.direction);
  }
  isCollapsed() {
    return this.anchor.isSamePointCaret(this.focus);
  }
  getTextSlices() {
    const t = (i) => {
      const o = this[i].getLatest();
      return mt(o) ? (function(s, l) {
        const { direction: a, origin: u } = s, c = _t(u, l === "focus" ? bn(a) : a);
        return jl(s, c - s.offset);
      })(o, i) : null;
    }, e = t("anchor"), r = t("focus");
    if (e && r) {
      const { caret: i } = e, { caret: o } = r;
      if (i.isSameNodeCaret(o)) return [jl(i, o.offset - i.offset), null];
    }
    return [e, r];
  }
  iterNodeCarets(t = "root") {
    const e = mt(this.anchor) ? this.anchor.getSiblingCaret() : this.anchor.getLatest(), r = this.focus.getLatest(), i = mt(r), o = (s) => s.isSameNodeCaret(r) ? null : hn(s) || s.getParentCaret(t);
    return Hi({ hasNext: (s) => s !== null && !(i && r.isSameNodeCaret(s)), initial: e.isSameNodeCaret(r) ? null : o(e), map: (s) => s, step: o });
  }
  [Symbol.iterator]() {
    return this.iterNodeCarets("root");
  }
}
class bg {
  constructor(t, e) {
    T(this, "type", "slice");
    T(this, "caret");
    T(this, "distance");
    this.caret = t, this.distance = e;
  }
  getSliceIndices() {
    const { distance: t, caret: { offset: e } } = this, r = e + t;
    return r < e ? [r, e] : [e, r];
  }
  getTextContent() {
    const [t, e] = this.getSliceIndices();
    return this.caret.origin.getTextContent().slice(t, e);
  }
  getTextContentSize() {
    return Math.abs(this.distance);
  }
  removeTextSlice() {
    const { caret: { origin: t, direction: e } } = this, [r, i] = this.getSliceIndices(), o = t.getTextContent();
    return gn(t.setTextContent(o.slice(0, r) + o.slice(i)), e, r);
  }
}
function br(n) {
  return Jt(n, pe(me(), n.direction));
}
function pc(n) {
  return Jt(n, n);
}
function Jt(n, t) {
  return n.direction !== t.direction && O(265), new Is(n, t, n.direction);
}
function Hi(n) {
  const { initial: t, hasNext: e, step: r, map: i } = n;
  let o = t;
  return { [Symbol.iterator]() {
    return this;
  }, next() {
    if (!e(o)) return { done: !0, value: void 0 };
    const s = { done: !1, value: i(o) };
    return o = r(o), s;
  } };
}
function mc(n, t) {
  const e = Qr(n.origin, t.origin);
  switch (e === null && O(275, n.origin.getKey(), t.origin.getKey()), e.type) {
    case "same": {
      const r = n.type === "text", i = t.type === "text";
      return r && i ? (function(o, s) {
        return Math.sign(o - s);
      })(n.offset, t.offset) : n.type === t.type ? 0 : r ? -1 : i ? 1 : n.type === "child" ? -1 : 1;
    }
    case "ancestor":
      return n.type === "child" ? -1 : 1;
    case "descendant":
      return t.type === "child" ? 1 : -1;
    case "branch":
      return _c(e);
  }
}
function _c(n) {
  const { a: t, b: e } = n, r = t.__key, i = e.__key;
  let o = t, s = e;
  for (; o && s; o = o.getNextSibling(), s = s.getNextSibling()) {
    if (o.__key === i) return -1;
    if (s.__key === r) return 1;
  }
  return o === null ? 1 : -1;
}
function Ir(n, t) {
  return t.is(n);
}
function Hl(n) {
  return N(n) ? [n.getLatest(), null] : [n.getParent(), n.getLatest()];
}
function Qr(n, t) {
  if (n.is(t)) return { commonAncestor: n, type: "same" };
  const e = /* @__PURE__ */ new Map();
  for (let [r, i] = Hl(n); r; i = r, r = r.getParent()) e.set(r, i);
  for (let [r, i] = Hl(t); r; i = r, r = r.getParent()) {
    const o = e.get(r);
    if (o !== void 0) return o === null ? (Ir(n, r) || O(276), { commonAncestor: r, type: "ancestor" }) : i === null ? (Ir(t, r) || O(277), { commonAncestor: r, type: "descendant" }) : ((N(o) || Ir(n, o)) && (N(i) || Ir(t, i)) && r.is(o.getParent()) && r.is(i.getParent()) || O(278), { a: o, b: i, commonAncestor: r, type: "branch" });
  }
  return null;
}
function et(n, t) {
  const { type: e, key: r, offset: i } = n, o = sg(n.key);
  return e === "text" ? (P(o) || O(266, o.getType(), r), gn(o, t, i)) : (N(o) || O(267, o.getType(), r), xg(o, n.offset, t));
}
function Xe(n, t) {
  const { origin: e, direction: r } = t, i = r === "next";
  mt(t) ? n.set(e.getKey(), t.offset, "text") : Ht(t) ? P(e) ? n.set(e.getKey(), _t(e, r), "text") : n.set(e.getParentOrThrow().getKey(), e.getIndexWithinParent() + (i ? 1 : 0), "element") : (Be(t) && N(e) || O(268), n.set(e.getKey(), i ? 0 : e.getChildrenSize(), "element"));
}
function yc(n) {
  const t = $(), e = A(t) ? t : xs();
  return ei(e, n), he(e), e;
}
function ei(n, t) {
  Xe(n.anchor, t.anchor), Xe(n.focus, t.focus);
}
function Jl(n) {
  const { anchor: t, focus: e } = n, r = et(t, "next"), i = et(e, "next"), o = mc(r, i) <= 0 ? "next" : "previous";
  return Jt(Ot(r, o), Ot(i, o));
}
function qn(n) {
  const { direction: t, origin: e } = n, r = pe(e, bn(t)).getNodeAtCaret();
  return r ? pe(r, t) : Pe(e.getParentOrThrow(), t);
}
function Yl(n, t = "root") {
  const e = [n];
  for (let r = Be(n) ? n.getParentCaret(t) : n.getSiblingCaret(); r !== null; r = r.getParentCaret(t)) e.push(qn(r));
  return e;
}
function lo(n) {
  return !!n && n.origin.isAttached();
}
function Sg(n, t = "removeEmptySlices") {
  if (n.isCollapsed()) return n;
  const e = "root", r = "next";
  let i = t;
  const o = bc(n, r), s = Yl(o.anchor, e), l = Yl(o.focus.getFlipped(), e), a = /* @__PURE__ */ new Set(), u = [];
  for (const g of o.iterNodeCarets(e)) if (Be(g)) a.add(g.origin.getKey());
  else if (Ht(g)) {
    const { origin: _ } = g;
    N(_) && !a.has(_.getKey()) || u.push(_);
  }
  for (const g of u) g.remove();
  for (const g of o.getTextSlices()) {
    if (!g) continue;
    const { origin: _ } = g.caret, p = _.getTextContentSize(), b = qn(pe(_, r)), m = _.getMode();
    if (Math.abs(g.distance) === p && i === "removeEmptySlices" || m === "token" && g.distance !== 0) b.remove();
    else if (g.distance !== 0) {
      i = "removeEmptySlices";
      let y = g.removeTextSlice();
      const S = g.caret.origin;
      if (m === "segmented") {
        const x = y.origin, v = _e(x.getTextContent()).setStyle(x.getStyle()).setFormat(x.getFormat());
        b.replaceOrInsert(v), y = gn(v, r, y.offset);
      }
      S.is(s[0].origin) && (s[0] = y), S.is(l[0].origin) && (l[0] = y.getFlipped());
    }
  }
  let c, d;
  for (const g of s) if (lo(g)) {
    c = Le(g);
    break;
  }
  for (const g of l) if (lo(g)) {
    d = Le(g);
    break;
  }
  const f = (function(g, _, p) {
    if (!g || !_) return null;
    const b = g.getParentAtCaret(), m = _.getParentAtCaret();
    if (!b || !m) return null;
    const y = b.getParents().reverse();
    y.push(b);
    const S = m.getParents().reverse();
    S.push(m);
    const x = Math.min(y.length, S.length);
    let v;
    for (v = 0; v < x && y[v] === S[v]; v++) ;
    const w = (k, R) => {
      let L;
      for (let M = v; M < k.length; M++) {
        const I = k[M];
        if (ze(I)) return;
        !L && R(I) && (L = I);
      }
      return L;
    }, E = w(y, Lt), C = E && w(S, (k) => p.has(k.getKey()) && Lt(k));
    return E && C ? [E, C] : null;
  })(c, d, a);
  if (f) {
    const [g, _] = f;
    Pe(g, "previous").splice(0, _.getChildren());
    let p = _.getParent();
    for (_.remove(!0); p && p.isEmpty(); ) {
      const b = p;
      p = p.getParent(), b.remove(!0);
    }
  }
  const h = [c, d, ...s, ...l].find(lo);
  if (h)
    return pc(Ot(Le(h), n.direction));
  O(269, JSON.stringify(s.map((g) => g.origin.__key)));
}
function Le(n) {
  const t = (function(i) {
    let o = i;
    for (; Be(o); ) {
      const s = hn(o);
      if (!Be(s)) break;
      o = s;
    }
    return o;
  })(n.getLatest()), { direction: e } = t;
  if (P(t.origin)) return mt(t) ? t : gn(t.origin, e, e);
  const r = t.getAdjacentCaret();
  return Ht(r) && P(r.origin) ? gn(r.origin, e, bn(e)) : t;
}
function Ks(n) {
  return mt(n) && n.offset !== _t(n.origin, n.direction);
}
function Ot(n, t) {
  return n.direction === t ? n : n.getFlipped();
}
function bc(n, t) {
  return n.direction === t ? n : Jt(Ot(n.focus, t), Ot(n.anchor, t));
}
function xg(n, t, e) {
  let r = Pe(n, "next");
  for (let i = 0; i < t; i++) {
    const o = r.getAdjacentCaret();
    if (o === null) break;
    r = o;
  }
  return Ot(r, e);
}
function Sc(n, t = "root") {
  let e = 0, r = n, i = hn(r);
  for (; i === null; ) {
    if (e--, i = r.getParentCaret(t), !i) return null;
    r = i, i = hn(r);
  }
  return i && [i, e];
}
function vg(n) {
  const { origin: t, offset: e, direction: r } = n;
  if (e === _t(t, r)) return n.getSiblingCaret();
  if (e === _t(t, bn(r))) return qn(n.getSiblingCaret());
  const [i] = t.splitText(e);
  return P(i) || O(281), Ot(pe(i, "next"), r);
}
function Cg(n, t) {
  return !0;
}
function wg(n, { $copyElementNode: t = fc, $splitTextPointCaretNext: e = vg, rootMode: r = "shadowRoot", $shouldSplit: i = Cg } = {}) {
  if (mt(n)) return e(n);
  const o = n.getParentCaret(r);
  if (o) {
    const { origin: s } = o;
    if (Be(n) && (!s.canBeEmpty() || !i(s, "first"))) return qn(o);
    const l = (function(a) {
      const u = [];
      for (let c = a.getAdjacentCaret(); c; c = c.getAdjacentCaret()) u.push(c.origin);
      return u;
    })(n);
    (l.length > 0 || s.canBeEmpty() && i(s, "last")) && o.insert(t(s).splice(0, 0, l));
  }
  return o;
}
function Eg(...n) {
  return n;
}
function Tg(n, t) {
  if (!t || n === t) return n;
  for (const e in t) if (n[e] !== t[e]) return { ...n, ...t };
  return n;
}
function Yt(...n) {
  const t = [];
  for (const e of n) if (e && typeof e == "string") for (const [r] of e.matchAll(/\S+/g)) t.push(r);
  return t;
}
function we(n, ...t) {
  const e = Yt(...t);
  e.length > 0 && n.classList.add(...e);
}
function At(n, ...t) {
  const e = Yt(...t);
  e.length > 0 && n.classList.remove(...e);
}
function Ve(...n) {
  return () => {
    for (let t = n.length - 1; t >= 0; t--) n[t]();
    n.length = 0;
  };
}
const xc = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Ng = xc ? wr : Se, Kr = { tag: $n };
function kg({ initialConfig: n, children: t }) {
  const e = Cr(() => {
    const { theme: r, namespace: i, nodes: o, onError: s, editorState: l, html: a } = n, u = zd(null, r), c = Xu({ editable: n.editable, html: a, namespace: i, nodes: o, onError: (d) => s(d, c), theme: r });
    return (function(d, f) {
      if (f !== null) {
        if (f === void 0) d.update(() => {
          const h = me();
          if (h.isEmpty()) {
            const g = V();
            h.append(g);
            const _ = xc ? document.activeElement : null;
            ($() !== null || _ !== null && _ === d.getRootElement()) && g.select();
          }
        }, Kr);
        else if (f !== null) switch (typeof f) {
          case "string": {
            const h = d.parseEditorState(f);
            d.setEditorState(h, Kr);
            break;
          }
          case "object":
            d.setEditorState(f, Kr);
            break;
          case "function":
            d.update(() => {
              me().isEmpty() && f(d);
            }, Kr);
        }
      }
    })(c, l), [c, u];
  }, []);
  return Ng(() => {
    const r = n.editable, [i] = e;
    i.setEditable(r === void 0 || r);
  }, []), j.jsx(nu.Provider, { value: e, children: t });
}
const Ag = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? wr : Se;
function Fg(n) {
  return { initialValueFn: () => n.isEditable(), subscribe: (t) => n.registerEditableListener(t) };
}
function Og() {
  return (function(n) {
    const [t] = at(), e = Cr(() => n(t), [t, n]), [r, i] = Bt(() => e.initialValueFn()), o = Rd(r);
    return Ag(() => {
      const { initialValueFn: s, subscribe: l } = e, a = s();
      return o.current !== a && (o.current = a, i(a)), l((u) => {
        o.current = u, i(u);
      });
    }, [e, n]), r;
  })(Fg);
}
const qo = /* @__PURE__ */ new Map();
function vc(n) {
  const t = {};
  if (!n) return t;
  const e = n.split(";");
  for (const r of e) if (r !== "") {
    const [i, o] = r.split(/:([^]+)/);
    i && o && (t[i.trim()] = o.trim());
  }
  return t;
}
function ql(n) {
  let t = qo.get(n);
  return t === void 0 && (t = vc(n), qo.set(n, t)), t;
}
function Cc(n) {
  const t = yn().getElementByKey(n.getKey());
  if (t === null) return null;
  const e = t.ownerDocument.defaultView;
  return e === null ? null : e.getComputedStyle(t);
}
function wc(n) {
  return Cc(ve(n) ? n : n.getParentOrThrow());
}
function Vl(n) {
  const t = wc(n);
  return t !== null && t.direction === "rtl";
}
function Ec(n, t, e = "self") {
  const r = n.getStartEndPoints();
  if (t.isSelected(n) && !wt(t) && r !== null) {
    const [i, o] = r, s = n.isBackward(), l = i.getNode(), a = o.getNode(), u = t.is(l), c = t.is(a);
    if (u || c) {
      const [d, f] = zo(n), h = l.is(a), g = t.is(s ? a : l), _ = t.is(s ? l : a);
      let p, b = 0;
      h ? (b = d > f ? f : d, p = d > f ? d : f) : g ? (b = s ? f : d, p = void 0) : _ && (b = 0, p = s ? d : f);
      const m = t.__text.slice(b, p);
      m !== t.__text && (e === "clone" && (t = ug(t)), t.__text = m);
    }
  }
  return t;
}
function Rg(n) {
  const t = n.getStyle(), e = vc(t);
  qo.set(t, e);
}
function Tc(n) {
  const t = Nc(n);
  return t !== null && t.writingMode === "vertical-rl";
}
function Nc(n) {
  const t = n.anchor.getNode();
  return N(t) ? Cc(t) : wc(t);
}
function Gl(n, t) {
  let e = Tc(n) ? !t : t;
  kc(n) && (e = !e);
  const r = et(n.focus, e ? "previous" : "next");
  if (Ks(r)) return !1;
  for (const i of br(r)) {
    if (Be(i)) return !i.origin.isInline();
    if (!N(i.origin)) {
      if (X(i.origin)) return !0;
      break;
    }
  }
  return !1;
}
function $g(n, t, e, r) {
  n.modify(t ? "extend" : "move", e, r);
}
function kc(n) {
  const t = Nc(n);
  return t !== null && t.direction === "rtl";
}
function Zl(n, t, e) {
  const r = kc(n);
  let i;
  i = Tc(n) || r ? !e : e, $g(n, t, i, "character");
}
function Ac(n, ...t) {
  const e = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
  r.append("code", n);
  for (const i of t) r.append("v", i);
  throw e.search = r.toString(), Error(`Minified Lexical error #${n}; visit ${e.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
const Ji = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Pg = Ji && "documentMode" in document ? document.documentMode : null, Lg = Ji && /^(?!.*Seamonkey)(?=.*Firefox).*/i.test(navigator.userAgent);
!(!Ji || !("InputEvent" in window) || Pg) && "getTargetRanges" in new window.InputEvent("input");
const Mg = Ji, Dg = Lg;
function Ig(n, t) {
  return Array.from(zg(n));
}
function Kg(n) {
  return n ? n.getAdjacentCaret() : null;
}
function zg(n, t) {
  return Wg("next", n);
}
function Bg(n, t) {
  const e = Sc(pe(n, t));
  return e && e[0];
}
function Wg(n, t, e) {
  const r = me(), i = t || r, o = N(i) ? Pe(i, n) : pe(i, n), s = Ug(i), l = Bg(i, n);
  let a = s;
  return Hi({ hasNext: (u) => u !== null, initial: o, map: (u) => ({ depth: a, node: u.origin }), step: (u) => {
    if (u.isSameNodeCaret(l)) return null;
    Be(u) && a++;
    const c = Sc(u);
    return !c || c[0].isSameNodeCaret(l) ? null : (a += c[1], c[0]);
  } });
}
function Ug(n) {
  let t = -1;
  for (let e = n; e !== null; e = e.getParent()) t++;
  return t;
}
function jg(n, t) {
  let e = n;
  for (; e != null; ) {
    if (e instanceof t) return e;
    e = e.getParent();
  }
  return null;
}
function Hg(n) {
  const t = H(n, (e) => N(e) && !e.isInline());
  return N(t) || Ac(4, n.__key), t;
}
function Jg(n) {
  const t = $() || yt();
  let e;
  if (A(t)) e = et(t.focus, "next");
  else {
    if (t != null) {
      const s = t.getNodes(), l = s[s.length - 1];
      l && (e = pe(l, "next"));
    }
    e = e || Pe(me(), "previous").getFlipped().insert(V());
  }
  const r = Fc(n, e), i = hn(r), o = Be(i) ? Le(i) : r;
  return yc(pc(o)), n.getLatest();
}
function Fc(n, t, e) {
  let r = Ot(t, "next");
  for (let i = r; i; i = wg(i, e)) r = i;
  return mt(r) && Ac(283), r.insert(n.isInline() ? V().append(n) : n), Ot(pe(n.getLatest(), "next"), t.direction);
}
function Nt(n, t) {
  return n !== null && Object.getPrototypeOf(n).constructor.name === t.name;
}
function Xl(n) {
  const t = $();
  if (!A(t)) return !1;
  const e = /* @__PURE__ */ new Set(), r = t.getNodes();
  for (let i = 0; i < r.length; i++) {
    const o = r[i], s = o.getKey();
    if (e.has(s)) continue;
    const l = H(o, (u) => N(u) && !u.isInline());
    if (l === null) continue;
    const a = l.getKey();
    l.canIndent() && !e.has(a) && (e.add(a), n(l));
  }
  return e.size > 0;
}
function Yg(n, t) {
  Pe(n, "next").insert(t);
}
let ao = !(Dg || !Mg) && void 0;
function qg(n, t = !1) {
  let e = 1;
  if ((function() {
    if (ao === void 0) {
      const r = document.createElement("div");
      r.style.cssText = "position: absolute; opacity: 0; width: 100px; left: -1000px;", document.body.appendChild(r);
      const i = r.getBoundingClientRect();
      r.style.setProperty("zoom", "2"), ao = r.getBoundingClientRect().width === i.width, document.body.removeChild(r);
    }
    return ao;
  })() || t) for (; n; ) e *= Number(window.getComputedStyle(n).getPropertyValue("zoom")), n = n.parentElement;
  return e;
}
function Oc(n, t) {
  return Rc(n, t, null);
}
function Rc(n, t, e) {
  let r = !1;
  for (const i of Pc(n)) t(i) ? e !== null && e(i) : (r = !0, N(i) && Rc(i, t, e || ((o) => i.insertAfter(o))), i.remove());
  return r;
}
function $c(n, t) {
  const e = [], r = Array.from(n).reverse();
  for (let i = r.pop(); i !== void 0; i = r.pop()) if (t(i)) e.push(i);
  else if (N(i)) for (const o of Pc(i)) r.push(o);
  return e;
}
function Pc(n) {
  return Vg(Pe(n, "previous"));
}
function Vg(n) {
  return Hi({ hasNext: Ht, initial: n.getAdjacentCaret(), map: (t) => t.origin.getLatest(), step: (t) => t.getAdjacentCaret() });
}
const Gg = Symbol.for("preact-signals");
function Yi() {
  if (zt > 1) return void zt--;
  let n, t = !1;
  for (; cr !== void 0; ) {
    let e = cr;
    for (cr = void 0, Vo++; e !== void 0; ) {
      const r = e.o;
      if (e.o = void 0, e.f &= -3, !(8 & e.f) && Lc(e)) try {
        e.c();
      } catch (i) {
        t || (n = i, t = !0);
      }
      e = r;
    }
  }
  if (Vo = 0, zt--, t) throw n;
}
function Zg(n) {
  if (zt > 0) return n();
  zt++;
  try {
    return n();
  } finally {
    Yi();
  }
}
let ne, cr;
function Ql(n) {
  const t = ne;
  ne = void 0;
  try {
    return n();
  } finally {
    ne = t;
  }
}
let zt = 0, Vo = 0, ti = 0;
function ea(n) {
  if (ne === void 0) return;
  let t = n.n;
  return t === void 0 || t.t !== ne ? (t = { i: 0, S: n, p: ne.s, n: void 0, t: ne, e: void 0, x: void 0, r: t }, ne.s !== void 0 && (ne.s.n = t), ne.s = t, n.n = t, 32 & ne.f && n.S(t), t) : t.i === -1 ? (t.i = 0, t.n !== void 0 && (t.n.p = t.p, t.p !== void 0 && (t.p.n = t.n), t.p = ne.s, t.n = void 0, ne.s.n = t, ne.s = t), t) : void 0;
}
function Ie(n, t) {
  this.v = n, this.i = 0, this.n = void 0, this.t = void 0, this.W = t == null ? void 0 : t.watched, this.Z = t == null ? void 0 : t.unwatched, this.name = t == null ? void 0 : t.name;
}
function bi(n, t) {
  return new Ie(n, t);
}
function Lc(n) {
  for (let t = n.s; t !== void 0; t = t.n) if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
  return !1;
}
function ta(n) {
  for (let t = n.s; t !== void 0; t = t.n) {
    const e = t.S.n;
    if (e !== void 0 && (t.r = e), t.S.n = t, t.i = -1, t.n === void 0) {
      n.s = t;
      break;
    }
  }
}
function Mc(n) {
  let t, e = n.s;
  for (; e !== void 0; ) {
    const r = e.p;
    e.i === -1 ? (e.S.U(e), r !== void 0 && (r.n = e.n), e.n !== void 0 && (e.n.p = r)) : t = e, e.S.n = e.r, e.r !== void 0 && (e.r = void 0), e = r;
  }
  n.s = t;
}
function xn(n, t) {
  Ie.call(this, void 0), this.x = n, this.s = void 0, this.g = ti - 1, this.f = 4, this.W = t == null ? void 0 : t.watched, this.Z = t == null ? void 0 : t.unwatched, this.name = t == null ? void 0 : t.name;
}
function Dc(n) {
  const t = n.u;
  if (n.u = void 0, typeof t == "function") {
    zt++;
    const e = ne;
    ne = void 0;
    try {
      t();
    } catch (r) {
      throw n.f &= -2, n.f |= 8, zs(n), r;
    } finally {
      ne = e, Yi();
    }
  }
}
function zs(n) {
  for (let t = n.s; t !== void 0; t = t.n) t.S.U(t);
  n.x = void 0, n.s = void 0, Dc(n);
}
function Xg(n) {
  if (ne !== this) throw new Error("Out-of-order effect");
  Mc(this), ne = n, this.f &= -2, 8 & this.f && zs(this), Yi();
}
function kn(n, t) {
  this.x = n, this.u = void 0, this.s = void 0, this.o = void 0, this.f = 32, this.name = t == null ? void 0 : t.name;
}
function Sr(n, t) {
  const e = new kn(n, t);
  try {
    e.c();
  } catch (i) {
    throw e.d(), i;
  }
  const r = e.d.bind(e);
  return r[Symbol.dispose] = r, r;
}
function Ic(n, t = {}) {
  const e = {};
  for (const r in n) {
    const i = t[r], o = bi(i === void 0 ? n[r] : i);
    e[r] = o;
  }
  return e;
}
Ie.prototype.brand = Gg, Ie.prototype.h = function() {
  return !0;
}, Ie.prototype.S = function(n) {
  const t = this.t;
  t !== n && n.e === void 0 && (n.x = t, this.t = n, t !== void 0 ? t.e = n : Ql(() => {
    var e;
    (e = this.W) == null || e.call(this);
  }));
}, Ie.prototype.U = function(n) {
  if (this.t !== void 0) {
    const t = n.e, e = n.x;
    t !== void 0 && (t.x = e, n.e = void 0), e !== void 0 && (e.e = t, n.x = void 0), n === this.t && (this.t = e, e === void 0 && Ql(() => {
      var r;
      (r = this.Z) == null || r.call(this);
    }));
  }
}, Ie.prototype.subscribe = function(n) {
  return Sr(() => {
    const t = this.value, e = ne;
    ne = void 0;
    try {
      n(t);
    } finally {
      ne = e;
    }
  }, { name: "sub" });
}, Ie.prototype.valueOf = function() {
  return this.value;
}, Ie.prototype.toString = function() {
  return this.value + "";
}, Ie.prototype.toJSON = function() {
  return this.value;
}, Ie.prototype.peek = function() {
  const n = ne;
  ne = void 0;
  try {
    return this.value;
  } finally {
    ne = n;
  }
}, Object.defineProperty(Ie.prototype, "value", { get() {
  const n = ea(this);
  return n !== void 0 && (n.i = this.i), this.v;
}, set(n) {
  if (n !== this.v) {
    if (Vo > 100) throw new Error("Cycle detected");
    this.v = n, this.i++, ti++, zt++;
    try {
      for (let t = this.t; t !== void 0; t = t.x) t.t.N();
    } finally {
      Yi();
    }
  }
} }), xn.prototype = new Ie(), xn.prototype.h = function() {
  if (this.f &= -3, 1 & this.f) return !1;
  if ((36 & this.f) == 32 || (this.f &= -5, this.g === ti)) return !0;
  if (this.g = ti, this.f |= 1, this.i > 0 && !Lc(this)) return this.f &= -2, !0;
  const n = ne;
  try {
    ta(this), ne = this;
    const t = this.x();
    (16 & this.f || this.v !== t || this.i === 0) && (this.v = t, this.f &= -17, this.i++);
  } catch (t) {
    this.v = t, this.f |= 16, this.i++;
  }
  return ne = n, Mc(this), this.f &= -2, !0;
}, xn.prototype.S = function(n) {
  if (this.t === void 0) {
    this.f |= 36;
    for (let t = this.s; t !== void 0; t = t.n) t.S.S(t);
  }
  Ie.prototype.S.call(this, n);
}, xn.prototype.U = function(n) {
  if (this.t !== void 0 && (Ie.prototype.U.call(this, n), this.t === void 0)) {
    this.f &= -33;
    for (let t = this.s; t !== void 0; t = t.n) t.S.U(t);
  }
}, xn.prototype.N = function() {
  if (!(2 & this.f)) {
    this.f |= 6;
    for (let n = this.t; n !== void 0; n = n.x) n.t.N();
  }
}, Object.defineProperty(xn.prototype, "value", { get() {
  if (1 & this.f) throw new Error("Cycle detected");
  const n = ea(this);
  if (this.h(), n !== void 0 && (n.i = this.i), 16 & this.f) throw this.v;
  return this.v;
} }), kn.prototype.c = function() {
  const n = this.S();
  try {
    if (8 & this.f || this.x === void 0) return;
    const t = this.x();
    typeof t == "function" && (this.u = t);
  } finally {
    n();
  }
}, kn.prototype.S = function() {
  if (1 & this.f) throw new Error("Cycle detected");
  this.f |= 1, this.f &= -9, Dc(this), ta(this), zt++;
  const n = ne;
  return ne = this, Xg.bind(this, n);
}, kn.prototype.N = function() {
  2 & this.f || (this.f |= 2, this.o = cr, cr = this);
}, kn.prototype.d = function() {
  this.f |= 8, 1 & this.f || zs(this);
}, kn.prototype.dispose = function() {
  this.d();
};
function Qg(n) {
  return (typeof n.nodes == "function" ? n.nodes() : n.nodes) || [];
}
af("format", { parse: (n) => typeof n == "number" ? n : 0 });
function ae(n, ...t) {
  const e = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
  r.append("code", n);
  for (const i of t) r.append("v", i);
  throw e.search = r.toString(), Error(`Minified Lexical error #${n}; visit ${e.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
function Kc(n, t) {
  if (n && t && !Array.isArray(t) && typeof n == "object" && typeof t == "object") {
    const e = n, r = t;
    for (const i in r) e[i] = Kc(e[i], r[i]);
    return n;
  }
  return t;
}
const Bs = 0, Go = 1, zc = 2, uo = 3, zr = 4, vn = 5, co = 6, tr = 7;
function fo(n) {
  return n.id === Bs;
}
function Bc(n) {
  return n.id === zc;
}
function eh(n) {
  return (function(t) {
    return t.id === Go;
  })(n) || ae(305, String(n.id), String(Go)), Object.assign(n, { id: zc });
}
const th = /* @__PURE__ */ new Set();
let nh = class {
  constructor(t, e) {
    T(this, "builder");
    T(this, "configs");
    T(this, "_dependency");
    T(this, "_peerNameSet");
    T(this, "extension");
    T(this, "state");
    T(this, "_signal");
    this.builder = t, this.extension = e, this.configs = /* @__PURE__ */ new Set(), this.state = { id: Bs };
  }
  mergeConfigs() {
    let t = this.extension.config || {};
    const e = this.extension.mergeConfig ? this.extension.mergeConfig.bind(this.extension) : Tg;
    for (const r of this.configs) t = e(t, r);
    return t;
  }
  init(t) {
    const e = this.state;
    Bc(e) || ae(306, String(e.id));
    const r = { getDependency: this.getInitDependency.bind(this), getDirectDependentNames: this.getDirectDependentNames.bind(this), getPeer: this.getInitPeer.bind(this), getPeerNameSet: this.getPeerNameSet.bind(this) }, i = { ...r, getDependency: this.getDependency.bind(this), getInitResult: this.getInitResult.bind(this), getPeer: this.getPeer.bind(this) }, o = (function(l, a, u) {
      return Object.assign(l, { config: a, id: uo, registerState: u });
    })(e, this.mergeConfigs(), r);
    let s;
    this.state = o, this.extension.init && (s = this.extension.init(t, o.config, r)), this.state = (function(l, a, u) {
      return Object.assign(l, { id: zr, initResult: a, registerState: u });
    })(o, s, i);
  }
  build(t) {
    const e = this.state;
    let r;
    e.id !== zr && ae(307, String(e.id), String(vn)), this.extension.build && (r = this.extension.build(t, e.config, e.registerState));
    const i = { ...e.registerState, getOutput: () => r, getSignal: this.getSignal.bind(this) };
    this.state = (function(o, s, l) {
      return Object.assign(o, { id: vn, output: s, registerState: l });
    })(e, r, i);
  }
  register(t, e) {
    this._signal = e;
    const r = this.state;
    r.id !== vn && ae(308, String(r.id), String(vn));
    const i = this.extension.register && this.extension.register(t, r.config, r.registerState);
    return this.state = (function(o) {
      return Object.assign(o, { id: co });
    })(r), () => {
      const o = this.state;
      o.id !== tr && ae(309, String(r.id), String(tr)), this.state = (function(s) {
        return Object.assign(s, { id: vn });
      })(o), i && i();
    };
  }
  afterRegistration(t) {
    const e = this.state;
    let r;
    return e.id !== co && ae(310, String(e.id), String(co)), this.extension.afterRegistration && (r = this.extension.afterRegistration(t, e.config, e.registerState)), this.state = (function(i) {
      return Object.assign(i, { id: tr });
    })(e), r;
  }
  getSignal() {
    return this._signal === void 0 && ae(311), this._signal;
  }
  getInitResult() {
    this.extension.init === void 0 && ae(312, this.extension.name);
    const t = this.state;
    return (function(e) {
      return e.id >= zr;
    })(t) || ae(313, String(t.id), String(zr)), t.initResult;
  }
  getInitPeer(t) {
    const e = this.builder.extensionNameMap.get(t);
    return e ? e.getExtensionInitDependency() : void 0;
  }
  getExtensionInitDependency() {
    const t = this.state;
    return (function(e) {
      return e.id >= uo;
    })(t) || ae(314, String(t.id), String(uo)), { config: t.config };
  }
  getPeer(t) {
    const e = this.builder.extensionNameMap.get(t);
    return e ? e.getExtensionDependency() : void 0;
  }
  getInitDependency(t) {
    const e = this.builder.getExtensionRep(t);
    return e === void 0 && ae(315, this.extension.name, t.name), e.getExtensionInitDependency();
  }
  getDependency(t) {
    const e = this.builder.getExtensionRep(t);
    return e === void 0 && ae(315, this.extension.name, t.name), e.getExtensionDependency();
  }
  getState() {
    const t = this.state;
    return (function(e) {
      return e.id >= tr;
    })(t) || ae(316, String(t.id), String(tr)), t;
  }
  getDirectDependentNames() {
    return this.builder.incomingEdges.get(this.extension.name) || th;
  }
  getPeerNameSet() {
    let t = this._peerNameSet;
    return t || (t = new Set((this.extension.peerDependencies || []).map(([e]) => e)), this._peerNameSet = t), t;
  }
  getExtensionDependency() {
    if (!this._dependency) {
      const t = this.state;
      (function(e) {
        return e.id >= vn;
      })(t) || ae(317, this.extension.name), this._dependency = { config: t.config, init: t.initResult, output: t.output };
    }
    return this._dependency;
  }
};
const na = { tag: $n };
function rh() {
  const n = me();
  n.isEmpty() && n.append(V());
}
const ih = { config: { setOptions: na, updateOptions: na }, init: ({ $initialEditorState: n = rh }) => ({ $initialEditorState: n, initialized: !1 }), afterRegistration(n, { updateOptions: t, setOptions: e }, r) {
  const i = r.getInitResult();
  if (!i.initialized) {
    i.initialized = !0;
    const { $initialEditorState: o } = i;
    if (Vf(o)) n.setEditorState(o, e);
    else if (typeof o == "function") n.update(() => {
      o(n);
    }, t);
    else if (o && (typeof o == "string" || typeof o == "object")) {
      const s = n.parseEditorState(o);
      n.setEditorState(s, e);
    }
  }
  return () => {
  };
}, name: "@lexical/extension/InitialState", nodes: [Hn, bt, Bn, Wn, Jn] }, ra = Symbol.for("@lexical/extension/LexicalBuilder");
function ia() {
}
function oh(n) {
  throw n;
}
function Br(n) {
  return Array.isArray(n) ? n : [n];
}
const go = "0.41.0+prod.esm";
let Wc = class ni {
  constructor(t) {
    T(this, "roots");
    T(this, "extensionNameMap");
    T(this, "outgoingConfigEdges");
    T(this, "incomingEdges");
    T(this, "conflicts");
    T(this, "_sortedExtensionReps");
    T(this, "PACKAGE_VERSION");
    this.outgoingConfigEdges = /* @__PURE__ */ new Map(), this.incomingEdges = /* @__PURE__ */ new Map(), this.extensionNameMap = /* @__PURE__ */ new Map(), this.conflicts = /* @__PURE__ */ new Map(), this.PACKAGE_VERSION = go, this.roots = t;
    for (const e of t) this.addExtension(e);
  }
  static fromExtensions(t) {
    const e = [Br(ih)];
    for (const r of t) e.push(Br(r));
    return new ni(e);
  }
  static maybeFromEditor(t) {
    const e = t[ra];
    return e && (e.PACKAGE_VERSION !== go && ae(292, e.PACKAGE_VERSION, go), e instanceof ni || ae(293)), e;
  }
  static fromEditor(t) {
    const e = ni.maybeFromEditor(t);
    return e === void 0 && ae(294), e;
  }
  constructEditor() {
    const { $initialEditorState: t, onError: e, ...r } = this.buildCreateEditorArgs(), i = Object.assign(Xu({ ...r, ...e ? { onError: (o) => {
      e(o, i);
    } } : {} }), { [ra]: this });
    for (const o of this.sortedExtensionReps()) o.build(i);
    return i;
  }
  buildEditor() {
    let t = ia;
    function e() {
      try {
        t();
      } finally {
        t = ia;
      }
    }
    const r = Object.assign(this.constructEditor(), { dispose: e, [Symbol.dispose]: e });
    return t = Ve(this.registerEditor(r), () => r.setRootElement(null)), r;
  }
  hasExtensionByName(t) {
    return this.extensionNameMap.has(t);
  }
  getExtensionRep(t) {
    const e = this.extensionNameMap.get(t.name);
    if (e) return e.extension !== t && ae(295, t.name), e;
  }
  addEdge(t, e, r) {
    const i = this.outgoingConfigEdges.get(t);
    i ? i.set(e, r) : this.outgoingConfigEdges.set(t, /* @__PURE__ */ new Map([[e, r]]));
    const o = this.incomingEdges.get(e);
    o ? o.add(t) : this.incomingEdges.set(e, /* @__PURE__ */ new Set([t]));
  }
  addExtension(t) {
    this._sortedExtensionReps !== void 0 && ae(296);
    const e = Br(t), [r] = e;
    typeof r.name != "string" && ae(297, typeof r.name);
    let i = this.extensionNameMap.get(r.name);
    if (i !== void 0 && i.extension !== r && ae(298, r.name), !i) {
      i = new nh(this, r), this.extensionNameMap.set(r.name, i);
      const o = this.conflicts.get(r.name);
      typeof o == "string" && ae(299, r.name, o);
      for (const s of r.conflictsWith || []) this.extensionNameMap.has(s) && ae(299, r.name, s), this.conflicts.set(s, r.name);
      for (const s of r.dependencies || []) {
        const l = Br(s);
        this.addEdge(r.name, l[0].name, l.slice(1)), this.addExtension(l);
      }
      for (const [s, l] of r.peerDependencies || []) this.addEdge(r.name, s, l ? [l] : []);
    }
  }
  sortedExtensionReps() {
    if (this._sortedExtensionReps) return this._sortedExtensionReps;
    const t = [], e = (r, i) => {
      let o = r.state;
      if (Bc(o)) return;
      const s = r.extension.name;
      var l;
      fo(o) || ae(300, s, i || "[unknown]"), fo(l = o) || ae(304, String(l.id), String(Bs)), o = Object.assign(l, { id: Go }), r.state = o;
      const a = this.outgoingConfigEdges.get(s);
      if (a) for (const u of a.keys()) {
        const c = this.extensionNameMap.get(u);
        c && e(c, s);
      }
      o = eh(o), r.state = o, t.push(r);
    };
    for (const r of this.extensionNameMap.values()) fo(r.state) && e(r);
    for (const r of t) for (const [i, o] of this.outgoingConfigEdges.get(r.extension.name) || []) if (o.length > 0) {
      const s = this.extensionNameMap.get(i);
      if (s) for (const l of o) s.configs.add(l);
    }
    for (const [r, ...i] of this.roots) if (i.length > 0) {
      const o = this.extensionNameMap.get(r.name);
      o === void 0 && ae(301, r.name);
      for (const s of i) o.configs.add(s);
    }
    return this._sortedExtensionReps = t, this._sortedExtensionReps;
  }
  registerEditor(t) {
    const e = this.sortedExtensionReps(), r = new AbortController(), i = [() => r.abort()], o = r.signal;
    for (const s of e) {
      const l = s.register(t, o);
      l && i.push(l);
    }
    for (const s of e) {
      const l = s.afterRegistration(t);
      l && i.push(l);
    }
    return Ve(...i);
  }
  buildCreateEditorArgs() {
    const t = {}, e = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), o = {}, s = {}, l = this.sortedExtensionReps();
    for (const c of l) {
      const { extension: d } = c;
      if (d.onError !== void 0 && (t.onError = d.onError), d.disableEvents !== void 0 && (t.disableEvents = d.disableEvents), d.parentEditor !== void 0 && (t.parentEditor = d.parentEditor), d.editable !== void 0 && (t.editable = d.editable), d.namespace !== void 0 && (t.namespace = d.namespace), d.$initialEditorState !== void 0 && (t.$initialEditorState = d.$initialEditorState), d.nodes) for (const f of Qg(d)) {
        if (typeof f != "function") {
          const h = r.get(f.replace);
          h && ae(302, d.name, f.replace.name, h.extension.name), r.set(f.replace, c);
        }
        e.add(f);
      }
      if (d.html) {
        if (d.html.export) for (const [f, h] of d.html.export.entries()) i.set(f, h);
        d.html.import && Object.assign(o, d.html.import);
      }
      d.theme && Kc(s, d.theme);
    }
    Object.keys(s).length > 0 && (t.theme = s), e.size && (t.nodes = [...e]);
    const a = Object.keys(o).length > 0, u = i.size > 0;
    (a || u) && (t.html = {}, a && (t.html.import = o), u && (t.html.export = i));
    for (const c of l) c.init(t);
    return t.onError || (t.onError = oh), t;
  }
};
function sh(n, t) {
  const e = Wc.fromEditor(n).extensionNameMap.get(t);
  return e ? e.getExtensionDependency() : void 0;
}
const lh = { name: "@lexical/react/ReactProvider" };
function ah() {
  return me().getTextContent();
}
function uh(n, t = !0) {
  if (n) return !1;
  let e = ah();
  return t && (e = e.trim()), e === "";
}
function ch(n) {
  if (!uh(n, !1)) return !1;
  const t = me().getChildren(), e = t.length;
  if (e > 1) return !1;
  for (let r = 0; r < e; r++) {
    const i = t[r];
    if (X(i)) return !1;
    if (N(i)) {
      if (!Yn(i) || i.__indent !== 0) return !1;
      const o = i.getChildren(), s = o.length;
      for (let l = 0; l < s; l++) {
        const a = o[r];
        if (!P(a)) return !1;
      }
    }
  }
  return !0;
}
function Uc(n) {
  return () => ch(n);
}
function dh(n) {
  const t = window.location.origin, e = (r) => {
    if (r.origin !== t) return;
    const i = n.getRootElement();
    if (document.activeElement !== i) return;
    const o = r.data;
    if (typeof o == "string") {
      let s;
      try {
        s = JSON.parse(o);
      } catch {
        return;
      }
      if (s && s.protocol === "nuanria_messaging" && s.type === "request") {
        const l = s.payload;
        if (l && l.functionId === "makeChanges") {
          const a = l.args;
          if (a) {
            const [u, c, d, f, h] = a;
            n.update(() => {
              const g = $();
              if (A(g)) {
                const _ = g.anchor;
                let p = _.getNode(), b = 0, m = 0;
                if (P(p) && u >= 0 && c >= 0 && (b = u, m = u + c, g.setTextNodeRange(p, b, p, m)), b === m && d === "" || (g.insertRawText(d), p = _.getNode()), P(p)) {
                  b = f, m = f + h;
                  const y = p.getTextContentSize();
                  b = b > y ? y : b, m = m > y ? y : m, g.setTextNodeRange(p, b, p, m);
                }
                r.stopImmediatePropagation();
              }
            });
          }
        }
      }
    }
  };
  return window.addEventListener("message", e, !0), () => {
    window.removeEventListener("message", e, !0);
  };
}
function fh(n, t) {
  const e = tc(t) ? t.body.childNodes : t.childNodes;
  let r = [];
  const i = [];
  for (const o of e) if (!Hc.has(o.nodeName)) {
    const s = Jc(o, n, i, !1);
    s !== null && (r = r.concat(s));
  }
  return (function(o) {
    for (const s of o) s.getNextSibling() instanceof ws && s.insertAfter(Ft());
    for (const s of o) {
      const l = s.getChildren();
      for (const a of l) s.insertBefore(a);
      s.remove();
    }
  })(i), r;
}
function gh(n, t) {
  if (typeof document > "u" || typeof window > "u" && global.window === void 0) throw new Error("To use $generateHtmlFromNodes in headless mode please initialize a headless browser implementation such as JSDom before calling this function.");
  const e = document.createElement("div"), r = me().getChildren();
  for (let i = 0; i < r.length; i++)
    jc(n, r[i], e, t);
  return e.innerHTML;
}
function jc(n, t, e, r = null) {
  let i = r === null || t.isSelected(r);
  const o = N(t) && t.excludeFromCopy("html");
  let s = t;
  r !== null && P(t) && (s = Ec(r, t, "clone"));
  const l = N(s) ? s.getChildren() : [], a = Ts(n, s.getType());
  let u;
  u = a && a.exportDOM !== void 0 ? a.exportDOM(n, s) : s.exportDOM(n);
  const { element: c, after: d } = u;
  if (!c) return !1;
  const f = document.createDocumentFragment();
  for (let h = 0; h < l.length; h++) {
    const g = l[h], _ = jc(n, g, f, r);
    !i && N(t) && _ && t.extractWithChild(g, r, "html") && (i = !0);
  }
  if (i && !o) {
    if ((ie(c) || Jo(c)) && c.append(f), e.append(c), d) {
      const h = d.call(s, c);
      h && (Jo(c) ? c.replaceChildren(h) : c.replaceWith(h));
    }
  } else e.append(f);
  return i;
}
const Hc = /* @__PURE__ */ new Set(["STYLE", "SCRIPT"]);
function Jc(n, t, e, r, i = /* @__PURE__ */ new Map(), o) {
  let s = [];
  if (Hc.has(n.nodeName)) return s;
  let l = null;
  const a = (function(g, _) {
    const { nodeName: p } = g, b = _._htmlConversions.get(p.toLowerCase());
    let m = null;
    if (b !== void 0) for (const y of b) {
      const S = y(g);
      S !== null && (m === null || (m.priority || 0) <= (S.priority || 0)) && (m = S);
    }
    return m !== null ? m.conversion : null;
  })(n, t), u = a ? a(n) : null;
  let c = null;
  if (u !== null) {
    c = u.after;
    const g = u.node;
    if (l = Array.isArray(g) ? g[g.length - 1] : g, l !== null) {
      for (const [, _] of i) if (l = _(l, o), !l) break;
      l && s.push(...Array.isArray(g) ? g : [l]);
    }
    u.forChild != null && i.set(n.nodeName, u.forChild);
  }
  const d = n.childNodes;
  let f = [];
  const h = (l == null || !ze(l)) && (l != null && Bo(l) || r);
  for (let g = 0; g < d.length; g++) f.push(...Jc(d[g], t, e, h, new Map(i), l));
  return c != null && (f = c(f)), yi(n) && (f = hh(n, f, h ? () => {
    const g = new ws();
    return e.push(g), g;
  } : V)), l == null ? f.length > 0 ? s = s.concat(f) : yi(n) && (function(g) {
    return g.nextSibling == null || g.previousSibling == null ? !1 : Yo(g.nextSibling) && Yo(g.previousSibling);
  })(n) && (s = s.concat(Ft())) : N(l) && l.append(...f), s;
}
function hh(n, t, e) {
  const r = n.style.textAlign, i = [];
  let o = [];
  for (let s = 0; s < t.length; s++) {
    const l = t[s];
    if (Bo(l)) r && !l.getFormat() && l.setFormat(r), i.push(l);
    else if (o.push(l), s === t.length - 1 || s < t.length - 1 && Bo(t[s + 1])) {
      const a = e();
      a.setFormat(r), a.append(...o), i.push(a), o = [];
    }
  }
  return i;
}
function Si(n, ...t) {
  const e = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
  r.append("code", n);
  for (const i of t) r.append("v", i);
  throw e.search = r.toString(), Error(`Minified Lexical error #${n}; visit ${e.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
function ph(n, t = $()) {
  return t == null && Si(166), A(t) && t.isCollapsed() || t.getNodes().length === 0 ? "" : gh(n, t);
}
function mh(n, t = $()) {
  return t == null && Si(166), A(t) && t.isCollapsed() || t.getNodes().length === 0 ? null : JSON.stringify(_h(n, t));
}
function oa(n, t, e) {
  const r = n.getData("application/x-lexical-editor");
  if (r) try {
    const l = JSON.parse(r);
    if (l.namespace === e._config.namespace && Array.isArray(l.nodes))
      return sa(e, yh(l.nodes), t);
  } catch (l) {
    console.error(l);
  }
  const i = n.getData("text/html"), o = n.getData("text/plain");
  if (i && o !== i) try {
    const l = new DOMParser().parseFromString((function(a) {
      return window.trustedTypes && window.trustedTypes.createPolicy ? window.trustedTypes.createPolicy("lexical", { createHTML: (u) => u }).createHTML(a) : a;
    })(i), "text/html");
    return sa(e, fh(e, l), t);
  } catch (l) {
    console.error(l);
  }
  const s = o || n.getData("text/uri-list");
  if (s != null) if (A(t)) {
    const l = s.split(/(\r?\n|\t)/);
    l[l.length - 1] === "" && l.pop();
    for (let a = 0; a < l.length; a++) {
      const u = $();
      if (A(u)) {
        const c = l[a];
        c === `
` || c === `\r
` ? u.insertParagraph() : c === "	" ? u.insertNodes([Un()]) : u.insertText(c);
      }
    }
  } else t.insertRawText(s);
}
function sa(n, t, e) {
  n.dispatchCommand(mu, { nodes: t, selection: e }) || (e.insertNodes(t), (function(r) {
    if (A(r) && r.isCollapsed()) {
      const i = r.anchor;
      let o = null;
      const s = et(i, "previous");
      if (s) if (mt(s)) o = s.origin;
      else {
        const l = Jt(s, Pe(me(), "next").getFlipped());
        for (const a of l) {
          if (P(a.origin)) {
            o = a.origin;
            break;
          }
          if (N(a.origin) && !a.origin.isInline()) break;
        }
      }
      if (o && P(o)) {
        const l = o.getFormat(), a = o.getStyle();
        r.format === l && r.style === a || (r.format = l, r.style = a, r.dirty = !0);
      }
    }
  })(e));
}
function Yc(n, t, e, r = []) {
  let i = t === null || e.isSelected(t);
  const o = N(e) && e.excludeFromCopy("html");
  let s = e;
  t !== null && P(s) && (s = Ec(t, s, "clone"));
  const l = N(s) ? s.getChildren() : [], a = (function(u) {
    const c = u.exportJSON(), d = u.constructor;
    if (c.type !== d.getType() && Si(58, d.name), N(u)) {
      const f = c.children;
      Array.isArray(f) || Si(59, d.name);
    }
    return c;
  })(s);
  P(s) && s.getTextContentSize() === 0 && (i = !1);
  for (let u = 0; u < l.length; u++) {
    const c = l[u], d = Yc(n, t, c, a.children);
    !i && N(e) && d && e.extractWithChild(c, t, "clone") && (i = !0);
  }
  if (i && !o) r.push(a);
  else if (Array.isArray(a.children)) for (let u = 0; u < a.children.length; u++) {
    const c = a.children[u];
    r.push(c);
  }
  return i;
}
function _h(n, t) {
  const e = [], r = me().getChildren();
  for (let i = 0; i < r.length; i++)
    Yc(n, t, r[i], e);
  return { namespace: n._config.namespace, nodes: e };
}
function yh(n) {
  const t = [];
  for (let e = 0; e < n.length; e++) {
    const r = n[e], i = qf(r);
    P(i) && Rg(i), t.push(i);
  }
  return t;
}
let Cn = null;
async function Zo(n, t, e) {
  if (Cn !== null) return !1;
  if (t !== null) return new Promise((u, c) => {
    n.update(() => {
      u(la(n, t, e));
    });
  });
  const r = n.getRootElement(), i = n._window || window, o = i.document, s = De(i);
  if (r === null || s === null) return !1;
  const l = o.createElement("span");
  l.style.cssText = "position: fixed; top: -1000px;", l.append(o.createTextNode("#")), r.append(l);
  const a = new Range();
  return a.setStart(l, 0), a.setEnd(l, 1), s.removeAllRanges(), s.addRange(a), new Promise((u, c) => {
    const d = n.registerCommand(Mi, (f) => (Nt(f, ClipboardEvent) && (d(), Cn !== null && (i.clearTimeout(Cn), Cn = null), u(la(n, f, e))), !0), Zf);
    Cn = i.setTimeout(() => {
      d(), Cn = null, u(!1);
    }, 50), o.execCommand("copy"), l.remove();
  });
}
function la(n, t, e) {
  if (e === void 0) {
    const i = De(n._window), o = $();
    if (!o || o.isCollapsed() || !i) return !1;
    const s = i.anchorNode, l = i.focusNode;
    if (s !== null && l !== null && !Nr(n, s, l)) return !1;
    e = Vc(o);
  }
  t.preventDefault();
  const r = t.clipboardData;
  return r !== null && (bh(r, e), !0);
}
const qc = [["text/html", ph], ["application/x-lexical-editor", mh]];
function Vc(n = $()) {
  const t = { "text/plain": n ? n.getTextContent() : "" };
  if (n) {
    const e = yn();
    for (const [r, i] of qc) {
      const o = i(e, n);
      o !== null && (t[r] = o);
    }
  }
  return t;
}
function bh(n, t) {
  for (const [e] of qc) t[e] === void 0 && n.setData(e, "");
  for (const e in t) {
    const r = t[e];
    r !== void 0 && n.setData(e, r);
  }
}
function aa(n, t) {
  if (document.caretRangeFromPoint !== void 0) {
    const e = document.caretRangeFromPoint(n, t);
    return e === null ? null : { node: e.startContainer, offset: e.startOffset };
  }
  if (document.caretPositionFromPoint !== "undefined") {
    const e = document.caretPositionFromPoint(n, t);
    return e === null ? null : { node: e.offsetNode, offset: e.offset };
  }
  return null;
}
const Sn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Sh = Sn && "documentMode" in document ? document.documentMode : null, xh = Sn && /Mac|iPod|iPhone|iPad/.test(navigator.platform), vh = !(!Sn || !("InputEvent" in window) || Sh) && "getTargetRanges" in new window.InputEvent("input"), Ch = Sn && /Version\/[\d.]+.*Safari/.test(navigator.userAgent), ua = Sn && /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream, wh = Sn && /^(?=.*Chrome).*/i.test(navigator.userAgent), Eh = Sn && /AppleWebKit\/[\d.]+/.test(navigator.userAgent) && xh && !wh, ca = z("DRAG_DROP_PASTE_FILE");
let Gc = class Zc extends Me {
  static getType() {
    return "quote";
  }
  static clone(t) {
    return new Zc(t.__key);
  }
  createDOM(t) {
    const e = document.createElement("blockquote");
    return we(e, t.theme.quote), e;
  }
  updateDOM(t, e) {
    return !1;
  }
  static importDOM() {
    return { blockquote: (t) => ({ conversion: Th, priority: 0 }) };
  }
  exportDOM(t) {
    const { element: e } = super.exportDOM(t);
    if (ie(e)) {
      this.isEmpty() && e.append(document.createElement("br"));
      const r = this.getFormatType();
      r && (e.style.textAlign = r);
      const i = this.getDirection();
      i && (e.dir = i);
    }
    return { element: e };
  }
  static importJSON(t) {
    return Xc().updateFromJSON(t);
  }
  insertNewAfter(t, e) {
    const r = V(), i = this.getDirection();
    return r.setDirection(i), this.insertAfter(r, e), r;
  }
  collapseAtStart() {
    const t = V();
    return this.getChildren().forEach((e) => t.append(e)), this.replace(t), !0;
  }
  canMergeWhenEmpty() {
    return !0;
  }
};
function Xc() {
  return je(new Gc());
}
let Qc = class ed extends Me {
  constructor(e, r) {
    super(r);
    T(this, "__tag");
    this.__tag = e;
  }
  static getType() {
    return "heading";
  }
  static clone(e) {
    return new ed(e.__tag, e.__key);
  }
  getTag() {
    return this.__tag;
  }
  setTag(e) {
    const r = this.getWritable();
    return this.__tag = e, r;
  }
  createDOM(e) {
    const r = this.__tag, i = document.createElement(r), o = e.theme.heading;
    if (o !== void 0) {
      const s = o[r];
      we(i, s);
    }
    return i;
  }
  updateDOM(e, r, i) {
    return e.__tag !== this.__tag;
  }
  static importDOM() {
    return { h1: (e) => ({ conversion: wn, priority: 0 }), h2: (e) => ({ conversion: wn, priority: 0 }), h3: (e) => ({ conversion: wn, priority: 0 }), h4: (e) => ({ conversion: wn, priority: 0 }), h5: (e) => ({ conversion: wn, priority: 0 }), h6: (e) => ({ conversion: wn, priority: 0 }), p: (e) => {
      const r = e.firstChild;
      return r !== null && da(r) ? { conversion: () => ({ node: null }), priority: 3 } : null;
    }, span: (e) => da(e) ? { conversion: (r) => ({ node: or("h1") }), priority: 3 } : null };
  }
  exportDOM(e) {
    const { element: r } = super.exportDOM(e);
    if (ie(r)) {
      this.isEmpty() && r.append(document.createElement("br"));
      const i = this.getFormatType();
      i && (r.style.textAlign = i);
      const o = this.getDirection();
      o && (r.dir = o);
    }
    return { element: r };
  }
  static importJSON(e) {
    return or(e.tag).updateFromJSON(e);
  }
  updateFromJSON(e) {
    return super.updateFromJSON(e).setTag(e.tag);
  }
  exportJSON() {
    return { ...super.exportJSON(), tag: this.getTag() };
  }
  insertNewAfter(e, r = !0) {
    const i = e ? e.anchor.offset : 0, o = this.getLastDescendant(), s = !o || e && e.anchor.key === o.getKey() && i === o.getTextContentSize() || !e ? V() : or(this.getTag()), l = this.getDirection();
    if (s.setDirection(l), this.insertAfter(s, r), i === 0 && !this.isEmpty() && e) {
      const a = V();
      a.select(), this.replace(a, !0);
    }
    return s;
  }
  collapseAtStart() {
    const e = this.isEmpty() ? V() : or(this.getTag());
    return this.getChildren().forEach((r) => e.append(r)), this.replace(e), !0;
  }
  extractWithChild() {
    return !0;
  }
};
function da(n) {
  return n.nodeName.toLowerCase() === "span" && n.style.fontSize === "26pt";
}
function wn(n) {
  const t = n.nodeName.toLowerCase();
  let e = null;
  return t !== "h1" && t !== "h2" && t !== "h3" && t !== "h4" && t !== "h5" && t !== "h6" || (e = or(t), n.style !== null && (Ls(n, e), e.setFormat(n.style.textAlign))), { node: e };
}
function Th(n) {
  const t = Xc();
  return n.style !== null && (t.setFormat(n.style.textAlign), Ls(n, t)), { node: t };
}
function or(n = "h1") {
  return je(new Qc(n));
}
function Wr(n) {
  let t = null;
  if (Nt(n, DragEvent) ? t = n.dataTransfer : Nt(n, ClipboardEvent) && (t = n.clipboardData), t === null) return [!1, [], !1];
  const e = t.types, r = e.includes("Files"), i = e.includes("text/html") || e.includes("text/plain");
  return [r, Array.from(t.files), i];
}
function fa(n) {
  const t = $e(n);
  return X(t);
}
function ho(n) {
  for (const t of ["lowercase", "uppercase", "capitalize"]) n.hasFormat(t) && n.toggleFormat(t);
}
function Nh(n) {
  return Ve(n.registerCommand(hs, (t) => {
    const e = $();
    return !!Ae(e) && (e.clear(), !0);
  }, J), n.registerCommand(Kt, (t) => {
    const e = $();
    return A(e) ? (e.deleteCharacter(t), !0) : !!Ae(e) && (e.deleteNodes(), !0);
  }, J), n.registerCommand(In, (t) => {
    const e = $();
    return !!A(e) && (e.deleteWord(t), !0);
  }, J), n.registerCommand(un, (t) => {
    const e = $();
    return !!A(e) && (e.deleteLine(t), !0);
  }, J), n.registerCommand(nn, (t) => {
    const e = $();
    if (typeof t == "string") e !== null && e.insertText(t);
    else {
      if (e === null) return !1;
      const r = t.dataTransfer;
      if (r != null) oa(r, e, n);
      else if (A(e)) {
        const i = t.data;
        return i && e.insertText(i), !0;
      }
    }
    return !0;
  }, J), n.registerCommand(Ro, () => {
    const t = $();
    return !!A(t) && (t.removeText(), !0);
  }, J), n.registerCommand(ft, (t) => {
    const e = $();
    return !!A(e) && (e.formatText(t), !0);
  }, J), n.registerCommand(ui, (t) => {
    const e = $();
    if (!A(e) && !Ae(e)) return !1;
    const r = e.getNodes();
    for (const i of r) {
      const o = H(i, (s) => N(s) && !s.isInline());
      o !== null && o.setFormat(t);
    }
    return !0;
  }, J), n.registerCommand(On, (t) => {
    const e = $();
    return !!A(e) && (e.insertLineBreak(t), !0);
  }, J), n.registerCommand(an, () => {
    const t = $();
    return !!A(t) && (t.insertParagraph(), !0);
  }, J), n.registerCommand(yf, () => {
    const t = Un(), e = $();
    return A(e) && (t.setFormat(e.format), t.setStyle(e.style)), Hf([t]), !0;
  }, J), n.registerCommand(bf, () => Xl((t) => {
    const e = t.getIndent();
    t.setIndent(e + 1);
  }), J), n.registerCommand(dl, () => Xl((t) => {
    const e = t.getIndent();
    e > 0 && t.setIndent(Math.max(0, e - 1));
  }), J), n.registerCommand($i, (t) => {
    const e = $();
    if (Ae(e)) {
      const r = e.getNodes();
      if (r.length > 0) return t.preventDefault(), r[0].selectPrevious(), !0;
    } else if (A(e)) {
      const r = Uo(e.focus, !0);
      if (!t.shiftKey && X(r) && !r.isIsolated() && !r.isInline()) return r.selectPrevious(), t.preventDefault(), !0;
    }
    return !1;
  }, J), n.registerCommand(Pi, (t) => {
    const e = $();
    if (Ae(e)) {
      const r = e.getNodes();
      if (r.length > 0) return t.preventDefault(), r[0].selectNext(0, 0), !0;
    } else if (A(e)) {
      if ((function(i) {
        const o = i.focus;
        return o.key === "root" && o.offset === me().getChildrenSize();
      })(e)) return t.preventDefault(), !0;
      const r = Uo(e.focus, !1);
      if (!t.shiftKey && X(r) && !r.isIsolated() && !r.isInline()) return r.selectNext(), t.preventDefault(), !0;
    }
    return !1;
  }, J), n.registerCommand(Ri, (t) => {
    const e = $();
    if (Ae(e)) {
      const r = e.getNodes();
      if (r.length > 0) return t.preventDefault(), Vl(r[0]) ? r[0].selectNext(0, 0) : r[0].selectPrevious(), !0;
    }
    if (!A(e)) return !1;
    if (Gl(e, !0)) {
      const r = t.shiftKey;
      return t.preventDefault(), Zl(e, r, !0), !0;
    }
    return !1;
  }, J), n.registerCommand(ps, (t) => {
    const e = $();
    if (Ae(e)) {
      const i = e.getNodes();
      if (i.length > 0) return t.preventDefault(), Vl(i[0]) ? i[0].selectPrevious() : i[0].selectNext(0, 0), !0;
    }
    if (!A(e)) return !1;
    const r = t.shiftKey;
    return !!Gl(e, !1) && (t.preventDefault(), Zl(e, r, !1), !0);
  }, J), n.registerCommand(_s, (t) => {
    if (fa(t.target)) return !1;
    const e = $();
    if (A(e)) {
      if ((function(r) {
        if (!r.isCollapsed()) return !1;
        const { anchor: i } = r;
        if (i.offset !== 0) return !1;
        const o = i.getNode();
        if (ve(o)) return !1;
        const s = Hg(o);
        return s.getIndent() > 0 && (s.is(o) || o.is(s.getFirstDescendant()));
      })(e)) return t.preventDefault(), n.dispatchCommand(dl, void 0);
      if (ua && navigator.language === "ko-KR") return !1;
    } else if (!Ae(e)) return !1;
    return t.preventDefault(), n.dispatchCommand(Kt, !0);
  }, J), n.registerCommand(ys, (t) => {
    if (fa(t.target)) return !1;
    const e = $();
    return !(!A(e) && !Ae(e)) && (t.preventDefault(), n.dispatchCommand(Kt, !1));
  }, J), n.registerCommand(ai, (t) => {
    const e = $();
    if (!A(e)) return !1;
    if (ho(e), t !== null) {
      if ((ua || Ch || Eh) && vh) return !1;
      if (t.preventDefault(), t.shiftKey) return n.dispatchCommand(On, !1);
    }
    return n.dispatchCommand(an, void 0);
  }, J), n.registerCommand(Li, () => {
    const t = $();
    return !!A(t) && (n.blur(), !0);
  }, J), n.registerCommand(vu, (t) => {
    const [, e] = Wr(t);
    if (e.length > 0) {
      const i = aa(t.clientX, t.clientY);
      if (i !== null) {
        const { offset: o, node: s } = i, l = $e(s);
        if (l !== null) {
          const a = xs();
          if (P(l)) a.anchor.set(l.getKey(), o, "text"), a.focus.set(l.getKey(), o, "text");
          else {
            const c = l.getParentOrThrow().getKey(), d = l.getIndexWithinParent() + 1;
            a.anchor.set(c, d, "element"), a.focus.set(c, d, "element");
          }
          const u = jt(a);
          he(u);
        }
        n.dispatchCommand(ca, e);
      }
      return t.preventDefault(), !0;
    }
    const r = $();
    return !!A(r);
  }, J), n.registerCommand(Cu, (t) => {
    const [e] = Wr(t), r = $();
    return !(e && !A(r));
  }, J), n.registerCommand(wu, (t) => {
    const [e] = Wr(t), r = $();
    if (e && !A(r)) return !1;
    const i = aa(t.clientX, t.clientY);
    if (i !== null) {
      const o = $e(i.node);
      X(o) && t.preventDefault();
    }
    return !0;
  }, J), n.registerCommand(ci, () => (ng(), !0), J), n.registerCommand(Mi, (t) => (Zo(n, Nt(t, ClipboardEvent) ? t : null), !0), J), n.registerCommand(Di, (t) => ((async function(e, r) {
    await Zo(r, Nt(e, ClipboardEvent) ? e : null), r.update(() => {
      const i = $();
      A(i) ? i.removeText() : Ae(i) && i.getNodes().forEach((o) => o.remove());
    });
  })(t, n), !0), J), n.registerCommand(Ai, (t) => {
    const [, e, r] = Wr(t);
    return e.length > 0 && !r ? (n.dispatchCommand(ca, e), !0) : it(t.target) && Ns(t.target) ? !1 : $() !== null && ((function(i, o) {
      i.preventDefault(), o.update(() => {
        const s = $(), l = Nt(i, InputEvent) || Nt(i, KeyboardEvent) ? null : i.clipboardData;
        l != null && s !== null && oa(l, s, o);
      }, { tag: Rf });
    })(t, n), !0);
  }, J), n.registerCommand(ms, (t) => {
    const e = $();
    return A(e) && ho(e), !1;
  }, J), n.registerCommand(bs, (t) => {
    const e = $();
    return A(e) && ho(e), !1;
  }, J));
}
function kh(n, ...t) {
  const e = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
  r.append("code", n);
  for (const i of t) r.append("v", i);
  throw e.search = r.toString(), Error(`Minified Lexical error #${n}; visit ${e.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
const Ws = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? wr : Se;
function Ah({ editor: n, ErrorBoundary: t }) {
  return (function(e, r) {
    const [i, o] = Bt(() => e.getDecorators());
    return Ws(() => e.registerDecoratorListener((s) => {
      Ld(() => {
        o(s);
      });
    }), [e]), Se(() => {
      o(e.getDecorators());
    }, [e]), Cr(() => {
      const s = [], l = Object.keys(i);
      for (let a = 0; a < l.length; a++) {
        const u = l[a], c = j.jsx(r, { onError: (f) => e._onError(f), children: j.jsx($d, { fallback: null, children: i[u] }) }), d = e.getElementByKey(u);
        d !== null && s.push(Md(c, d, u));
      }
      return s;
    }, [r, i, e]);
  })(n, t);
}
function Fh({ editor: n, ErrorBoundary: t }) {
  return (function(e) {
    const r = Wc.maybeFromEditor(e);
    if (r && r.hasExtensionByName(lh.name)) {
      for (const i of ["@lexical/plain-text", "@lexical/rich-text"]) r.hasExtensionByName(i) && kh(320, i);
      return !0;
    }
    return !1;
  })(n) ? null : j.jsx(Ah, { editor: n, ErrorBoundary: t });
}
function ga(n) {
  return n.getEditorState().read(Uc(n.isComposing()));
}
function Oh({ contentEditable: n, placeholder: t = null, ErrorBoundary: e }) {
  const [r] = at();
  return (function(i) {
    Ws(() => Ve(Nh(i), dh(i)), [i]);
  })(r), j.jsxs(j.Fragment, { children: [n, j.jsx(Rh, { content: t }), j.jsx(Fh, { editor: r, ErrorBoundary: e })] });
}
function Rh({ content: n }) {
  const [t] = at(), e = (function(i) {
    const [o, s] = Bt(() => ga(i));
    return Ws(() => {
      function l() {
        const a = ga(i);
        s(a);
      }
      return l(), Ve(i.registerUpdateListener(() => {
        l();
      }), i.registerEditableListener(() => {
        l();
      }));
    }, [i]), o;
  })(t), r = Og();
  return e ? typeof n == "function" ? n(r) : n : null;
}
const td = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? wr : Se;
function $h({ editor: n, ariaActiveDescendant: t, ariaAutoComplete: e, ariaControls: r, ariaDescribedBy: i, ariaErrorMessage: o, ariaExpanded: s, ariaInvalid: l, ariaLabel: a, ariaLabelledBy: u, ariaMultiline: c, ariaOwns: d, ariaRequired: f, autoCapitalize: h, className: g, id: _, role: p = "textbox", spellCheck: b = !0, style: m, tabIndex: y, "data-testid": S, ...x }, v) {
  const [w, E] = Bt(n.isEditable()), C = Yr((R) => {
    R && R.ownerDocument && R.ownerDocument.defaultView ? n.setRootElement(R) : n.setRootElement(null);
  }, [n]), k = Cr(() => /* @__PURE__ */ (function(...R) {
    return (L) => {
      for (const M of R) typeof M == "function" ? M(L) : M != null && (M.current = L);
    };
  })(v, C), [C, v]);
  return td(() => (E(n.isEditable()), n.registerEditableListener((R) => {
    E(R);
  })), [n]), j.jsx("div", { "aria-activedescendant": w ? t : void 0, "aria-autocomplete": w ? e : "none", "aria-controls": w ? r : void 0, "aria-describedby": i, ...o != null ? { "aria-errormessage": o } : {}, "aria-expanded": w && p === "combobox" ? !!s : void 0, ...l != null ? { "aria-invalid": l } : {}, "aria-label": a, "aria-labelledby": u, "aria-multiline": c, "aria-owns": w ? d : void 0, "aria-readonly": !w || void 0, "aria-required": f, autoCapitalize: h, className: g, contentEditable: w, "data-testid": S, id: _, ref: k, role: p, spellCheck: b, style: m, tabIndex: y, ...x });
}
const Ph = tu($h);
function ha(n) {
  return n.getEditorState().read(Uc(n.isComposing()));
}
const Lh = tu(Mh);
function Mh(n, t) {
  const { placeholder: e, ...r } = n, [i] = at();
  return j.jsxs(j.Fragment, { children: [j.jsx(Ph, { editor: i, ...r, ref: t }), e != null && j.jsx(Dh, { editor: i, content: e })] });
}
function Dh({ content: n, editor: t }) {
  const e = (function(s) {
    const [l, a] = Bt(() => ha(s));
    return td(() => {
      function u() {
        const c = ha(s);
        a(c);
      }
      return u(), Ve(s.registerUpdateListener(() => {
        u();
      }), s.registerEditableListener(() => {
        u();
      }));
    }, [s]), l;
  })(t), [r, i] = Bt(t.isEditable());
  if (wr(() => (i(t.isEditable()), t.registerEditableListener((s) => {
    i(s);
  })), [t]), !e) return null;
  let o = null;
  return typeof n == "function" ? o = n(r) : n !== null && (o = n), o === null ? null : j.jsx("div", { "aria-hidden": !0, children: o });
}
function Ih(n, t, e, r, i) {
  if (n === null || e.size === 0 && r.size === 0 && !i) return 0;
  const o = t._selection, s = n._selection;
  if (i) return 1;
  if (!(A(o) && A(s) && s.isCollapsed() && o.isCollapsed())) return 0;
  const l = (function(b, m, y) {
    const S = b._nodeMap, x = [];
    for (const v of m) {
      const w = S.get(v);
      w !== void 0 && x.push(w);
    }
    for (const [v, w] of y) {
      if (!w) continue;
      const E = S.get(v);
      E === void 0 || ve(E) || x.push(E);
    }
    return x;
  })(t, e, r);
  if (l.length === 0) return 0;
  if (l.length > 1) {
    const b = t._nodeMap, m = b.get(o.anchor.key), y = b.get(s.anchor.key);
    return m && y && !n._nodeMap.has(m.__key) && P(m) && m.__text.length === 1 && o.anchor.offset === 1 ? 2 : 0;
  }
  const a = l[0], u = n._nodeMap.get(a.__key);
  if (!P(u) || !P(a) || u.__mode !== a.__mode) return 0;
  const c = u.__text, d = a.__text;
  if (c === d) return 0;
  const f = o.anchor, h = s.anchor;
  if (f.key !== h.key || f.type !== "text") return 0;
  const g = f.offset, _ = h.offset, p = d.length - c.length;
  return p === 1 && _ === g - 1 ? 2 : p === -1 && _ === g + 1 ? 3 : p === -1 && _ === g ? 4 : 0;
}
function Kh(n, t) {
  let e = Date.now(), r = 0, i = Date.now(), o = 0, s = null;
  return (l, a, u, c, d, f) => {
    const h = Date.now();
    if (f.has(Mu) && (i = e, o = r, s = l), f.has(Io)) return r = 0, e = h, 2;
    f.has(Du) && s && (e = i, r = o, l = s);
    const g = Ih(l, a, c, d, n.isComposing()), _ = (() => {
      const p = u === null || u.editor === n, b = f.has(Of);
      if (!b && p && f.has($n)) return 0;
      if (g === 1) return 2;
      if (l === null) return 1;
      const m = a._selection;
      if (!(c.size > 0 || d.size > 0)) return m !== null ? 0 : 2;
      const y = typeof t == "number" ? t : t.peek();
      return b === !1 && g !== 0 && g === r && h < e + y && p || c.size === 1 && (function(S, x, v) {
        const w = x._nodeMap.get(S), E = v._nodeMap.get(S), C = x._selection, k = v._selection;
        return !(A(C) && A(k) && C.anchor.type === "element" && C.focus.type === "element" && k.anchor.type === "text" && k.focus.type === "text" || !P(w) || !P(E) || w.__parent !== E.__parent) && JSON.stringify(x.read(() => w.exportJSON())) === JSON.stringify(v.read(() => E.exportJSON()));
      })(Array.from(c)[0], l, a) ? 0 : 1;
    })();
    return e = h, r = g, _;
  };
}
function pa(n) {
  n.undoStack = [], n.redoStack = [], n.current = null;
}
function nd(n, t, e) {
  const r = Kh(n, e);
  return Ve(n.registerCommand(Fi, () => ((function(o, s) {
    const l = s.redoStack, a = s.undoStack;
    if (a.length !== 0) {
      const u = s.current, c = a.pop();
      u !== null && (l.push(u), o.dispatchCommand($r, !0)), a.length === 0 && o.dispatchCommand(Pr, !1), s.current = c || null, c && c.editor.setEditorState(c.editorState, { tag: Io });
    }
  })(n, t), !0), J), n.registerCommand(Oi, () => ((function(o, s) {
    const l = s.redoStack, a = s.undoStack;
    if (l.length !== 0) {
      const u = s.current;
      u !== null && (a.push(u), o.dispatchCommand(Pr, !0));
      const c = l.pop();
      l.length === 0 && o.dispatchCommand($r, !1), s.current = c || null, c && c.editor.setEditorState(c.editorState, { tag: Io });
    }
  })(n, t), !0), J), n.registerCommand(xf, () => (pa(t), !1), J), n.registerCommand(vf, () => (pa(t), n.dispatchCommand($r, !1), n.dispatchCommand(Pr, !1), !0), J), n.registerUpdateListener(({ editorState: o, prevEditorState: s, dirtyLeaves: l, dirtyElements: a, tags: u }) => {
    const c = t.current, d = t.redoStack, f = t.undoStack, h = c === null ? null : c.editorState;
    if (c !== null && o === h) return;
    const g = r(s, o, c, l, a, u);
    if (g === 1) d.length !== 0 && (t.redoStack = [], n.dispatchCommand($r, !1)), c !== null && (f.push({ ...c }), n.dispatchCommand(Pr, !0));
    else if (g === 2) return;
    t.current = { editor: n, editorState: o };
  }));
}
function rd() {
  return { current: null, redoStack: [], undoStack: [] };
}
const po = { build: (n, { delay: t, createInitialHistoryState: e, disabled: r }) => Ic({ delay: t, disabled: r, historyState: e(n) }), config: { createInitialHistoryState: rd, delay: 300, disabled: typeof window > "u" }, name: "@lexical/history/History", register: (n, t, e) => {
  const r = e.getOutput();
  return Sr(() => r.disabled.value ? void 0 : nd(n, r.historyState.value, r.delay));
} };
Eg(po, { createInitialHistoryState: () => {
  throw new Error("SharedHistory did not inherit parent history");
}, disabled: !0 });
function zh({ delay: n, externalHistoryState: t }) {
  const [e] = at();
  return (function(r, i, o = 1e3) {
    const s = Cr(() => i || rd(), [i]);
    Se(() => nd(r, s, o), [o, r, s]);
  })(e, t, n), null;
}
const Bh = eu(null), mo = {
  didCatch: !1,
  error: null
};
let Wh = class extends Pd {
  constructor(t) {
    super(t), this.resetErrorBoundary = this.resetErrorBoundary.bind(this), this.state = mo;
  }
  static getDerivedStateFromError(t) {
    return { didCatch: !0, error: t };
  }
  resetErrorBoundary(...t) {
    var r, i;
    const { error: e } = this.state;
    e !== null && ((i = (r = this.props).onReset) == null || i.call(r, {
      args: t,
      reason: "imperative-api"
    }), this.setState(mo));
  }
  componentDidCatch(t, e) {
    var r, i;
    (i = (r = this.props).onError) == null || i.call(r, t, e);
  }
  componentDidUpdate(t, e) {
    var o, s;
    const { didCatch: r } = this.state, { resetKeys: i } = this.props;
    r && e.error !== null && Uh(t.resetKeys, i) && ((s = (o = this.props).onReset) == null || s.call(o, {
      next: i,
      prev: t.resetKeys,
      reason: "keys"
    }), this.setState(mo));
  }
  render() {
    const { children: t, fallbackRender: e, FallbackComponent: r, fallback: i } = this.props, { didCatch: o, error: s } = this.state;
    let l = t;
    if (o) {
      const a = {
        error: s,
        resetErrorBoundary: this.resetErrorBoundary
      };
      if (typeof e == "function")
        l = e(a);
      else if (r)
        l = Vs(r, a);
      else if (i !== void 0)
        l = i;
      else
        throw s;
    }
    return Vs(
      Bh.Provider,
      {
        value: {
          didCatch: o,
          error: s,
          resetErrorBoundary: this.resetErrorBoundary
        }
      },
      l
    );
  }
};
function Uh(n = [], t = []) {
  return n.length !== t.length || n.some((e, r) => !Object.is(e, t[r]));
}
function jh({ children: n, onError: t }) {
  return j.jsx(Wh, { fallback: j.jsx("div", { style: { border: "1px solid #f00", color: "#f00", padding: "8px" }, children: "An error was thrown." }), onError: t, children: n });
}
const tn = /^(\d+(?:\.\d+)?)px$/, xe = { BOTH: 3, COLUMN: 2, NO_STATUS: 0, ROW: 1 };
class Pt extends Me {
  constructor(e = xe.NO_STATUS, r = 1, i, o) {
    super(o);
    T(this, "__colSpan");
    T(this, "__rowSpan");
    T(this, "__headerState");
    T(this, "__width");
    T(this, "__backgroundColor");
    T(this, "__verticalAlign");
    this.__colSpan = r, this.__rowSpan = 1, this.__headerState = e, this.__width = i, this.__backgroundColor = null, this.__verticalAlign = void 0;
  }
  static getType() {
    return "tablecell";
  }
  static clone(e) {
    return new Pt(e.__headerState, e.__colSpan, e.__width, e.__key);
  }
  afterCloneFrom(e) {
    super.afterCloneFrom(e), this.__rowSpan = e.__rowSpan, this.__backgroundColor = e.__backgroundColor, this.__verticalAlign = e.__verticalAlign;
  }
  static importDOM() {
    return { td: (e) => ({ conversion: ma, priority: 0 }), th: (e) => ({ conversion: ma, priority: 0 }) };
  }
  static importJSON(e) {
    return lt().updateFromJSON(e);
  }
  updateFromJSON(e) {
    return super.updateFromJSON(e).setHeaderStyles(e.headerState).setColSpan(e.colSpan || 1).setRowSpan(e.rowSpan || 1).setWidth(e.width || void 0).setBackgroundColor(e.backgroundColor || null).setVerticalAlign(e.verticalAlign || void 0);
  }
  createDOM(e) {
    const r = document.createElement(this.getTag());
    return this.__width && (r.style.width = `${this.__width}px`), this.__colSpan > 1 && (r.colSpan = this.__colSpan), this.__rowSpan > 1 && (r.rowSpan = this.__rowSpan), this.__backgroundColor !== null && (r.style.backgroundColor = this.__backgroundColor), Xo(this.__verticalAlign) && (r.style.verticalAlign = this.__verticalAlign), we(r, e.theme.tableCell, this.hasHeader() && e.theme.tableCellHeader), r;
  }
  exportDOM(e) {
    const r = super.exportDOM(e);
    if (ie(r.element)) {
      const i = r.element;
      i.setAttribute("data-temporary-table-cell-lexical-key", this.getKey()), i.style.border = "1px solid black", this.__colSpan > 1 && (i.colSpan = this.__colSpan), this.__rowSpan > 1 && (i.rowSpan = this.__rowSpan), i.style.width = `${this.getWidth() || 75}px`, i.style.verticalAlign = this.getVerticalAlign() || "top", i.style.textAlign = "start", this.__backgroundColor === null && this.hasHeader() && (i.style.backgroundColor = "#f2f3f5");
    }
    return r;
  }
  exportJSON() {
    return { ...super.exportJSON(), ...Xo(this.__verticalAlign) && { verticalAlign: this.__verticalAlign }, backgroundColor: this.getBackgroundColor(), colSpan: this.__colSpan, headerState: this.__headerState, rowSpan: this.__rowSpan, width: this.getWidth() };
  }
  getColSpan() {
    return this.getLatest().__colSpan;
  }
  setColSpan(e) {
    const r = this.getWritable();
    return r.__colSpan = e, r;
  }
  getRowSpan() {
    return this.getLatest().__rowSpan;
  }
  setRowSpan(e) {
    const r = this.getWritable();
    return r.__rowSpan = e, r;
  }
  getTag() {
    return this.hasHeader() ? "th" : "td";
  }
  setHeaderStyles(e, r = xe.BOTH) {
    const i = this.getWritable();
    return i.__headerState = e & r | i.__headerState & ~r, i;
  }
  getHeaderStyles() {
    return this.getLatest().__headerState;
  }
  setWidth(e) {
    const r = this.getWritable();
    return r.__width = e, r;
  }
  getWidth() {
    return this.getLatest().__width;
  }
  getBackgroundColor() {
    return this.getLatest().__backgroundColor;
  }
  setBackgroundColor(e) {
    const r = this.getWritable();
    return r.__backgroundColor = e, r;
  }
  getVerticalAlign() {
    return this.getLatest().__verticalAlign;
  }
  setVerticalAlign(e) {
    const r = this.getWritable();
    return r.__verticalAlign = e || void 0, r;
  }
  toggleHeaderStyle(e) {
    const r = this.getWritable();
    return (r.__headerState & e) === e ? r.__headerState -= e : r.__headerState += e, r;
  }
  hasHeaderState(e) {
    return (this.getHeaderStyles() & e) === e;
  }
  hasHeader() {
    return this.getLatest().__headerState !== xe.NO_STATUS;
  }
  updateDOM(e) {
    return e.__headerState !== this.__headerState || e.__width !== this.__width || e.__colSpan !== this.__colSpan || e.__rowSpan !== this.__rowSpan || e.__backgroundColor !== this.__backgroundColor || e.__verticalAlign !== this.__verticalAlign;
  }
  isShadowRoot() {
    return !0;
  }
  collapseAtStart() {
    return !0;
  }
  canBeEmpty() {
    return !1;
  }
  canIndent() {
    return !1;
  }
}
function Xo(n) {
  return n === "middle" || n === "bottom";
}
function ma(n) {
  const t = n, e = n.nodeName.toLowerCase();
  let r;
  tn.test(t.style.width) && (r = parseFloat(t.style.width));
  let i = xe.NO_STATUS;
  e === "th" && (i = t.getAttribute("scope") === "col" ? xe.COLUMN : xe.ROW);
  const o = lt(i, t.colSpan, r);
  o.__rowSpan = t.rowSpan;
  const s = t.style.backgroundColor;
  s !== "" && (o.__backgroundColor = s);
  const l = t.style.verticalAlign;
  Xo(l) && (o.__verticalAlign = l);
  const a = t.style, u = (a && a.textDecoration || "").split(" "), c = a.fontWeight === "700" || a.fontWeight === "bold", d = u.includes("line-through"), f = a.fontStyle === "italic", h = u.includes("underline");
  return { after: (g) => {
    const _ = [];
    let p = null;
    const b = () => {
      if (p) {
        const m = p.getFirstChild();
        ht(m) && p.getChildrenSize() === 1 && m.remove();
      }
    };
    for (const m of g) ig(m) || P(m) || ht(m) ? (P(m) && (c && m.toggleFormat("bold"), d && m.toggleFormat("strikethrough"), f && m.toggleFormat("italic"), h && m.toggleFormat("underline")), p ? p.append(m) : (p = V().append(m), _.push(p))) : (_.push(m), b(), p = null);
    return b(), _.length === 0 && _.push(V()), _;
  }, node: o };
}
function lt(n = xe.NO_STATUS, t = 1, e) {
  return je(new Pt(n, t, e));
}
function W(n) {
  return n instanceof Pt;
}
const id = z("INSERT_TABLE_COMMAND");
function U(n, ...t) {
  const e = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
  r.append("code", n);
  for (const i of t) r.append("v", i);
  throw e.search = r.toString(), Error(`Minified Lexical error #${n}; visit ${e.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
class Vn extends Me {
  constructor(e, r) {
    super(r);
    T(this, "__height");
    this.__height = e;
  }
  static getType() {
    return "tablerow";
  }
  static clone(e) {
    return new Vn(e.__height, e.__key);
  }
  static importDOM() {
    return { tr: (e) => ({ conversion: Hh, priority: 0 }) };
  }
  static importJSON(e) {
    return xr().updateFromJSON(e);
  }
  updateFromJSON(e) {
    return super.updateFromJSON(e).setHeight(e.height);
  }
  exportJSON() {
    const e = this.getHeight();
    return { ...super.exportJSON(), ...e === void 0 ? void 0 : { height: e } };
  }
  createDOM(e) {
    const r = document.createElement("tr");
    return this.__height && (r.style.height = `${this.__height}px`), we(r, e.theme.tableRow), r;
  }
  extractWithChild(e, r, i) {
    return i === "html";
  }
  isShadowRoot() {
    return !0;
  }
  setHeight(e) {
    const r = this.getWritable();
    return r.__height = e, r;
  }
  getHeight() {
    return this.getLatest().__height;
  }
  updateDOM(e) {
    return e.__height !== this.__height;
  }
  canBeEmpty() {
    return !1;
  }
  canIndent() {
    return !1;
  }
}
function Hh(n) {
  const t = n;
  let e;
  return tn.test(t.style.height) && (e = parseFloat(t.style.height)), { after: (r) => $c(r, W), node: xr(e) };
}
function xr(n) {
  return je(new Vn(n));
}
function ye(n) {
  return n instanceof Vn;
}
const Us = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Jh = Us && "documentMode" in document ? document.documentMode : null, _a = Us && /^(?!.*Seamonkey)(?=.*Firefox).*/i.test(navigator.userAgent);
function Yh(n, t, e = !0) {
  const r = Js();
  for (let i = 0; i < n; i++) {
    const o = xr();
    for (let s = 0; s < t; s++) {
      let l = xe.NO_STATUS;
      typeof e == "object" ? (i === 0 && e.rows && (l |= xe.ROW), s === 0 && e.columns && (l |= xe.COLUMN)) : e && (i === 0 && (l |= xe.ROW), s === 0 && (l |= xe.COLUMN));
      const a = lt(l), u = V();
      u.append(_e()), a.append(u), o.append(a);
    }
    r.append(o);
  }
  return r;
}
function od(n) {
  const t = H(n, (e) => ce(e));
  if (ce(t)) return t;
  throw new Error("Expected table cell to be inside of table.");
}
Us && "InputEvent" in window && !Jh && new window.InputEvent("input");
const Qo = (n, t) => n === xe.BOTH || n === t ? t : xe.NO_STATUS;
function qh(n, t = !0) {
  const [, , e] = gt(n), [r, i] = Qe(e, n, n), o = r[0].length, { startRow: s } = i;
  let l = null;
  if (t) {
    const a = s + n.__rowSpan - 1, u = r[a], c = xr();
    for (let f = 0; f < o; f++) {
      const { cell: h, startRow: g } = u[f];
      if (g + h.__rowSpan - 1 <= a) {
        const _ = u[f].cell.__headerState, p = Qo(_, xe.COLUMN);
        c.append(lt(p).append(V()));
      } else h.setRowSpan(h.__rowSpan + 1);
    }
    const d = e.getChildAtIndex(a);
    ye(d) || U(256), d.insertAfter(c), l = c;
  } else {
    const a = s, u = r[a], c = xr();
    for (let f = 0; f < o; f++) {
      const { cell: h, startRow: g } = u[f];
      if (g === a) {
        const _ = u[f].cell.__headerState, p = Qo(_, xe.COLUMN);
        c.append(lt(p).append(V()));
      } else h.setRowSpan(h.__rowSpan + 1);
    }
    const d = e.getChildAtIndex(a);
    ye(d) || U(257), d.insertBefore(c), l = c;
  }
  return l;
}
function Vh(n, t = !0, e = !0) {
  const [, , r] = gt(n), [i, o] = Qe(r, n, n), s = i.length, { startColumn: l } = o, a = t ? l + n.__colSpan - 1 : l - 1, u = r.getFirstChild();
  ye(u) || U(120);
  let c = null;
  function d(g = xe.NO_STATUS) {
    const _ = lt(g).append(V());
    return c === null && (c = _), _;
  }
  let f = u;
  e: for (let g = 0; g < s; g++) {
    if (g !== 0) {
      const x = f.getNextSibling();
      ye(x) || U(121), f = x;
    }
    const _ = i[g], p = _[a < 0 ? 0 : a].cell.__headerState, b = Qo(p, xe.ROW);
    if (a < 0) {
      sd(f, d(b));
      continue;
    }
    const { cell: m, startColumn: y, startRow: S } = _[a];
    if (y + m.__colSpan - 1 <= a) {
      let x = m, v = S, w = a;
      for (; v !== g && x.__rowSpan > 1; ) {
        if (w -= m.__colSpan, !(w >= 0)) {
          f.append(d(b));
          continue e;
        }
        {
          const { cell: E, startRow: C } = _[w];
          x = E, v = C;
        }
      }
      x.insertAfter(d(b));
    } else m.setColSpan(m.__colSpan + 1);
  }
  c !== null && e && Gh(c);
  const h = r.getColWidths();
  if (h) {
    const g = [...h], _ = a < 0 ? 0 : a, p = g[_];
    g.splice(_, 0, p), r.setColWidths(g);
  }
  return c;
}
function Gh(n) {
  const t = n.getFirstDescendant();
  t == null ? n.selectStart() : t.getParentOrThrow().selectStart();
}
function sd(n, t) {
  const e = n.getFirstChild();
  e !== null ? e.insertBefore(t) : n.append(t);
}
function Zh(n) {
  if (n.length === 0) return null;
  const t = od(n[0]), [e] = kt(t, null, null);
  let r = 1 / 0, i = -1 / 0, o = 1 / 0, s = -1 / 0;
  const l = /* @__PURE__ */ new Set();
  for (const h of e) for (const g of h) {
    if (!g || !g.cell) continue;
    const _ = g.cell.getKey();
    if (!l.has(_) && n.some((p) => p.is(g.cell))) {
      l.add(_);
      const p = g.startRow, b = g.startColumn, m = g.cell.__rowSpan || 1, y = g.cell.__colSpan || 1;
      r = Math.min(r, p), i = Math.max(i, p + m - 1), o = Math.min(o, b), s = Math.max(s, b + y - 1);
    }
  }
  if (r === 1 / 0 || o === 1 / 0) return null;
  const a = i - r + 1, u = s - o + 1, c = e[r][o];
  if (!c.cell) return null;
  const d = c.cell;
  d.setColSpan(u), d.setRowSpan(a);
  const f = /* @__PURE__ */ new Set([d.getKey()]);
  for (let h = r; h <= i; h++) for (let g = o; g <= s; g++) {
    const _ = e[h][g];
    if (!_.cell) continue;
    const p = _.cell, b = p.getKey();
    f.has(b) || (f.add(b), Xh(p) || d.append(...p.getChildren()), p.remove());
  }
  return d.getChildrenSize() === 0 && d.append(V()), d;
}
function Xh(n) {
  if (n.getChildrenSize() !== 1) return !1;
  const t = n.getFirstChildOrThrow();
  return !(!Yn(t) || !t.isEmpty());
}
function Qh(n) {
  const [t, e, r] = gt(n), i = t.__colSpan, o = t.__rowSpan;
  if (i === 1 && o === 1) return;
  const [s, l] = Qe(r, t, t), { startColumn: a, startRow: u } = l, c = t.__headerState & xe.COLUMN, d = Array.from({ length: i }, (g, _) => {
    let p = c;
    for (let b = 0; p !== 0 && b < s.length; b++) p &= s[b][_ + a].cell.__headerState;
    return p;
  }), f = t.__headerState & xe.ROW, h = Array.from({ length: o }, (g, _) => {
    let p = f;
    for (let b = 0; p !== 0 && b < s[0].length; b++) p &= s[_ + u][b].cell.__headerState;
    return p;
  });
  if (i > 1) {
    for (let g = 1; g < i; g++) t.insertAfter(lt(d[g] | h[0]).append(V()));
    t.setColSpan(1);
  }
  if (o > 1) {
    let g;
    for (let _ = 1; _ < o; _++) {
      const p = u + _, b = s[p];
      g = (g || e).getNextSibling(), ye(g) || U(125);
      let m = null;
      for (let y = 0; y < a; y++) {
        const S = b[y], x = S.cell;
        S.startRow === p && (m = x), x.__colSpan > 1 && (y += x.__colSpan - 1);
      }
      if (m === null) for (let y = i - 1; y >= 0; y--) sd(g, lt(d[y] | h[_]).append(V()));
      else for (let y = i - 1; y >= 0; y--) m.insertAfter(lt(d[y] | h[_]).append(V()));
    }
    t.setRowSpan(1);
  }
}
function Qe(n, t, e) {
  const [r, i, o] = kt(n, t, e);
  return i === null && U(207), o === null && U(208), [r, i, o];
}
function kt(n, t, e) {
  const r = [];
  let i = null, o = null;
  function s(a) {
    let u = r[a];
    return u === void 0 && (r[a] = u = []), u;
  }
  const l = n.getChildren();
  for (let a = 0; a < l.length; a++) {
    const u = l[a];
    ye(u) || U(209);
    const c = s(a);
    for (let d = u.getFirstChild(), f = 0; d != null; d = d.getNextSibling()) {
      for (W(d) || U(147); c[f] !== void 0; ) f++;
      const h = { cell: d, startColumn: f, startRow: a }, { __rowSpan: g, __colSpan: _ } = d;
      for (let p = 0; p < g && !(a + p >= l.length); p++) {
        const b = s(a + p);
        for (let m = 0; m < _; m++) b[f + m] = h;
      }
      t !== null && i === null && t.is(d) && (i = h), e !== null && o === null && e.is(d) && (o = h);
    }
  }
  return [r, i, o];
}
function gt(n) {
  let t;
  if (n instanceof Pt) t = n;
  else if ("__type" in n) {
    const i = H(n, W);
    W(i) || U(148), t = i;
  } else {
    const i = H(n.getNode(), W);
    W(i) || U(148), t = i;
  }
  const e = t.getParent();
  ye(e) || U(149);
  const r = e.getParent();
  return ce(r) || U(210), [t, e, r];
}
function xi(n, t, e) {
  let r, i = Math.min(t.startColumn, e.startColumn), o = Math.min(t.startRow, e.startRow), s = Math.max(t.startColumn + t.cell.__colSpan - 1, e.startColumn + e.cell.__colSpan - 1), l = Math.max(t.startRow + t.cell.__rowSpan - 1, e.startRow + e.cell.__rowSpan - 1);
  do {
    r = !1;
    for (let a = 0; a < n.length; a++) for (let u = 0; u < n[0].length; u++) {
      const c = n[a][u];
      if (!c) continue;
      const d = c.startColumn + c.cell.__colSpan - 1, f = c.startRow + c.cell.__rowSpan - 1, h = c.startColumn <= s && d >= i, g = c.startRow <= l && f >= o;
      if (h && g) {
        const _ = Math.min(i, c.startColumn), p = Math.max(s, d), b = Math.min(o, c.startRow), m = Math.max(l, f);
        _ === i && p === s && b === o && m === l || (i = _, s = p, o = b, l = m, r = !0);
      }
    }
  } while (r);
  return { maxColumn: s, maxRow: l, minColumn: i, minRow: o };
}
function es(n) {
  const [t, , e] = gt(n), r = e.getChildren(), i = r.length, o = r[0].getChildren().length, s = new Array(i);
  for (let l = 0; l < i; l++) s[l] = new Array(o);
  for (let l = 0; l < i; l++) {
    const a = r[l].getChildren();
    let u = 0;
    for (let c = 0; c < a.length; c++) {
      for (; s[l][u]; ) u++;
      const d = a[c], f = d.__rowSpan || 1, h = d.__colSpan || 1;
      for (let g = 0; g < f; g++) for (let _ = 0; _ < h; _++) s[l + g][u + _] = d;
      if (t === d) return { colSpan: h, columnIndex: u, rowIndex: l, rowSpan: f };
      u += h;
    }
  }
  return null;
}
function ya(n) {
  const [[t, e, r, i], [o, s, l, a]] = ["anchor", "focus"].map((u) => {
    const c = n[u].getNode(), d = H(c, W);
    W(d) || U(238, u, c.getKey(), c.getType());
    const f = d.getParent();
    ye(f) || U(239, u);
    const h = f.getParent();
    return ce(h) || U(240, u), [c, d, f, h];
  });
  return i.is(a) || U(241), { anchorCell: e, anchorNode: t, anchorRow: r, anchorTable: i, focusCell: s, focusNode: o, focusRow: l, focusTable: a };
}
class qi {
  constructor(t, e, r) {
    T(this, "tableKey");
    T(this, "anchor");
    T(this, "focus");
    T(this, "_cachedNodes");
    T(this, "dirty");
    this.anchor = e, this.focus = r, e._selection = this, r._selection = this, this._cachedNodes = null, this.dirty = !1, this.tableKey = t;
  }
  getStartEndPoints() {
    return [this.anchor, this.focus];
  }
  isValid() {
    if (this.tableKey === "root" || this.anchor.key === "root" || this.anchor.type !== "element" || this.focus.key === "root" || this.focus.type !== "element") return !1;
    const t = de(this.tableKey), e = de(this.anchor.key), r = de(this.focus.key);
    return t !== null && e !== null && r !== null;
  }
  isBackward() {
    return this.focus.isBefore(this.anchor);
  }
  getCachedNodes() {
    return this._cachedNodes;
  }
  setCachedNodes(t) {
    this._cachedNodes = t;
  }
  is(t) {
    return le(t) && this.tableKey === t.tableKey && this.anchor.is(t.anchor) && this.focus.is(t.focus);
  }
  set(t, e, r) {
    this.dirty = this.dirty || t !== this.tableKey || e !== this.anchor.key || r !== this.focus.key, this.tableKey = t, this.anchor.key = e, this.focus.key = r, this._cachedNodes = null;
  }
  clone() {
    return new qi(this.tableKey, Ue(this.anchor.key, this.anchor.offset, this.anchor.type), Ue(this.focus.key, this.focus.offset, this.focus.type));
  }
  isCollapsed() {
    return !1;
  }
  extract() {
    return this.getNodes();
  }
  insertRawText(t) {
  }
  insertText() {
  }
  hasFormat(t) {
    let e = 0;
    this.getNodes().filter(W).forEach((i) => {
      const o = i.getFirstChild();
      Yn(o) && (e |= o.getTextFormat());
    });
    const r = Ut[t];
    return (e & r) !== 0;
  }
  insertNodes(t) {
    const e = this.focus.getNode();
    N(e) || U(151), jt(e.select(0, e.getChildrenSize())).insertNodes(t);
  }
  getShape() {
    const { anchorCell: t, focusCell: e } = ya(this), r = es(t);
    r === null && U(153);
    const i = es(e);
    i === null && U(155);
    const o = Math.min(r.columnIndex, i.columnIndex), s = Math.max(r.columnIndex + r.colSpan - 1, i.columnIndex + i.colSpan - 1), l = Math.min(r.rowIndex, i.rowIndex), a = Math.max(r.rowIndex + r.rowSpan - 1, i.rowIndex + i.rowSpan - 1);
    return { fromX: Math.min(o, s), fromY: Math.min(l, a), toX: Math.max(o, s), toY: Math.max(l, a) };
  }
  getNodes() {
    if (!this.isValid()) return [];
    const t = this._cachedNodes;
    if (t !== null) return t;
    const { anchorTable: e, anchorCell: r, focusCell: i } = ya(this), o = i.getParents()[1];
    if (o !== e) {
      if (e.isParentOf(i)) {
        const p = o.getParent();
        p == null && U(159), this.set(this.tableKey, i.getKey(), p.getKey());
      } else {
        const p = e.getParent();
        p == null && U(158), this.set(this.tableKey, p.getKey(), i.getKey());
      }
      return this.getNodes();
    }
    const [s, l, a] = Qe(e, r, i), { minColumn: u, maxColumn: c, minRow: d, maxRow: f } = xi(s, l, a), h = /* @__PURE__ */ new Map([[e.getKey(), e]]);
    let g = null;
    for (let p = d; p <= f; p++) for (let b = u; b <= c; b++) {
      const { cell: m } = s[p][b], y = m.getParent();
      ye(y) || U(160), y !== g && (h.set(y.getKey(), y), g = y), h.has(m.getKey()) || tp(m, (S) => {
        h.set(S.getKey(), S);
      });
    }
    const _ = Array.from(h.values());
    return jn() || (this._cachedNodes = _), _;
  }
  getTextContent() {
    const t = this.getNodes().filter((r) => W(r));
    let e = "";
    for (let r = 0; r < t.length; r++) {
      const i = t[r], o = i.__parent, s = (t[r + 1] || {}).__parent;
      e += i.getTextContent() + (s !== o ? `
` : "	");
    }
    return e;
  }
}
function le(n) {
  return n instanceof qi;
}
function ep() {
  const n = Ue("root", 0, "element"), t = Ue("root", 0, "element");
  return new qi("root", n, t);
}
function ts(n, t, e) {
  n.getKey(), t.getKey(), e.getKey();
  const r = $(), i = le(r) ? r.clone() : ep();
  return i.set(n.getKey(), t.getKey(), e.getKey()), i;
}
function tp(n, t) {
  const e = [[n]];
  for (let r = e.at(-1); r !== void 0 && e.length > 0; r = e.at(-1)) {
    const i = r.pop();
    i === void 0 ? e.pop() : t(i) !== !1 && N(i) && e.push(i.getChildren());
  }
}
function ld(n, t = yn()) {
  const e = de(n);
  ce(e) || U(231, n);
  const r = pn(e, t.getElementByKey(n));
  return r === null && U(232, n), { tableElement: r, tableNode: e };
}
class np {
  constructor(t, e) {
    T(this, "focusX");
    T(this, "focusY");
    T(this, "listenersToRemove");
    T(this, "table");
    T(this, "isHighlightingCells");
    T(this, "anchorX");
    T(this, "anchorY");
    T(this, "tableNodeKey");
    T(this, "anchorCell");
    T(this, "focusCell");
    T(this, "anchorCellNodeKey");
    T(this, "focusCellNodeKey");
    T(this, "editor");
    T(this, "tableSelection");
    T(this, "hasHijackedSelectionStyles");
    T(this, "isSelecting");
    T(this, "pointerType");
    T(this, "shouldCheckSelection");
    T(this, "abortController");
    T(this, "listenerOptions");
    T(this, "nextFocus");
    this.isHighlightingCells = !1, this.anchorX = -1, this.anchorY = -1, this.focusX = -1, this.focusY = -1, this.listenersToRemove = /* @__PURE__ */ new Set(), this.tableNodeKey = e, this.editor = t, this.table = { columns: 0, domRows: [], rows: 0 }, this.tableSelection = null, this.anchorCellNodeKey = null, this.focusCellNodeKey = null, this.anchorCell = null, this.focusCell = null, this.hasHijackedSelectionStyles = !1, this.isSelecting = !1, this.pointerType = null, this.shouldCheckSelection = !1, this.abortController = new AbortController(), this.listenerOptions = { signal: this.abortController.signal }, this.nextFocus = null, this.trackTable();
  }
  getTable() {
    return this.table;
  }
  removeListeners() {
    this.abortController.abort("removeListeners"), Array.from(this.listenersToRemove).forEach((t) => t()), this.listenersToRemove.clear();
  }
  $lookup() {
    return ld(this.tableNodeKey, this.editor);
  }
  trackTable() {
    const t = new MutationObserver((e) => {
      this.editor.getEditorState().read(() => {
        let r = !1;
        for (let s = 0; s < e.length; s++) {
          const l = e[s].target.nodeName;
          if (l === "TABLE" || l === "TBODY" || l === "THEAD" || l === "TR") {
            r = !0;
            break;
          }
        }
        if (!r) return;
        const { tableNode: i, tableElement: o } = this.$lookup();
        this.table = Ln(i, o);
      }, { editor: this.editor });
    });
    this.editor.getEditorState().read(() => {
      const { tableNode: e, tableElement: r } = this.$lookup();
      this.table = Ln(e, r), t.observe(r, { attributes: !0, childList: !0, subtree: !0 });
    }, { editor: this.editor });
  }
  $clearHighlight() {
    const t = this.editor;
    this.isHighlightingCells = !1, this.anchorX = -1, this.anchorY = -1, this.focusX = -1, this.focusY = -1, this.tableSelection = null, this.anchorCellNodeKey = null, this.focusCellNodeKey = null, this.anchorCell = null, this.focusCell = null, this.hasHijackedSelectionStyles = !1, this.$enableHighlightStyle();
    const { tableNode: e, tableElement: r } = this.$lookup();
    Ur(t, Ln(e, r), null), $() !== null && (he(null), t.dispatchCommand(Mt, void 0));
  }
  $enableHighlightStyle() {
    const t = this.editor, { tableElement: e } = this.$lookup();
    At(e, t._config.theme.tableSelection), e.classList.remove("disable-selection"), this.hasHijackedSelectionStyles = !1;
  }
  $disableHighlightStyle() {
    const { tableElement: t } = this.$lookup();
    we(t, this.editor._config.theme.tableSelection), this.hasHijackedSelectionStyles = !0;
  }
  $updateTableTableSelection(t) {
    if (t !== null) {
      t.tableKey !== this.tableNodeKey && U(233, t.tableKey, this.tableNodeKey);
      const e = this.editor;
      this.tableSelection = t, this.isHighlightingCells = !0, this.$disableHighlightStyle(), this.updateDOMSelection(), Ur(e, this.table, this.tableSelection);
    } else this.$clearHighlight();
  }
  setShouldCheckSelection() {
    this.shouldCheckSelection = !0;
  }
  getAndClearShouldCheckSelection() {
    return !!this.shouldCheckSelection && (this.shouldCheckSelection = !1, !0);
  }
  setNextFocus(t) {
    this.nextFocus = t;
  }
  getAndClearNextFocus() {
    const { nextFocus: t } = this;
    return t !== null && (this.nextFocus = null), t;
  }
  updateDOMSelection() {
    if (this.anchorCell !== null && this.focusCell !== null) {
      const t = De(this.editor._window);
      t && t.rangeCount > 0 && t.removeAllRanges();
    }
  }
  $setFocusCellForSelection(t, e = !1) {
    const r = this.editor, { tableNode: i } = this.$lookup(), o = t.x, s = t.y;
    if (this.focusCell = t, !this.isHighlightingCells && (e || this.anchorX !== o || this.anchorY !== s || this.tableSelection != null && this.anchorCellNodeKey != null) && (this.isHighlightingCells = !0, this.$disableHighlightStyle()), this.focusX !== -1 && this.focusY !== -1 && o === this.focusX && s === this.focusY) return !1;
    if (this.focusX = o, this.focusY = s, this.isHighlightingCells) {
      const l = rs(i, t.elem);
      if (this.tableSelection != null && this.anchorCellNodeKey != null) {
        let a = l;
        if (a === null && e && (a = i.getCellNodeFromCords(o, s, this.table)), a !== null) {
          const u = this.$getAnchorTableCellOrThrow();
          return this.focusCellNodeKey = a.getKey(), this.tableSelection = ts(i, u, a), he(this.tableSelection), r.dispatchCommand(Mt, void 0), Ur(r, this.table, this.tableSelection), !0;
        }
      }
    }
    return !1;
  }
  $getAnchorTableCell() {
    return this.anchorCellNodeKey ? de(this.anchorCellNodeKey) : null;
  }
  $getAnchorTableCellOrThrow() {
    const t = this.$getAnchorTableCell();
    return t === null && U(234), t;
  }
  $getFocusTableCell() {
    return this.focusCellNodeKey ? de(this.focusCellNodeKey) : null;
  }
  $getFocusTableCellOrThrow() {
    const t = this.$getFocusTableCell();
    return t === null && U(235), t;
  }
  $setAnchorCellForSelection(t) {
    this.isHighlightingCells = !1, this.anchorCell = t, this.anchorX = t.x, this.anchorY = t.y, this.focusX = -1, this.focusY = -1, this.focusCell = null, this.focusCellNodeKey = null;
    const { tableNode: e } = this.$lookup(), r = rs(e, t.elem);
    if (r !== null) {
      const i = r.getKey();
      this.tableSelection != null ? (this.tableSelection = this.tableSelection.clone(), this.tableSelection.set(e.getKey(), i, i)) : this.tableSelection = ts(e, r, r), this.anchorCellNodeKey = i;
    }
  }
  $formatCells(t) {
    const e = $();
    le(e) || U(236);
    const r = xs(), i = r.anchor, o = r.focus, s = e.getNodes().filter(W);
    s.length > 0 || U(237);
    const l = s[0].getFirstChild(), a = Yn(l) ? l.getFormatFlags(t, null) : null;
    s.forEach((u) => {
      i.set(u.getKey(), 0, "element"), o.set(u.getKey(), u.getChildrenSize(), "element"), r.formatText(t, a);
    }), he(e), this.editor.dispatchCommand(Mt, void 0);
  }
  $clearText() {
    const { editor: t } = this, e = de(this.tableNodeKey);
    if (!ce(e)) throw new Error("Expected TableNode.");
    const r = $();
    le(r) || U(253);
    const i = r.getNodes().filter(W), o = e.getFirstChild(), s = e.getLastChild();
    if (i.length > 0 && o !== null && s !== null && ye(o) && ye(s) && i[0] === o.getFirstChild() && i[i.length - 1] === s.getLastChild()) {
      e.selectPrevious();
      const l = e.getParent();
      return e.remove(), void (ve(l) && l.isEmpty() && t.dispatchCommand(an, void 0));
    }
    i.forEach((l) => {
      if (N(l)) {
        const a = V(), u = _e();
        a.append(u), l.append(a), l.getChildren().forEach((c) => {
          c !== a && c.remove();
        });
      }
    }), Ur(t, this.table, null), he(null), t.dispatchCommand(Mt, void 0);
  }
}
const ns = "__lexicalTableSelection";
function An(n) {
  return ie(n) && n.nodeName === "TABLE";
}
function pn(n, t) {
  if (!t) return t;
  const e = An(t) ? t : n.getDOMSlot(t).element;
  return e.nodeName !== "TABLE" && U(245, t.nodeName), e;
}
function js(n) {
  return n._window;
}
function dr(n, t) {
  for (let e = t, r = null; e !== null; e = e.getParent()) {
    if (n.is(e)) return r;
    W(e) && (r = e);
  }
  return null;
}
const rp = [[Pi, "down"], [$i, "up"], [Ri, "backward"], [ps, "forward"]], ip = [In, un, Kt], op = [_s, ys];
function sp(n, t, e, r) {
  const i = e.getRootElement(), o = js(e);
  i !== null && o !== null || U(246);
  const s = new np(e, n.getKey()), l = pn(n, t);
  (function(h, g) {
    ba(h) !== null && U(205), h[ns] = g;
  })(l, s), s.listenersToRemove.add(() => (function(h, g) {
    ba(h) === g && delete h[ns];
  })(l, s));
  const a = (h) => {
    if (s.pointerType = h.pointerType, h.button !== 0 || !it(h.target) || !o) return;
    const g = vi(h.target);
    g !== null && e.update(() => {
      const _ = yt();
      if (_a && h.shiftKey && Ct(_, n) && (A(_) || le(_))) {
        const p = _.anchor.getNode(), b = dr(n, _.anchor.getNode());
        b ? (s.$setAnchorCellForSelection(en(s, b)), s.$setFocusCellForSelection(g), Tt(h)) : (n.isBefore(p) ? n.selectStart() : n.selectEnd()).anchor.set(_.anchor.key, _.anchor.offset, _.anchor.type);
      } else h.pointerType !== "touch" && s.$setAnchorCellForSelection(g);
    }), ((_) => {
      if (s.isSelecting) return;
      s.isSelecting = !0, _ !== null && s.anchorCell === null && e.update(() => {
        s.$setAnchorCellForSelection(_);
      });
      const p = () => {
        s.isSelecting = !1, o.removeEventListener("pointerup", p), o.removeEventListener("pointermove", b);
      }, b = (m) => {
        if (1 & ~m.buttons && s.isSelecting) return s.isSelecting = !1, o.removeEventListener("pointerup", p), void o.removeEventListener("pointermove", b);
        if (!it(m.target)) return;
        let y = null;
        const S = !(_a || l.contains(m.target));
        if (S) y = Sa(l, m.target);
        else for (const x of document.elementsFromPoint(m.clientX, m.clientY)) if (y = Sa(l, x), y) break;
        if (y) {
          const x = y;
          s.anchorCell === null && e.update(() => {
            s.$setAnchorCellForSelection(x);
          }), s.focusCell !== null && y.elem === s.focusCell.elem || (s.setNextFocus({ focusCell: y, override: S }), e.dispatchCommand(Mt, void 0));
        }
      };
      o.addEventListener("pointerup", p, s.listenerOptions), o.addEventListener("pointermove", b, s.listenerOptions);
    })(g);
  };
  l.addEventListener("pointerdown", a, s.listenerOptions), s.listenersToRemove.add(() => {
    l.removeEventListener("pointerdown", a);
  });
  const u = (h) => {
    h.detail >= 3 && it(h.target) && vi(h.target) !== null && h.preventDefault();
  };
  l.addEventListener("mousedown", u, s.listenerOptions), s.listenersToRemove.add(() => {
    l.removeEventListener("mousedown", u);
  });
  const c = (h) => {
    const g = h.target;
    h.button === 0 && it(g) && e.update(() => {
      const _ = $();
      le(_) && _.tableKey === s.tableNodeKey && i.contains(g) && s.$clearHighlight();
    });
  };
  o.addEventListener("pointerdown", c, s.listenerOptions), s.listenersToRemove.add(() => {
    o.removeEventListener("pointerdown", c);
  });
  for (const [h, g] of rp) s.listenersToRemove.add(e.registerCommand(h, (_) => cd(e, _, g, n, s), Ze));
  s.listenersToRemove.add(e.registerCommand(Li, (h) => {
    const g = $();
    if (le(g)) {
      const _ = dr(n, g.focus.getNode());
      if (_ !== null) return Tt(h), _.selectEnd(), !0;
    }
    return !1;
  }, Ze));
  const d = (h) => () => {
    const g = $();
    if (!Ct(g, n)) return !1;
    if (le(g)) return s.$clearText(), !0;
    if (A(g)) {
      if (!W(dr(n, g.anchor.getNode()))) return !1;
      const _ = g.anchor.getNode(), p = g.focus.getNode(), b = n.isParentOf(_), m = n.isParentOf(p);
      if (b && !m || m && !b) return s.$clearText(), !0;
      const y = H(g.anchor.getNode(), (x) => N(x)), S = y && H(y, (x) => N(x) && W(x.getParent()));
      if (!N(S) || !N(y)) return !1;
      if (h === un && S.getPreviousSibling() === null) return !0;
    }
    return !1;
  };
  for (const h of ip) s.listenersToRemove.add(e.registerCommand(h, d(h), Ze));
  const f = (h) => {
    const g = $();
    if (!le(g) && !A(g)) return !1;
    const _ = n.isParentOf(g.anchor.getNode());
    if (_ !== n.isParentOf(g.focus.getNode())) {
      const p = _ ? "anchor" : "focus", b = _ ? "focus" : "anchor", { key: m, offset: y, type: S } = g[b];
      return n[g[p].isBefore(g[b]) ? "selectPrevious" : "selectNext"]()[b].set(m, y, S), !1;
    }
    return !!Ct(g, n) && !!le(g) && (h && (h.preventDefault(), h.stopPropagation()), s.$clearText(), !0);
  };
  for (const h of op) s.listenersToRemove.add(e.registerCommand(h, f, Ze));
  return s.listenersToRemove.add(e.registerCommand(Di, (h) => {
    const g = $();
    if (g) {
      if (!le(g) && !A(g)) return !1;
      Zo(e, Nt(h, ClipboardEvent) ? h : null, Vc(g));
      const _ = f(h);
      return A(g) ? (g.removeText(), !0) : _;
    }
    return !1;
  }, Ze)), s.listenersToRemove.add(e.registerCommand(ft, (h) => {
    const g = $();
    if (!Ct(g, n)) return !1;
    if (le(g)) return s.$formatCells(h), !0;
    if (A(g)) {
      const _ = H(g.anchor.getNode(), (p) => W(p));
      if (!W(_)) return !1;
    }
    return !1;
  }, Ze)), s.listenersToRemove.add(e.registerCommand(ui, (h) => {
    const g = $();
    if (!le(g) || !Ct(g, n)) return !1;
    const _ = g.anchor.getNode(), p = g.focus.getNode();
    if (!W(_) || !W(p)) return !1;
    if ((function(C, k) {
      if (le(C)) {
        const R = C.anchor.getNode(), L = C.focus.getNode();
        if (k && R && L) {
          const [M] = Qe(k, R, L);
          return R.getKey() === M[0][0].cell.getKey() && L.getKey() === M[M.length - 1].at(-1).cell.getKey();
        }
      }
      return !1;
    })(g, n)) return n.setFormat(h), !0;
    const [b, m, y] = Qe(n, _, p), S = Math.max(m.startRow + m.cell.__rowSpan - 1, y.startRow + y.cell.__rowSpan - 1), x = Math.max(m.startColumn + m.cell.__colSpan - 1, y.startColumn + y.cell.__colSpan - 1), v = Math.min(m.startRow, y.startRow), w = Math.min(m.startColumn, y.startColumn), E = /* @__PURE__ */ new Set();
    for (let C = v; C <= S; C++) for (let k = w; k <= x; k++) {
      const R = b[C][k].cell;
      if (E.has(R)) continue;
      E.add(R), R.setFormat(h);
      const L = R.getChildren();
      for (let M = 0; M < L.length; M++) {
        const I = L[M];
        N(I) && !I.isInline() && I.setFormat(h);
      }
    }
    return !0;
  }, Ze)), s.listenersToRemove.add(e.registerCommand(nn, (h) => {
    const g = $();
    if (!Ct(g, n)) return !1;
    if (le(g)) return s.$clearHighlight(), !1;
    if (A(g)) {
      const _ = H(g.anchor.getNode(), (p) => W(p));
      if (!W(_)) return !1;
      if (typeof h == "string") {
        const p = Ca(e, g, n);
        if (p) return va(p, n, [_e(h)]), !0;
      }
    }
    return !1;
  }, Ze)), r && s.listenersToRemove.add(e.registerCommand(bs, (h) => {
    const g = $();
    if (!A(g) || !g.isCollapsed() || !Ct(g, n)) return !1;
    const _ = nr(g.anchor.getNode());
    return !(_ === null || !n.is(Mn(_))) && (Tt(h), (function(p, b) {
      const m = b === "next" ? "getNextSibling" : "getPreviousSibling", y = b === "next" ? "getFirstChild" : "getLastChild", S = p[m]();
      if (N(S)) return S.selectEnd();
      const x = H(p, ye);
      x === null && U(247);
      for (let w = x[m](); ye(w); w = w[m]()) {
        const E = w[y]();
        if (N(E)) return E.selectEnd();
      }
      const v = H(x, ce);
      v === null && U(248), b === "next" ? v.selectNext() : v.selectPrevious();
    })(_, h.shiftKey ? "previous" : "next"), !0);
  }, Ze)), s.listenersToRemove.add(e.registerCommand(Eu, (h) => n.isSelected(), Ze)), s.listenersToRemove.add(e.registerCommand(Mt, () => {
    const h = $(), g = yt(), _ = s.getAndClearNextFocus();
    if (_ !== null) {
      const { focusCell: p } = _;
      if (le(h) && h.tableKey === s.tableNodeKey) return (p.x !== s.focusX || p.y !== s.focusY) && (s.$setFocusCellForSelection(p), !0);
      if (p !== s.anchorCell && s.anchorCell !== null && s.anchorCellNodeKey !== null && s.tableSelection !== null) return s.$setFocusCellForSelection(p, !0), !0;
    }
    if (s.getAndClearShouldCheckSelection() && A(g) && A(h) && h.isCollapsed()) {
      const p = h.anchor.getNode(), b = n.getFirstChild(), m = nr(p);
      if (m !== null && ye(b)) {
        const y = b.getFirstChild();
        if (W(y) && n.is(H(m, (S) => S.is(n) || S.is(y)))) return y.selectStart(), !0;
      }
    }
    if (A(h)) {
      const { anchor: p, focus: b } = h, m = p.getNode(), y = b.getNode(), S = nr(m), x = nr(y), v = !(!S || !n.is(Mn(S))), w = !(!x || !n.is(Mn(x))), E = v !== w, C = v && w, k = h.isBackward();
      if (E) {
        const R = h.clone();
        if (w) {
          const [L] = Qe(n, x, x), M = L[0][0].cell, I = L[L.length - 1].at(-1).cell;
          R.focus.set(k ? M.getKey() : I.getKey(), k ? 0 : I.getChildrenSize(), "element");
        } else if (v) {
          const [L] = Qe(n, S, S), M = L[0][0].cell, I = L[L.length - 1].at(-1).cell;
          R.anchor.set(k ? I.getKey() : M.getKey(), k ? I.getChildrenSize() : 0, "element");
        }
        he(R), xa(e, s);
      } else if (C && (S.is(x) || (s.$setAnchorCellForSelection(en(s, S)), s.$setFocusCellForSelection(en(s, x), !0)), s.pointerType === "touch" && s.isSelecting && h.isCollapsed() && A(g) && g.isCollapsed())) {
        const R = nr(g.anchor.getNode());
        R && !R.is(x) && (s.$setAnchorCellForSelection(en(s, R)), s.$setFocusCellForSelection(en(s, x), !0), s.pointerType = null);
      }
    } else if (h && le(h) && h.is(g) && h.tableKey === n.getKey()) {
      const p = De(o);
      if (p && p.anchorNode && p.focusNode) {
        const b = $e(p.focusNode), m = b && !n.isParentOf(b), y = $e(p.anchorNode), S = y && n.isParentOf(y);
        if (m && S && p.rangeCount > 0) {
          const x = Uf(p, e);
          x && (x.anchor.set(n.getKey(), h.isBackward() ? n.getChildrenSize() : 0, "element"), p.removeAllRanges(), he(x));
        }
      }
    }
    return h && !h.is(g) && (le(h) || le(g)) && s.tableSelection && !s.tableSelection.is(g) ? (le(h) && h.tableKey === s.tableNodeKey ? s.$updateTableTableSelection(h) : !le(h) && le(g) && g.tableKey === s.tableNodeKey && s.$updateTableTableSelection(null), !1) : (s.hasHijackedSelectionStyles && !n.isSelected() ? (function(p, b) {
      b.$enableHighlightStyle(), Hs(b.table, (m) => {
        const y = m.elem;
        m.highlighted = !1, ud(p, m), y.getAttribute("style") || y.removeAttribute("style");
      });
    })(e, s) : !s.hasHijackedSelectionStyles && n.isSelected() && xa(e, s), !1);
  }, Ze)), s.listenersToRemove.add(e.registerCommand(an, () => {
    const h = $();
    if (!A(h) || !h.isCollapsed() || !Ct(h, n)) return !1;
    const g = Ca(e, h, n);
    return !!g && (va(g, n), !0);
  }, Ze)), s;
}
function ba(n) {
  return n[ns] || null;
}
function vi(n) {
  let t = n;
  for (; t != null; ) {
    const e = t.nodeName;
    if (e === "TD" || e === "TH") {
      const r = t._cell;
      return r === void 0 ? null : r;
    }
    t = t.parentNode;
  }
  return null;
}
function Sa(n, t) {
  if (!n.contains(t)) return null;
  let e = null;
  for (let r = t; r != null; r = r.parentNode) {
    if (r === n) return e;
    const i = r.nodeName;
    i !== "TD" && i !== "TH" || (e = r._cell || null);
  }
  return null;
}
function Ln(n, t) {
  const e = [], r = { columns: 0, domRows: e, rows: 0 };
  let i = pn(n, t).querySelector("tr"), o = 0, s = 0;
  for (e.length = 0; i != null; ) {
    const l = i.nodeName;
    if (l === "TD" || l === "TH") {
      const c = { elem: i, hasBackgroundColor: i.style.backgroundColor !== "", highlighted: !1, x: o, y: s };
      i._cell = c;
      let d = e[s];
      d === void 0 && (d = e[s] = []), d[o] = c;
    } else {
      const c = i.firstChild;
      if (c != null) {
        i = c;
        continue;
      }
    }
    const a = i.nextSibling;
    if (a != null) {
      o++, i = a;
      continue;
    }
    const u = i.parentNode;
    if (u != null) {
      const c = u.nextSibling;
      if (c == null) break;
      s++, o = 0, i = c;
    }
  }
  return r.columns = o + 1, r.rows = s + 1, r;
}
function Ur(n, t, e) {
  const r = new Set(e ? e.getNodes() : []);
  Hs(t, (i, o) => {
    const s = i.elem;
    r.has(o) ? (i.highlighted = !0, ad(n, i)) : (i.highlighted = !1, ud(n, i), s.getAttribute("style") || s.removeAttribute("style"));
  });
}
function Hs(n, t) {
  const { domRows: e } = n;
  for (let r = 0; r < e.length; r++) {
    const i = e[r];
    if (i) for (let o = 0; o < i.length; o++) {
      const s = i[o];
      if (!s) continue;
      const l = $e(s.elem);
      l !== null && t(s, l, { x: o, y: r });
    }
  }
}
function xa(n, t) {
  t.$disableHighlightStyle(), Hs(t.table, (e) => {
    e.highlighted = !0, ad(n, e);
  });
}
const lp = (n, t, e, r, i) => {
  const o = i === "forward";
  switch (i) {
    case "backward":
    case "forward":
      return e !== (o ? n.table.columns - 1 : 0) ? Hr(t.getCellNodeFromCordsOrThrow(e + (o ? 1 : -1), r, n.table), o) : r !== (o ? n.table.rows - 1 : 0) ? Hr(t.getCellNodeFromCordsOrThrow(o ? 0 : n.table.columns - 1, r + (o ? 1 : -1), n.table), o) : o ? t.selectNext() : t.selectPrevious(), !0;
    case "up":
      return r !== 0 ? Hr(t.getCellNodeFromCordsOrThrow(e, r - 1, n.table), !1) : t.selectPrevious(), !0;
    case "down":
      return r !== n.table.rows - 1 ? Hr(t.getCellNodeFromCordsOrThrow(e, r + 1, n.table), !0) : t.selectNext(), !0;
    default:
      return !1;
  }
};
function _o(n, t) {
  let e, r;
  if (t.startColumn === n.minColumn) e = "minColumn";
  else {
    if (t.startColumn + t.cell.__colSpan - 1 !== n.maxColumn) return null;
    e = "maxColumn";
  }
  if (t.startRow === n.minRow) r = "minRow";
  else {
    if (t.startRow + t.cell.__rowSpan - 1 !== n.maxRow) return null;
    r = "maxRow";
  }
  return [e, r];
}
function jr([n, t]) {
  return [n === "minColumn" ? "maxColumn" : "minColumn", t === "minRow" ? "maxRow" : "minRow"];
}
function En(n, t, [e, r]) {
  const i = t[r], o = n[i];
  o === void 0 && U(250, r, String(i));
  const s = t[e], l = o[s];
  return l === void 0 && U(250, e, String(s)), l;
}
function ap(n, t, e, r, i) {
  const o = xi(t, e, r), s = (function(v, w) {
    const { minColumn: E, maxColumn: C, minRow: k, maxRow: R } = w;
    let L = 1, M = 1, I = 1, q = 1;
    const ee = v[k], ge = v[R];
    for (let G = E; G <= C; G++) L = Math.max(L, ee[G].cell.__rowSpan), q = Math.max(q, ge[G].cell.__rowSpan);
    for (let G = k; G <= R; G++) M = Math.max(M, v[G][E].cell.__colSpan), I = Math.max(I, v[G][C].cell.__colSpan);
    return { bottomSpan: q, leftSpan: M, rightSpan: I, topSpan: L };
  })(t, o), { topSpan: l, leftSpan: a, bottomSpan: u, rightSpan: c } = s, d = (function(v, w) {
    const E = _o(v, w);
    return E === null && U(249, w.cell.getKey()), E;
  })(o, e), [f, h] = jr(d);
  let g = o[f], _ = o[h];
  i === "forward" ? g += f === "maxColumn" ? 1 : a : i === "backward" ? g -= f === "minColumn" ? 1 : c : i === "down" ? _ += h === "maxRow" ? 1 : l : i === "up" && (_ -= h === "minRow" ? 1 : u);
  const p = t[_];
  if (p === void 0) return !1;
  const b = p[g];
  if (b === void 0) return !1;
  const [m, y] = (function(v, w, E) {
    const C = xi(v, w, E), k = _o(C, w);
    if (k) return [En(v, C, k), En(v, C, jr(k))];
    const R = _o(C, E);
    if (R) return [En(v, C, jr(R)), En(v, C, R)];
    const L = ["minColumn", "minRow"];
    return [En(v, C, L), En(v, C, jr(L))];
  })(t, e, b), S = en(n, m.cell), x = en(n, y.cell);
  return n.$setAnchorCellForSelection(S), n.$setFocusCellForSelection(x, !0), !0;
}
function Ct(n, t) {
  if (A(n) || le(n)) {
    const e = t.isParentOf(n.anchor.getNode()), r = t.isParentOf(n.focus.getNode());
    return e && r;
  }
  return !1;
}
function Hr(n, t) {
  t ? n.selectStart() : n.selectEnd();
}
function ad(n, t) {
  const e = t.elem, r = n._config.theme;
  W($e(e)) || U(131), we(e, r.tableCellSelected);
}
function ud(n, t) {
  const e = t.elem;
  W($e(e)) || U(131);
  const r = n._config.theme;
  At(e, r.tableCellSelected);
}
function nr(n) {
  const t = H(n, W);
  return W(t) ? t : null;
}
function Mn(n) {
  const t = H(n, ce);
  return ce(t) ? t : null;
}
function up(n, t, e, r, i, o, s) {
  const l = et(e.focus, i ? "previous" : "next");
  if (Ks(l)) return !1;
  let a = l;
  for (const p of br(l).iterNodeCarets("shadowRoot")) {
    if (!Ht(p) || !N(p.origin)) return !1;
    a = p;
  }
  const u = a.getParentAtCaret();
  if (!W(u)) return !1;
  const c = u, d = (function(p) {
    for (const b of br(p).iterNodeCarets("root")) {
      const { origin: m } = b;
      if (W(m)) {
        if (Be(b)) return Pe(m, p.direction);
      } else if (!ye(m)) break;
    }
    return null;
  })(pe(c, a.direction)), f = H(c, ce);
  if (!f || !f.is(o)) return !1;
  const h = n.getElementByKey(c.getKey()), g = vi(h);
  if (!h || !g) return !1;
  const _ = dp(n, f);
  if (s.table = _, d) if (r === "extend") {
    const p = vi(n.getElementByKey(d.origin.getKey()));
    if (!p) return !1;
    s.$setAnchorCellForSelection(g), s.$setFocusCellForSelection(p, !0);
  } else {
    const p = Le(d);
    Xe(e.anchor, p), Xe(e.focus, p);
  }
  else if (r === "extend") s.$setAnchorCellForSelection(g), s.$setFocusCellForSelection(g, !0);
  else {
    const p = (function(b) {
      const m = hn(b);
      return Be(m) ? Le(m) : b;
    })(pe(f, l.direction));
    Xe(e.anchor, p), Xe(e.focus, p);
  }
  return Tt(t), !0;
}
function cd(n, t, e, r, i) {
  if ((e === "up" || e === "down") && (function(s) {
    const l = s.getRootElement();
    return l ? l.hasAttribute("aria-controls") && l.getAttribute("aria-controls") === "typeahead-menu" : !1;
  })(n)) return !1;
  const o = $();
  if (!Ct(o, r)) {
    if (A(o)) {
      if (e === "backward") {
        if (o.focus.offset > 0) return !1;
        const s = (function(a) {
          for (let u = a, c = a; c !== null; u = c, c = c.getParent()) if (N(c)) {
            if (c !== u && c.getFirstChild() !== u) return null;
            if (!c.isInline()) return c;
          }
          return null;
        })(o.focus.getNode());
        if (!s) return !1;
        const l = s.getPreviousSibling();
        return !!ce(l) && (Tt(t), t.shiftKey ? o.focus.set(l.getParentOrThrow().getKey(), l.getIndexWithinParent(), "element") : l.selectEnd(), !0);
      }
      if (t.shiftKey && (e === "up" || e === "down")) {
        const s = o.focus.getNode();
        if (!o.isCollapsed() && (e === "up" && !o.isBackward() || e === "down" && o.isBackward())) {
          let l = H(s, (f) => ce(f));
          if (W(l) && (l = H(l, ce)), l !== r || !l) return !1;
          const a = e === "down" ? l.getNextSibling() : l.getPreviousSibling();
          if (!a) return !1;
          let u = 0;
          e === "up" && N(a) && (u = a.getChildrenSize());
          let c = a;
          e === "up" && N(a) && (c = a.getLastChild() || a, u = P(c) ? c.getTextContentSize() : 0);
          const d = o.clone();
          return d.focus.set(c.getKey(), u, P(c) ? "text" : "element"), he(d), Tt(t), !0;
        }
        if (ze(s)) {
          const l = e === "up" ? o.getNodes()[o.getNodes().length - 1] : o.getNodes()[0];
          if (l && dr(r, l) !== null) {
            const a = r.getFirstDescendant(), u = r.getLastDescendant();
            if (!a || !u) return !1;
            const [c] = gt(a), [d] = gt(u), f = r.getCordsFromCellNode(c, i.table), h = r.getCordsFromCellNode(d, i.table), g = r.getDOMCellFromCordsOrThrow(f.x, f.y, i.table), _ = r.getDOMCellFromCordsOrThrow(h.x, h.y, i.table);
            return i.$setAnchorCellForSelection(g), i.$setFocusCellForSelection(_, !0), !0;
          }
          return !1;
        }
        {
          let l = H(s, (u) => N(u) && !u.isInline());
          if (W(l) && (l = H(l, ce)), !l) return !1;
          const a = e === "down" ? l.getNextSibling() : l.getPreviousSibling();
          if (ce(a) && i.tableNodeKey === a.getKey()) {
            const u = a.getFirstDescendant(), c = a.getLastDescendant();
            if (!u || !c) return !1;
            const [d] = gt(u), [f] = gt(c), h = o.clone();
            return h.focus.set((e === "up" ? d : f).getKey(), e === "up" ? 0 : f.getChildrenSize(), "element"), Tt(t), he(h), !0;
          }
        }
      }
    }
    return e === "down" && Ci(n) && i.setShouldCheckSelection(), !1;
  }
  if (A(o)) {
    if (e === "backward" || e === "forward")
      return up(n, t, o, t.shiftKey ? "extend" : "move", e === "backward", r, i);
    if (o.isCollapsed()) {
      const { anchor: s, focus: l } = o, a = H(s.getNode(), W), u = H(l.getNode(), W);
      if (!W(a) || !a.is(u)) return !1;
      const c = Mn(a);
      if (c !== r && c != null) {
        const b = pn(c, n.getElementByKey(c.getKey()));
        if (b != null) return i.table = Ln(c, b), cd(n, t, e, c, i);
      }
      const d = n.getElementByKey(a.__key), f = n.getElementByKey(s.key);
      if (f == null || d == null) return !1;
      let h;
      if (s.type === "element") h = f.getBoundingClientRect();
      else {
        const b = De(js(n));
        if (b === null || b.rangeCount === 0) return !1;
        h = b.getRangeAt(0).getBoundingClientRect();
      }
      const g = e === "up" ? a.getFirstChild() : a.getLastChild();
      if (g == null) return !1;
      const _ = n.getElementByKey(g.__key);
      if (_ == null) return !1;
      const p = _.getBoundingClientRect();
      if (e === "up" ? p.top > h.top - h.height : h.bottom + h.height > p.bottom) {
        Tt(t);
        const b = r.getCordsFromCellNode(a, i.table);
        if (!t.shiftKey) return lp(i, r, b.x, b.y, e);
        {
          const m = r.getDOMCellFromCordsOrThrow(b.x, b.y, i.table);
          i.$setAnchorCellForSelection(m), i.$setFocusCellForSelection(m, !0);
        }
        return !0;
      }
    }
  } else if (le(o)) {
    const { anchor: s, focus: l } = o, a = H(s.getNode(), W), u = H(l.getNode(), W), [c] = o.getNodes();
    ce(c) || U(251);
    const d = pn(c, n.getElementByKey(c.getKey()));
    if (!W(a) || !W(u) || !ce(c) || d == null) return !1;
    i.$updateTableTableSelection(o);
    const f = Ln(c, d), h = r.getCordsFromCellNode(a, f), g = r.getDOMCellFromCordsOrThrow(h.x, h.y, f);
    if (i.$setAnchorCellForSelection(g), Tt(t), t.shiftKey) {
      const [_, p, b] = Qe(r, a, u);
      return ap(i, _, p, b, e);
    }
    return u.selectEnd(), !0;
  }
  return !1;
}
function Tt(n) {
  n.preventDefault(), n.stopImmediatePropagation(), n.stopPropagation();
}
function va(n, t, e) {
  const r = V();
  n === "first" ? t.insertBefore(r) : t.insertAfter(r), r.append(...e || []), r.selectEnd();
}
function Ca(n, t, e) {
  const r = e.getParent();
  if (!r) return;
  const i = De(js(n));
  if (!i) return;
  const o = i.anchorNode, s = n.getElementByKey(r.getKey()), l = pn(e, n.getElementByKey(e.getKey()));
  if (!o || !s || !l || !s.contains(o) || l.contains(o)) return;
  const a = H(t.anchor.getNode(), (m) => W(m));
  if (!a) return;
  const u = H(a, (m) => ce(m));
  if (!ce(u) || !u.is(e)) return;
  const [c, d] = Qe(e, a, a), f = c[0][0], h = c[c.length - 1][c[0].length - 1], { startRow: g, startColumn: _ } = d, p = g === f.startRow && _ === f.startColumn, b = g === h.startRow && _ === h.startColumn;
  return p ? "first" : b ? "last" : void 0;
}
function en(n, t) {
  const { tableNode: e } = n.$lookup(), r = e.getCordsFromCellNode(t, n.table);
  return e.getDOMCellFromCordsOrThrow(r.x, r.y, n.table);
}
function rs(n, t, e) {
  return dr(n, $e(t, e));
}
function wa(n, t, e) {
  if (!t.theme.tableAlignment) return;
  const r = [], i = [];
  for (const o of ["center", "right"]) {
    const s = t.theme.tableAlignment[o];
    s && (o === e ? i : r).push(s);
  }
  At(n, ...r), we(n, ...i);
}
const is = /* @__PURE__ */ new WeakSet();
function Ci(n = yn()) {
  return is.has(n);
}
function cp(n, t) {
  t ? is.add(n) : is.delete(n);
}
class Rt extends Me {
  constructor(e) {
    super(e);
    T(this, "__rowStriping");
    T(this, "__frozenColumnCount");
    T(this, "__frozenRowCount");
    T(this, "__colWidths");
    this.__rowStriping = !1, this.__frozenColumnCount = 0, this.__frozenRowCount = 0, this.__colWidths = void 0;
  }
  static getType() {
    return "table";
  }
  getColWidths() {
    return this.getLatest().__colWidths;
  }
  setColWidths(e) {
    const r = this.getWritable();
    return r.__colWidths = e, r;
  }
  static clone(e) {
    return new Rt(e.__key);
  }
  afterCloneFrom(e) {
    super.afterCloneFrom(e), this.__colWidths = e.__colWidths, this.__rowStriping = e.__rowStriping, this.__frozenColumnCount = e.__frozenColumnCount, this.__frozenRowCount = e.__frozenRowCount;
  }
  static importDOM() {
    return { table: (e) => ({ conversion: fp, priority: 1 }) };
  }
  static importJSON(e) {
    return Js().updateFromJSON(e);
  }
  updateFromJSON(e) {
    return super.updateFromJSON(e).setRowStriping(e.rowStriping || !1).setFrozenColumns(e.frozenColumnCount || 0).setFrozenRows(e.frozenRowCount || 0).setColWidths(e.colWidths);
  }
  exportJSON() {
    return { ...super.exportJSON(), colWidths: this.getColWidths(), frozenColumnCount: this.__frozenColumnCount ? this.__frozenColumnCount : void 0, frozenRowCount: this.__frozenRowCount ? this.__frozenRowCount : void 0, rowStriping: this.__rowStriping ? this.__rowStriping : void 0 };
  }
  extractWithChild(e, r, i) {
    return i === "html";
  }
  getDOMSlot(e) {
    const r = An(e) ? e : e.querySelector("table");
    return An(r) || U(229), super.getDOMSlot(e).withElement(r).withAfter(r.querySelector("colgroup"));
  }
  createDOM(e, r) {
    const i = document.createElement("table");
    this.__style && (i.style.cssText = this.__style);
    const o = document.createElement("colgroup");
    if (i.appendChild(o), cg(o), we(i, e.theme.table), this.updateTableElement(null, i, e), Ci(r)) {
      const s = document.createElement("div"), l = e.theme.tableScrollableWrapper;
      return l ? we(s, l) : s.style.cssText = "overflow-x: auto;", s.appendChild(i), this.updateTableWrapper(null, s, i, e), s;
    }
    return i;
  }
  updateTableWrapper(e, r, i, o) {
    this.__frozenColumnCount !== (e ? e.__frozenColumnCount : 0) && (function(s, l, a, u) {
      u > 0 ? (we(s, a.theme.tableFrozenColumn), l.setAttribute("data-lexical-frozen-column", "true")) : (At(s, a.theme.tableFrozenColumn), l.removeAttribute("data-lexical-frozen-column"));
    })(r, i, o, this.__frozenColumnCount), this.__frozenRowCount !== (e ? e.__frozenRowCount : 0) && (function(s, l, a, u) {
      u > 0 ? (we(s, a.theme.tableFrozenRow), l.setAttribute("data-lexical-frozen-row", "true")) : (At(s, a.theme.tableFrozenRow), l.removeAttribute("data-lexical-frozen-row"));
    })(r, i, o, this.__frozenRowCount);
  }
  updateTableElement(e, r, i) {
    this.__style !== (e ? e.__style : "") && (r.style.cssText = this.__style), this.__rowStriping !== (!!e && e.__rowStriping) && (function(o, s, l) {
      l ? (we(o, s.theme.tableRowStriping), o.setAttribute("data-lexical-row-striping", "true")) : (At(o, s.theme.tableRowStriping), o.removeAttribute("data-lexical-row-striping"));
    })(r, i, this.__rowStriping), (function(o, s, l, a) {
      const u = o.querySelector("colgroup");
      if (!u) return;
      const c = [];
      for (let d = 0; d < l; d++) {
        const f = document.createElement("col"), h = a && a[d];
        h && (f.style.width = `${h}px`), c.push(f);
      }
      u.replaceChildren(...c);
    })(r, 0, this.getColumnCount(), this.getColWidths()), wa(r, i, this.getFormatType());
  }
  updateDOM(e, r, i) {
    const o = this.getDOMSlot(r).element;
    return r === o === Ci() || (ie(s = r) && s.nodeName === "DIV" && this.updateTableWrapper(e, r, o, i), this.updateTableElement(e, o, i), !1);
    var s;
  }
  exportDOM(e) {
    const r = super.exportDOM(e), { element: i } = r;
    return { after: (o) => {
      if (r.after && (o = r.after(o)), !An(o) && ie(o) && (o = o.querySelector("table")), !An(o)) return null;
      wa(o, e._config, this.getFormatType());
      const [s] = kt(this, null, null), l = /* @__PURE__ */ new Map();
      for (const d of s) for (const f of d) {
        const h = f.cell.getKey();
        l.has(h) || l.set(h, { colSpan: f.cell.getColSpan(), startColumn: f.startColumn });
      }
      const a = /* @__PURE__ */ new Set();
      for (const d of o.querySelectorAll(":scope > tr > [data-temporary-table-cell-lexical-key]")) {
        const f = d.getAttribute("data-temporary-table-cell-lexical-key");
        if (f) {
          const h = l.get(f);
          if (d.removeAttribute("data-temporary-table-cell-lexical-key"), h) {
            l.delete(f);
            for (let g = 0; g < h.colSpan; g++) a.add(g + h.startColumn);
          }
        }
      }
      const u = o.querySelector(":scope > colgroup");
      if (u) {
        const d = Array.from(o.querySelectorAll(":scope > colgroup > col")).filter((f, h) => a.has(h));
        u.replaceChildren(...d);
      }
      const c = o.querySelectorAll(":scope > tr");
      if (c.length > 0) {
        const d = document.createElement("tbody");
        for (const f of c) d.appendChild(f);
        o.append(d);
      }
      return o;
    }, element: !An(i) && ie(i) ? i.querySelector("table") : i };
  }
  canBeEmpty() {
    return !1;
  }
  isShadowRoot() {
    return !0;
  }
  getCordsFromCellNode(e, r) {
    const { rows: i, domRows: o } = r;
    for (let s = 0; s < i; s++) {
      const l = o[s];
      if (l != null) for (let a = 0; a < l.length; a++) {
        const u = l[a];
        if (u == null) continue;
        const { elem: c } = u, d = rs(this, c);
        if (d !== null && e.is(d)) return { x: a, y: s };
      }
    }
    throw new Error("Cell not found in table.");
  }
  getDOMCellFromCords(e, r, i) {
    const { domRows: o } = i, s = o[r];
    if (s == null) return null;
    const l = s[e < s.length ? e : s.length - 1];
    return l ?? null;
  }
  getDOMCellFromCordsOrThrow(e, r, i) {
    const o = this.getDOMCellFromCords(e, r, i);
    if (!o) throw new Error("Cell not found at cords.");
    return o;
  }
  getCellNodeFromCords(e, r, i) {
    const o = this.getDOMCellFromCords(e, r, i);
    if (o == null) return null;
    const s = $e(o.elem);
    return W(s) ? s : null;
  }
  getCellNodeFromCordsOrThrow(e, r, i) {
    const o = this.getCellNodeFromCords(e, r, i);
    if (!o) throw new Error("Node at cords not TableCellNode.");
    return o;
  }
  getRowStriping() {
    return !!this.getLatest().__rowStriping;
  }
  setRowStriping(e) {
    const r = this.getWritable();
    return r.__rowStriping = e, r;
  }
  setFrozenColumns(e) {
    const r = this.getWritable();
    return r.__frozenColumnCount = e, r;
  }
  getFrozenColumns() {
    return this.getLatest().__frozenColumnCount;
  }
  setFrozenRows(e) {
    const r = this.getWritable();
    return r.__frozenRowCount = e, r;
  }
  getFrozenRows() {
    return this.getLatest().__frozenRowCount;
  }
  canSelectBefore() {
    return !0;
  }
  canIndent() {
    return !1;
  }
  getColumnCount() {
    const e = this.getFirstChild();
    if (!e) return 0;
    let r = 0;
    return e.getChildren().forEach((i) => {
      W(i) && (r += i.getColSpan());
    }), r;
  }
}
function dp(n, t) {
  const e = n.getElementByKey(t.getKey());
  return e === null && U(230), Ln(t, e);
}
function fp(n) {
  const t = Js();
  n.hasAttribute("data-lexical-row-striping") && t.setRowStriping(!0), n.hasAttribute("data-lexical-frozen-column") && t.setFrozenColumns(1), n.hasAttribute("data-lexical-frozen-row") && t.setFrozenRows(1);
  const e = n.querySelector(":scope > colgroup");
  if (e) {
    let r = [];
    for (const i of e.querySelectorAll(":scope > col")) {
      let o = i.style.width || "";
      if (!tn.test(o) && (o = i.getAttribute("width") || "", !/^\d+$/.test(o))) {
        r = void 0;
        break;
      }
      r.push(parseFloat(o));
    }
    r && t.setColWidths(r);
  }
  return { after: (r) => $c(r, ye), node: t };
}
function Js() {
  return je(new Rt());
}
function ce(n) {
  return n instanceof Rt;
}
function gp(n) {
  ye(n.getParent()) ? n.isEmpty() && n.append(V()) : n.remove();
}
function hp(n) {
  ce(n.getParent()) ? Oc(n, W) : n.remove();
}
function pp(n) {
  Oc(n, ye);
  const [t] = kt(n, null, null), e = t.reduce((s, l) => Math.max(s, l.length), 0), r = n.getChildren();
  for (let s = 0; s < t.length; ++s) {
    const l = r[s];
    if (!l) continue;
    ye(l) || U(254, l.constructor.name, l.getType());
    const a = t[s].reduce((u, c) => c ? 1 + u : u, 0);
    if (a !== e) for (let u = a; u < e; ++u) {
      const c = lt();
      c.append(V()), l.append(c);
    }
  }
  const i = n.getColWidths(), o = n.getColumnCount();
  if (i && i.length !== o) {
    let s;
    if (o < i.length) s = i.slice(0, o);
    else if (i.length > 0) {
      const l = i[i.length - 1];
      s = [...i, ...Array(o - i.length).fill(l)];
    }
    n.setColWidths(s);
  }
}
function mp(n) {
  if (n.detail < 3 || !it(n.target)) return !1;
  const t = $e(n.target);
  if (t === null) return !1;
  const e = H(t, (r) => N(r) && !r.isInline());
  return e === null ? !1 : !!W(e.getParent()) && (e.select(0), !0);
}
function _p() {
  const n = $();
  if (!A(n)) return !1;
  const t = Mn(n.anchor.getNode());
  if (t === null) return !1;
  const e = me();
  if (!e.is(t.getParent()) || e.getChildrenSize() !== 1) return !1;
  const [r] = kt(t, null, null);
  if (r.length === 0 || r[0].length === 0) return !1;
  const i = r[0][0];
  if (!i || !i.cell) return !1;
  const o = r[r.length - 1], s = o[o.length - 1];
  if (!s || !s.cell) return !1;
  const l = ts(t, i.cell, s.cell);
  return he(l), !0;
}
function yp(n) {
  return n.registerNodeTransform(Pt, (t) => {
    if (t.getColSpan() > 1 || t.getRowSpan() > 1) {
      const [, , e] = gt(t), [r] = Qe(e, t, t), i = r.length, o = r[0].length;
      let s = e.getFirstChild();
      ye(s) || U(175);
      const l = [];
      for (let a = 0; a < i; a++) {
        a !== 0 && (s = s.getNextSibling(), ye(s) || U(175));
        let u = null;
        for (let c = 0; c < o; c++) {
          const d = r[a][c], f = d.cell;
          if (d.startRow === a && d.startColumn === c) u = f, l.push(f);
          else if (f.getColSpan() > 1 || f.getRowSpan() > 1) {
            W(f) || U(176);
            const h = lt(f.__headerState);
            u !== null ? u.insertAfter(h) : Yg(s, h);
          }
        }
      }
      for (const a of l) a.setColSpan(1), a.setRowSpan(1);
    }
  });
}
function bp(n, t = !0) {
  const e = /* @__PURE__ */ new Map(), r = (o, s, l) => {
    const a = pn(o, l), u = sp(o, a, n, t);
    e.set(s, [u, a]);
  }, i = n.registerMutationListener(Rt, (o) => {
    n.getEditorState().read(() => {
      for (const [s, l] of o) {
        const a = e.get(s);
        if (l === "created" || l === "updated") {
          const { tableNode: u, tableElement: c } = ld(s);
          a === void 0 ? r(u, s, c) : c !== a[1] && (a[0].removeListeners(), e.delete(s), r(u, s, c));
        } else l === "destroyed" && a !== void 0 && (a[0].removeListeners(), e.delete(s));
      }
    }, { editor: n });
  }, { skipInitialization: !1 });
  return () => {
    i();
    for (const [, [o]] of e) o.removeListeners();
  };
}
function Sp(n, t) {
  n.hasNodes([Rt]) || U(255);
  const { hasNestedTables: e = bi(!1), hasFitNestedTables: r = bi(!1) } = t ?? {};
  return Ve(n.registerCommand(id, (i) => (function({ rows: o, columns: s, includeHeaders: l }, a) {
    const u = $() || yt();
    if (!u || !A(u) || !a && Mn(u.anchor.getNode())) return !1;
    const c = Yh(Number(o), Number(s), l);
    Jg(c);
    const d = c.getFirstDescendant();
    return P(d) && d.select(), !0;
  })(i, e.peek()), J), n.registerCommand(mu, (i, o) => n === o && (function(s, l, a) {
    const { nodes: u, selection: c } = s;
    if (!u.some((h) => ce(h) || Ig(h).some((g) => ce(g.node)))) return !1;
    const d = le(c), f = A(c);
    return f && H(c.anchor.getNode(), (h) => W(h)) !== null && H(c.focus.getNode(), (h) => W(h)) !== null || d ? u.length === 1 && ce(u[0]) ? (function(h, g) {
      const _ = g.getStartEndPoints(), p = le(g);
      if (_ === null) return !1;
      const [b, m] = _, [y, S, x] = gt(b), v = H(m.getNode(), (K) => W(K));
      if (!(W(y) && W(v) && ye(S) && ce(x))) return !1;
      const [w, E, C] = Qe(x, y, v), [k] = kt(h, null, null), R = w.length, L = R > 0 ? w[0].length : 0;
      let M = E.startRow, I = E.startColumn, q = k.length, ee = q > 0 ? k[0].length : 0;
      if (p) {
        const K = xi(w, E, C), oe = K.maxRow - K.minRow + 1, se = K.maxColumn - K.minColumn + 1;
        M = K.minRow, I = K.minColumn, q = Math.min(q, oe), ee = Math.min(ee, se);
      }
      let ge = !1;
      const G = Math.min(R, M + q) - 1, fe = Math.min(L, I + ee) - 1, Ee = /* @__PURE__ */ new Set();
      for (let K = M; K <= G; K++) for (let oe = I; oe <= fe; oe++) {
        const se = w[K][oe];
        Ee.has(se.cell.getKey()) || se.cell.__rowSpan === 1 && se.cell.__colSpan === 1 || (Qh(se.cell), Ee.add(se.cell.getKey()), ge = !0);
      }
      let [F] = kt(x.getWritable(), null, null);
      const B = q - R + M;
      for (let K = 0; K < B; K++)
        qh(F[R - 1][0].cell);
      const te = ee - L + I;
      for (let K = 0; K < te; K++)
        Vh(F[0][L - 1].cell, !0, !1);
      [F] = kt(x.getWritable(), null, null);
      for (let K = M; K < M + q; K++) for (let oe = I; oe < I + ee; oe++) {
        const se = K - M, Q = oe - I, be = k[se][Q];
        if (be.startRow !== se || be.startColumn !== Q) continue;
        const Te = be.cell;
        if (Te.__rowSpan !== 1 || Te.__colSpan !== 1) {
          const Je = [], Ed = Math.min(K + Te.__rowSpan, M + q) - 1, Td = Math.min(oe + Te.__colSpan, I + ee) - 1;
          for (let Gi = K; Gi <= Ed; Gi++) for (let Zi = oe; Zi <= Td; Zi++) {
            const Nd = F[Gi][Zi];
            Je.push(Nd.cell);
          }
          Zh(Je), ge = !0;
        }
        const { cell: He } = F[K][oe], Gt = Te.getBackgroundColor();
        Gt != null && He.setBackgroundColor(Gt);
        const Vi = He.getChildren();
        Te.getChildren().forEach((Je) => {
          P(Je) && V().append(Je), He.append(Je);
        }), Vi.forEach((Je) => Je.remove());
      }
      if (p && ge) {
        const [K] = kt(x.getWritable(), null, null);
        K[E.startRow][E.startColumn].cell.selectEnd();
      }
      return !0;
    })(u[0], c) : f && l.peek() ? (function(h, g, _) {
      const p = le(g) && !g.focus.getNode().is(g.anchor.getNode()), b = A(g) && W(g.anchor.getNode()) && !g.anchor.getNode().is(g.focus.getNode());
      if (p || b) return !0;
      if (!_) return !1;
      const m = g.focus.getNode(), y = H(m, W);
      if (!y) return !1;
      const S = dd(y);
      if (S === void 0) return !1;
      const x = (function(w) {
        const E = yn().getElementByKey(w.getKey());
        if (E === null) return 0;
        const C = window.getComputedStyle(E), k = C.getPropertyValue("padding-left") || "0px", R = C.getPropertyValue("padding-right") || "0px", L = C.getPropertyValue("border-left-width") || "0px", M = C.getPropertyValue("padding-right-width") || "0px";
        if (!(tn.test(k) && tn.test(R) && tn.test(L) && tn.test(M))) return 0;
        const I = parseFloat(k), q = parseFloat(R), ee = parseFloat(L), ge = parseFloat(M);
        return I + q + ee + ge;
      })(y), v = h.filter(ce);
      for (const w of v) fd(w, S, x);
      return !1;
    })(u, c, a.peek()) : !0 : !1;
  })(i, e, r), J), n.registerCommand(ci, _p, Ke), n.registerCommand(hs, mp, J), n.registerNodeTransform(Rt, pp), n.registerNodeTransform(Vn, hp), n.registerNodeTransform(Pt, gp));
}
function dd(n) {
  const t = od(n), e = es(n), r = t.getColWidths();
  if (!e || !r) return;
  const { columnIndex: i, colSpan: o } = e;
  let s = 0;
  for (let l = i; l < i + o; l++) s += r[l];
  return s;
}
function fd(n, t, e) {
  const r = n.getColWidths();
  if (!r) return n;
  const i = t - e, o = r.reduce((a, u) => a + u, 0);
  if (o <= i) return n;
  const s = i / o;
  n.setColWidths(r.map((a) => a * s));
  const l = n.getChildren().filter(ye);
  for (const a of l) {
    const u = a.getChildren().filter(W);
    for (const c of u) {
      const d = dd(c);
      if (d !== void 0) for (const f of c.getChildren().filter(ce)) fd(f, d, e);
    }
  }
}
function It(n, ...t) {
  const e = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
  r.append("code", n);
  for (const i of t) r.append("v", i);
  throw e.search = r.toString(), Error(`Minified Lexical error #${n}; visit ${e.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
function os(n) {
  let t = 1, e = n.getParent();
  for (; e != null; ) {
    if (Z(e)) {
      const r = e.getParent();
      if (Y(r)) {
        t++, e = r.getParent();
        continue;
      }
      It(40);
    }
    return t;
  }
  return t;
}
function ss(n) {
  let t = n.getParent();
  Y(t) || It(40);
  let e = t;
  for (; e !== null; ) e = e.getParent(), Y(e) && (t = e);
  return t;
}
function gd(n) {
  let t = [];
  const e = n.getChildren().filter(Z);
  for (let r = 0; r < e.length; r++) {
    const i = e[r], o = i.getFirstChild();
    Y(o) ? t = t.concat(gd(o)) : t.push(i);
  }
  return t;
}
function dt(n) {
  return Z(n) && Y(n.getFirstChild());
}
function Ea(n) {
  return tt().append(n);
}
function hd(n, t) {
  return Z(n) && (t.length === 0 || t.length === 1 && n.is(t[0]) && n.getChildrenSize() === 0);
}
function ls(n) {
  const t = $();
  if (t !== null) {
    let e = t.getNodes();
    if (A(t)) {
      const i = t.getStartEndPoints();
      i === null && It(143);
      const [o] = i, s = o.getNode(), l = s.getParent();
      if (ze(s)) {
        const a = s.getFirstChild();
        if (a) e = a.selectStart().getNodes();
        else {
          const u = V();
          s.append(u), e = u.select().getNodes();
        }
      } else if (hd(s, e)) {
        const a = qe(n);
        if (ze(l)) {
          s.replace(a);
          const u = tt();
          N(s) && (u.setFormat(s.getFormatType()), u.setIndent(s.getIndent())), a.append(u);
        } else if (Z(s)) {
          const u = s.getParentOrThrow();
          mn(a, u.getChildren()), u.replace(a);
        }
        return;
      }
    }
    const r = /* @__PURE__ */ new Set();
    for (let i = 0; i < e.length; i++) {
      const o = e[i];
      if (N(o) && o.isEmpty() && !Z(o) && !r.has(o.getKey())) {
        Ta(o, n);
        continue;
      }
      let s = nc(o) ? o.getParent() : Z(o) && o.isEmpty() ? o : null;
      for (; s != null; ) {
        const l = s.getKey();
        if (Y(s)) {
          if (!r.has(l)) {
            const a = qe(n);
            mn(a, s.getChildren()), s.replace(a), r.add(l);
          }
          break;
        }
        {
          const a = s.getParent();
          if (ze(a) && !r.has(l)) {
            r.add(l), Ta(s, n);
            break;
          }
          s = a;
        }
      }
    }
  }
}
function mn(n, t) {
  n.splice(n.getChildrenSize(), 0, t);
}
function Ta(n, t) {
  if (Y(n)) return n;
  const e = n.getPreviousSibling(), r = n.getNextSibling(), i = tt();
  let o;
  if (mn(i, n.getChildren()), Y(e) && t === e.getListType()) e.append(i), Y(r) && t === r.getListType() && (mn(e, r.getChildren()), r.remove()), o = e;
  else if (Y(r) && t === r.getListType()) r.getFirstChildOrThrow().insertBefore(i), o = r;
  else {
    const l = qe(t);
    l.append(i), n.replace(l), o = l;
  }
  i.setFormat(n.getFormatType()), i.setIndent(n.getIndent());
  const s = $();
  return A(s) && (o.getKey() === s.anchor.key && s.anchor.set(i.getKey(), s.anchor.offset, "element"), o.getKey() === s.focus.key && s.focus.set(i.getKey(), s.focus.offset, "element")), n.remove(), o;
}
function Ys(n, t) {
  const e = n.getLastChild(), r = t.getFirstChild();
  e && r && dt(e) && dt(r) && (Ys(e.getFirstChild(), r.getFirstChild()), r.remove());
  const i = t.getChildren();
  i.length > 0 && n.append(...i), t.remove();
}
function xp() {
  const n = $();
  if (A(n)) {
    const t = /* @__PURE__ */ new Set(), e = n.getNodes(), r = n.anchor.getNode();
    if (hd(r, e)) t.add(ss(r));
    else for (let i = 0; i < e.length; i++) {
      const o = e[i];
      if (nc(o)) {
        const s = jg(o, Gn);
        s != null && t.add(ss(s));
      }
    }
    for (const i of t) {
      let o = i;
      const s = gd(i);
      for (const l of s) {
        const a = V().setTextStyle(n.style).setTextFormat(n.format);
        mn(a, l.getChildren()), o.insertAfter(a), o = a, l.__key === n.anchor.key && Xe(n.anchor, Le(Pe(a, "next"))), l.__key === n.focus.key && Xe(n.focus, Le(Pe(a, "next"))), l.remove();
      }
      i.remove();
    }
  }
}
function pd(n) {
  const t = n.getListType() !== "check";
  let e = n.getStart();
  for (const r of n.getChildren()) Z(r) && (r.getValue() !== e && r.setValue(e), t && r.getLatest().__checked != null && r.setChecked(void 0), Y(r.getFirstChild()) || e++);
}
function vp(n) {
  const t = /* @__PURE__ */ new Set();
  if (dt(n) || t.has(n.getKey())) return;
  const e = n.getParent(), r = n.getNextSibling(), i = n.getPreviousSibling();
  if (dt(r) && dt(i)) {
    const o = i.getFirstChild();
    if (Y(o)) {
      o.append(n);
      const s = r.getFirstChild();
      Y(s) && (mn(o, s.getChildren()), r.remove(), t.add(r.getKey()));
    }
  } else if (dt(r)) {
    const o = r.getFirstChild();
    if (Y(o)) {
      const s = o.getFirstChild();
      s !== null && s.insertBefore(n);
    }
  } else if (dt(i)) {
    const o = i.getFirstChild();
    Y(o) && o.append(n);
  } else if (Y(e)) {
    const o = tt().setTextFormat(n.getTextFormat()).setTextStyle(n.getTextStyle()), s = qe(e.getListType()).setTextFormat(e.getTextFormat()).setTextStyle(e.getTextStyle());
    o.append(s), s.append(n), i ? i.insertAfter(o) : r ? r.insertBefore(o) : e.append(o);
  }
}
function Cp(n) {
  if (dt(n)) return;
  const t = n.getParent(), e = t ? t.getParent() : void 0;
  if (Y(e ? e.getParent() : void 0) && Z(e) && Y(t)) {
    const r = t ? t.getFirstChild() : void 0, i = t ? t.getLastChild() : void 0;
    if (n.is(r)) e.insertBefore(n), t.isEmpty() && e.remove();
    else if (n.is(i)) e.insertAfter(n), t.isEmpty() && e.remove();
    else {
      const o = t.getListType(), s = tt(), l = qe(o);
      s.append(l), n.getPreviousSiblings().forEach((c) => l.append(c));
      const a = tt(), u = qe(o);
      a.append(u), mn(u, n.getNextSiblings()), e.insertBefore(s), e.insertAfter(a), e.replace(n);
    }
  }
}
function wp(n = !1) {
  const t = $();
  if (!A(t) || !t.isCollapsed()) return !1;
  const e = t.anchor.getNode();
  let r = null;
  if (Z(e) && e.getChildrenSize() === 0) r = e;
  else if (P(e)) {
    const u = e.getParent();
    Z(u) && u.getChildren().every((c) => P(c) && c.getTextContent().trim() === "") && (r = u);
  }
  if (r === null) return !1;
  const i = ss(r), o = r.getParent();
  Y(o) || It(40);
  const s = o.getParent();
  let l;
  if (ze(s)) l = V(), i.insertAfter(l);
  else {
    if (!Z(s)) return !1;
    l = tt(), s.insertAfter(l);
  }
  l.setTextStyle(t.style).setTextFormat(t.format).select();
  const a = r.getNextSiblings();
  if (a.length > 0) {
    const u = n ? (function(d, f) {
      return d.getStart() + f.getIndexWithinParent();
    })(o, r) : 1, c = qe(o.getListType(), u);
    if (Z(l)) {
      const d = tt();
      d.append(c), l.insertAfter(d);
    } else l.insertAfter(c);
    c.append(...a);
  }
  return (function(u) {
    let c = u;
    for (; c.getNextSibling() == null && c.getPreviousSibling() == null; ) {
      const d = c.getParent();
      if (d == null || !Z(d) && !Y(d)) break;
      c = d;
    }
    c.remove();
  })(r), !0;
}
class Gn extends Me {
  constructor(e = 1, r = void 0, i) {
    super(i);
    T(this, "__value");
    T(this, "__checked");
    this.__value = e === void 0 ? 1 : e, this.__checked = r;
  }
  $config() {
    return this.config("listitem", { $transform: (e) => {
      if (e.__checked == null) return;
      const r = e.getParent();
      Y(r) && r.getListType() !== "check" && e.getChecked() != null && e.setChecked(void 0);
    }, extends: Me, importDOM: { li: () => ({ conversion: Ep, priority: 0 }) } });
  }
  afterCloneFrom(e) {
    super.afterCloneFrom(e), this.__value = e.__value, this.__checked = e.__checked;
  }
  createDOM(e) {
    const r = document.createElement("li");
    return this.updateListItemDOM(null, r, e), r;
  }
  updateListItemDOM(e, r, i) {
    (function(l, a, u) {
      const c = a.getParent();
      !Y(c) || c.getListType() !== "check" || Y(a.getFirstChild()) ? (l.removeAttribute("role"), l.removeAttribute("tabIndex"), l.removeAttribute("aria-checked")) : (l.setAttribute("role", "checkbox"), l.setAttribute("tabIndex", "-1"), u && a.__checked === u.__checked || l.setAttribute("aria-checked", a.getChecked() ? "true" : "false"));
    })(r, this, e), r.value = this.__value, (function(l, a, u) {
      const c = [], d = [], f = a.list, h = f ? f.listitem : void 0;
      let g;
      if (f && f.nested && (g = f.nested.listitem), h !== void 0 && c.push(...Yt(h)), f) {
        const _ = u.getParent(), p = Y(_) && _.getListType() === "check", b = u.getChecked();
        p && !b || d.push(f.listitemUnchecked), p && b || d.push(f.listitemChecked), p && c.push(b ? f.listitemChecked : f.listitemUnchecked);
      }
      if (g !== void 0) {
        const _ = Yt(g);
        u.getChildren().some((p) => Y(p)) ? c.push(..._) : d.push(..._);
      }
      d.length > 0 && At(l, ...d), c.length > 0 && we(l, ...c);
    })(r, i.theme, this);
    const o = e ? e.__style : "", s = this.__style;
    o !== s && (s === "" ? r.removeAttribute("style") : r.style.cssText = s), (function(l, a, u) {
      const c = ql(a.__textStyle);
      for (const d in c) l.style.setProperty(`--listitem-marker-${d}`, c[d]);
      if (u) for (const d in ql(u.__textStyle)) d in c || l.style.removeProperty(`--listitem-marker-${d}`);
    })(r, this, e);
  }
  updateDOM(e, r, i) {
    const o = r;
    return this.updateListItemDOM(e, o, i), !1;
  }
  updateFromJSON(e) {
    return super.updateFromJSON(e).setValue(e.value).setChecked(e.checked);
  }
  exportDOM(e) {
    const r = this.createDOM(e._config), i = this.getFormatType();
    i && (r.style.textAlign = i);
    const o = this.getDirection();
    return o && (r.dir = o), { element: r };
  }
  exportJSON() {
    return { ...super.exportJSON(), checked: this.getChecked(), value: this.getValue() };
  }
  append(...e) {
    for (let r = 0; r < e.length; r++) {
      const i = e[r];
      if (N(i) && this.canMergeWith(i)) {
        const o = i.getChildren();
        this.append(...o), i.remove();
      } else super.append(i);
    }
    return this;
  }
  replace(e, r) {
    if (Z(e)) return super.replace(e);
    this.setIndent(0);
    const i = this.getParentOrThrow();
    if (!Y(i)) return e;
    if (i.__first === this.getKey()) i.insertBefore(e);
    else if (i.__last === this.getKey()) i.insertAfter(e);
    else {
      const o = qe(i.getListType());
      let s = this.getNextSibling();
      for (; s; ) {
        const l = s;
        s = s.getNextSibling(), o.append(l);
      }
      i.insertAfter(e), e.insertAfter(o);
    }
    return r && (N(e) || It(139), this.getChildren().forEach((o) => {
      e.append(o);
    })), this.remove(), i.getChildrenSize() === 0 && i.remove(), e;
  }
  insertAfter(e, r = !0) {
    const i = this.getParentOrThrow();
    if (Y(i) || It(39), Z(e)) return super.insertAfter(e, r);
    const o = this.getNextSiblings();
    if (i.insertAfter(e, r), o.length !== 0) {
      const s = qe(i.getListType());
      o.forEach((l) => s.append(l)), e.insertAfter(s, r);
    }
    return e;
  }
  remove(e) {
    const r = this.getPreviousSibling(), i = this.getNextSibling();
    super.remove(e), r && i && dt(r) && dt(i) && (Ys(r.getFirstChild(), i.getFirstChild()), i.remove());
  }
  insertNewAfter(e, r = !0) {
    const i = tt().updateFromJSON(this.exportJSON()).setChecked(!this.getChecked() && void 0);
    return this.insertAfter(i, r), i;
  }
  collapseAtStart(e) {
    const r = V();
    this.getChildren().forEach((l) => r.append(l));
    const i = this.getParentOrThrow(), o = i.getParentOrThrow(), s = Z(o);
    if (i.getChildrenSize() === 1) if (s) i.remove(), o.select();
    else {
      i.insertBefore(r), i.remove();
      const l = e.anchor, a = e.focus, u = r.getKey();
      l.type === "element" && l.getNode().is(this) && l.set(u, l.offset, "element"), a.type === "element" && a.getNode().is(this) && a.set(u, a.offset, "element");
    }
    else i.insertBefore(r), this.remove();
    return !0;
  }
  getValue() {
    return this.getLatest().__value;
  }
  setValue(e) {
    const r = this.getWritable();
    return r.__value = e, r;
  }
  getChecked() {
    const e = this.getLatest();
    let r;
    const i = this.getParent();
    return Y(i) && (r = i.getListType()), r === "check" ? !!e.__checked : void 0;
  }
  setChecked(e) {
    const r = this.getWritable();
    return r.__checked = e, r;
  }
  toggleChecked() {
    const e = this.getWritable();
    return e.setChecked(!e.__checked);
  }
  getIndent() {
    const e = this.getParent();
    if (e === null || !this.isAttached()) return this.getLatest().__indent;
    let r = e.getParentOrThrow(), i = 0;
    for (; Z(r); ) r = r.getParentOrThrow().getParentOrThrow(), i++;
    return i;
  }
  setIndent(e) {
    typeof e != "number" && It(117), (e = Math.floor(e)) >= 0 || It(199);
    let r = this.getIndent();
    for (; r !== e; ) r < e ? (vp(this), r++) : (Cp(this), r--);
    return this;
  }
  canInsertAfter(e) {
    return Z(e);
  }
  canReplaceWith(e) {
    return Z(e);
  }
  canMergeWith(e) {
    return Z(e) || Yn(e);
  }
  extractWithChild(e, r) {
    if (!A(r)) return !1;
    const i = r.anchor.getNode(), o = r.focus.getNode();
    return this.isParentOf(i) && this.isParentOf(o) && this.getTextContent().length === r.getTextContent().length;
  }
  isParentRequired() {
    return !0;
  }
  createParentElementNode() {
    return qe("bullet");
  }
  canMergeWhenEmpty() {
    return !0;
  }
}
function Ep(n) {
  if (n.classList.contains("task-list-item")) {
    for (const e of n.children) if (e.tagName === "INPUT") return Na(e);
  }
  if (n.classList.contains("joplin-checkbox")) {
    for (const e of n.children) if (e.classList.contains("checkbox-wrapper") && e.children.length > 0 && e.children[0].tagName === "INPUT") return Na(e.children[0]);
  }
  const t = n.getAttribute("aria-checked");
  return { node: tt(t === "true" || t !== "false" && void 0) };
}
function Na(n) {
  return n.getAttribute("type") !== "checkbox" ? { node: null } : { node: tt(n.hasAttribute("checked")) };
}
function tt(n) {
  return je(new Gn(void 0, n));
}
function Z(n) {
  return n instanceof Gn;
}
class Ar extends Me {
  constructor(e = "number", r = 1, i) {
    super(i);
    T(this, "__tag");
    T(this, "__start");
    T(this, "__listType");
    const o = Np[e] || e;
    this.__listType = o, this.__tag = o === "number" ? "ol" : "ul", this.__start = r;
  }
  $config() {
    return this.config("list", { $transform: (e) => {
      (function(r) {
        const i = r.getNextSibling();
        Y(i) && r.getListType() === i.getListType() && Ys(r, i);
      })(e), pd(e);
    }, extends: Me, importDOM: { ol: () => ({ conversion: Aa, priority: 0 }), ul: () => ({ conversion: Aa, priority: 0 }) } });
  }
  afterCloneFrom(e) {
    super.afterCloneFrom(e), this.__listType = e.__listType, this.__tag = e.__tag, this.__start = e.__start;
  }
  getTag() {
    return this.getLatest().__tag;
  }
  setListType(e) {
    const r = this.getWritable();
    return r.__listType = e, r.__tag = e === "number" ? "ol" : "ul", r;
  }
  getListType() {
    return this.getLatest().__listType;
  }
  getStart() {
    return this.getLatest().__start;
  }
  setStart(e) {
    const r = this.getWritable();
    return r.__start = e, r;
  }
  createDOM(e, r) {
    const i = this.__tag, o = document.createElement(i);
    return this.__start !== 1 && o.setAttribute("start", String(this.__start)), o.__lexicalListType = this.__listType, ka(o, e.theme, this), o;
  }
  updateDOM(e, r, i) {
    return e.__tag !== this.__tag || e.__listType !== this.__listType || (ka(r, i.theme, this), e.__start !== this.__start && r.setAttribute("start", String(this.__start)), !1);
  }
  updateFromJSON(e) {
    return super.updateFromJSON(e).setListType(e.listType).setStart(e.start);
  }
  exportDOM(e) {
    const r = this.createDOM(e._config, e);
    return ie(r) && (this.__start !== 1 && r.setAttribute("start", String(this.__start)), this.__listType === "check" && r.setAttribute("__lexicalListType", "check")), { element: r };
  }
  exportJSON() {
    return { ...super.exportJSON(), listType: this.getListType(), start: this.getStart(), tag: this.getTag() };
  }
  canBeEmpty() {
    return !1;
  }
  canIndent() {
    return !1;
  }
  splice(e, r, i) {
    let o = i;
    for (let s = 0; s < i.length; s++) {
      const l = i[s];
      Z(l) || (o === i && (o = [...i]), o[s] = tt().append(!N(l) || Y(l) || l.isInline() ? l : _e(l.getTextContent())));
    }
    return super.splice(e, r, o);
  }
  extractWithChild(e) {
    return Z(e);
  }
}
function ka(n, t, e) {
  const r = [], i = [], o = t.list;
  if (o !== void 0) {
    const s = o[`${e.__tag}Depth`] || [], l = os(e) - 1, a = l % s.length, u = s[a], c = o[e.__tag];
    let d;
    const f = o.nested, h = o.checklist;
    if (f !== void 0 && f.list && (d = f.list), c !== void 0 && r.push(c), h !== void 0 && e.__listType === "check" && r.push(h), u !== void 0) {
      r.push(...Yt(u));
      for (let g = 0; g < s.length; g++) g !== a && i.push(e.__tag + g);
    }
    if (d !== void 0) {
      const g = Yt(d);
      l > 1 ? r.push(...g) : i.push(...g);
    }
  }
  i.length > 0 && At(n, ...i), r.length > 0 && we(n, ...r);
}
function Tp(n) {
  const t = [];
  for (let e = 0; e < n.length; e++) {
    const r = n[e];
    if (Z(r)) {
      t.push(r);
      const i = r.getChildren();
      i.length > 1 && i.forEach((o) => {
        Y(o) && t.push(Ea(o));
      });
    } else t.push(Ea(r));
  }
  return t;
}
function Aa(n) {
  const t = n.nodeName.toLowerCase();
  let e = null;
  return t === "ol" ? e = qe("number", n.start) : t === "ul" && (e = (function(r) {
    if (r.getAttribute("__lexicallisttype") === "check" || r.classList.contains("contains-task-list") || r.getAttribute("data-is-checklist") === "1") return !0;
    for (const i of r.childNodes) if (ie(i) && i.hasAttribute("aria-checked")) return !0;
    return !1;
  })(n) ? qe("check") : qe("bullet")), { after: Tp, node: e };
}
const Np = { ol: "number", ul: "bullet" };
function qe(n = "number", t = 1) {
  return je(new Ar(n, t));
}
function Y(n) {
  return n instanceof Ar;
}
const kp = z("INSERT_CHECK_LIST_COMMAND");
function Ap(n, t) {
  const e = t && t.disableTakeFocusOnClick || !1, r = (o) => {
    (function(s, l) {
      Fa(s, () => {
        if (ie(s.target)) {
          const a = s.target, u = As(a);
          u != null && u.isEditable() && u.update(() => {
            const c = $e(a);
            Z(c) && (l ? (_r(Ko), _r(Lu)) : a.focus(), c.toggleChecked());
          });
        }
      });
    })(o, e);
  }, i = (o) => {
    (function(s, l) {
      Fa(s, () => {
        s.preventDefault(), l && s.stopPropagation();
      });
    })(o, e);
  };
  return Ve(n.registerCommand(kp, () => (ls("check"), !0), Ke), n.registerCommand(Pi, (o) => Oa(o, n, !1), Ke), n.registerCommand($i, (o) => Oa(o, n, !0), Ke), n.registerCommand(Li, () => {
    if (as() != null) {
      const o = n.getRootElement();
      return o != null && o.focus(), !0;
    }
    return !1;
  }, Ke), n.registerCommand(ms, (o) => {
    const s = as();
    return !(s == null || !n.isEditable()) && (n.update(() => {
      const l = $e(s);
      Z(l) && (o.preventDefault(), l.toggleChecked());
    }), !0);
  }, Ke), n.registerCommand(Ri, (o) => n.getEditorState().read(() => {
    const s = $();
    if (A(s) && s.isCollapsed()) {
      const { anchor: l } = s, a = l.type === "element";
      if (a || l.offset === 0) {
        const u = l.getNode(), c = H(u, (d) => N(d) && !d.isInline());
        if (Z(c)) {
          const d = c.getParent();
          if (Y(d) && d.getListType() === "check" && (a || c.getFirstDescendant() === u)) {
            const f = n.getElementByKey(c.__key);
            if (f != null && document.activeElement !== f) return f.focus(), o.preventDefault(), !0;
          }
        }
      }
    }
    return !1;
  }), Ke), n.registerRootListener((o, s) => {
    o !== null && (o.addEventListener("click", r), o.addEventListener("pointerdown", i, { capture: !0 }), o.addEventListener("mousedown", i, { capture: !0 }), o.addEventListener("touchstart", i, { capture: !0, passive: !1 })), s !== null && (s.removeEventListener("click", r), s.removeEventListener("pointerdown", i, { capture: !0 }), s.removeEventListener("mousedown", i, { capture: !0 }), s.removeEventListener("touchstart", i, { capture: !0 }));
  }));
}
function Fa(n, t) {
  const e = n.target;
  if (!ie(e)) return;
  const r = e.firstChild;
  if (ie(r) && (r.tagName === "UL" || r.tagName === "OL")) return;
  const i = e.parentNode;
  if (!i || i.__lexicalListType !== "check") return;
  let o = null, s = null;
  if ("clientX" in n) o = n.clientX;
  else if ("touches" in n) {
    const f = n.touches;
    f.length > 0 && (o = f[0].clientX, s = "touch");
  }
  if (o == null) return;
  const l = e.getBoundingClientRect(), a = o / qg(e), u = window.getComputedStyle ? window.getComputedStyle(e, "::before") : { width: "0px" }, c = parseFloat(u.width), d = s === "touch" || n.pointerType === "touch" ? 32 : 0;
  (e.dir === "rtl" ? a < l.right + d && a > l.right - c - d : a > l.left - d && a < l.left + c + d) && t();
}
function as() {
  const n = document.activeElement;
  return ie(n) && n.tagName === "LI" && n.parentNode != null && n.parentNode.__lexicalListType === "check" ? n : null;
}
function Oa(n, t, e) {
  const r = as();
  return r != null && t.update(() => {
    const i = $e(r);
    if (!Z(i)) return;
    const o = (function(s, l) {
      let a = l ? s.getPreviousSibling() : s.getNextSibling(), u = s;
      for (; a == null && Z(u); ) u = u.getParentOrThrow().getParent(), u != null && (a = l ? u.getPreviousSibling() : u.getNextSibling());
      for (; Z(a); ) {
        const c = l ? a.getLastChild() : a.getFirstChild();
        if (!Y(c)) return a;
        a = l ? c.getLastChild() : c.getFirstChild();
      }
      return null;
    })(i, e);
    if (o != null) {
      o.selectStart();
      const s = t.getElementByKey(o.__key);
      s != null && (n.preventDefault(), setTimeout(() => {
        s.focus();
      }, 0));
    }
  }), !1;
}
const Fp = z("UPDATE_LIST_START_COMMAND"), md = z("INSERT_UNORDERED_LIST_COMMAND"), _d = z("INSERT_ORDERED_LIST_COMMAND"), Op = z("REMOVE_LIST_COMMAND");
function Ra(n, t) {
  return Ve(n.registerCommand(_d, () => (ls("number"), !0), Ke), n.registerCommand(Fp, (e) => {
    const { listNodeKey: r, newStart: i } = e, o = de(r);
    return !!Y(o) && (o.getListType() === "number" && (o.setStart(i), pd(o)), !0);
  }, Ke), n.registerCommand(md, () => (ls("bullet"), !0), Ke), n.registerCommand(Op, () => (xp(), !0), Ke), n.registerCommand(an, () => wp(!!(t && t.restoreNumbering)), Ke), n.registerNodeTransform(Gn, (e) => {
    const r = e.getFirstChild();
    if (r) {
      if (P(r)) {
        const i = r.getStyle(), o = r.getFormat();
        e.getTextStyle() !== i && e.setTextStyle(i), e.getTextFormat() !== o && e.setTextFormat(o);
      }
    } else {
      const i = $();
      A(i) && (i.style !== e.getTextStyle() || i.format !== e.getTextFormat()) && i.isCollapsed() && e.is(i.anchor.getNode()) && e.setTextStyle(i.style).setTextFormat(i.format);
    }
  }), n.registerNodeTransform(bt, (e) => {
    const r = e.getParent();
    if (Z(r) && e.is(r.getFirstChild())) {
      const i = e.getStyle(), o = e.getFormat();
      i === r.getTextStyle() && o === r.getTextFormat() || r.setTextStyle(i).setTextFormat(o);
    }
  }));
}
function Rp(n) {
  const t = (e) => {
    const r = e.getParent();
    if (Y(e.getFirstChild()) || !Y(r)) return;
    const i = H(e, (o) => Z(o) && Y(o.getParent()) && Z(o.getPreviousSibling()));
    if (i === null && e.getIndent() > 0) e.setIndent(0);
    else if (Z(i)) {
      const o = i.getPreviousSibling();
      if (Z(o)) {
        const s = (function(a) {
          let u = a, c = u.getFirstChild();
          for (; Y(c); ) {
            const d = c.getLastChild();
            if (!Z(d)) break;
            u = d, c = u.getFirstChild();
          }
          return u;
        })(o), l = s.getParent();
        if (Y(l)) {
          const a = os(l);
          a + 1 < os(r) && e.setIndent(a);
        }
      }
    }
  };
  return n.registerNodeTransform(Ar, (e) => {
    const r = [e];
    for (; r.length > 0; ) {
      const i = r.shift();
      if (Y(i)) {
        for (const o of i.getChildren()) if (Z(o)) {
          t(o);
          const s = o.getFirstChild();
          Y(s) && r.push(s);
        }
      }
    }
  });
}
var yo = { exports: {} }, $a;
function $p() {
  return $a || ($a = 1, (function(n) {
    var t = typeof window < "u" ? window : typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope ? self : {};
    /**
     * Prism: Lightweight, robust, elegant syntax highlighting
     *
     * @license MIT <https://opensource.org/licenses/MIT>
     * @author Lea Verou <https://lea.verou.me>
     * @namespace
     * @public
     */
    var e = (function(r) {
      var i = /(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i, o = 0, s = {}, l = {
        /**
         * By default, Prism will attempt to highlight all code elements (by calling {@link Prism.highlightAll}) on the
         * current page after the page finished loading. This might be a problem if e.g. you wanted to asynchronously load
         * additional languages or plugins yourself.
         *
         * By setting this value to `true`, Prism will not automatically highlight all code elements on the page.
         *
         * You obviously have to change this value before the automatic highlighting started. To do this, you can add an
         * empty Prism object into the global scope before loading the Prism script like this:
         *
         * ```js
         * window.Prism = window.Prism || {};
         * Prism.manual = true;
         * // add a new <script> to load Prism's script
         * ```
         *
         * @default false
         * @type {boolean}
         * @memberof Prism
         * @public
         */
        manual: r.Prism && r.Prism.manual,
        /**
         * By default, if Prism is in a web worker, it assumes that it is in a worker it created itself, so it uses
         * `addEventListener` to communicate with its parent instance. However, if you're using Prism manually in your
         * own worker, you don't want it to do this.
         *
         * By setting this value to `true`, Prism will not add its own listeners to the worker.
         *
         * You obviously have to change this value before Prism executes. To do this, you can add an
         * empty Prism object into the global scope before loading the Prism script like this:
         *
         * ```js
         * window.Prism = window.Prism || {};
         * Prism.disableWorkerMessageHandler = true;
         * // Load Prism's script
         * ```
         *
         * @default false
         * @type {boolean}
         * @memberof Prism
         * @public
         */
        disableWorkerMessageHandler: r.Prism && r.Prism.disableWorkerMessageHandler,
        /**
         * A namespace for utility methods.
         *
         * All function in this namespace that are not explicitly marked as _public_ are for __internal use only__ and may
         * change or disappear at any time.
         *
         * @namespace
         * @memberof Prism
         */
        util: {
          encode: function m(y) {
            return y instanceof a ? new a(y.type, m(y.content), y.alias) : Array.isArray(y) ? y.map(m) : y.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\u00a0/g, " ");
          },
          /**
           * Returns the name of the type of the given value.
           *
           * @param {any} o
           * @returns {string}
           * @example
           * type(null)      === 'Null'
           * type(undefined) === 'Undefined'
           * type(123)       === 'Number'
           * type('foo')     === 'String'
           * type(true)      === 'Boolean'
           * type([1, 2])    === 'Array'
           * type({})        === 'Object'
           * type(String)    === 'Function'
           * type(/abc+/)    === 'RegExp'
           */
          type: function(m) {
            return Object.prototype.toString.call(m).slice(8, -1);
          },
          /**
           * Returns a unique number for the given object. Later calls will still return the same number.
           *
           * @param {Object} obj
           * @returns {number}
           */
          objId: function(m) {
            return m.__id || Object.defineProperty(m, "__id", { value: ++o }), m.__id;
          },
          /**
           * Creates a deep clone of the given object.
           *
           * The main intended use of this function is to clone language definitions.
           *
           * @param {T} o
           * @param {Record<number, any>} [visited]
           * @returns {T}
           * @template T
           */
          clone: function m(y, S) {
            S = S || {};
            var x, v;
            switch (l.util.type(y)) {
              case "Object":
                if (v = l.util.objId(y), S[v])
                  return S[v];
                x = /** @type {Record<string, any>} */
                {}, S[v] = x;
                for (var w in y)
                  y.hasOwnProperty(w) && (x[w] = m(y[w], S));
                return (
                  /** @type {any} */
                  x
                );
              case "Array":
                return v = l.util.objId(y), S[v] ? S[v] : (x = [], S[v] = x, /** @type {Array} */
                /** @type {any} */
                y.forEach(function(E, C) {
                  x[C] = m(E, S);
                }), /** @type {any} */
                x);
              default:
                return y;
            }
          },
          /**
           * Returns the Prism language of the given element set by a `language-xxxx` or `lang-xxxx` class.
           *
           * If no language is set for the element or the element is `null` or `undefined`, `none` will be returned.
           *
           * @param {Element} element
           * @returns {string}
           */
          getLanguage: function(m) {
            for (; m; ) {
              var y = i.exec(m.className);
              if (y)
                return y[1].toLowerCase();
              m = m.parentElement;
            }
            return "none";
          },
          /**
           * Sets the Prism `language-xxxx` class of the given element.
           *
           * @param {Element} element
           * @param {string} language
           * @returns {void}
           */
          setLanguage: function(m, y) {
            m.className = m.className.replace(RegExp(i, "gi"), ""), m.classList.add("language-" + y);
          },
          /**
           * Returns the script element that is currently executing.
           *
           * This does __not__ work for line script element.
           *
           * @returns {HTMLScriptElement | null}
           */
          currentScript: function() {
            if (typeof document > "u")
              return null;
            if (document.currentScript && document.currentScript.tagName === "SCRIPT")
              return (
                /** @type {any} */
                document.currentScript
              );
            try {
              throw new Error();
            } catch (x) {
              var m = (/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(x.stack) || [])[1];
              if (m) {
                var y = document.getElementsByTagName("script");
                for (var S in y)
                  if (y[S].src == m)
                    return y[S];
              }
              return null;
            }
          },
          /**
           * Returns whether a given class is active for `element`.
           *
           * The class can be activated if `element` or one of its ancestors has the given class and it can be deactivated
           * if `element` or one of its ancestors has the negated version of the given class. The _negated version_ of the
           * given class is just the given class with a `no-` prefix.
           *
           * Whether the class is active is determined by the closest ancestor of `element` (where `element` itself is
           * closest ancestor) that has the given class or the negated version of it. If neither `element` nor any of its
           * ancestors have the given class or the negated version of it, then the default activation will be returned.
           *
           * In the paradoxical situation where the closest ancestor contains __both__ the given class and the negated
           * version of it, the class is considered active.
           *
           * @param {Element} element
           * @param {string} className
           * @param {boolean} [defaultActivation=false]
           * @returns {boolean}
           */
          isActive: function(m, y, S) {
            for (var x = "no-" + y; m; ) {
              var v = m.classList;
              if (v.contains(y))
                return !0;
              if (v.contains(x))
                return !1;
              m = m.parentElement;
            }
            return !!S;
          }
        },
        /**
         * This namespace contains all currently loaded languages and the some helper functions to create and modify languages.
         *
         * @namespace
         * @memberof Prism
         * @public
         */
        languages: {
          /**
           * The grammar for plain, unformatted text.
           */
          plain: s,
          plaintext: s,
          text: s,
          txt: s,
          /**
           * Creates a deep copy of the language with the given id and appends the given tokens.
           *
           * If a token in `redef` also appears in the copied language, then the existing token in the copied language
           * will be overwritten at its original position.
           *
           * ## Best practices
           *
           * Since the position of overwriting tokens (token in `redef` that overwrite tokens in the copied language)
           * doesn't matter, they can technically be in any order. However, this can be confusing to others that trying to
           * understand the language definition because, normally, the order of tokens matters in Prism grammars.
           *
           * Therefore, it is encouraged to order overwriting tokens according to the positions of the overwritten tokens.
           * Furthermore, all non-overwriting tokens should be placed after the overwriting ones.
           *
           * @param {string} id The id of the language to extend. This has to be a key in `Prism.languages`.
           * @param {Grammar} redef The new tokens to append.
           * @returns {Grammar} The new language created.
           * @public
           * @example
           * Prism.languages['css-with-colors'] = Prism.languages.extend('css', {
           *     // Prism.languages.css already has a 'comment' token, so this token will overwrite CSS' 'comment' token
           *     // at its original position
           *     'comment': { ... },
           *     // CSS doesn't have a 'color' token, so this token will be appended
           *     'color': /\b(?:red|green|blue)\b/
           * });
           */
          extend: function(m, y) {
            var S = l.util.clone(l.languages[m]);
            for (var x in y)
              S[x] = y[x];
            return S;
          },
          /**
           * Inserts tokens _before_ another token in a language definition or any other grammar.
           *
           * ## Usage
           *
           * This helper method makes it easy to modify existing languages. For example, the CSS language definition
           * not only defines CSS highlighting for CSS documents, but also needs to define highlighting for CSS embedded
           * in HTML through `<style>` elements. To do this, it needs to modify `Prism.languages.markup` and add the
           * appropriate tokens. However, `Prism.languages.markup` is a regular JavaScript object literal, so if you do
           * this:
           *
           * ```js
           * Prism.languages.markup.style = {
           *     // token
           * };
           * ```
           *
           * then the `style` token will be added (and processed) at the end. `insertBefore` allows you to insert tokens
           * before existing tokens. For the CSS example above, you would use it like this:
           *
           * ```js
           * Prism.languages.insertBefore('markup', 'cdata', {
           *     'style': {
           *         // token
           *     }
           * });
           * ```
           *
           * ## Special cases
           *
           * If the grammars of `inside` and `insert` have tokens with the same name, the tokens in `inside`'s grammar
           * will be ignored.
           *
           * This behavior can be used to insert tokens after `before`:
           *
           * ```js
           * Prism.languages.insertBefore('markup', 'comment', {
           *     'comment': Prism.languages.markup.comment,
           *     // tokens after 'comment'
           * });
           * ```
           *
           * ## Limitations
           *
           * The main problem `insertBefore` has to solve is iteration order. Since ES2015, the iteration order for object
           * properties is guaranteed to be the insertion order (except for integer keys) but some browsers behave
           * differently when keys are deleted and re-inserted. So `insertBefore` can't be implemented by temporarily
           * deleting properties which is necessary to insert at arbitrary positions.
           *
           * To solve this problem, `insertBefore` doesn't actually insert the given tokens into the target object.
           * Instead, it will create a new object and replace all references to the target object with the new one. This
           * can be done without temporarily deleting properties, so the iteration order is well-defined.
           *
           * However, only references that can be reached from `Prism.languages` or `insert` will be replaced. I.e. if
           * you hold the target object in a variable, then the value of the variable will not change.
           *
           * ```js
           * var oldMarkup = Prism.languages.markup;
           * var newMarkup = Prism.languages.insertBefore('markup', 'comment', { ... });
           *
           * assert(oldMarkup !== Prism.languages.markup);
           * assert(newMarkup === Prism.languages.markup);
           * ```
           *
           * @param {string} inside The property of `root` (e.g. a language id in `Prism.languages`) that contains the
           * object to be modified.
           * @param {string} before The key to insert before.
           * @param {Grammar} insert An object containing the key-value pairs to be inserted.
           * @param {Object<string, any>} [root] The object containing `inside`, i.e. the object that contains the
           * object to be modified.
           *
           * Defaults to `Prism.languages`.
           * @returns {Grammar} The new grammar object.
           * @public
           */
          insertBefore: function(m, y, S, x) {
            x = x || /** @type {any} */
            l.languages;
            var v = x[m], w = {};
            for (var E in v)
              if (v.hasOwnProperty(E)) {
                if (E == y)
                  for (var C in S)
                    S.hasOwnProperty(C) && (w[C] = S[C]);
                S.hasOwnProperty(E) || (w[E] = v[E]);
              }
            var k = x[m];
            return x[m] = w, l.languages.DFS(l.languages, function(R, L) {
              L === k && R != m && (this[R] = w);
            }), w;
          },
          // Traverse a language definition with Depth First Search
          DFS: function m(y, S, x, v) {
            v = v || {};
            var w = l.util.objId;
            for (var E in y)
              if (y.hasOwnProperty(E)) {
                S.call(y, E, y[E], x || E);
                var C = y[E], k = l.util.type(C);
                k === "Object" && !v[w(C)] ? (v[w(C)] = !0, m(C, S, null, v)) : k === "Array" && !v[w(C)] && (v[w(C)] = !0, m(C, S, E, v));
              }
          }
        },
        plugins: {},
        /**
         * This is the most high-level function in Prism’s API.
         * It fetches all the elements that have a `.language-xxxx` class and then calls {@link Prism.highlightElement} on
         * each one of them.
         *
         * This is equivalent to `Prism.highlightAllUnder(document, async, callback)`.
         *
         * @param {boolean} [async=false] Same as in {@link Prism.highlightAllUnder}.
         * @param {HighlightCallback} [callback] Same as in {@link Prism.highlightAllUnder}.
         * @memberof Prism
         * @public
         */
        highlightAll: function(m, y) {
          l.highlightAllUnder(document, m, y);
        },
        /**
         * Fetches all the descendants of `container` that have a `.language-xxxx` class and then calls
         * {@link Prism.highlightElement} on each one of them.
         *
         * The following hooks will be run:
         * 1. `before-highlightall`
         * 2. `before-all-elements-highlight`
         * 3. All hooks of {@link Prism.highlightElement} for each element.
         *
         * @param {ParentNode} container The root element, whose descendants that have a `.language-xxxx` class will be highlighted.
         * @param {boolean} [async=false] Whether each element is to be highlighted asynchronously using Web Workers.
         * @param {HighlightCallback} [callback] An optional callback to be invoked on each element after its highlighting is done.
         * @memberof Prism
         * @public
         */
        highlightAllUnder: function(m, y, S) {
          var x = {
            callback: S,
            container: m,
            selector: 'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code'
          };
          l.hooks.run("before-highlightall", x), x.elements = Array.prototype.slice.apply(x.container.querySelectorAll(x.selector)), l.hooks.run("before-all-elements-highlight", x);
          for (var v = 0, w; w = x.elements[v++]; )
            l.highlightElement(w, y === !0, x.callback);
        },
        /**
         * Highlights the code inside a single element.
         *
         * The following hooks will be run:
         * 1. `before-sanity-check`
         * 2. `before-highlight`
         * 3. All hooks of {@link Prism.highlight}. These hooks will be run by an asynchronous worker if `async` is `true`.
         * 4. `before-insert`
         * 5. `after-highlight`
         * 6. `complete`
         *
         * Some the above hooks will be skipped if the element doesn't contain any text or there is no grammar loaded for
         * the element's language.
         *
         * @param {Element} element The element containing the code.
         * It must have a class of `language-xxxx` to be processed, where `xxxx` is a valid language identifier.
         * @param {boolean} [async=false] Whether the element is to be highlighted asynchronously using Web Workers
         * to improve performance and avoid blocking the UI when highlighting very large chunks of code. This option is
         * [disabled by default](https://prismjs.com/faq.html#why-is-asynchronous-highlighting-disabled-by-default).
         *
         * Note: All language definitions required to highlight the code must be included in the main `prism.js` file for
         * asynchronous highlighting to work. You can build your own bundle on the
         * [Download page](https://prismjs.com/download.html).
         * @param {HighlightCallback} [callback] An optional callback to be invoked after the highlighting is done.
         * Mostly useful when `async` is `true`, since in that case, the highlighting is done asynchronously.
         * @memberof Prism
         * @public
         */
        highlightElement: function(m, y, S) {
          var x = l.util.getLanguage(m), v = l.languages[x];
          l.util.setLanguage(m, x);
          var w = m.parentElement;
          w && w.nodeName.toLowerCase() === "pre" && l.util.setLanguage(w, x);
          var E = m.textContent, C = {
            element: m,
            language: x,
            grammar: v,
            code: E
          };
          function k(L) {
            C.highlightedCode = L, l.hooks.run("before-insert", C), C.element.innerHTML = C.highlightedCode, l.hooks.run("after-highlight", C), l.hooks.run("complete", C), S && S.call(C.element);
          }
          if (l.hooks.run("before-sanity-check", C), w = C.element.parentElement, w && w.nodeName.toLowerCase() === "pre" && !w.hasAttribute("tabindex") && w.setAttribute("tabindex", "0"), !C.code) {
            l.hooks.run("complete", C), S && S.call(C.element);
            return;
          }
          if (l.hooks.run("before-highlight", C), !C.grammar) {
            k(l.util.encode(C.code));
            return;
          }
          if (y && r.Worker) {
            var R = new Worker(l.filename);
            R.onmessage = function(L) {
              k(L.data);
            }, R.postMessage(JSON.stringify({
              language: C.language,
              code: C.code,
              immediateClose: !0
            }));
          } else
            k(l.highlight(C.code, C.grammar, C.language));
        },
        /**
         * Low-level function, only use if you know what you’re doing. It accepts a string of text as input
         * and the language definitions to use, and returns a string with the HTML produced.
         *
         * The following hooks will be run:
         * 1. `before-tokenize`
         * 2. `after-tokenize`
         * 3. `wrap`: On each {@link Token}.
         *
         * @param {string} text A string with the code to be highlighted.
         * @param {Grammar} grammar An object containing the tokens to use.
         *
         * Usually a language definition like `Prism.languages.markup`.
         * @param {string} language The name of the language definition passed to `grammar`.
         * @returns {string} The highlighted HTML.
         * @memberof Prism
         * @public
         * @example
         * Prism.highlight('var foo = true;', Prism.languages.javascript, 'javascript');
         */
        highlight: function(m, y, S) {
          var x = {
            code: m,
            grammar: y,
            language: S
          };
          if (l.hooks.run("before-tokenize", x), !x.grammar)
            throw new Error('The language "' + x.language + '" has no grammar.');
          return x.tokens = l.tokenize(x.code, x.grammar), l.hooks.run("after-tokenize", x), a.stringify(l.util.encode(x.tokens), x.language);
        },
        /**
         * This is the heart of Prism, and the most low-level function you can use. It accepts a string of text as input
         * and the language definitions to use, and returns an array with the tokenized code.
         *
         * When the language definition includes nested tokens, the function is called recursively on each of these tokens.
         *
         * This method could be useful in other contexts as well, as a very crude parser.
         *
         * @param {string} text A string with the code to be highlighted.
         * @param {Grammar} grammar An object containing the tokens to use.
         *
         * Usually a language definition like `Prism.languages.markup`.
         * @returns {TokenStream} An array of strings and tokens, a token stream.
         * @memberof Prism
         * @public
         * @example
         * let code = `var foo = 0;`;
         * let tokens = Prism.tokenize(code, Prism.languages.javascript);
         * tokens.forEach(token => {
         *     if (token instanceof Prism.Token && token.type === 'number') {
         *         console.log(`Found numeric literal: ${token.content}`);
         *     }
         * });
         */
        tokenize: function(m, y) {
          var S = y.rest;
          if (S) {
            for (var x in S)
              y[x] = S[x];
            delete y.rest;
          }
          var v = new d();
          return f(v, v.head, m), c(m, v, y, v.head, 0), g(v);
        },
        /**
         * @namespace
         * @memberof Prism
         * @public
         */
        hooks: {
          all: {},
          /**
           * Adds the given callback to the list of callbacks for the given hook.
           *
           * The callback will be invoked when the hook it is registered for is run.
           * Hooks are usually directly run by a highlight function but you can also run hooks yourself.
           *
           * One callback function can be registered to multiple hooks and the same hook multiple times.
           *
           * @param {string} name The name of the hook.
           * @param {HookCallback} callback The callback function which is given environment variables.
           * @public
           */
          add: function(m, y) {
            var S = l.hooks.all;
            S[m] = S[m] || [], S[m].push(y);
          },
          /**
           * Runs a hook invoking all registered callbacks with the given environment variables.
           *
           * Callbacks will be invoked synchronously and in the order in which they were registered.
           *
           * @param {string} name The name of the hook.
           * @param {Object<string, any>} env The environment variables of the hook passed to all callbacks registered.
           * @public
           */
          run: function(m, y) {
            var S = l.hooks.all[m];
            if (!(!S || !S.length))
              for (var x = 0, v; v = S[x++]; )
                v(y);
          }
        },
        Token: a
      };
      r.Prism = l;
      function a(m, y, S, x) {
        this.type = m, this.content = y, this.alias = S, this.length = (x || "").length | 0;
      }
      a.stringify = function m(y, S) {
        if (typeof y == "string")
          return y;
        if (Array.isArray(y)) {
          var x = "";
          return y.forEach(function(k) {
            x += m(k, S);
          }), x;
        }
        var v = {
          type: y.type,
          content: m(y.content, S),
          tag: "span",
          classes: ["token", y.type],
          attributes: {},
          language: S
        }, w = y.alias;
        w && (Array.isArray(w) ? Array.prototype.push.apply(v.classes, w) : v.classes.push(w)), l.hooks.run("wrap", v);
        var E = "";
        for (var C in v.attributes)
          E += " " + C + '="' + (v.attributes[C] || "").replace(/"/g, "&quot;") + '"';
        return "<" + v.tag + ' class="' + v.classes.join(" ") + '"' + E + ">" + v.content + "</" + v.tag + ">";
      };
      function u(m, y, S, x) {
        m.lastIndex = y;
        var v = m.exec(S);
        if (v && x && v[1]) {
          var w = v[1].length;
          v.index += w, v[0] = v[0].slice(w);
        }
        return v;
      }
      function c(m, y, S, x, v, w) {
        for (var E in S)
          if (!(!S.hasOwnProperty(E) || !S[E])) {
            var C = S[E];
            C = Array.isArray(C) ? C : [C];
            for (var k = 0; k < C.length; ++k) {
              if (w && w.cause == E + "," + k)
                return;
              var R = C[k], L = R.inside, M = !!R.lookbehind, I = !!R.greedy, q = R.alias;
              if (I && !R.pattern.global) {
                var ee = R.pattern.toString().match(/[imsuy]*$/)[0];
                R.pattern = RegExp(R.pattern.source, ee + "g");
              }
              for (var ge = R.pattern || R, G = x.next, fe = v; G !== y.tail && !(w && fe >= w.reach); fe += G.value.length, G = G.next) {
                var Ee = G.value;
                if (y.length > m.length)
                  return;
                if (!(Ee instanceof a)) {
                  var F = 1, B;
                  if (I) {
                    if (B = u(ge, fe, m, M), !B || B.index >= m.length)
                      break;
                    var se = B.index, te = B.index + B[0].length, K = fe;
                    for (K += G.value.length; se >= K; )
                      G = G.next, K += G.value.length;
                    if (K -= G.value.length, fe = K, G.value instanceof a)
                      continue;
                    for (var oe = G; oe !== y.tail && (K < te || typeof oe.value == "string"); oe = oe.next)
                      F++, K += oe.value.length;
                    F--, Ee = m.slice(fe, K), B.index -= fe;
                  } else if (B = u(ge, 0, Ee, M), !B)
                    continue;
                  var se = B.index, Q = B[0], be = Ee.slice(0, se), Te = Ee.slice(se + Q.length), He = fe + Ee.length;
                  w && He > w.reach && (w.reach = He);
                  var Gt = G.prev;
                  be && (Gt = f(y, Gt, be), fe += be.length), h(y, Gt, F);
                  var Vi = new a(E, L ? l.tokenize(Q, L) : Q, q, Q);
                  if (G = f(y, Gt, Vi), Te && f(y, G, Te), F > 1) {
                    var Je = {
                      cause: E + "," + k,
                      reach: He
                    };
                    c(m, y, S, G.prev, fe, Je), w && Je.reach > w.reach && (w.reach = Je.reach);
                  }
                }
              }
            }
          }
      }
      function d() {
        var m = { value: null, prev: null, next: null }, y = { value: null, prev: m, next: null };
        m.next = y, this.head = m, this.tail = y, this.length = 0;
      }
      function f(m, y, S) {
        var x = y.next, v = { value: S, prev: y, next: x };
        return y.next = v, x.prev = v, m.length++, v;
      }
      function h(m, y, S) {
        for (var x = y.next, v = 0; v < S && x !== m.tail; v++)
          x = x.next;
        y.next = x, x.prev = y, m.length -= v;
      }
      function g(m) {
        for (var y = [], S = m.head.next; S !== m.tail; )
          y.push(S.value), S = S.next;
        return y;
      }
      if (!r.document)
        return r.addEventListener && (l.disableWorkerMessageHandler || r.addEventListener("message", function(m) {
          var y = JSON.parse(m.data), S = y.language, x = y.code, v = y.immediateClose;
          r.postMessage(l.highlight(x, l.languages[S], S)), v && r.close();
        }, !1)), l;
      var _ = l.util.currentScript();
      _ && (l.filename = _.src, _.hasAttribute("data-manual") && (l.manual = !0));
      function p() {
        l.manual || l.highlightAll();
      }
      if (!l.manual) {
        var b = document.readyState;
        b === "loading" || b === "interactive" && _ && _.defer ? document.addEventListener("DOMContentLoaded", p) : window.requestAnimationFrame ? window.requestAnimationFrame(p) : window.setTimeout(p, 16);
      }
      return l;
    })(t);
    n.exports && (n.exports = e), typeof Gs < "u" && (Gs.Prism = e), e.languages.markup = {
      comment: {
        pattern: /<!--(?:(?!<!--)[\s\S])*?-->/,
        greedy: !0
      },
      prolog: {
        pattern: /<\?[\s\S]+?\?>/,
        greedy: !0
      },
      doctype: {
        // https://www.w3.org/TR/xml/#NT-doctypedecl
        pattern: /<!DOCTYPE(?:[^>"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^<"'\]]|"[^"]*"|'[^']*'|<(?!!--)|<!--(?:[^-]|-(?!->))*-->)*\]\s*)?>/i,
        greedy: !0,
        inside: {
          "internal-subset": {
            pattern: /(^[^\[]*\[)[\s\S]+(?=\]>$)/,
            lookbehind: !0,
            greedy: !0,
            inside: null
            // see below
          },
          string: {
            pattern: /"[^"]*"|'[^']*'/,
            greedy: !0
          },
          punctuation: /^<!|>$|[[\]]/,
          "doctype-tag": /^DOCTYPE/i,
          name: /[^\s<>'"]+/
        }
      },
      cdata: {
        pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i,
        greedy: !0
      },
      tag: {
        pattern: /<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/,
        greedy: !0,
        inside: {
          tag: {
            pattern: /^<\/?[^\s>\/]+/,
            inside: {
              punctuation: /^<\/?/,
              namespace: /^[^\s>\/:]+:/
            }
          },
          "special-attr": [],
          "attr-value": {
            pattern: /=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/,
            inside: {
              punctuation: [
                {
                  pattern: /^=/,
                  alias: "attr-equals"
                },
                {
                  pattern: /^(\s*)["']|["']$/,
                  lookbehind: !0
                }
              ]
            }
          },
          punctuation: /\/?>/,
          "attr-name": {
            pattern: /[^\s>\/]+/,
            inside: {
              namespace: /^[^\s>\/:]+:/
            }
          }
        }
      },
      entity: [
        {
          pattern: /&[\da-z]{1,8};/i,
          alias: "named-entity"
        },
        /&#x?[\da-f]{1,8};/i
      ]
    }, e.languages.markup.tag.inside["attr-value"].inside.entity = e.languages.markup.entity, e.languages.markup.doctype.inside["internal-subset"].inside = e.languages.markup, e.hooks.add("wrap", function(r) {
      r.type === "entity" && (r.attributes.title = r.content.replace(/&amp;/, "&"));
    }), Object.defineProperty(e.languages.markup.tag, "addInlined", {
      /**
       * Adds an inlined language to markup.
       *
       * An example of an inlined language is CSS with `<style>` tags.
       *
       * @param {string} tagName The name of the tag that contains the inlined language. This name will be treated as
       * case insensitive.
       * @param {string} lang The language key.
       * @example
       * addInlined('style', 'css');
       */
      value: function(i, o) {
        var s = {};
        s["language-" + o] = {
          pattern: /(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,
          lookbehind: !0,
          inside: e.languages[o]
        }, s.cdata = /^<!\[CDATA\[|\]\]>$/i;
        var l = {
          "included-cdata": {
            pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i,
            inside: s
          }
        };
        l["language-" + o] = {
          pattern: /[\s\S]+/,
          inside: e.languages[o]
        };
        var a = {};
        a[i] = {
          pattern: RegExp(/(<__[^>]*>)(?:<!\[CDATA\[(?:[^\]]|\](?!\]>))*\]\]>|(?!<!\[CDATA\[)[\s\S])*?(?=<\/__>)/.source.replace(/__/g, function() {
            return i;
          }), "i"),
          lookbehind: !0,
          greedy: !0,
          inside: l
        }, e.languages.insertBefore("markup", "cdata", a);
      }
    }), Object.defineProperty(e.languages.markup.tag, "addAttribute", {
      /**
       * Adds an pattern to highlight languages embedded in HTML attributes.
       *
       * An example of an inlined language is CSS with `style` attributes.
       *
       * @param {string} attrName The name of the tag that contains the inlined language. This name will be treated as
       * case insensitive.
       * @param {string} lang The language key.
       * @example
       * addAttribute('style', 'css');
       */
      value: function(r, i) {
        e.languages.markup.tag.inside["special-attr"].push({
          pattern: RegExp(
            /(^|["'\s])/.source + "(?:" + r + ")" + /\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))/.source,
            "i"
          ),
          lookbehind: !0,
          inside: {
            "attr-name": /^[^\s=]+/,
            "attr-value": {
              pattern: /=[\s\S]+/,
              inside: {
                value: {
                  pattern: /(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,
                  lookbehind: !0,
                  alias: [i, "language-" + i],
                  inside: e.languages[i]
                },
                punctuation: [
                  {
                    pattern: /^=/,
                    alias: "attr-equals"
                  },
                  /"|'/
                ]
              }
            }
          }
        });
      }
    }), e.languages.html = e.languages.markup, e.languages.mathml = e.languages.markup, e.languages.svg = e.languages.markup, e.languages.xml = e.languages.extend("markup", {}), e.languages.ssml = e.languages.xml, e.languages.atom = e.languages.xml, e.languages.rss = e.languages.xml, (function(r) {
      var i = /(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;
      r.languages.css = {
        comment: /\/\*[\s\S]*?\*\//,
        atrule: {
          pattern: RegExp("@[\\w-](?:" + /[^;{\s"']|\s+(?!\s)/.source + "|" + i.source + ")*?" + /(?:;|(?=\s*\{))/.source),
          inside: {
            rule: /^@[\w-]+/,
            "selector-function-argument": {
              pattern: /(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,
              lookbehind: !0,
              alias: "selector"
            },
            keyword: {
              pattern: /(^|[^\w-])(?:and|not|only|or)(?![\w-])/,
              lookbehind: !0
            }
            // See rest below
          }
        },
        url: {
          // https://drafts.csswg.org/css-values-3/#urls
          pattern: RegExp("\\burl\\((?:" + i.source + "|" + /(?:[^\\\r\n()"']|\\[\s\S])*/.source + ")\\)", "i"),
          greedy: !0,
          inside: {
            function: /^url/i,
            punctuation: /^\(|\)$/,
            string: {
              pattern: RegExp("^" + i.source + "$"),
              alias: "url"
            }
          }
        },
        selector: {
          pattern: RegExp(`(^|[{}\\s])[^{}\\s](?:[^{};"'\\s]|\\s+(?![\\s{])|` + i.source + ")*(?=\\s*\\{)"),
          lookbehind: !0
        },
        string: {
          pattern: i,
          greedy: !0
        },
        property: {
          pattern: /(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,
          lookbehind: !0
        },
        important: /!important\b/i,
        function: {
          pattern: /(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,
          lookbehind: !0
        },
        punctuation: /[(){};:,]/
      }, r.languages.css.atrule.inside.rest = r.languages.css;
      var o = r.languages.markup;
      o && (o.tag.addInlined("style", "css"), o.tag.addAttribute("style", "css"));
    })(e), e.languages.clike = {
      comment: [
        {
          pattern: /(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,
          lookbehind: !0,
          greedy: !0
        },
        {
          pattern: /(^|[^\\:])\/\/.*/,
          lookbehind: !0,
          greedy: !0
        }
      ],
      string: {
        pattern: /(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,
        greedy: !0
      },
      "class-name": {
        pattern: /(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,
        lookbehind: !0,
        inside: {
          punctuation: /[.\\]/
        }
      },
      keyword: /\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,
      boolean: /\b(?:false|true)\b/,
      function: /\b\w+(?=\()/,
      number: /\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,
      operator: /[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,
      punctuation: /[{}[\];(),.:]/
    }, e.languages.javascript = e.languages.extend("clike", {
      "class-name": [
        e.languages.clike["class-name"],
        {
          pattern: /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,
          lookbehind: !0
        }
      ],
      keyword: [
        {
          pattern: /((?:^|\})\s*)catch\b/,
          lookbehind: !0
        },
        {
          pattern: /(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,
          lookbehind: !0
        }
      ],
      // Allow for all non-ASCII characters (See http://stackoverflow.com/a/2008444)
      function: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,
      number: {
        pattern: RegExp(
          /(^|[^\w$])/.source + "(?:" + // constant
          (/NaN|Infinity/.source + "|" + // binary integer
          /0[bB][01]+(?:_[01]+)*n?/.source + "|" + // octal integer
          /0[oO][0-7]+(?:_[0-7]+)*n?/.source + "|" + // hexadecimal integer
          /0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?/.source + "|" + // decimal bigint
          /\d+(?:_\d+)*n/.source + "|" + // decimal number (integer or float) but no bigint
          /(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?/.source) + ")" + /(?![\w$])/.source
        ),
        lookbehind: !0
      },
      operator: /--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/
    }), e.languages.javascript["class-name"][0].pattern = /(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/, e.languages.insertBefore("javascript", "keyword", {
      regex: {
        pattern: RegExp(
          // lookbehind
          // eslint-disable-next-line regexp/no-dupe-characters-character-class
          /((?:^|[^$\w\xA0-\uFFFF."'\])\s]|\b(?:return|yield))\s*)/.source + // Regex pattern:
          // There are 2 regex patterns here. The RegExp set notation proposal added support for nested character
          // classes if the `v` flag is present. Unfortunately, nested CCs are both context-free and incompatible
          // with the only syntax, so we have to define 2 different regex patterns.
          /\//.source + "(?:" + /(?:\[(?:[^\]\\\r\n]|\\.)*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}/.source + "|" + // `v` flag syntax. This supports 3 levels of nested character classes.
          /(?:\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.)*\])*\])*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}v[dgimyus]{0,7}/.source + ")" + // lookahead
          /(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?:$|[\r\n,.;:})\]]|\/\/))/.source
        ),
        lookbehind: !0,
        greedy: !0,
        inside: {
          "regex-source": {
            pattern: /^(\/)[\s\S]+(?=\/[a-z]*$)/,
            lookbehind: !0,
            alias: "language-regex",
            inside: e.languages.regex
          },
          "regex-delimiter": /^\/|\/$/,
          "regex-flags": /^[a-z]+$/
        }
      },
      // This must be declared before keyword because we use "function" inside the look-forward
      "function-variable": {
        pattern: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,
        alias: "function"
      },
      parameter: [
        {
          pattern: /(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,
          lookbehind: !0,
          inside: e.languages.javascript
        },
        {
          pattern: /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,
          lookbehind: !0,
          inside: e.languages.javascript
        },
        {
          pattern: /(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,
          lookbehind: !0,
          inside: e.languages.javascript
        },
        {
          pattern: /((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,
          lookbehind: !0,
          inside: e.languages.javascript
        }
      ],
      constant: /\b[A-Z](?:[A-Z_]|\dx?)*\b/
    }), e.languages.insertBefore("javascript", "string", {
      hashbang: {
        pattern: /^#!.*/,
        greedy: !0,
        alias: "comment"
      },
      "template-string": {
        pattern: /`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,
        greedy: !0,
        inside: {
          "template-punctuation": {
            pattern: /^`|`$/,
            alias: "string"
          },
          interpolation: {
            pattern: /((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,
            lookbehind: !0,
            inside: {
              "interpolation-punctuation": {
                pattern: /^\$\{|\}$/,
                alias: "punctuation"
              },
              rest: e.languages.javascript
            }
          },
          string: /[\s\S]+/
        }
      },
      "string-property": {
        pattern: /((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,
        lookbehind: !0,
        greedy: !0,
        alias: "property"
      }
    }), e.languages.insertBefore("javascript", "operator", {
      "literal-property": {
        pattern: /((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,
        lookbehind: !0,
        alias: "property"
      }
    }), e.languages.markup && (e.languages.markup.tag.addInlined("script", "javascript"), e.languages.markup.tag.addAttribute(
      /on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)/.source,
      "javascript"
    )), e.languages.js = e.languages.javascript, (function() {
      if (typeof e > "u" || typeof document > "u")
        return;
      Element.prototype.matches || (Element.prototype.matches = Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector);
      var r = "Loading…", i = function(_, p) {
        return "✖ Error " + _ + " while fetching file: " + p;
      }, o = "✖ Error: File does not exist or is empty", s = {
        js: "javascript",
        py: "python",
        rb: "ruby",
        ps1: "powershell",
        psm1: "powershell",
        sh: "bash",
        bat: "batch",
        h: "c",
        tex: "latex"
      }, l = "data-src-status", a = "loading", u = "loaded", c = "failed", d = "pre[data-src]:not([" + l + '="' + u + '"]):not([' + l + '="' + a + '"])';
      function f(_, p, b) {
        var m = new XMLHttpRequest();
        m.open("GET", _, !0), m.onreadystatechange = function() {
          m.readyState == 4 && (m.status < 400 && m.responseText ? p(m.responseText) : m.status >= 400 ? b(i(m.status, m.statusText)) : b(o));
        }, m.send(null);
      }
      function h(_) {
        var p = /^\s*(\d+)\s*(?:(,)\s*(?:(\d+)\s*)?)?$/.exec(_ || "");
        if (p) {
          var b = Number(p[1]), m = p[2], y = p[3];
          return m ? y ? [b, Number(y)] : [b, void 0] : [b, b];
        }
      }
      e.hooks.add("before-highlightall", function(_) {
        _.selector += ", " + d;
      }), e.hooks.add("before-sanity-check", function(_) {
        var p = (
          /** @type {HTMLPreElement} */
          _.element
        );
        if (p.matches(d)) {
          _.code = "", p.setAttribute(l, a);
          var b = p.appendChild(document.createElement("CODE"));
          b.textContent = r;
          var m = p.getAttribute("data-src"), y = _.language;
          if (y === "none") {
            var S = (/\.(\w+)$/.exec(m) || [, "none"])[1];
            y = s[S] || S;
          }
          e.util.setLanguage(b, y), e.util.setLanguage(p, y);
          var x = e.plugins.autoloader;
          x && x.loadLanguages(y), f(
            m,
            function(v) {
              p.setAttribute(l, u);
              var w = h(p.getAttribute("data-range"));
              if (w) {
                var E = v.split(/\r\n?|\n/g), C = w[0], k = w[1] == null ? E.length : w[1];
                C < 0 && (C += E.length), C = Math.max(0, Math.min(C - 1, E.length)), k < 0 && (k += E.length), k = Math.max(0, Math.min(k, E.length)), v = E.slice(C, k).join(`
`), p.hasAttribute("data-start") || p.setAttribute("data-start", String(C + 1));
              }
              b.textContent = v, e.highlightElement(b);
            },
            function(v) {
              p.setAttribute(l, c), b.textContent = v;
            }
          );
        }
      }), e.plugins.fileHighlight = {
        /**
         * Executes the File Highlight plugin for all matching `pre` elements under the given container.
         *
         * Note: Elements which are already loaded or currently loading will not be touched by this method.
         *
         * @param {ParentNode} [container=document]
         */
        highlight: function(p) {
          for (var b = (p || document).querySelectorAll(d), m = 0, y; y = b[m++]; )
            e.highlightElement(y);
        }
      };
      var g = !1;
      e.fileHighlight = function() {
        g || (console.warn("Prism.fileHighlight is deprecated. Use `Prism.plugins.fileHighlight.highlight` instead."), g = !0), e.plugins.fileHighlight.highlight.apply(this, arguments);
      };
    })();
  })(yo)), yo.exports;
}
$p();
Prism.languages.clike = {
  comment: [
    {
      pattern: /(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,
      lookbehind: !0,
      greedy: !0
    },
    {
      pattern: /(^|[^\\:])\/\/.*/,
      lookbehind: !0,
      greedy: !0
    }
  ],
  string: {
    pattern: /(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,
    greedy: !0
  },
  "class-name": {
    pattern: /(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,
    lookbehind: !0,
    inside: {
      punctuation: /[.\\]/
    }
  },
  keyword: /\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,
  boolean: /\b(?:false|true)\b/,
  function: /\b\w+(?=\()/,
  number: /\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,
  operator: /[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,
  punctuation: /[{}[\];(),.:]/
};
Prism.languages.javascript = Prism.languages.extend("clike", {
  "class-name": [
    Prism.languages.clike["class-name"],
    {
      pattern: /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,
      lookbehind: !0
    }
  ],
  keyword: [
    {
      pattern: /((?:^|\})\s*)catch\b/,
      lookbehind: !0
    },
    {
      pattern: /(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,
      lookbehind: !0
    }
  ],
  // Allow for all non-ASCII characters (See http://stackoverflow.com/a/2008444)
  function: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,
  number: {
    pattern: RegExp(
      /(^|[^\w$])/.source + "(?:" + // constant
      (/NaN|Infinity/.source + "|" + // binary integer
      /0[bB][01]+(?:_[01]+)*n?/.source + "|" + // octal integer
      /0[oO][0-7]+(?:_[0-7]+)*n?/.source + "|" + // hexadecimal integer
      /0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?/.source + "|" + // decimal bigint
      /\d+(?:_\d+)*n/.source + "|" + // decimal number (integer or float) but no bigint
      /(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?/.source) + ")" + /(?![\w$])/.source
    ),
    lookbehind: !0
  },
  operator: /--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/
});
Prism.languages.javascript["class-name"][0].pattern = /(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/;
Prism.languages.insertBefore("javascript", "keyword", {
  regex: {
    pattern: RegExp(
      // lookbehind
      // eslint-disable-next-line regexp/no-dupe-characters-character-class
      /((?:^|[^$\w\xA0-\uFFFF."'\])\s]|\b(?:return|yield))\s*)/.source + // Regex pattern:
      // There are 2 regex patterns here. The RegExp set notation proposal added support for nested character
      // classes if the `v` flag is present. Unfortunately, nested CCs are both context-free and incompatible
      // with the only syntax, so we have to define 2 different regex patterns.
      /\//.source + "(?:" + /(?:\[(?:[^\]\\\r\n]|\\.)*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}/.source + "|" + // `v` flag syntax. This supports 3 levels of nested character classes.
      /(?:\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.)*\])*\])*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}v[dgimyus]{0,7}/.source + ")" + // lookahead
      /(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?:$|[\r\n,.;:})\]]|\/\/))/.source
    ),
    lookbehind: !0,
    greedy: !0,
    inside: {
      "regex-source": {
        pattern: /^(\/)[\s\S]+(?=\/[a-z]*$)/,
        lookbehind: !0,
        alias: "language-regex",
        inside: Prism.languages.regex
      },
      "regex-delimiter": /^\/|\/$/,
      "regex-flags": /^[a-z]+$/
    }
  },
  // This must be declared before keyword because we use "function" inside the look-forward
  "function-variable": {
    pattern: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,
    alias: "function"
  },
  parameter: [
    {
      pattern: /(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,
      lookbehind: !0,
      inside: Prism.languages.javascript
    },
    {
      pattern: /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,
      lookbehind: !0,
      inside: Prism.languages.javascript
    },
    {
      pattern: /(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,
      lookbehind: !0,
      inside: Prism.languages.javascript
    },
    {
      pattern: /((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,
      lookbehind: !0,
      inside: Prism.languages.javascript
    }
  ],
  constant: /\b[A-Z](?:[A-Z_]|\dx?)*\b/
});
Prism.languages.insertBefore("javascript", "string", {
  hashbang: {
    pattern: /^#!.*/,
    greedy: !0,
    alias: "comment"
  },
  "template-string": {
    pattern: /`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,
    greedy: !0,
    inside: {
      "template-punctuation": {
        pattern: /^`|`$/,
        alias: "string"
      },
      interpolation: {
        pattern: /((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,
        lookbehind: !0,
        inside: {
          "interpolation-punctuation": {
            pattern: /^\$\{|\}$/,
            alias: "punctuation"
          },
          rest: Prism.languages.javascript
        }
      },
      string: /[\s\S]+/
    }
  },
  "string-property": {
    pattern: /((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,
    lookbehind: !0,
    greedy: !0,
    alias: "property"
  }
});
Prism.languages.insertBefore("javascript", "operator", {
  "literal-property": {
    pattern: /((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,
    lookbehind: !0,
    alias: "property"
  }
});
Prism.languages.markup && (Prism.languages.markup.tag.addInlined("script", "javascript"), Prism.languages.markup.tag.addAttribute(
  /on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)/.source,
  "javascript"
));
Prism.languages.js = Prism.languages.javascript;
Prism.languages.markup = {
  comment: {
    pattern: /<!--(?:(?!<!--)[\s\S])*?-->/,
    greedy: !0
  },
  prolog: {
    pattern: /<\?[\s\S]+?\?>/,
    greedy: !0
  },
  doctype: {
    // https://www.w3.org/TR/xml/#NT-doctypedecl
    pattern: /<!DOCTYPE(?:[^>"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^<"'\]]|"[^"]*"|'[^']*'|<(?!!--)|<!--(?:[^-]|-(?!->))*-->)*\]\s*)?>/i,
    greedy: !0,
    inside: {
      "internal-subset": {
        pattern: /(^[^\[]*\[)[\s\S]+(?=\]>$)/,
        lookbehind: !0,
        greedy: !0,
        inside: null
        // see below
      },
      string: {
        pattern: /"[^"]*"|'[^']*'/,
        greedy: !0
      },
      punctuation: /^<!|>$|[[\]]/,
      "doctype-tag": /^DOCTYPE/i,
      name: /[^\s<>'"]+/
    }
  },
  cdata: {
    pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i,
    greedy: !0
  },
  tag: {
    pattern: /<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/,
    greedy: !0,
    inside: {
      tag: {
        pattern: /^<\/?[^\s>\/]+/,
        inside: {
          punctuation: /^<\/?/,
          namespace: /^[^\s>\/:]+:/
        }
      },
      "special-attr": [],
      "attr-value": {
        pattern: /=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/,
        inside: {
          punctuation: [
            {
              pattern: /^=/,
              alias: "attr-equals"
            },
            {
              pattern: /^(\s*)["']|["']$/,
              lookbehind: !0
            }
          ]
        }
      },
      punctuation: /\/?>/,
      "attr-name": {
        pattern: /[^\s>\/]+/,
        inside: {
          namespace: /^[^\s>\/:]+:/
        }
      }
    }
  },
  entity: [
    {
      pattern: /&[\da-z]{1,8};/i,
      alias: "named-entity"
    },
    /&#x?[\da-f]{1,8};/i
  ]
};
Prism.languages.markup.tag.inside["attr-value"].inside.entity = Prism.languages.markup.entity;
Prism.languages.markup.doctype.inside["internal-subset"].inside = Prism.languages.markup;
Prism.hooks.add("wrap", function(n) {
  n.type === "entity" && (n.attributes.title = n.content.replace(/&amp;/, "&"));
});
Object.defineProperty(Prism.languages.markup.tag, "addInlined", {
  /**
   * Adds an inlined language to markup.
   *
   * An example of an inlined language is CSS with `<style>` tags.
   *
   * @param {string} tagName The name of the tag that contains the inlined language. This name will be treated as
   * case insensitive.
   * @param {string} lang The language key.
   * @example
   * addInlined('style', 'css');
   */
  value: function(t, e) {
    var r = {};
    r["language-" + e] = {
      pattern: /(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,
      lookbehind: !0,
      inside: Prism.languages[e]
    }, r.cdata = /^<!\[CDATA\[|\]\]>$/i;
    var i = {
      "included-cdata": {
        pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i,
        inside: r
      }
    };
    i["language-" + e] = {
      pattern: /[\s\S]+/,
      inside: Prism.languages[e]
    };
    var o = {};
    o[t] = {
      pattern: RegExp(/(<__[^>]*>)(?:<!\[CDATA\[(?:[^\]]|\](?!\]>))*\]\]>|(?!<!\[CDATA\[)[\s\S])*?(?=<\/__>)/.source.replace(/__/g, function() {
        return t;
      }), "i"),
      lookbehind: !0,
      greedy: !0,
      inside: i
    }, Prism.languages.insertBefore("markup", "cdata", o);
  }
});
Object.defineProperty(Prism.languages.markup.tag, "addAttribute", {
  /**
   * Adds an pattern to highlight languages embedded in HTML attributes.
   *
   * An example of an inlined language is CSS with `style` attributes.
   *
   * @param {string} attrName The name of the tag that contains the inlined language. This name will be treated as
   * case insensitive.
   * @param {string} lang The language key.
   * @example
   * addAttribute('style', 'css');
   */
  value: function(n, t) {
    Prism.languages.markup.tag.inside["special-attr"].push({
      pattern: RegExp(
        /(^|["'\s])/.source + "(?:" + n + ")" + /\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))/.source,
        "i"
      ),
      lookbehind: !0,
      inside: {
        "attr-name": /^[^\s=]+/,
        "attr-value": {
          pattern: /=[\s\S]+/,
          inside: {
            value: {
              pattern: /(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,
              lookbehind: !0,
              alias: [t, "language-" + t],
              inside: Prism.languages[t]
            },
            punctuation: [
              {
                pattern: /^=/,
                alias: "attr-equals"
              },
              /"|'/
            ]
          }
        }
      }
    });
  }
});
Prism.languages.html = Prism.languages.markup;
Prism.languages.mathml = Prism.languages.markup;
Prism.languages.svg = Prism.languages.markup;
Prism.languages.xml = Prism.languages.extend("markup", {});
Prism.languages.ssml = Prism.languages.xml;
Prism.languages.atom = Prism.languages.xml;
Prism.languages.rss = Prism.languages.xml;
(function(n) {
  var t = /(?:\\.|[^\\\n\r]|(?:\n|\r\n?)(?![\r\n]))/.source;
  function e(c) {
    return c = c.replace(/<inner>/g, function() {
      return t;
    }), RegExp(/((?:^|[^\\])(?:\\{2})*)/.source + "(?:" + c + ")");
  }
  var r = /(?:\\.|``(?:[^`\r\n]|`(?!`))+``|`[^`\r\n]+`|[^\\|\r\n`])+/.source, i = /\|?__(?:\|__)+\|?(?:(?:\n|\r\n?)|(?![\s\S]))/.source.replace(/__/g, function() {
    return r;
  }), o = /\|?[ \t]*:?-{3,}:?[ \t]*(?:\|[ \t]*:?-{3,}:?[ \t]*)+\|?(?:\n|\r\n?)/.source;
  n.languages.markdown = n.languages.extend("markup", {}), n.languages.insertBefore("markdown", "prolog", {
    "front-matter-block": {
      pattern: /(^(?:\s*[\r\n])?)---(?!.)[\s\S]*?[\r\n]---(?!.)/,
      lookbehind: !0,
      greedy: !0,
      inside: {
        punctuation: /^---|---$/,
        "front-matter": {
          pattern: /\S+(?:\s+\S+)*/,
          alias: ["yaml", "language-yaml"],
          inside: n.languages.yaml
        }
      }
    },
    blockquote: {
      // > ...
      pattern: /^>(?:[\t ]*>)*/m,
      alias: "punctuation"
    },
    table: {
      pattern: RegExp("^" + i + o + "(?:" + i + ")*", "m"),
      inside: {
        "table-data-rows": {
          pattern: RegExp("^(" + i + o + ")(?:" + i + ")*$"),
          lookbehind: !0,
          inside: {
            "table-data": {
              pattern: RegExp(r),
              inside: n.languages.markdown
            },
            punctuation: /\|/
          }
        },
        "table-line": {
          pattern: RegExp("^(" + i + ")" + o + "$"),
          lookbehind: !0,
          inside: {
            punctuation: /\||:?-{3,}:?/
          }
        },
        "table-header-row": {
          pattern: RegExp("^" + i + "$"),
          inside: {
            "table-header": {
              pattern: RegExp(r),
              alias: "important",
              inside: n.languages.markdown
            },
            punctuation: /\|/
          }
        }
      }
    },
    code: [
      {
        // Prefixed by 4 spaces or 1 tab and preceded by an empty line
        pattern: /((?:^|\n)[ \t]*\n|(?:^|\r\n?)[ \t]*\r\n?)(?: {4}|\t).+(?:(?:\n|\r\n?)(?: {4}|\t).+)*/,
        lookbehind: !0,
        alias: "keyword"
      },
      {
        // ```optional language
        // code block
        // ```
        pattern: /^```[\s\S]*?^```$/m,
        greedy: !0,
        inside: {
          "code-block": {
            pattern: /^(```.*(?:\n|\r\n?))[\s\S]+?(?=(?:\n|\r\n?)^```$)/m,
            lookbehind: !0
          },
          "code-language": {
            pattern: /^(```).+/,
            lookbehind: !0
          },
          punctuation: /```/
        }
      }
    ],
    title: [
      {
        // title 1
        // =======
        // title 2
        // -------
        pattern: /\S.*(?:\n|\r\n?)(?:==+|--+)(?=[ \t]*$)/m,
        alias: "important",
        inside: {
          punctuation: /==+$|--+$/
        }
      },
      {
        // # title 1
        // ###### title 6
        pattern: /(^\s*)#.+/m,
        lookbehind: !0,
        alias: "important",
        inside: {
          punctuation: /^#+|#+$/
        }
      }
    ],
    hr: {
      // ***
      // ---
      // * * *
      // -----------
      pattern: /(^\s*)([*-])(?:[\t ]*\2){2,}(?=\s*$)/m,
      lookbehind: !0,
      alias: "punctuation"
    },
    list: {
      // * item
      // + item
      // - item
      // 1. item
      pattern: /(^\s*)(?:[*+-]|\d+\.)(?=[\t ].)/m,
      lookbehind: !0,
      alias: "punctuation"
    },
    "url-reference": {
      // [id]: http://example.com "Optional title"
      // [id]: http://example.com 'Optional title'
      // [id]: http://example.com (Optional title)
      // [id]: <http://example.com> "Optional title"
      pattern: /!?\[[^\]]+\]:[\t ]+(?:\S+|<(?:\\.|[^>\\])+>)(?:[\t ]+(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:\\.|[^)\\])*\)))?/,
      inside: {
        variable: {
          pattern: /^(!?\[)[^\]]+/,
          lookbehind: !0
        },
        string: /(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:\\.|[^)\\])*\))$/,
        punctuation: /^[\[\]!:]|[<>]/
      },
      alias: "url"
    },
    bold: {
      // **strong**
      // __strong__
      // allow one nested instance of italic text using the same delimiter
      pattern: e(/\b__(?:(?!_)<inner>|_(?:(?!_)<inner>)+_)+__\b|\*\*(?:(?!\*)<inner>|\*(?:(?!\*)<inner>)+\*)+\*\*/.source),
      lookbehind: !0,
      greedy: !0,
      inside: {
        content: {
          pattern: /(^..)[\s\S]+(?=..$)/,
          lookbehind: !0,
          inside: {}
          // see below
        },
        punctuation: /\*\*|__/
      }
    },
    italic: {
      // *em*
      // _em_
      // allow one nested instance of bold text using the same delimiter
      pattern: e(/\b_(?:(?!_)<inner>|__(?:(?!_)<inner>)+__)+_\b|\*(?:(?!\*)<inner>|\*\*(?:(?!\*)<inner>)+\*\*)+\*/.source),
      lookbehind: !0,
      greedy: !0,
      inside: {
        content: {
          pattern: /(^.)[\s\S]+(?=.$)/,
          lookbehind: !0,
          inside: {}
          // see below
        },
        punctuation: /[*_]/
      }
    },
    strike: {
      // ~~strike through~~
      // ~strike~
      // eslint-disable-next-line regexp/strict
      pattern: e(/(~~?)(?:(?!~)<inner>)+\2/.source),
      lookbehind: !0,
      greedy: !0,
      inside: {
        content: {
          pattern: /(^~~?)[\s\S]+(?=\1$)/,
          lookbehind: !0,
          inside: {}
          // see below
        },
        punctuation: /~~?/
      }
    },
    "code-snippet": {
      // `code`
      // ``code``
      pattern: /(^|[^\\`])(?:``[^`\r\n]+(?:`[^`\r\n]+)*``(?!`)|`[^`\r\n]+`(?!`))/,
      lookbehind: !0,
      greedy: !0,
      alias: ["code", "keyword"]
    },
    url: {
      // [example](http://example.com "Optional title")
      // [example][id]
      // [example] [id]
      pattern: e(/!?\[(?:(?!\])<inner>)+\](?:\([^\s)]+(?:[\t ]+"(?:\\.|[^"\\])*")?\)|[ \t]?\[(?:(?!\])<inner>)+\])/.source),
      lookbehind: !0,
      greedy: !0,
      inside: {
        operator: /^!/,
        content: {
          pattern: /(^\[)[^\]]+(?=\])/,
          lookbehind: !0,
          inside: {}
          // see below
        },
        variable: {
          pattern: /(^\][ \t]?\[)[^\]]+(?=\]$)/,
          lookbehind: !0
        },
        url: {
          pattern: /(^\]\()[^\s)]+/,
          lookbehind: !0
        },
        string: {
          pattern: /(^[ \t]+)"(?:\\.|[^"\\])*"(?=\)$)/,
          lookbehind: !0
        }
      }
    }
  }), ["url", "bold", "italic", "strike"].forEach(function(c) {
    ["url", "bold", "italic", "strike", "code-snippet"].forEach(function(d) {
      c !== d && (n.languages.markdown[c].inside.content.inside[d] = n.languages.markdown[d]);
    });
  }), n.hooks.add("after-tokenize", function(c) {
    if (c.language !== "markdown" && c.language !== "md")
      return;
    function d(f) {
      if (!(!f || typeof f == "string"))
        for (var h = 0, g = f.length; h < g; h++) {
          var _ = f[h];
          if (_.type !== "code") {
            d(_.content);
            continue;
          }
          var p = _.content[1], b = _.content[3];
          if (p && b && p.type === "code-language" && b.type === "code-block" && typeof p.content == "string") {
            var m = p.content.replace(/\b#/g, "sharp").replace(/\b\+\+/g, "pp");
            m = (/[a-z][\w-]*/i.exec(m) || [""])[0].toLowerCase();
            var y = "language-" + m;
            b.alias ? typeof b.alias == "string" ? b.alias = [b.alias, y] : b.alias.push(y) : b.alias = [y];
          }
        }
    }
    d(c.tokens);
  }), n.hooks.add("wrap", function(c) {
    if (c.type === "code-block") {
      for (var d = "", f = 0, h = c.classes.length; f < h; f++) {
        var g = c.classes[f], _ = /language-(.+)/.exec(g);
        if (_) {
          d = _[1];
          break;
        }
      }
      var p = n.languages[d];
      if (p)
        c.content = n.highlight(u(c.content), p, d);
      else if (d && d !== "none" && n.plugins.autoloader) {
        var b = "md-" + (/* @__PURE__ */ new Date()).valueOf() + "-" + Math.floor(Math.random() * 1e16);
        c.attributes.id = b, n.plugins.autoloader.loadLanguages(d, function() {
          var m = document.getElementById(b);
          m && (m.innerHTML = n.highlight(m.textContent, n.languages[d], d));
        });
      }
    }
  });
  var s = RegExp(n.languages.markup.tag.pattern.source, "gi"), l = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"'
  }, a = String.fromCodePoint || String.fromCharCode;
  function u(c) {
    var d = c.replace(s, "");
    return d = d.replace(/&(\w{1,8}|#x?[\da-f]{1,8});/gi, function(f, h) {
      if (h = h.toLowerCase(), h[0] === "#") {
        var g;
        return h[1] === "x" ? g = parseInt(h.slice(2), 16) : g = Number(h.slice(1)), a(g);
      } else {
        var _ = l[h];
        return _ || f;
      }
    }), d;
  }
  n.languages.md = n.languages.markdown;
})(Prism);
Prism.languages.c = Prism.languages.extend("clike", {
  comment: {
    pattern: /\/\/(?:[^\r\n\\]|\\(?:\r\n?|\n|(?![\r\n])))*|\/\*[\s\S]*?(?:\*\/|$)/,
    greedy: !0
  },
  string: {
    // https://en.cppreference.com/w/c/language/string_literal
    pattern: /"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"/,
    greedy: !0
  },
  "class-name": {
    pattern: /(\b(?:enum|struct)\s+(?:__attribute__\s*\(\([\s\S]*?\)\)\s*)?)\w+|\b[a-z]\w*_t\b/,
    lookbehind: !0
  },
  keyword: /\b(?:_Alignas|_Alignof|_Atomic|_Bool|_Complex|_Generic|_Imaginary|_Noreturn|_Static_assert|_Thread_local|__attribute__|asm|auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|inline|int|long|register|return|short|signed|sizeof|static|struct|switch|typedef|typeof|union|unsigned|void|volatile|while)\b/,
  function: /\b[a-z_]\w*(?=\s*\()/i,
  number: /(?:\b0x(?:[\da-f]+(?:\.[\da-f]*)?|\.[\da-f]+)(?:p[+-]?\d+)?|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?)[ful]{0,4}/i,
  operator: />>=?|<<=?|->|([-+&|:])\1|[?:~]|[-+*/%&|^!=<>]=?/
});
Prism.languages.insertBefore("c", "string", {
  char: {
    // https://en.cppreference.com/w/c/language/character_constant
    pattern: /'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n]){0,32}'/,
    greedy: !0
  }
});
Prism.languages.insertBefore("c", "string", {
  macro: {
    // allow for multiline macro definitions
    // spaces after the # character compile fine with gcc
    pattern: /(^[\t ]*)#\s*[a-z](?:[^\r\n\\/]|\/(?!\*)|\/\*(?:[^*]|\*(?!\/))*\*\/|\\(?:\r\n|[\s\S]))*/im,
    lookbehind: !0,
    greedy: !0,
    alias: "property",
    inside: {
      string: [
        {
          // highlight the path of the include statement as a string
          pattern: /^(#\s*include\s*)<[^>]+>/,
          lookbehind: !0
        },
        Prism.languages.c.string
      ],
      char: Prism.languages.c.char,
      comment: Prism.languages.c.comment,
      "macro-name": [
        {
          pattern: /(^#\s*define\s+)\w+\b(?!\()/i,
          lookbehind: !0
        },
        {
          pattern: /(^#\s*define\s+)\w+\b(?=\()/i,
          lookbehind: !0,
          alias: "function"
        }
      ],
      // highlight macro directives as keywords
      directive: {
        pattern: /^(#\s*)[a-z]+/,
        lookbehind: !0,
        alias: "keyword"
      },
      "directive-hash": /^#/,
      punctuation: /##|\\(?=[\r\n])/,
      expression: {
        pattern: /\S[\s\S]*/,
        inside: Prism.languages.c
      }
    }
  }
});
Prism.languages.insertBefore("c", "function", {
  // highlight predefined macros as constants
  constant: /\b(?:EOF|NULL|SEEK_CUR|SEEK_END|SEEK_SET|__DATE__|__FILE__|__LINE__|__TIMESTAMP__|__TIME__|__func__|stderr|stdin|stdout)\b/
});
delete Prism.languages.c.boolean;
(function(n) {
  var t = /(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;
  n.languages.css = {
    comment: /\/\*[\s\S]*?\*\//,
    atrule: {
      pattern: RegExp("@[\\w-](?:" + /[^;{\s"']|\s+(?!\s)/.source + "|" + t.source + ")*?" + /(?:;|(?=\s*\{))/.source),
      inside: {
        rule: /^@[\w-]+/,
        "selector-function-argument": {
          pattern: /(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,
          lookbehind: !0,
          alias: "selector"
        },
        keyword: {
          pattern: /(^|[^\w-])(?:and|not|only|or)(?![\w-])/,
          lookbehind: !0
        }
        // See rest below
      }
    },
    url: {
      // https://drafts.csswg.org/css-values-3/#urls
      pattern: RegExp("\\burl\\((?:" + t.source + "|" + /(?:[^\\\r\n()"']|\\[\s\S])*/.source + ")\\)", "i"),
      greedy: !0,
      inside: {
        function: /^url/i,
        punctuation: /^\(|\)$/,
        string: {
          pattern: RegExp("^" + t.source + "$"),
          alias: "url"
        }
      }
    },
    selector: {
      pattern: RegExp(`(^|[{}\\s])[^{}\\s](?:[^{};"'\\s]|\\s+(?![\\s{])|` + t.source + ")*(?=\\s*\\{)"),
      lookbehind: !0
    },
    string: {
      pattern: t,
      greedy: !0
    },
    property: {
      pattern: /(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,
      lookbehind: !0
    },
    important: /!important\b/i,
    function: {
      pattern: /(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,
      lookbehind: !0
    },
    punctuation: /[(){};:,]/
  }, n.languages.css.atrule.inside.rest = n.languages.css;
  var e = n.languages.markup;
  e && (e.tag.addInlined("style", "css"), e.tag.addAttribute("style", "css"));
})(Prism);
Prism.languages.objectivec = Prism.languages.extend("c", {
  string: {
    pattern: /@?"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"/,
    greedy: !0
  },
  keyword: /\b(?:asm|auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|in|inline|int|long|register|return|self|short|signed|sizeof|static|struct|super|switch|typedef|typeof|union|unsigned|void|volatile|while)\b|(?:@interface|@end|@implementation|@protocol|@class|@public|@protected|@private|@property|@try|@catch|@finally|@throw|@synthesize|@dynamic|@selector)\b/,
  operator: /-[->]?|\+\+?|!=?|<<?=?|>>?=?|==?|&&?|\|\|?|[~^%?*\/@]/
});
delete Prism.languages.objectivec["class-name"];
Prism.languages.objc = Prism.languages.objectivec;
Prism.languages.sql = {
  comment: {
    pattern: /(^|[^\\])(?:\/\*[\s\S]*?\*\/|(?:--|\/\/|#).*)/,
    lookbehind: !0
  },
  variable: [
    {
      pattern: /@(["'`])(?:\\[\s\S]|(?!\1)[^\\])+\1/,
      greedy: !0
    },
    /@[\w.$]+/
  ],
  string: {
    pattern: /(^|[^@\\])("|')(?:\\[\s\S]|(?!\2)[^\\]|\2\2)*\2/,
    greedy: !0,
    lookbehind: !0
  },
  identifier: {
    pattern: /(^|[^@\\])`(?:\\[\s\S]|[^`\\]|``)*`/,
    greedy: !0,
    lookbehind: !0,
    inside: {
      punctuation: /^`|`$/
    }
  },
  function: /\b(?:AVG|COUNT|FIRST|FORMAT|LAST|LCASE|LEN|MAX|MID|MIN|MOD|NOW|ROUND|SUM|UCASE)(?=\s*\()/i,
  // Should we highlight user defined functions too?
  keyword: /\b(?:ACTION|ADD|AFTER|ALGORITHM|ALL|ALTER|ANALYZE|ANY|APPLY|AS|ASC|AUTHORIZATION|AUTO_INCREMENT|BACKUP|BDB|BEGIN|BERKELEYDB|BIGINT|BINARY|BIT|BLOB|BOOL|BOOLEAN|BREAK|BROWSE|BTREE|BULK|BY|CALL|CASCADED?|CASE|CHAIN|CHAR(?:ACTER|SET)?|CHECK(?:POINT)?|CLOSE|CLUSTERED|COALESCE|COLLATE|COLUMNS?|COMMENT|COMMIT(?:TED)?|COMPUTE|CONNECT|CONSISTENT|CONSTRAINT|CONTAINS(?:TABLE)?|CONTINUE|CONVERT|CREATE|CROSS|CURRENT(?:_DATE|_TIME|_TIMESTAMP|_USER)?|CURSOR|CYCLE|DATA(?:BASES?)?|DATE(?:TIME)?|DAY|DBCC|DEALLOCATE|DEC|DECIMAL|DECLARE|DEFAULT|DEFINER|DELAYED|DELETE|DELIMITERS?|DENY|DESC|DESCRIBE|DETERMINISTIC|DISABLE|DISCARD|DISK|DISTINCT|DISTINCTROW|DISTRIBUTED|DO|DOUBLE|DROP|DUMMY|DUMP(?:FILE)?|DUPLICATE|ELSE(?:IF)?|ENABLE|ENCLOSED|END|ENGINE|ENUM|ERRLVL|ERRORS|ESCAPED?|EXCEPT|EXEC(?:UTE)?|EXISTS|EXIT|EXPLAIN|EXTENDED|FETCH|FIELDS|FILE|FILLFACTOR|FIRST|FIXED|FLOAT|FOLLOWING|FOR(?: EACH ROW)?|FORCE|FOREIGN|FREETEXT(?:TABLE)?|FROM|FULL|FUNCTION|GEOMETRY(?:COLLECTION)?|GLOBAL|GOTO|GRANT|GROUP|HANDLER|HASH|HAVING|HOLDLOCK|HOUR|IDENTITY(?:COL|_INSERT)?|IF|IGNORE|IMPORT|INDEX|INFILE|INNER|INNODB|INOUT|INSERT|INT|INTEGER|INTERSECT|INTERVAL|INTO|INVOKER|ISOLATION|ITERATE|JOIN|KEYS?|KILL|LANGUAGE|LAST|LEAVE|LEFT|LEVEL|LIMIT|LINENO|LINES|LINESTRING|LOAD|LOCAL|LOCK|LONG(?:BLOB|TEXT)|LOOP|MATCH(?:ED)?|MEDIUM(?:BLOB|INT|TEXT)|MERGE|MIDDLEINT|MINUTE|MODE|MODIFIES|MODIFY|MONTH|MULTI(?:LINESTRING|POINT|POLYGON)|NATIONAL|NATURAL|NCHAR|NEXT|NO|NONCLUSTERED|NULLIF|NUMERIC|OFF?|OFFSETS?|ON|OPEN(?:DATASOURCE|QUERY|ROWSET)?|OPTIMIZE|OPTION(?:ALLY)?|ORDER|OUT(?:ER|FILE)?|OVER|PARTIAL|PARTITION|PERCENT|PIVOT|PLAN|POINT|POLYGON|PRECEDING|PRECISION|PREPARE|PREV|PRIMARY|PRINT|PRIVILEGES|PROC(?:EDURE)?|PUBLIC|PURGE|QUICK|RAISERROR|READS?|REAL|RECONFIGURE|REFERENCES|RELEASE|RENAME|REPEAT(?:ABLE)?|REPLACE|REPLICATION|REQUIRE|RESIGNAL|RESTORE|RESTRICT|RETURN(?:ING|S)?|REVOKE|RIGHT|ROLLBACK|ROUTINE|ROW(?:COUNT|GUIDCOL|S)?|RTREE|RULE|SAVE(?:POINT)?|SCHEMA|SECOND|SELECT|SERIAL(?:IZABLE)?|SESSION(?:_USER)?|SET(?:USER)?|SHARE|SHOW|SHUTDOWN|SIMPLE|SMALLINT|SNAPSHOT|SOME|SONAME|SQL|START(?:ING)?|STATISTICS|STATUS|STRIPED|SYSTEM_USER|TABLES?|TABLESPACE|TEMP(?:ORARY|TABLE)?|TERMINATED|TEXT(?:SIZE)?|THEN|TIME(?:STAMP)?|TINY(?:BLOB|INT|TEXT)|TOP?|TRAN(?:SACTIONS?)?|TRIGGER|TRUNCATE|TSEQUAL|TYPES?|UNBOUNDED|UNCOMMITTED|UNDEFINED|UNION|UNIQUE|UNLOCK|UNPIVOT|UNSIGNED|UPDATE(?:TEXT)?|USAGE|USE|USER|USING|VALUES?|VAR(?:BINARY|CHAR|CHARACTER|YING)|VIEW|WAITFOR|WARNINGS|WHEN|WHERE|WHILE|WITH(?: ROLLUP|IN)?|WORK|WRITE(?:TEXT)?|YEAR)\b/i,
  boolean: /\b(?:FALSE|NULL|TRUE)\b/i,
  number: /\b0x[\da-f]+\b|\b\d+(?:\.\d*)?|\B\.\d+\b/i,
  operator: /[-+*\/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?|\b(?:AND|BETWEEN|DIV|ILIKE|IN|IS|LIKE|NOT|OR|REGEXP|RLIKE|SOUNDS LIKE|XOR)\b/i,
  punctuation: /[;[\]()`,.]/
};
(function(n) {
  var t = n.languages.powershell = {
    comment: [
      {
        pattern: /(^|[^`])<#[\s\S]*?#>/,
        lookbehind: !0
      },
      {
        pattern: /(^|[^`])#.*/,
        lookbehind: !0
      }
    ],
    string: [
      {
        pattern: /"(?:`[\s\S]|[^`"])*"/,
        greedy: !0,
        inside: null
        // see below
      },
      {
        pattern: /'(?:[^']|'')*'/,
        greedy: !0
      }
    ],
    // Matches name spaces as well as casts, attribute decorators. Force starting with letter to avoid matching array indices
    // Supports two levels of nested brackets (e.g. `[OutputType([System.Collections.Generic.List[int]])]`)
    namespace: /\[[a-z](?:\[(?:\[[^\]]*\]|[^\[\]])*\]|[^\[\]])*\]/i,
    boolean: /\$(?:false|true)\b/i,
    variable: /\$\w+\b/,
    // Cmdlets and aliases. Aliases should come last, otherwise "write" gets preferred over "write-host" for example
    // Get-Command | ?{ $_.ModuleName -match "Microsoft.PowerShell.(Util|Core|Management)" }
    // Get-Alias | ?{ $_.ReferencedCommand.Module.Name -match "Microsoft.PowerShell.(Util|Core|Management)" }
    function: [
      /\b(?:Add|Approve|Assert|Backup|Block|Checkpoint|Clear|Close|Compare|Complete|Compress|Confirm|Connect|Convert|ConvertFrom|ConvertTo|Copy|Debug|Deny|Disable|Disconnect|Dismount|Edit|Enable|Enter|Exit|Expand|Export|Find|ForEach|Format|Get|Grant|Group|Hide|Import|Initialize|Install|Invoke|Join|Limit|Lock|Measure|Merge|Move|New|Open|Optimize|Out|Ping|Pop|Protect|Publish|Push|Read|Receive|Redo|Register|Remove|Rename|Repair|Request|Reset|Resize|Resolve|Restart|Restore|Resume|Revoke|Save|Search|Select|Send|Set|Show|Skip|Sort|Split|Start|Step|Stop|Submit|Suspend|Switch|Sync|Tee|Test|Trace|Unblock|Undo|Uninstall|Unlock|Unprotect|Unpublish|Unregister|Update|Use|Wait|Watch|Where|Write)-[a-z]+\b/i,
      /\b(?:ac|cat|chdir|clc|cli|clp|clv|compare|copy|cp|cpi|cpp|cvpa|dbp|del|diff|dir|ebp|echo|epal|epcsv|epsn|erase|fc|fl|ft|fw|gal|gbp|gc|gci|gcs|gdr|gi|gl|gm|gp|gps|group|gsv|gu|gv|gwmi|iex|ii|ipal|ipcsv|ipsn|irm|iwmi|iwr|kill|lp|ls|measure|mi|mount|move|mp|mv|nal|ndr|ni|nv|ogv|popd|ps|pushd|pwd|rbp|rd|rdr|ren|ri|rm|rmdir|rni|rnp|rp|rv|rvpa|rwmi|sal|saps|sasv|sbp|sc|select|set|shcm|si|sl|sleep|sls|sort|sp|spps|spsv|start|sv|swmi|tee|trcm|type|write)\b/i
    ],
    // per http://technet.microsoft.com/en-us/library/hh847744.aspx
    keyword: /\b(?:Begin|Break|Catch|Class|Continue|Data|Define|Do|DynamicParam|Else|ElseIf|End|Exit|Filter|Finally|For|ForEach|From|Function|If|InlineScript|Parallel|Param|Process|Return|Sequence|Switch|Throw|Trap|Try|Until|Using|Var|While|Workflow)\b/i,
    operator: {
      pattern: /(^|\W)(?:!|-(?:b?(?:and|x?or)|as|(?:Not)?(?:Contains|In|Like|Match)|eq|ge|gt|is(?:Not)?|Join|le|lt|ne|not|Replace|sh[lr])\b|-[-=]?|\+[+=]?|[*\/%]=?)/i,
      lookbehind: !0
    },
    punctuation: /[|{}[\];(),.]/
  };
  t.string[0].inside = {
    function: {
      // Allow for one level of nesting
      pattern: /(^|[^`])\$\((?:\$\([^\r\n()]*\)|(?!\$\()[^\r\n)])*\)/,
      lookbehind: !0,
      inside: t
    },
    boolean: t.boolean,
    variable: t.variable
  };
})(Prism);
var Pa = {}, La;
function Pp() {
  return La || (La = 1, Prism.languages.python = {
    comment: {
      pattern: /(^|[^\\])#.*/,
      lookbehind: !0,
      greedy: !0
    },
    "string-interpolation": {
      pattern: /(?:f|fr|rf)(?:("""|''')[\s\S]*?\1|("|')(?:\\.|(?!\2)[^\\\r\n])*\2)/i,
      greedy: !0,
      inside: {
        interpolation: {
          // "{" <expression> <optional "!s", "!r", or "!a"> <optional ":" format specifier> "}"
          pattern: /((?:^|[^{])(?:\{\{)*)\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}])+\})+\})+\}/,
          lookbehind: !0,
          inside: {
            "format-spec": {
              pattern: /(:)[^:(){}]+(?=\}$)/,
              lookbehind: !0
            },
            "conversion-option": {
              pattern: /![sra](?=[:}]$)/,
              alias: "punctuation"
            },
            rest: null
          }
        },
        string: /[\s\S]+/
      }
    },
    "triple-quoted-string": {
      pattern: /(?:[rub]|br|rb)?("""|''')[\s\S]*?\1/i,
      greedy: !0,
      alias: "string"
    },
    string: {
      pattern: /(?:[rub]|br|rb)?("|')(?:\\.|(?!\1)[^\\\r\n])*\1/i,
      greedy: !0
    },
    function: {
      pattern: /((?:^|\s)def[ \t]+)[a-zA-Z_]\w*(?=\s*\()/g,
      lookbehind: !0
    },
    "class-name": {
      pattern: /(\bclass\s+)\w+/i,
      lookbehind: !0
    },
    decorator: {
      pattern: /(^[\t ]*)@\w+(?:\.\w+)*/m,
      lookbehind: !0,
      alias: ["annotation", "punctuation"],
      inside: {
        punctuation: /\./
      }
    },
    keyword: /\b(?:_(?=\s*:)|and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|exec|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|print|raise|return|try|while|with|yield)\b/,
    builtin: /\b(?:__import__|abs|all|any|apply|ascii|basestring|bin|bool|buffer|bytearray|bytes|callable|chr|classmethod|cmp|coerce|compile|complex|delattr|dict|dir|divmod|enumerate|eval|execfile|file|filter|float|format|frozenset|getattr|globals|hasattr|hash|help|hex|id|input|int|intern|isinstance|issubclass|iter|len|list|locals|long|map|max|memoryview|min|next|object|oct|open|ord|pow|property|range|raw_input|reduce|reload|repr|reversed|round|set|setattr|slice|sorted|staticmethod|str|sum|super|tuple|type|unichr|unicode|vars|xrange|zip)\b/,
    boolean: /\b(?:False|None|True)\b/,
    number: /\b0(?:b(?:_?[01])+|o(?:_?[0-7])+|x(?:_?[a-f0-9])+)\b|(?:\b\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\B\.\d+(?:_\d+)*)(?:e[+-]?\d+(?:_\d+)*)?j?(?!\w)/i,
    operator: /[-+%=]=?|!=|:=|\*\*?=?|\/\/?=?|<[<=>]?|>[=>]?|[&|^~]/,
    punctuation: /[{}[\];(),.:]/
  }, Prism.languages.python["string-interpolation"].inside.interpolation.inside.rest = Prism.languages.python, Prism.languages.py = Prism.languages.python), Pa;
}
Pp();
var Ma = {}, Da;
function Lp() {
  return Da || (Da = 1, (function(n) {
    for (var t = /\/\*(?:[^*/]|\*(?!\/)|\/(?!\*)|<self>)*\*\//.source, e = 0; e < 2; e++)
      t = t.replace(/<self>/g, function() {
        return t;
      });
    t = t.replace(/<self>/g, function() {
      return /[^\s\S]/.source;
    }), n.languages.rust = {
      comment: [
        {
          pattern: RegExp(/(^|[^\\])/.source + t),
          lookbehind: !0,
          greedy: !0
        },
        {
          pattern: /(^|[^\\:])\/\/.*/,
          lookbehind: !0,
          greedy: !0
        }
      ],
      string: {
        pattern: /b?"(?:\\[\s\S]|[^\\"])*"|b?r(#*)"(?:[^"]|"(?!\1))*"\1/,
        greedy: !0
      },
      char: {
        pattern: /b?'(?:\\(?:x[0-7][\da-fA-F]|u\{(?:[\da-fA-F]_*){1,6}\}|.)|[^\\\r\n\t'])'/,
        greedy: !0
      },
      attribute: {
        pattern: /#!?\[(?:[^\[\]"]|"(?:\\[\s\S]|[^\\"])*")*\]/,
        greedy: !0,
        alias: "attr-name",
        inside: {
          string: null
          // see below
        }
      },
      // Closure params should not be confused with bitwise OR |
      "closure-params": {
        pattern: /([=(,:]\s*|\bmove\s*)\|[^|]*\||\|[^|]*\|(?=\s*(?:\{|->))/,
        lookbehind: !0,
        greedy: !0,
        inside: {
          "closure-punctuation": {
            pattern: /^\||\|$/,
            alias: "punctuation"
          },
          rest: null
          // see below
        }
      },
      "lifetime-annotation": {
        pattern: /'\w+/,
        alias: "symbol"
      },
      "fragment-specifier": {
        pattern: /(\$\w+:)[a-z]+/,
        lookbehind: !0,
        alias: "punctuation"
      },
      variable: /\$\w+/,
      "function-definition": {
        pattern: /(\bfn\s+)\w+/,
        lookbehind: !0,
        alias: "function"
      },
      "type-definition": {
        pattern: /(\b(?:enum|struct|trait|type|union)\s+)\w+/,
        lookbehind: !0,
        alias: "class-name"
      },
      "module-declaration": [
        {
          pattern: /(\b(?:crate|mod)\s+)[a-z][a-z_\d]*/,
          lookbehind: !0,
          alias: "namespace"
        },
        {
          pattern: /(\b(?:crate|self|super)\s*)::\s*[a-z][a-z_\d]*\b(?:\s*::(?:\s*[a-z][a-z_\d]*\s*::)*)?/,
          lookbehind: !0,
          alias: "namespace",
          inside: {
            punctuation: /::/
          }
        }
      ],
      keyword: [
        // https://github.com/rust-lang/reference/blob/master/src/keywords.md
        /\b(?:Self|abstract|as|async|await|become|box|break|const|continue|crate|do|dyn|else|enum|extern|final|fn|for|if|impl|in|let|loop|macro|match|mod|move|mut|override|priv|pub|ref|return|self|static|struct|super|trait|try|type|typeof|union|unsafe|unsized|use|virtual|where|while|yield)\b/,
        // primitives and str
        // https://doc.rust-lang.org/stable/rust-by-example/primitives.html
        /\b(?:bool|char|f(?:32|64)|[ui](?:8|16|32|64|128|size)|str)\b/
      ],
      // functions can technically start with an upper-case letter, but this will introduce a lot of false positives
      // and Rust's naming conventions recommend snake_case anyway.
      // https://doc.rust-lang.org/1.0.0/style/style/naming/README.html
      function: /\b[a-z_]\w*(?=\s*(?:::\s*<|\())/,
      macro: {
        pattern: /\b\w+!/,
        alias: "property"
      },
      constant: /\b[A-Z_][A-Z_\d]+\b/,
      "class-name": /\b[A-Z]\w*\b/,
      namespace: {
        pattern: /(?:\b[a-z][a-z_\d]*\s*::\s*)*\b[a-z][a-z_\d]*\s*::(?!\s*<)/,
        inside: {
          punctuation: /::/
        }
      },
      // Hex, oct, bin, dec numbers with visual separators and type suffix
      number: /\b(?:0x[\dA-Fa-f](?:_?[\dA-Fa-f])*|0o[0-7](?:_?[0-7])*|0b[01](?:_?[01])*|(?:(?:\d(?:_?\d)*)?\.)?\d(?:_?\d)*(?:[Ee][+-]?\d+)?)(?:_?(?:f32|f64|[iu](?:8|16|32|64|size)?))?\b/,
      boolean: /\b(?:false|true)\b/,
      punctuation: /->|\.\.=|\.{1,3}|::|[{}[\];(),:]/,
      operator: /[-+*\/%!^]=?|=[=>]?|&[&=]?|\|[|=]?|<<?=?|>>?=?|[@?]/
    }, n.languages.rust["closure-params"].inside.rest = n.languages.rust, n.languages.rust.attribute.inside.string = n.languages.rust.string;
  })(Prism)), Ma;
}
Lp();
Prism.languages.swift = {
  comment: {
    // Nested comments are supported up to 2 levels
    pattern: /(^|[^\\:])(?:\/\/.*|\/\*(?:[^/*]|\/(?!\*)|\*(?!\/)|\/\*(?:[^*]|\*(?!\/))*\*\/)*\*\/)/,
    lookbehind: !0,
    greedy: !0
  },
  "string-literal": [
    // https://docs.swift.org/swift-book/LanguageGuide/StringsAndCharacters.html
    {
      pattern: RegExp(
        /(^|[^"#])/.source + "(?:" + /"(?:\\(?:\((?:[^()]|\([^()]*\))*\)|\r\n|[^(])|[^\\\r\n"])*"/.source + "|" + /"""(?:\\(?:\((?:[^()]|\([^()]*\))*\)|[^(])|[^\\"]|"(?!""))*"""/.source + ")" + /(?!["#])/.source
      ),
      lookbehind: !0,
      greedy: !0,
      inside: {
        interpolation: {
          pattern: /(\\\()(?:[^()]|\([^()]*\))*(?=\))/,
          lookbehind: !0,
          inside: null
          // see below
        },
        "interpolation-punctuation": {
          pattern: /^\)|\\\($/,
          alias: "punctuation"
        },
        punctuation: /\\(?=[\r\n])/,
        string: /[\s\S]+/
      }
    },
    {
      pattern: RegExp(
        /(^|[^"#])(#+)/.source + "(?:" + /"(?:\\(?:#+\((?:[^()]|\([^()]*\))*\)|\r\n|[^#])|[^\\\r\n])*?"/.source + "|" + /"""(?:\\(?:#+\((?:[^()]|\([^()]*\))*\)|[^#])|[^\\])*?"""/.source + ")\\2"
      ),
      lookbehind: !0,
      greedy: !0,
      inside: {
        interpolation: {
          pattern: /(\\#+\()(?:[^()]|\([^()]*\))*(?=\))/,
          lookbehind: !0,
          inside: null
          // see below
        },
        "interpolation-punctuation": {
          pattern: /^\)|\\#+\($/,
          alias: "punctuation"
        },
        string: /[\s\S]+/
      }
    }
  ],
  directive: {
    // directives with conditions
    pattern: RegExp(
      /#/.source + "(?:" + (/(?:elseif|if)\b/.source + "(?:[ 	]*" + /(?:![ \t]*)?(?:\b\w+\b(?:[ \t]*\((?:[^()]|\([^()]*\))*\))?|\((?:[^()]|\([^()]*\))*\))(?:[ \t]*(?:&&|\|\|))?/.source + ")+") + "|" + /(?:else|endif)\b/.source + ")"
    ),
    alias: "property",
    inside: {
      "directive-name": /^#\w+/,
      boolean: /\b(?:false|true)\b/,
      number: /\b\d+(?:\.\d+)*\b/,
      operator: /!|&&|\|\||[<>]=?/,
      punctuation: /[(),]/
    }
  },
  literal: {
    pattern: /#(?:colorLiteral|column|dsohandle|file(?:ID|Literal|Path)?|function|imageLiteral|line)\b/,
    alias: "constant"
  },
  "other-directive": {
    pattern: /#\w+\b/,
    alias: "property"
  },
  attribute: {
    pattern: /@\w+/,
    alias: "atrule"
  },
  "function-definition": {
    pattern: /(\bfunc\s+)\w+/,
    lookbehind: !0,
    alias: "function"
  },
  label: {
    // https://docs.swift.org/swift-book/LanguageGuide/ControlFlow.html#ID141
    pattern: /\b(break|continue)\s+\w+|\b[a-zA-Z_]\w*(?=\s*:\s*(?:for|repeat|while)\b)/,
    lookbehind: !0,
    alias: "important"
  },
  keyword: /\b(?:Any|Protocol|Self|Type|actor|as|assignment|associatedtype|associativity|async|await|break|case|catch|class|continue|convenience|default|defer|deinit|didSet|do|dynamic|else|enum|extension|fallthrough|fileprivate|final|for|func|get|guard|higherThan|if|import|in|indirect|infix|init|inout|internal|is|isolated|lazy|left|let|lowerThan|mutating|none|nonisolated|nonmutating|open|operator|optional|override|postfix|precedencegroup|prefix|private|protocol|public|repeat|required|rethrows|return|right|safe|self|set|some|static|struct|subscript|super|switch|throw|throws|try|typealias|unowned|unsafe|var|weak|where|while|willSet)\b/,
  boolean: /\b(?:false|true)\b/,
  nil: {
    pattern: /\bnil\b/,
    alias: "constant"
  },
  "short-argument": /\$\d+\b/,
  omit: {
    pattern: /\b_\b/,
    alias: "keyword"
  },
  number: /\b(?:[\d_]+(?:\.[\de_]+)?|0x[a-f0-9_]+(?:\.[a-f0-9p_]+)?|0b[01_]+|0o[0-7_]+)\b/i,
  // A class name must start with an upper-case letter and be either 1 letter long or contain a lower-case letter.
  "class-name": /\b[A-Z](?:[A-Z_\d]*[a-z]\w*)?\b/,
  function: /\b[a-z_]\w*(?=\s*\()/i,
  constant: /\b(?:[A-Z_]{2,}|k[A-Z][A-Za-z_]+)\b/,
  // Operators are generic in Swift. Developers can even create new operators (e.g. +++).
  // https://docs.swift.org/swift-book/ReferenceManual/zzSummaryOfTheGrammar.html#ID481
  // This regex only supports ASCII operators.
  operator: /[-+*/%=!<>&|^~?]+|\.[.\-+*/%=!<>&|^~?]+/,
  punctuation: /[{}[\]();,.:\\]/
};
Prism.languages.swift["string-literal"].forEach(function(n) {
  n.inside.interpolation.inside = Prism.languages.swift;
});
var Ia = {}, Ka;
function Mp() {
  return Ka || (Ka = 1, (function(n) {
    n.languages.typescript = n.languages.extend("javascript", {
      "class-name": {
        pattern: /(\b(?:class|extends|implements|instanceof|interface|new|type)\s+)(?!keyof\b)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?:\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>)?/,
        lookbehind: !0,
        greedy: !0,
        inside: null
        // see below
      },
      builtin: /\b(?:Array|Function|Promise|any|boolean|console|never|number|string|symbol|unknown)\b/
    }), n.languages.typescript.keyword.push(
      /\b(?:abstract|declare|is|keyof|readonly|require)\b/,
      // keywords that have to be followed by an identifier
      /\b(?:asserts|infer|interface|module|namespace|type)\b(?=\s*(?:[{_$a-zA-Z\xA0-\uFFFF]|$))/,
      // This is for `import type *, {}`
      /\btype\b(?=\s*(?:[\{*]|$))/
    ), delete n.languages.typescript.parameter, delete n.languages.typescript["literal-property"];
    var t = n.languages.extend("typescript", {});
    delete t["class-name"], n.languages.typescript["class-name"].inside = t, n.languages.insertBefore("typescript", "function", {
      decorator: {
        pattern: /@[$\w\xA0-\uFFFF]+/,
        inside: {
          at: {
            pattern: /^@/,
            alias: "operator"
          },
          function: /^[\s\S]+/
        }
      },
      "generic-function": {
        // e.g. foo<T extends "bar" | "baz">( ...
        pattern: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>(?=\s*\()/,
        greedy: !0,
        inside: {
          function: /^#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*/,
          generic: {
            pattern: /<[\s\S]+/,
            // everything after the first <
            alias: "class-name",
            inside: t
          }
        }
      }
    }), n.languages.ts = n.languages.typescript;
  })(Prism)), Ia;
}
Mp();
var za = {}, Ba;
function Dp() {
  return Ba || (Ba = 1, (function(n) {
    var t = /\b(?:abstract|assert|boolean|break|byte|case|catch|char|class|const|continue|default|do|double|else|enum|exports|extends|final|finally|float|for|goto|if|implements|import|instanceof|int|interface|long|module|native|new|non-sealed|null|open|opens|package|permits|private|protected|provides|public|record(?!\s*[(){}[\]<>=%~.:,;?+\-*/&|^])|requires|return|sealed|short|static|strictfp|super|switch|synchronized|this|throw|throws|to|transient|transitive|try|uses|var|void|volatile|while|with|yield)\b/, e = /(?:[a-z]\w*\s*\.\s*)*(?:[A-Z]\w*\s*\.\s*)*/.source, r = {
      pattern: RegExp(/(^|[^\w.])/.source + e + /[A-Z](?:[\d_A-Z]*[a-z]\w*)?\b/.source),
      lookbehind: !0,
      inside: {
        namespace: {
          pattern: /^[a-z]\w*(?:\s*\.\s*[a-z]\w*)*(?:\s*\.)?/,
          inside: {
            punctuation: /\./
          }
        },
        punctuation: /\./
      }
    };
    n.languages.java = n.languages.extend("clike", {
      string: {
        pattern: /(^|[^\\])"(?:\\.|[^"\\\r\n])*"/,
        lookbehind: !0,
        greedy: !0
      },
      "class-name": [
        r,
        {
          // variables, parameters, and constructor references
          // this to support class names (or generic parameters) which do not contain a lower case letter (also works for methods)
          pattern: RegExp(/(^|[^\w.])/.source + e + /[A-Z]\w*(?=\s+\w+\s*[;,=()]|\s*(?:\[[\s,]*\]\s*)?::\s*new\b)/.source),
          lookbehind: !0,
          inside: r.inside
        },
        {
          // class names based on keyword
          // this to support class names (or generic parameters) which do not contain a lower case letter (also works for methods)
          pattern: RegExp(/(\b(?:class|enum|extends|implements|instanceof|interface|new|record|throws)\s+)/.source + e + /[A-Z]\w*\b/.source),
          lookbehind: !0,
          inside: r.inside
        }
      ],
      keyword: t,
      function: [
        n.languages.clike.function,
        {
          pattern: /(::\s*)[a-z_]\w*/,
          lookbehind: !0
        }
      ],
      number: /\b0b[01][01_]*L?\b|\b0x(?:\.[\da-f_p+-]+|[\da-f_]+(?:\.[\da-f_p+-]+)?)\b|(?:\b\d[\d_]*(?:\.[\d_]*)?|\B\.\d[\d_]*)(?:e[+-]?\d[\d_]*)?[dfl]?/i,
      operator: {
        pattern: /(^|[^.])(?:<<=?|>>>?=?|->|--|\+\+|&&|\|\||::|[?:~]|[-+*/%&|^!=<>]=?)/m,
        lookbehind: !0
      },
      constant: /\b[A-Z][A-Z_\d]+\b/
    }), n.languages.insertBefore("java", "string", {
      "triple-quoted-string": {
        // http://openjdk.java.net/jeps/355#Description
        pattern: /"""[ \t]*[\r\n](?:(?:"|"")?(?:\\.|[^"\\]))*"""/,
        greedy: !0,
        alias: "string"
      },
      char: {
        pattern: /'(?:\\.|[^'\\\r\n]){1,6}'/,
        greedy: !0
      }
    }), n.languages.insertBefore("java", "class-name", {
      annotation: {
        pattern: /(^|[^.])@\w+(?:\s*\.\s*\w+)*/,
        lookbehind: !0,
        alias: "punctuation"
      },
      generics: {
        pattern: /<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&))*>)*>)*>)*>/,
        inside: {
          "class-name": r,
          keyword: t,
          punctuation: /[<>(),.:]/,
          operator: /[?&|]/
        }
      },
      import: [
        {
          pattern: RegExp(/(\bimport\s+)/.source + e + /(?:[A-Z]\w*|\*)(?=\s*;)/.source),
          lookbehind: !0,
          inside: {
            namespace: r.inside.namespace,
            punctuation: /\./,
            operator: /\*/,
            "class-name": /\w+/
          }
        },
        {
          pattern: RegExp(/(\bimport\s+static\s+)/.source + e + /(?:\w+|\*)(?=\s*;)/.source),
          lookbehind: !0,
          alias: "static",
          inside: {
            namespace: r.inside.namespace,
            static: /\b\w+$/,
            punctuation: /\./,
            operator: /\*/,
            "class-name": /\w+/
          }
        }
      ],
      namespace: {
        pattern: RegExp(
          /(\b(?:exports|import(?:\s+static)?|module|open|opens|package|provides|requires|to|transitive|uses|with)\s+)(?!<keyword>)[a-z]\w*(?:\.[a-z]\w*)*\.?/.source.replace(/<keyword>/g, function() {
            return t.source;
          })
        ),
        lookbehind: !0,
        inside: {
          punctuation: /\./
        }
      }
    });
  })(Prism)), za;
}
Dp();
var Wa = {}, Ua;
function Ip() {
  return Ua || (Ua = 1, (function(n) {
    var t = /\b(?:alignas|alignof|asm|auto|bool|break|case|catch|char|char16_t|char32_t|char8_t|class|co_await|co_return|co_yield|compl|concept|const|const_cast|consteval|constexpr|constinit|continue|decltype|default|delete|do|double|dynamic_cast|else|enum|explicit|export|extern|final|float|for|friend|goto|if|import|inline|int|int16_t|int32_t|int64_t|int8_t|long|module|mutable|namespace|new|noexcept|nullptr|operator|override|private|protected|public|register|reinterpret_cast|requires|return|short|signed|sizeof|static|static_assert|static_cast|struct|switch|template|this|thread_local|throw|try|typedef|typeid|typename|uint16_t|uint32_t|uint64_t|uint8_t|union|unsigned|using|virtual|void|volatile|wchar_t|while)\b/, e = /\b(?!<keyword>)\w+(?:\s*\.\s*\w+)*\b/.source.replace(/<keyword>/g, function() {
      return t.source;
    });
    n.languages.cpp = n.languages.extend("c", {
      "class-name": [
        {
          pattern: RegExp(/(\b(?:class|concept|enum|struct|typename)\s+)(?!<keyword>)\w+/.source.replace(/<keyword>/g, function() {
            return t.source;
          })),
          lookbehind: !0
        },
        // This is intended to capture the class name of method implementations like:
        //   void foo::bar() const {}
        // However! The `foo` in the above example could also be a namespace, so we only capture the class name if
        // it starts with an uppercase letter. This approximation should give decent results.
        /\b[A-Z]\w*(?=\s*::\s*\w+\s*\()/,
        // This will capture the class name before destructors like:
        //   Foo::~Foo() {}
        /\b[A-Z_]\w*(?=\s*::\s*~\w+\s*\()/i,
        // This also intends to capture the class name of method implementations but here the class has template
        // parameters, so it can't be a namespace (until C++ adds generic namespaces).
        /\b\w+(?=\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>\s*::\s*\w+\s*\()/
      ],
      keyword: t,
      number: {
        pattern: /(?:\b0b[01']+|\b0x(?:[\da-f']+(?:\.[\da-f']*)?|\.[\da-f']+)(?:p[+-]?[\d']+)?|(?:\b[\d']+(?:\.[\d']*)?|\B\.[\d']+)(?:e[+-]?[\d']+)?)[ful]{0,4}/i,
        greedy: !0
      },
      operator: />>=?|<<=?|->|--|\+\+|&&|\|\||[?:~]|<=>|[-+*/%&|^!=<>]=?|\b(?:and|and_eq|bitand|bitor|not|not_eq|or|or_eq|xor|xor_eq)\b/,
      boolean: /\b(?:false|true)\b/
    }), n.languages.insertBefore("cpp", "string", {
      module: {
        // https://en.cppreference.com/w/cpp/language/modules
        pattern: RegExp(
          /(\b(?:import|module)\s+)/.source + "(?:" + // header-name
          /"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|<[^<>\r\n]*>/.source + "|" + // module name or partition or both
          /<mod-name>(?:\s*:\s*<mod-name>)?|:\s*<mod-name>/.source.replace(/<mod-name>/g, function() {
            return e;
          }) + ")"
        ),
        lookbehind: !0,
        greedy: !0,
        inside: {
          string: /^[<"][\s\S]+/,
          operator: /:/,
          punctuation: /\./
        }
      },
      "raw-string": {
        pattern: /R"([^()\\ ]{0,16})\([\s\S]*?\)\1"/,
        alias: "string",
        greedy: !0
      }
    }), n.languages.insertBefore("cpp", "keyword", {
      "generic-function": {
        pattern: /\b(?!operator\b)[a-z_]\w*\s*<(?:[^<>]|<[^<>]*>)*>(?=\s*\()/i,
        inside: {
          function: /^\w+/,
          generic: {
            pattern: /<[\s\S]+/,
            alias: "class-name",
            inside: n.languages.cpp
          }
        }
      }
    }), n.languages.insertBefore("cpp", "operator", {
      "double-colon": {
        pattern: /::/,
        alias: "punctuation"
      }
    }), n.languages.insertBefore("cpp", "class-name", {
      // the base clause is an optional list of parent classes
      // https://en.cppreference.com/w/cpp/language/class
      "base-clause": {
        pattern: /(\b(?:class|struct)\s+\w+\s*:\s*)[^;{}"'\s]+(?:\s+[^;{}"'\s]+)*(?=\s*[;{])/,
        lookbehind: !0,
        greedy: !0,
        inside: n.languages.extend("cpp", {})
      }
    }), n.languages.insertBefore("inside", "double-colon", {
      // All untokenized words that are not namespaces should be class names
      "class-name": /\b[a-z_]\w*\b(?!\s*::)/i
    }, n.languages.cpp["base-clause"]);
  })(Prism)), Wa;
}
Ip();
function yd(n, t) {
  for (const e of n.childNodes) {
    if (ie(e) && e.tagName === t) return !0;
    yd(e, t);
  }
  return !1;
}
const sr = "data-language", rr = "data-highlight-language", Jr = "data-theme";
class Fr extends Me {
  constructor(e, r) {
    super(r);
    T(this, "__language");
    T(this, "__theme");
    T(this, "__isSyntaxHighlightSupported");
    this.__language = e || void 0, this.__isSyntaxHighlightSupported = !1, this.__theme = void 0;
  }
  static getType() {
    return "code";
  }
  static clone(e) {
    return new Fr(e.__language, e.__key);
  }
  afterCloneFrom(e) {
    super.afterCloneFrom(e), this.__language = e.__language, this.__theme = e.__theme, this.__isSyntaxHighlightSupported = e.__isSyntaxHighlightSupported;
  }
  createDOM(e) {
    const r = document.createElement("code");
    we(r, e.theme.code), r.setAttribute("spellcheck", "false");
    const i = this.getLanguage();
    i && (r.setAttribute(sr, i), this.getIsSyntaxHighlightSupported() && r.setAttribute(rr, i));
    const o = this.getTheme();
    o && r.setAttribute(Jr, o);
    const s = this.getStyle();
    return s && r.setAttribute("style", s), r;
  }
  updateDOM(e, r, i) {
    const o = this.__language, s = e.__language;
    o ? o !== s && r.setAttribute(sr, o) : s && r.removeAttribute(sr);
    const l = this.__isSyntaxHighlightSupported;
    e.__isSyntaxHighlightSupported && s ? l && o ? o !== s && r.setAttribute(rr, o) : r.removeAttribute(rr) : l && o && r.setAttribute(rr, o);
    const a = this.__theme, u = e.__theme;
    a ? a !== u && r.setAttribute(Jr, a) : u && r.removeAttribute(Jr);
    const c = this.__style, d = e.__style;
    return c ? c !== d && r.setAttribute("style", c) : d && r.removeAttribute("style"), !1;
  }
  exportDOM(e) {
    const r = document.createElement("pre");
    we(r, e._config.theme.code), r.setAttribute("spellcheck", "false");
    const i = this.getLanguage();
    i && (r.setAttribute(sr, i), this.getIsSyntaxHighlightSupported() && r.setAttribute(rr, i));
    const o = this.getTheme();
    o && r.setAttribute(Jr, o);
    const s = this.getStyle();
    return s && r.setAttribute("style", s), { element: r };
  }
  static importDOM() {
    return { code: (e) => e.textContent != null && (/\r?\n/.test(e.textContent) || yd(e, "BR")) ? { conversion: ja, priority: 1 } : null, div: () => ({ conversion: zp, priority: 1 }), pre: () => ({ conversion: ja, priority: 0 }), table: (e) => bo(e) ? { conversion: Bp, priority: 3 } : null, td: (e) => {
      const r = e, i = r.closest("table");
      return r.classList.contains("js-file-line") || i && bo(i) ? { conversion: Ha, priority: 3 } : null;
    }, tr: (e) => {
      const r = e.closest("table");
      return r && bo(r) ? { conversion: Ha, priority: 3 } : null;
    } };
  }
  static importJSON(e) {
    return Or().updateFromJSON(e);
  }
  updateFromJSON(e) {
    return super.updateFromJSON(e).setLanguage(e.language).setTheme(e.theme);
  }
  exportJSON() {
    return { ...super.exportJSON(), language: this.getLanguage(), theme: this.getTheme() };
  }
  insertNewAfter(e, r = !0) {
    const i = this.getChildren(), o = i.length;
    if (o >= 2 && i[o - 1].getTextContent() === `
` && i[o - 2].getTextContent() === `
` && e.isCollapsed() && e.anchor.key === this.__key && e.anchor.offset === o) {
      i[o - 1].remove(), i[o - 2].remove();
      const u = V();
      return this.insertAfter(u, r), u;
    }
    const { anchor: s, focus: l } = e, a = (s.isBefore(l) ? s : l).getNode();
    if (P(a)) {
      let u = Up(a);
      const c = [];
      for (; ; ) if (Ii(u)) c.push(Un()), u = u.getNextSibling();
      else {
        if (!xd(u)) break;
        {
          let b = 0;
          const m = u.getTextContent(), y = u.getTextContentSize();
          for (; b < y && m[b] === " "; ) b++;
          if (b !== 0 && c.push(Sd(" ".repeat(b))), b !== y) break;
          u = u.getNextSibling();
        }
      }
      const d = a.splitText(s.offset)[0], f = s.offset === 0 ? 0 : 1, h = d.getIndexWithinParent() + f, g = a.getParentOrThrow(), _ = [Ft(), ...c];
      g.splice(h, 0, _);
      const p = c[c.length - 1];
      p ? p.select() : s.offset === 0 ? d.selectPrevious() : d.getNextSibling().selectNext(0, 0);
    }
    if (Kp(a)) {
      const { offset: u } = e.anchor;
      a.splice(u, 0, [Ft()]), a.select(u + 1, u + 1);
    }
    return null;
  }
  canIndent() {
    return !1;
  }
  collapseAtStart() {
    const e = V();
    return this.getChildren().forEach((r) => e.append(r)), this.replace(e), !0;
  }
  setLanguage(e) {
    const r = this.getWritable();
    return r.__language = e || void 0, r;
  }
  getLanguage() {
    return this.getLatest().__language;
  }
  setIsSyntaxHighlightSupported(e) {
    const r = this.getWritable();
    return r.__isSyntaxHighlightSupported = e, r;
  }
  getIsSyntaxHighlightSupported() {
    return this.getLatest().__isSyntaxHighlightSupported;
  }
  setTheme(e) {
    const r = this.getWritable();
    return r.__theme = e || void 0, r;
  }
  getTheme() {
    return this.getLatest().__theme;
  }
}
function Or(n, t) {
  return fg(Fr).setLanguage(n).setTheme(t);
}
function Kp(n) {
  return n instanceof Fr;
}
function ja(n) {
  return { node: Or(n.getAttribute(sr)) };
}
function zp(n) {
  const t = n, e = Ja(t);
  return e || (function(r) {
    let i = r.parentElement;
    for (; i !== null; ) {
      if (Ja(i)) return !0;
      i = i.parentElement;
    }
    return !1;
  })(t) ? { node: e ? Or() : null } : { node: null };
}
function Bp() {
  return { node: Or() };
}
function Ha() {
  return { node: null };
}
function Ja(n) {
  return n.style.fontFamily.match("monospace") !== null;
}
function bo(n) {
  return n.classList.contains("js-file-line-container");
}
let qs = class bd extends bt {
  constructor(e = "", r, i) {
    super(e, i);
    T(this, "__highlightType");
    this.__highlightType = r;
  }
  static getType() {
    return "code-highlight";
  }
  static clone(e) {
    return new bd(e.__text, e.__highlightType || void 0, e.__key);
  }
  getHighlightType() {
    return this.getLatest().__highlightType;
  }
  setHighlightType(e) {
    const r = this.getWritable();
    return r.__highlightType = e || void 0, r;
  }
  canHaveFormat() {
    return !1;
  }
  createDOM(e) {
    const r = super.createDOM(e), i = So(e.theme, this.__highlightType);
    return we(r, i), r;
  }
  updateDOM(e, r, i) {
    const o = super.updateDOM(e, r, i), s = So(i.theme, e.__highlightType), l = So(i.theme, this.__highlightType);
    return s !== l && (s && At(r, s), l && we(r, l)), o;
  }
  static importJSON(e) {
    return Sd().updateFromJSON(e);
  }
  updateFromJSON(e) {
    return super.updateFromJSON(e).setHighlightType(e.highlightType);
  }
  exportJSON() {
    return { ...super.exportJSON(), highlightType: this.getHighlightType() };
  }
  setFormat(e) {
    return this;
  }
  isParentRequired() {
    return !0;
  }
  createParentElementNode() {
    return Or();
  }
};
function So(n, t) {
  return t && n && n.codeHighlight && n.codeHighlight[t];
}
function Sd(n = "", t) {
  return je(new qs(n, t));
}
function xd(n) {
  return n instanceof qs;
}
function Wp(n, t) {
  let e = n;
  for (let r = pe(n, t); r && (xd(r.origin) || Ii(r.origin)); r = Kg(r)) e = r.origin;
  return e;
}
function Up(n) {
  return Wp(n, "previous");
}
(function(n) {
  n.languages.diff = { coord: [/^(?:\*{3}|-{3}|\+{3}).*$/m, /^@@.*@@$/m, /^\d.*$/m] };
  var t = { "deleted-sign": "-", "deleted-arrow": "<", "inserted-sign": "+", "inserted-arrow": ">", unchanged: " ", diff: "!" };
  Object.keys(t).forEach(function(e) {
    var r = t[e], i = [];
    /^\w+$/.test(e) || i.push(/\w+/.exec(e)[0]), e === "diff" && i.push("bold"), n.languages.diff[e] = { pattern: RegExp("^(?:[" + r + `].*(?:\r
?|
|(?![\\s\\S])))+`, "m"), alias: i, inside: { line: { pattern: /(.)(?=[\s\S]).*(?:\r\n?|\n)?/, lookbehind: !0 }, prefix: { pattern: /[\s\S]/, alias: /\w+/.exec(e)[0] } } };
  }), Object.defineProperty(n.languages.diff, "PREFIXES", { value: t });
})(Prism);
const jp = /* @__PURE__ */ new Set(["http:", "https:", "mailto:", "sms:", "tel:"]);
class Vt extends Me {
  constructor(e = "", r = {}, i) {
    super(i);
    T(this, "__url");
    T(this, "__target");
    T(this, "__rel");
    T(this, "__title");
    const { target: o = null, rel: s = null, title: l = null } = r;
    this.__url = e, this.__target = o, this.__rel = s, this.__title = l;
  }
  static getType() {
    return "link";
  }
  static clone(e) {
    return new Vt(e.__url, { rel: e.__rel, target: e.__target, title: e.__title }, e.__key);
  }
  createDOM(e) {
    const r = document.createElement("a");
    return this.updateLinkDOM(null, r, e), we(r, e.theme.link), r;
  }
  updateLinkDOM(e, r, i) {
    if (gc(r)) {
      e && e.__url === this.__url || (r.href = this.sanitizeUrl(this.__url));
      for (const o of ["target", "rel", "title"]) {
        const s = `__${o}`, l = this[s];
        e && e[s] === l || (l ? r[o] = l : r.removeAttribute(o));
      }
    }
  }
  updateDOM(e, r, i) {
    return this.updateLinkDOM(e, r, i), !1;
  }
  static importDOM() {
    return { a: (e) => ({ conversion: Jp, priority: 1 }) };
  }
  static importJSON(e) {
    return Dn().updateFromJSON(e);
  }
  updateFromJSON(e) {
    return super.updateFromJSON(e).setURL(e.url).setRel(e.rel || null).setTarget(e.target || null).setTitle(e.title || null);
  }
  sanitizeUrl(e) {
    e = Ga(e);
    try {
      const r = new URL(Ga(e));
      if (!jp.has(r.protocol)) return "about:blank";
    } catch {
      return e;
    }
    return e;
  }
  exportJSON() {
    return { ...super.exportJSON(), rel: this.getRel(), target: this.getTarget(), title: this.getTitle(), url: this.getURL() };
  }
  getURL() {
    return this.getLatest().__url;
  }
  setURL(e) {
    const r = this.getWritable();
    return r.__url = e, r;
  }
  getTarget() {
    return this.getLatest().__target;
  }
  setTarget(e) {
    const r = this.getWritable();
    return r.__target = e, r;
  }
  getRel() {
    return this.getLatest().__rel;
  }
  setRel(e) {
    const r = this.getWritable();
    return r.__rel = e, r;
  }
  getTitle() {
    return this.getLatest().__title;
  }
  setTitle(e) {
    const r = this.getWritable();
    return r.__title = e, r;
  }
  insertNewAfter(e, r = !0) {
    const i = Dn(this.__url, { rel: this.__rel, target: this.__target, title: this.__title });
    return this.insertAfter(i, r), i;
  }
  canInsertTextBefore() {
    return !1;
  }
  canInsertTextAfter() {
    return !1;
  }
  canBeEmpty() {
    return !1;
  }
  isInline() {
    return !0;
  }
  extractWithChild(e, r, i) {
    if (!A(r)) return !1;
    const o = r.anchor.getNode(), s = r.focus.getNode();
    return this.isParentOf(o) && this.isParentOf(s) && r.getTextContent().length > 0;
  }
  isEmailURI() {
    return this.__url.startsWith("mailto:");
  }
  isWebSiteURI() {
    return this.__url.startsWith("https://") || this.__url.startsWith("http://");
  }
}
function Ya(n) {
  const t = et(n, "next");
  return [t, t.getFlipped()];
}
function qa(n, t) {
  for (const e of t) if (e.origin.isAttached()) {
    const r = Le(e);
    return void Xe(n, r);
  }
}
function Hp(n) {
  const t = $();
  let e = null, r = null;
  A(t) && (e = Ya(t.anchor), r = Ya(t.focus));
  for (const i of Pe(n, "next")) {
    const o = i.origin;
    if (N(o) && !o.isInline()) {
      const s = o.getChildren();
      if (s.length > 0) {
        const l = fc(n);
        l.append(...s), o.append(l);
      }
      Fc(o, qn(i), { $shouldSplit: () => !1 });
    }
  }
  if (n.isEmpty()) {
    const i = n.getParent();
    n.remove(), i && i.isEmpty() && i.remove();
  }
  A(t) && (qa(t.anchor, e), qa(t.focus, r), jt(t));
}
function Jp(n) {
  let t = null;
  if (gc(n)) {
    const e = n.textContent;
    (e !== null && e !== "" || n.children.length > 0) && (t = Dn(n.getAttribute("href") || "", { rel: n.getAttribute("rel"), target: n.getAttribute("target"), title: n.getAttribute("title") }));
  }
  return { node: t };
}
function Dn(n = "", t) {
  return je(new Vt(n, t));
}
function nt(n) {
  return n instanceof Vt;
}
class Zn extends Vt {
  constructor(e = "", r = {}, i) {
    super(e, r, i);
    T(this, "__isUnlinked");
    this.__isUnlinked = r.isUnlinked !== void 0 && r.isUnlinked !== null && r.isUnlinked;
  }
  static getType() {
    return "autolink";
  }
  static clone(e) {
    return new Zn(e.__url, { isUnlinked: e.__isUnlinked, rel: e.__rel, target: e.__target, title: e.__title }, e.__key);
  }
  getIsUnlinked() {
    return this.__isUnlinked;
  }
  setIsUnlinked(e) {
    const r = this.getWritable();
    return r.__isUnlinked = e, r;
  }
  createDOM(e) {
    return this.__isUnlinked ? document.createElement("span") : super.createDOM(e);
  }
  updateDOM(e, r, i) {
    return super.updateDOM(e, r, i) || e.__isUnlinked !== this.__isUnlinked;
  }
  static importJSON(e) {
    return us().updateFromJSON(e);
  }
  updateFromJSON(e) {
    return super.updateFromJSON(e).setIsUnlinked(e.isUnlinked || !1);
  }
  static importDOM() {
    return null;
  }
  exportJSON() {
    return { ...super.exportJSON(), isUnlinked: this.__isUnlinked };
  }
  insertNewAfter(e, r = !0) {
    const i = us(this.__url, { isUnlinked: this.__isUnlinked, rel: this.__rel, target: this.__target, title: this.__title });
    return this.insertAfter(i, r), i;
  }
}
function us(n = "", t) {
  return je(new Zn(n, t));
}
function Ye(n) {
  return n instanceof Zn;
}
const vr = z("TOGGLE_LINK_COMMAND");
function Va(n, t) {
  if (n.type === "element") {
    const e = n.getNode();
    return N(e) || (function(r, ...i) {
      const o = new URL("https://lexical.dev/docs/error"), s = new URLSearchParams();
      s.append("code", r);
      for (const l of i) s.append("v", l);
      throw o.search = s.toString(), Error(`Minified Lexical error #${r}; visit ${o.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
    })(252), e.getChildren()[n.offset + t] || null;
  }
  return null;
}
function xo(n, t = {}) {
  let e;
  if (n && typeof n == "object") {
    const { url: c, ...d } = n;
    e = c, t = { ...d, ...t };
  } else e = n;
  const { target: r, title: i } = t, o = t.rel === void 0 ? "noreferrer" : t.rel, s = $();
  if (s === null || !A(s) && !Ae(s)) return;
  if (Ae(s)) {
    const c = s.getNodes();
    return c.length === 0 ? void 0 : void c.forEach((d) => {
      if (e === null) {
        const f = H(d, (h) => !Ye(h) && nt(h));
        f && (f.insertBefore(d), f.getChildren().length === 0 && f.remove());
      } else {
        const f = H(d, (h) => !Ye(h) && nt(h));
        if (f) f.setURL(e), r !== void 0 && f.setTarget(r), o !== void 0 && f.setRel(o);
        else {
          const h = Dn(e, { rel: o, target: r });
          d.insertBefore(h), h.append(d);
        }
      }
    });
  }
  if (s.isCollapsed() && e === null) for (const c of s.getNodes()) {
    const d = H(c, (f) => !Ye(f) && nt(f));
    return void (d !== null && (d.getChildren().forEach((f) => {
      d.insertBefore(f);
    }), d.remove()));
  }
  const l = s.extract();
  if (e === null) {
    const c = /* @__PURE__ */ new Set();
    return void l.forEach((d) => {
      const f = H(d, (h) => !Ye(h) && nt(h));
      if (f !== null) {
        const h = f.getKey();
        if (c.has(h)) return;
        (function(g, _) {
          const p = new Set(_.filter((E) => g.isParentOf(E)).map((E) => E.getKey())), b = g.getChildren(), m = (E) => p.has(E.getKey()) || N(E) && _.some((C) => g.isParentOf(C) && E.isParentOf(C)), y = b.filter(m);
          if (y.length === b.length) return b.forEach((E) => g.insertBefore(E)), void g.remove();
          const S = b.findIndex(m), x = b.findLastIndex(m), v = S === 0, w = x === b.length - 1;
          if (v) y.forEach((E) => g.insertBefore(E));
          else if (w) for (let E = y.length - 1; E >= 0; E--) g.insertAfter(y[E]);
          else {
            for (let C = y.length - 1; C >= 0; C--) g.insertAfter(y[C]);
            const E = b.slice(x + 1);
            if (E.length > 0) {
              const C = Dn(g.getURL(), { rel: g.getRel(), target: g.getTarget(), title: g.getTitle() });
              y[y.length - 1].insertAfter(C), E.forEach((k) => C.append(k));
            }
          }
        })(f, l), c.add(h);
      }
    });
  }
  const a = /* @__PURE__ */ new Set(), u = (c) => {
    a.has(c.getKey()) || (a.add(c.getKey()), c.setURL(e), r !== void 0 && c.setTarget(r), o !== void 0 && c.setRel(o), i !== void 0 && c.setTitle(i));
  };
  if (l.length === 1) {
    const c = l[0], d = H(c, nt);
    if (d !== null) return u(d);
  }
  (function(c) {
    const d = $();
    if (!A(d)) return c();
    const f = jt(d), h = f.isBackward(), g = Va(f.anchor, h ? -1 : 0), _ = Va(f.focus, h ? 0 : -1);
    if (c(), g || _) {
      const p = $();
      if (A(p)) {
        const b = p.clone();
        if (g) {
          const m = g.getParent();
          m && b.anchor.set(m.getKey(), g.getIndexWithinParent() + (h ? 1 : 0), "element");
        }
        if (_) {
          const m = _.getParent();
          m && b.focus.set(m.getKey(), _.getIndexWithinParent() + (h ? 0 : 1), "element");
        }
        he(jt(b));
      }
    }
  })(() => {
    let c = null;
    for (const d of l) {
      if (!d.isAttached()) continue;
      const f = H(d, nt);
      if (f) {
        u(f);
        continue;
      }
      if (N(d)) {
        if (!d.isInline()) continue;
        if (nt(d)) {
          if (!(Ye(d) || c !== null && c.getParentOrThrow().isParentOf(d))) {
            u(d), c = d;
            continue;
          }
          for (const g of d.getChildren()) d.insertBefore(g);
          d.remove();
          continue;
        }
      }
      const h = d.getPreviousSibling();
      nt(h) && h.is(c) ? h.append(d) : (c = Dn(e, { rel: o, target: r, title: i }), d.insertAfter(c), c.append(d));
    }
  });
}
const Yp = /^\+?[0-9\s()-]{5,}$/;
function Ga(n) {
  return n.match(/^[a-z][a-z0-9+.-]*:/i) || n.match(/^[/#.]/) ? n : n.includes("@") ? `mailto:${n}` : Yp.test(n) ? `tel:${n}` : `https://${n}`;
}
function qp(n, t) {
  return Ve(n.registerNodeTransform(Vt, Hp), Sr(() => n.registerCommand(vr, (e) => {
    const r = t.validateUrl.peek(), i = t.attributes.peek();
    if (e === null) return xo(null), !0;
    if (typeof e == "string") return !(r !== void 0 && !r(e)) && (xo(e, i), !0);
    {
      const { url: o, target: s, rel: l, title: a } = e;
      return xo(o, { ...i, rel: l, target: s, title: a }), !0;
    }
  }, Ke)), Sr(() => {
    const e = t.validateUrl.value;
    if (!e) return;
    const r = t.attributes.value;
    return n.registerCommand(Ai, (i) => {
      const o = $();
      if (!A(o) || o.isCollapsed() || !Nt(i, ClipboardEvent) || i.clipboardData === null) return !1;
      const s = i.clipboardData.getData("text");
      return !!e(s) && !o.getNodes().some((l) => N(l)) && (n.dispatchCommand(vr, { ...r, url: s }), i.preventDefault(), !0);
    }, Ke);
  }));
}
function cs(n, t) {
  for (let e = 0; e < t.length; e++) {
    const r = t[e](n);
    if (r) return r;
  }
  return null;
}
const Vp = /[.,;\s]/;
function wi(n) {
  return Vp.test(n);
}
function vd(n) {
  return wi(n[n.length - 1]);
}
function ds(n) {
  return wi(n[0]);
}
function Cd(n) {
  let t = n.getPreviousSibling();
  return N(t) && (t = t.getLastDescendant()), t === null || ht(t) || P(t) && vd(t.getTextContent());
}
function wd(n) {
  let t = n.getNextSibling();
  return N(t) && (t = t.getFirstDescendant()), t === null || ht(t) || P(t) && ds(t.getTextContent());
}
function Gp(n, t, e, r) {
  return (n > 0 ? wi(e[n - 1]) : Cd(r[0])) ? t < e.length ? wi(e[t]) : wd(r[r.length - 1]) : !1;
}
function Zp(n, t, e) {
  const r = [], i = [], o = [];
  let s = 0, l = 0;
  const a = [...n];
  for (; a.length > 0; ) {
    const u = a[0], c = u.getTextContent().length, d = l;
    l + c <= t ? (r.push(u), s += c) : d >= e ? o.push(u) : i.push(u), l += c, a.shift();
  }
  return [s, r, i, o];
}
function Xp(n, t, e, r) {
  const i = us(r.url, r.attributes);
  if (n.length === 1) {
    let o, s = n[0];
    t === 0 ? [o, s] = s.splitText(e) : [, o, s] = s.splitText(t, e);
    const l = _e(r.text);
    return l.setFormat(o.getFormat()), l.setDetail(o.getDetail()), l.setStyle(o.getStyle()), i.append(l), o.replace(i), s;
  }
  if (n.length > 1) {
    const o = n[0];
    let s, l = o.getTextContent().length;
    t === 0 ? s = o : [, s] = o.splitText(t);
    const a = [];
    let u;
    for (let h = 1; h < n.length; h++) {
      const g = n[h], _ = g.getTextContent().length, p = l;
      if (p < e) if (l + _ <= e) a.push(g);
      else {
        const [b, m] = g.splitText(e - p);
        a.push(b), u = m;
      }
      l += _;
    }
    const c = $(), d = c ? c.getNodes().find(P) : void 0, f = _e(s.getTextContent());
    return f.setFormat(s.getFormat()), f.setDetail(s.getDetail()), f.setStyle(s.getStyle()), i.append(f, ...a), d && d === s && (A(c) ? f.select(c.anchor.offset, c.focus.offset) : Ae(c) && f.select(0, f.getTextContent().length)), s.replace(i), u;
  }
}
function Za(n, t, e) {
  const r = n.getChildren(), i = r.length;
  for (let a = 0; a < i; a++) {
    const u = r[a];
    if (!P(u) || !u.isSimpleText()) return fr(n), void e(null, n.getURL());
  }
  const o = n.getTextContent(), s = cs(o, t);
  if (s === null || s.text !== o || !Cd(n) || !wd(n)) return fr(n), void e(null, n.getURL());
  const l = n.getURL();
  if (l !== s.url && (n.setURL(s.url), e(s.url, l)), s.attributes) {
    const a = n.getRel();
    a !== s.attributes.rel && (n.setRel(s.attributes.rel || null), e(s.attributes.rel || null, a));
    const u = n.getTarget();
    u !== s.attributes.target && (n.setTarget(s.attributes.target || null), e(s.attributes.target || null, u));
  }
}
function fr(n) {
  const t = n.getChildren();
  for (let e = t.length - 1; e >= 0; e--) n.insertAfter(t[e]);
  return n.remove(), t.map((e) => e.getLatest());
}
const Qp = { changeHandlers: [], excludeParents: [], matchers: [] };
function em(n, t = Qp) {
  const { matchers: e, changeHandlers: r, excludeParents: i } = t, o = (s, l) => {
    for (const a of r) a(s, l);
  };
  return Ve(n.registerNodeTransform(bt, (s) => {
    const l = s.getParentOrThrow(), a = s.getPreviousSibling();
    if (Ye(l) && !l.getIsUnlinked()) Za(l, e, o);
    else if (!nt(l) && !i.some((u) => u(l))) {
      if (s.isSimpleText() && (ds(s.getTextContent()) || !Ye(a))) {
        const u = (function(c) {
          const d = [c];
          let f = c.getNextSibling();
          for (; f !== null && P(f) && f.isSimpleText() && (d.push(f), !/[\s]/.test(f.getTextContent())); ) f = f.getNextSibling();
          return d;
        })(s);
        (function(c, d, f) {
          for (const m of c) {
            const y = m.getParent();
            if (Ye(y) && !y.getIsUnlinked()) return;
          }
          let h = [...c];
          const g = h.map((m) => m.getTextContent()).join("");
          let _, p = g, b = 0;
          for (; (_ = cs(p, d)) && _ !== null; ) {
            const m = _.index, y = m + _.length;
            if (Gp(b + m, b + y, g, h)) {
              const [S, , x, v] = Zp(h, b + m, b + y);
              let w = !1;
              for (const C of x) {
                const k = C.getParent();
                if (Ye(k) && !k.getIsUnlinked()) {
                  w = !0;
                  break;
                }
              }
              if (w) {
                b += y, p = p.substring(y);
                continue;
              }
              const E = Xp(x, b + m - S, b + y - S, _);
              h = E ? [E, ...v] : v, f(_.url, null), b = 0;
            } else b += y;
            p = p.substring(y);
          }
        })(u, e, o);
      }
      (function(u, c, d) {
        const f = u.getParent(), h = u.getPreviousSibling(), g = u.getNextSibling(), _ = u.getTextContent();
        if (!Ye(f) || f.getIsUnlinked()) {
          if (Ye(h) && !h.getIsUnlinked() && h.is(u.getPreviousSibling()) && u.getParent() === h.getParent()) {
            if (!ds(_)) return fr(h), void d(null, h.getURL());
            if (p = _, h.isEmailURI() ? /^\.[a-zA-Z]{2,}/.test(p) : /^\.[a-zA-Z0-9]{1,}/.test(p)) {
              const b = h.getTextContent() + _, m = cs(b, c);
              m !== null && m.text === b && (h.append(u), Za(h, c, d), d(null, h.getURL()));
            }
          }
          var p;
          !Ye(g) || g.getIsUnlinked() || vd(_) || g.is(u.getNextSibling()) && u.getParent() === g.getParent() && (fr(g), d(null, g.getURL()));
        }
      })(s, e, o);
    }
  }), n.registerCommand(vr, (s) => {
    const l = $();
    return s !== null || !A(l) || l.extract().forEach((a) => {
      const u = a.getParent();
      Ye(u) && (u.setIsUnlinked(!u.getIsUnlinked()), u.markDirty());
    }), !1;
  }, Ke));
}
function tm({ hasCellMerge: n = !0, hasCellBackgroundColor: t = !0, hasTabHandler: e = !0, hasHorizontalScroll: r = !1, hasNestedTables: i = !1, hasFitNestedTables: o = !1 }) {
  const [s] = at();
  Se(() => {
    Ci(s) !== r && (cp(s, r), s.registerNodeTransform(Rt, () => {
    })());
  }, [s, r]);
  const l = Xa(i), a = Xa(o);
  return Se(() => Sp(s, { hasFitNestedTables: a, hasNestedTables: l }), [s, l, a]), Se(() => bp(s, e), [s, e]), Se(() => {
    if (!n) return yp(s);
  }, [s, n]), Se(() => {
    if (!t) return s.registerNodeTransform(Pt, (u) => {
      u.getBackgroundColor() !== null && u.setBackgroundColor(null);
    });
  }, [s, t, n]), null;
}
function Xa(n) {
  const [t] = Bt(() => bi(n));
  return t.peek() !== n && (t.value = n), t;
}
function nm({ hasStrictIndent: n = !1, shouldPreserveNumbering: t = !1 }) {
  const [e] = at();
  return Se(() => {
    if (!e.hasNodes([Ar, Gn])) throw new Error("ListPlugin: ListNode and/or ListItemNode not registered on editor");
  }, [e]), Se(() => Ve(Ra(e, { restoreNumbering: t }), n ? Rp(e) : () => {
  }), [e, n, t]), (function(r) {
    Se(() => Ra(r), [r]);
  })(e), null;
}
function rm({ disableTakeFocusOnClick: n = !1 }) {
  const [t] = at();
  return Se(() => Ap(t, { disableTakeFocusOnClick: n }), [t, n]), null;
}
function im({ validateUrl: n, attributes: t }) {
  const [e] = at();
  return Se(() => {
    if (!e.hasNodes([Vt])) throw new Error("LinkPlugin: LinkNode not registered on editor");
  }), Se(() => qp(e, Ic({ attributes: t, validateUrl: n })), [e, n, t]), null;
}
function om(n, t, e, r) {
  Se(() => {
    n.hasNodes([Zn]) || (function(i, ...o) {
      const s = new URL("https://lexical.dev/docs/error"), l = new URLSearchParams();
      l.append("code", i);
      for (const a of o) l.append("v", a);
      throw s.search = l.toString(), Error(`Minified Lexical error #${i}; visit ${s.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
    })(77);
  }), Se(() => em(n, { changeHandlers: e ? [e] : [], excludeParents: r ?? [], matchers: t }), [n, t, e, r]);
}
function sm({ matchers: n, onChange: t, excludeParents: e }) {
  const [r] = at();
  return om(r, n, t, e), null;
}
function lm() {
  const [n] = at(), [t, e] = Bt(!1), r = Yr(() => {
    const l = $();
    if (A(l)) {
      const a = l.getNodes()[0], u = a.getParent();
      nt(u) || nt(a) ? e(!0) : e(!1);
    }
  }, []);
  Se(() => n.registerUpdateListener(({ editorState: l }) => {
    l.read(() => {
      r();
    });
  }), [n, r]);
  const i = Yr((l) => {
    n.dispatchCommand(ft, l);
  }, [n]), o = () => {
    n.dispatchCommand(id, { columns: "3", rows: "3" });
  }, s = Yr(() => {
    if (t)
      n.dispatchCommand(vr, null);
    else {
      const l = window.prompt("Enter URL:", "https://");
      l && n.dispatchCommand(vr, l);
    }
  }, [n, t]);
  return /* @__PURE__ */ j.jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-4 p-2 border-b border-gray-200 bg-gray-50 rounded-t-lg", children: [
    /* @__PURE__ */ j.jsx(
      "button",
      {
        onClick: () => n.dispatchCommand(Fi, void 0),
        className: "px-2 py-1 hover:bg-gray-200 rounded transition-colors",
        title: "Undo",
        children: "⟲"
      }
    ),
    /* @__PURE__ */ j.jsx(
      "button",
      {
        onClick: () => n.dispatchCommand(Oi, void 0),
        className: "px-2 py-1 hover:bg-gray-200 rounded transition-colors",
        title: "Redo",
        children: "⟳"
      }
    ),
    /* @__PURE__ */ j.jsx("div", { className: "w-[1px] h-6 bg-gray-300 mx-1" }),
    /* @__PURE__ */ j.jsx(
      "button",
      {
        onClick: () => i("bold"),
        className: "px-3 py-1 hover:bg-gray-200 rounded font-bold transition-colors",
        title: "Bold",
        children: "B"
      }
    ),
    /* @__PURE__ */ j.jsx(
      "button",
      {
        onClick: () => i("italic"),
        className: "px-3 py-1 hover:bg-gray-200 rounded italic transition-colors",
        title: "Italic",
        children: "I"
      }
    ),
    /* @__PURE__ */ j.jsx(
      "button",
      {
        onClick: () => i("underline"),
        className: "px-3 py-1 hover:bg-gray-200 rounded underline transition-colors",
        title: "Underline",
        children: "U"
      }
    ),
    /* @__PURE__ */ j.jsx("div", { className: "w-[1px] h-6 bg-gray-300 mx-1" }),
    /* @__PURE__ */ j.jsx(
      "button",
      {
        onClick: s,
        className: `px-2 py-1 rounded transition-colors ${t ? "bg-blue-100 text-blue-600" : "hover:bg-gray-200"}`,
        title: "Insert Link",
        children: "Link"
      }
    ),
    /* @__PURE__ */ j.jsx("div", { className: "w-[1px] h-6 bg-gray-300 mx-1" }),
    /* @__PURE__ */ j.jsx(
      "button",
      {
        onClick: () => n.dispatchCommand(md, void 0),
        className: "px-2 py-1 hover:bg-gray-200 rounded transition-colors",
        title: "Bullet List",
        children: "• List"
      }
    ),
    /* @__PURE__ */ j.jsx(
      "button",
      {
        onClick: () => n.dispatchCommand(_d, void 0),
        className: "px-2 py-1 hover:bg-gray-200 rounded transition-colors",
        title: "Numbered List",
        children: "1. List"
      }
    ),
    /* @__PURE__ */ j.jsx("div", { className: "w-[1px] h-6 bg-gray-300 mx-1" }),
    /* @__PURE__ */ j.jsx(
      "button",
      {
        onClick: o,
        className: "px-2 py-1 hover:bg-gray-200 rounded transition-colors flex items-center gap-1",
        title: "Insert Table",
        children: "Table"
      }
    ),
    /* @__PURE__ */ j.jsx("div", { className: "w-[1px] h-6 bg-gray-300 mx-1" }),
    /* @__PURE__ */ j.jsx(
      "button",
      {
        onClick: () => n.dispatchCommand(ui, "left"),
        className: "px-2 py-1 hover:bg-gray-200 rounded",
        title: "Left Align",
        children: "Left"
      }
    ),
    /* @__PURE__ */ j.jsx(
      "button",
      {
        onClick: () => n.dispatchCommand(ui, "center"),
        className: "px-2 py-1 hover:bg-gray-200 rounded",
        title: "Center Align",
        children: "Center"
      }
    )
  ] });
}
const am = /((https?:\/\/(www\.)?)|(www\.))[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)/, um = [
  (n) => {
    const t = am.exec(n);
    if (t === null)
      return null;
    const e = t[0];
    return {
      index: t.index,
      length: e.length,
      text: e,
      url: e.startsWith("http") ? e : `https://${e}`
    };
  }
], Qa = {
  ltr: "ltr",
  rtl: "rtl",
  placeholder: "editor-placeholder text-gray-400 absolute top-4 left-4 pointer-events-none",
  paragraph: "editor-paragraph mb-2",
  quote: "editor-quote border-l-4 border-gray-300 pl-4 italic",
  heading: {
    h1: "text-3xl font-bold mb-4",
    h2: "text-2xl font-bold mb-3",
    h3: "text-xl font-bold mb-2",
    h4: "text-lg font-bold mb-1",
    h5: "text-md font-bold"
  },
  list: {
    nested: {
      listitem: "list-none"
    },
    ol: "list-decimal ml-6",
    ul: "list-disc ml-6",
    listitem: "mb-1"
  },
  image: "editor-image",
  link: "text-blue-600 underline cursor-pointer hover:no-underline",
  text: {
    bold: "font-bold",
    italic: "italic",
    overflowed: "editor-text-overflowed",
    hashtag: "editor-text-hashtag",
    underline: "underline",
    strikethrough: "line-through",
    underlineStrikethrough: "underline line-through",
    code: "bg-gray-100 rounded px-1 py-0.5 font-mono text-sm"
  },
  code: "bg-gray-800 text-white p-4 rounded-lg font-mono text-sm overflow-x-auto my-4 block",
  codeHighlight: {
    atrule: "text-purple-400",
    attr: "text-yellow-300",
    boolean: "text-red-400",
    builtin: "text-green-400",
    cdata: "text-gray-400",
    char: "text-green-400",
    class: "text-yellow-300",
    "class-name": "text-yellow-300",
    comment: "text-gray-500 italic",
    constant: "text-red-400",
    deleted: "text-red-400",
    doctype: "text-gray-400",
    entity: "text-yellow-300",
    function: "text-blue-400",
    important: "text-purple-400",
    inserted: "text-green-400",
    keyword: "text-purple-400",
    namespace: "text-purple-400",
    number: "text-orange-400",
    operator: "text-gray-300",
    prolog: "text-gray-400",
    property: "text-yellow-300",
    punctuation: "text-gray-400",
    regex: "text-orange-400",
    selector: "text-green-400",
    string: "text-green-300",
    symbol: "text-red-400",
    tag: "text-red-400",
    url: "text-blue-400",
    variable: "text-orange-300"
  },
  table: "border-collapse border border-gray-300 w-full my-4",
  tableCell: "border border-gray-300 p-2 min-w-[100px]",
  tableCellHeader: "bg-gray-100 font-bold"
};
function cm(n) {
  console.error(n);
}
function _m() {
  const n = {
    namespace: "MaysaEditor",
    theme: Qa,
    onError: cm,
    nodes: [
      Qc,
      Ar,
      Gn,
      Gc,
      Fr,
      qs,
      Rt,
      Pt,
      Vn,
      Vt,
      Zn
    ]
  }, t = /* @__PURE__ */ j.jsx("div", { className: Qa.placeholder, children: "Start typing..." });
  return /* @__PURE__ */ j.jsx("div", { className: "relative rounded-lg border border-gray-300 bg-white shadow-sm font-sans text-gray-900 overflow-hidden", children: /* @__PURE__ */ j.jsx(kg, { initialConfig: n, children: /* @__PURE__ */ j.jsxs("div", { className: "editor-shell flex flex-col", children: [
    /* @__PURE__ */ j.jsx(lm, {}),
    /* @__PURE__ */ j.jsxs("div", { className: "editor-container relative p-4 min-h-[300px] overflow-y-auto", children: [
      /* @__PURE__ */ j.jsx(
        Oh,
        {
          contentEditable: /* @__PURE__ */ j.jsx(
            Lh,
            {
              className: "editor-input outline-none min-h-[150px]",
              "aria-placeholder": "Start typing...",
              placeholder: t
            }
          ),
          placeholder: t,
          ErrorBoundary: jh
        }
      ),
      /* @__PURE__ */ j.jsx(zh, {}),
      /* @__PURE__ */ j.jsx(nm, {}),
      /* @__PURE__ */ j.jsx(tm, {}),
      /* @__PURE__ */ j.jsx(rm, {}),
      /* @__PURE__ */ j.jsx(im, {}),
      /* @__PURE__ */ j.jsx(sm, { matchers: um })
    ] })
  ] }) }) });
}
export {
  _m as MaysaEditor
};
