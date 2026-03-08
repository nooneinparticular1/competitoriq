
import {Buffer} from "node:buffer";
globalThis.Buffer = Buffer;

import {AsyncLocalStorage} from "node:async_hooks";
globalThis.AsyncLocalStorage = AsyncLocalStorage;


const defaultDefineProperty = Object.defineProperty;
Object.defineProperty = function(o, p, a) {
  if(p=== '__import_unsupported' && Boolean(globalThis.__import_unsupported)) {
    return;
  }
  return defaultDefineProperty(o, p, a);
};

  
  
  globalThis.openNextDebug = false;globalThis.openNextVersion = "3.9.16";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/@opennextjs/aws/dist/utils/error.js
function isOpenNextError(e) {
  try {
    return "__openNextInternal" in e;
  } catch {
    return false;
  }
}
var init_error = __esm({
  "node_modules/@opennextjs/aws/dist/utils/error.js"() {
  }
});

// node_modules/@opennextjs/aws/dist/adapters/logger.js
function debug(...args) {
  if (globalThis.openNextDebug) {
    console.log(...args);
  }
}
function warn(...args) {
  console.warn(...args);
}
function error(...args) {
  if (args.some((arg) => isDownplayedErrorLog(arg))) {
    return debug(...args);
  }
  if (args.some((arg) => isOpenNextError(arg))) {
    const error2 = args.find((arg) => isOpenNextError(arg));
    if (error2.logLevel < getOpenNextErrorLogLevel()) {
      return;
    }
    if (error2.logLevel === 0) {
      return console.log(...args.map((arg) => isOpenNextError(arg) ? `${arg.name}: ${arg.message}` : arg));
    }
    if (error2.logLevel === 1) {
      return warn(...args.map((arg) => isOpenNextError(arg) ? `${arg.name}: ${arg.message}` : arg));
    }
    return console.error(...args);
  }
  console.error(...args);
}
function getOpenNextErrorLogLevel() {
  const strLevel = process.env.OPEN_NEXT_ERROR_LOG_LEVEL ?? "1";
  switch (strLevel.toLowerCase()) {
    case "debug":
    case "0":
      return 0;
    case "error":
    case "2":
      return 2;
    default:
      return 1;
  }
}
var DOWNPLAYED_ERROR_LOGS, isDownplayedErrorLog;
var init_logger = __esm({
  "node_modules/@opennextjs/aws/dist/adapters/logger.js"() {
    init_error();
    DOWNPLAYED_ERROR_LOGS = [
      {
        clientName: "S3Client",
        commandName: "GetObjectCommand",
        errorName: "NoSuchKey"
      }
    ];
    isDownplayedErrorLog = (errorLog) => DOWNPLAYED_ERROR_LOGS.some((downplayedInput) => downplayedInput.clientName === errorLog?.clientName && downplayedInput.commandName === errorLog?.commandName && (downplayedInput.errorName === errorLog?.error?.name || downplayedInput.errorName === errorLog?.error?.Code));
  }
});

// node_modules/cookie/dist/index.js
var require_dist = __commonJS({
  "node_modules/cookie/dist/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseCookie = parseCookie;
    exports.parse = parseCookie;
    exports.stringifyCookie = stringifyCookie;
    exports.stringifySetCookie = stringifySetCookie;
    exports.serialize = stringifySetCookie;
    exports.parseSetCookie = parseSetCookie;
    exports.stringifySetCookie = stringifySetCookie;
    exports.serialize = stringifySetCookie;
    var cookieNameRegExp = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/;
    var cookieValueRegExp = /^[\u0021-\u003A\u003C-\u007E]*$/;
    var domainValueRegExp = /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i;
    var pathValueRegExp = /^[\u0020-\u003A\u003D-\u007E]*$/;
    var maxAgeRegExp = /^-?\d+$/;
    var __toString = Object.prototype.toString;
    var NullObject = /* @__PURE__ */ (() => {
      const C = function() {
      };
      C.prototype = /* @__PURE__ */ Object.create(null);
      return C;
    })();
    function parseCookie(str, options) {
      const obj = new NullObject();
      const len = str.length;
      if (len < 2)
        return obj;
      const dec = options?.decode || decode;
      let index = 0;
      do {
        const eqIdx = eqIndex(str, index, len);
        if (eqIdx === -1)
          break;
        const endIdx = endIndex(str, index, len);
        if (eqIdx > endIdx) {
          index = str.lastIndexOf(";", eqIdx - 1) + 1;
          continue;
        }
        const key = valueSlice(str, index, eqIdx);
        if (obj[key] === void 0) {
          obj[key] = dec(valueSlice(str, eqIdx + 1, endIdx));
        }
        index = endIdx + 1;
      } while (index < len);
      return obj;
    }
    function stringifyCookie(cookie, options) {
      const enc = options?.encode || encodeURIComponent;
      const cookieStrings = [];
      for (const name of Object.keys(cookie)) {
        const val = cookie[name];
        if (val === void 0)
          continue;
        if (!cookieNameRegExp.test(name)) {
          throw new TypeError(`cookie name is invalid: ${name}`);
        }
        const value = enc(val);
        if (!cookieValueRegExp.test(value)) {
          throw new TypeError(`cookie val is invalid: ${val}`);
        }
        cookieStrings.push(`${name}=${value}`);
      }
      return cookieStrings.join("; ");
    }
    function stringifySetCookie(_name, _val, _opts) {
      const cookie = typeof _name === "object" ? _name : { ..._opts, name: _name, value: String(_val) };
      const options = typeof _val === "object" ? _val : _opts;
      const enc = options?.encode || encodeURIComponent;
      if (!cookieNameRegExp.test(cookie.name)) {
        throw new TypeError(`argument name is invalid: ${cookie.name}`);
      }
      const value = cookie.value ? enc(cookie.value) : "";
      if (!cookieValueRegExp.test(value)) {
        throw new TypeError(`argument val is invalid: ${cookie.value}`);
      }
      let str = cookie.name + "=" + value;
      if (cookie.maxAge !== void 0) {
        if (!Number.isInteger(cookie.maxAge)) {
          throw new TypeError(`option maxAge is invalid: ${cookie.maxAge}`);
        }
        str += "; Max-Age=" + cookie.maxAge;
      }
      if (cookie.domain) {
        if (!domainValueRegExp.test(cookie.domain)) {
          throw new TypeError(`option domain is invalid: ${cookie.domain}`);
        }
        str += "; Domain=" + cookie.domain;
      }
      if (cookie.path) {
        if (!pathValueRegExp.test(cookie.path)) {
          throw new TypeError(`option path is invalid: ${cookie.path}`);
        }
        str += "; Path=" + cookie.path;
      }
      if (cookie.expires) {
        if (!isDate(cookie.expires) || !Number.isFinite(cookie.expires.valueOf())) {
          throw new TypeError(`option expires is invalid: ${cookie.expires}`);
        }
        str += "; Expires=" + cookie.expires.toUTCString();
      }
      if (cookie.httpOnly) {
        str += "; HttpOnly";
      }
      if (cookie.secure) {
        str += "; Secure";
      }
      if (cookie.partitioned) {
        str += "; Partitioned";
      }
      if (cookie.priority) {
        const priority = typeof cookie.priority === "string" ? cookie.priority.toLowerCase() : void 0;
        switch (priority) {
          case "low":
            str += "; Priority=Low";
            break;
          case "medium":
            str += "; Priority=Medium";
            break;
          case "high":
            str += "; Priority=High";
            break;
          default:
            throw new TypeError(`option priority is invalid: ${cookie.priority}`);
        }
      }
      if (cookie.sameSite) {
        const sameSite = typeof cookie.sameSite === "string" ? cookie.sameSite.toLowerCase() : cookie.sameSite;
        switch (sameSite) {
          case true:
          case "strict":
            str += "; SameSite=Strict";
            break;
          case "lax":
            str += "; SameSite=Lax";
            break;
          case "none":
            str += "; SameSite=None";
            break;
          default:
            throw new TypeError(`option sameSite is invalid: ${cookie.sameSite}`);
        }
      }
      return str;
    }
    function parseSetCookie(str, options) {
      const dec = options?.decode || decode;
      const len = str.length;
      const endIdx = endIndex(str, 0, len);
      const eqIdx = eqIndex(str, 0, endIdx);
      const setCookie = eqIdx === -1 ? { name: "", value: dec(valueSlice(str, 0, endIdx)) } : {
        name: valueSlice(str, 0, eqIdx),
        value: dec(valueSlice(str, eqIdx + 1, endIdx))
      };
      let index = endIdx + 1;
      while (index < len) {
        const endIdx2 = endIndex(str, index, len);
        const eqIdx2 = eqIndex(str, index, endIdx2);
        const attr = eqIdx2 === -1 ? valueSlice(str, index, endIdx2) : valueSlice(str, index, eqIdx2);
        const val = eqIdx2 === -1 ? void 0 : valueSlice(str, eqIdx2 + 1, endIdx2);
        switch (attr.toLowerCase()) {
          case "httponly":
            setCookie.httpOnly = true;
            break;
          case "secure":
            setCookie.secure = true;
            break;
          case "partitioned":
            setCookie.partitioned = true;
            break;
          case "domain":
            setCookie.domain = val;
            break;
          case "path":
            setCookie.path = val;
            break;
          case "max-age":
            if (val && maxAgeRegExp.test(val))
              setCookie.maxAge = Number(val);
            break;
          case "expires":
            if (!val)
              break;
            const date = new Date(val);
            if (Number.isFinite(date.valueOf()))
              setCookie.expires = date;
            break;
          case "priority":
            if (!val)
              break;
            const priority = val.toLowerCase();
            if (priority === "low" || priority === "medium" || priority === "high") {
              setCookie.priority = priority;
            }
            break;
          case "samesite":
            if (!val)
              break;
            const sameSite = val.toLowerCase();
            if (sameSite === "lax" || sameSite === "strict" || sameSite === "none") {
              setCookie.sameSite = sameSite;
            }
            break;
        }
        index = endIdx2 + 1;
      }
      return setCookie;
    }
    function endIndex(str, min, len) {
      const index = str.indexOf(";", min);
      return index === -1 ? len : index;
    }
    function eqIndex(str, min, max) {
      const index = str.indexOf("=", min);
      return index < max ? index : -1;
    }
    function valueSlice(str, min, max) {
      let start = min;
      let end = max;
      do {
        const code = str.charCodeAt(start);
        if (code !== 32 && code !== 9)
          break;
      } while (++start < end);
      while (end > start) {
        const code = str.charCodeAt(end - 1);
        if (code !== 32 && code !== 9)
          break;
        end--;
      }
      return str.slice(start, end);
    }
    function decode(str) {
      if (str.indexOf("%") === -1)
        return str;
      try {
        return decodeURIComponent(str);
      } catch (e) {
        return str;
      }
    }
    function isDate(val) {
      return __toString.call(val) === "[object Date]";
    }
  }
});

// node_modules/@opennextjs/aws/dist/http/util.js
function parseSetCookieHeader(cookies) {
  if (!cookies) {
    return [];
  }
  if (typeof cookies === "string") {
    return cookies.split(/(?<!Expires=\w+),/i).map((c) => c.trim());
  }
  return cookies;
}
function getQueryFromIterator(it) {
  const query = {};
  for (const [key, value] of it) {
    if (key in query) {
      if (Array.isArray(query[key])) {
        query[key].push(value);
      } else {
        query[key] = [query[key], value];
      }
    } else {
      query[key] = value;
    }
  }
  return query;
}
var init_util = __esm({
  "node_modules/@opennextjs/aws/dist/http/util.js"() {
    init_logger();
  }
});

// node_modules/@opennextjs/aws/dist/overrides/converters/utils.js
function getQueryFromSearchParams(searchParams) {
  return getQueryFromIterator(searchParams.entries());
}
var init_utils = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/converters/utils.js"() {
    init_util();
  }
});

// node_modules/@opennextjs/aws/dist/overrides/converters/edge.js
var edge_exports = {};
__export(edge_exports, {
  default: () => edge_default
});
import { Buffer as Buffer2 } from "node:buffer";
var import_cookie, NULL_BODY_STATUSES, converter, edge_default;
var init_edge = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/converters/edge.js"() {
    import_cookie = __toESM(require_dist(), 1);
    init_util();
    init_utils();
    NULL_BODY_STATUSES = /* @__PURE__ */ new Set([101, 103, 204, 205, 304]);
    converter = {
      convertFrom: async (event) => {
        const url = new URL(event.url);
        const searchParams = url.searchParams;
        const query = getQueryFromSearchParams(searchParams);
        const headers = {};
        event.headers.forEach((value, key) => {
          headers[key] = value;
        });
        const rawPath = url.pathname;
        const method = event.method;
        const shouldHaveBody = method !== "GET" && method !== "HEAD";
        const body = shouldHaveBody ? Buffer2.from(await event.arrayBuffer()) : void 0;
        const cookieHeader = event.headers.get("cookie");
        const cookies = cookieHeader ? import_cookie.default.parse(cookieHeader) : {};
        return {
          type: "core",
          method,
          rawPath,
          url: event.url,
          body,
          headers,
          remoteAddress: event.headers.get("x-forwarded-for") ?? "::1",
          query,
          cookies
        };
      },
      convertTo: async (result) => {
        if ("internalEvent" in result) {
          const request = new Request(result.internalEvent.url, {
            body: result.internalEvent.body,
            method: result.internalEvent.method,
            headers: {
              ...result.internalEvent.headers,
              "x-forwarded-host": result.internalEvent.headers.host
            }
          });
          if (globalThis.__dangerous_ON_edge_converter_returns_request === true) {
            return request;
          }
          const cfCache = (result.isISR || result.internalEvent.rawPath.startsWith("/_next/image")) && process.env.DISABLE_CACHE !== "true" ? { cacheEverything: true } : {};
          return fetch(request, {
            // This is a hack to make sure that the response is cached by Cloudflare
            // See https://developers.cloudflare.com/workers/examples/cache-using-fetch/#caching-html-resources
            // @ts-expect-error - This is a Cloudflare specific option
            cf: cfCache
          });
        }
        const headers = new Headers();
        for (const [key, value] of Object.entries(result.headers)) {
          if (key === "set-cookie" && typeof value === "string") {
            const cookies = parseSetCookieHeader(value);
            for (const cookie of cookies) {
              headers.append(key, cookie);
            }
            continue;
          }
          if (Array.isArray(value)) {
            for (const v of value) {
              headers.append(key, v);
            }
          } else {
            headers.set(key, value);
          }
        }
        const body = NULL_BODY_STATUSES.has(result.statusCode) ? null : result.body;
        return new Response(body, {
          status: result.statusCode,
          headers
        });
      },
      name: "edge"
    };
    edge_default = converter;
  }
});

// node_modules/@opennextjs/aws/dist/overrides/wrappers/cloudflare-edge.js
var cloudflare_edge_exports = {};
__export(cloudflare_edge_exports, {
  default: () => cloudflare_edge_default
});
var cfPropNameMapping, handler, cloudflare_edge_default;
var init_cloudflare_edge = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/wrappers/cloudflare-edge.js"() {
    cfPropNameMapping = {
      // The city name is percent-encoded.
      // See https://github.com/vercel/vercel/blob/4cb6143/packages/functions/src/headers.ts#L94C19-L94C37
      city: [encodeURIComponent, "x-open-next-city"],
      country: "x-open-next-country",
      regionCode: "x-open-next-region",
      latitude: "x-open-next-latitude",
      longitude: "x-open-next-longitude"
    };
    handler = async (handler3, converter2) => async (request, env, ctx) => {
      globalThis.process = process;
      for (const [key, value] of Object.entries(env)) {
        if (typeof value === "string") {
          process.env[key] = value;
        }
      }
      const internalEvent = await converter2.convertFrom(request);
      const cfProperties = request.cf;
      for (const [propName, mapping] of Object.entries(cfPropNameMapping)) {
        const propValue = cfProperties?.[propName];
        if (propValue != null) {
          const [encode, headerName] = Array.isArray(mapping) ? mapping : [null, mapping];
          internalEvent.headers[headerName] = encode ? encode(propValue) : propValue;
        }
      }
      const response = await handler3(internalEvent, {
        waitUntil: ctx.waitUntil.bind(ctx)
      });
      const result = await converter2.convertTo(response);
      return result;
    };
    cloudflare_edge_default = {
      wrapper: handler,
      name: "cloudflare-edge",
      supportStreaming: true,
      edgeRuntime: true
    };
  }
});

// node_modules/@opennextjs/aws/dist/overrides/originResolver/pattern-env.js
var pattern_env_exports = {};
__export(pattern_env_exports, {
  default: () => pattern_env_default
});
function initializeOnce() {
  if (initialized)
    return;
  cachedOrigins = JSON.parse(process.env.OPEN_NEXT_ORIGIN ?? "{}");
  const functions = globalThis.openNextConfig.functions ?? {};
  for (const key in functions) {
    if (key !== "default") {
      const value = functions[key];
      const regexes = [];
      for (const pattern of value.patterns) {
        const regexPattern = `/${pattern.replace(/\*\*/g, "(.*)").replace(/\*/g, "([^/]*)").replace(/\//g, "\\/").replace(/\?/g, ".")}`;
        regexes.push(new RegExp(regexPattern));
      }
      cachedPatterns.push({
        key,
        patterns: value.patterns,
        regexes
      });
    }
  }
  initialized = true;
}
var cachedOrigins, cachedPatterns, initialized, envLoader, pattern_env_default;
var init_pattern_env = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/originResolver/pattern-env.js"() {
    init_logger();
    cachedPatterns = [];
    initialized = false;
    envLoader = {
      name: "env",
      resolve: async (_path) => {
        try {
          initializeOnce();
          for (const { key, patterns, regexes } of cachedPatterns) {
            for (const regex of regexes) {
              if (regex.test(_path)) {
                debug("Using origin", key, patterns);
                return cachedOrigins[key];
              }
            }
          }
          if (_path.startsWith("/_next/image") && cachedOrigins.imageOptimizer) {
            debug("Using origin", "imageOptimizer", _path);
            return cachedOrigins.imageOptimizer;
          }
          if (cachedOrigins.default) {
            debug("Using default origin", cachedOrigins.default, _path);
            return cachedOrigins.default;
          }
          return false;
        } catch (e) {
          error("Error while resolving origin", e);
          return false;
        }
      }
    };
    pattern_env_default = envLoader;
  }
});

// node_modules/@opennextjs/aws/dist/overrides/assetResolver/dummy.js
var dummy_exports = {};
__export(dummy_exports, {
  default: () => dummy_default
});
var resolver, dummy_default;
var init_dummy = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/assetResolver/dummy.js"() {
    resolver = {
      name: "dummy"
    };
    dummy_default = resolver;
  }
});

// node_modules/@opennextjs/aws/dist/utils/stream.js
import { ReadableStream } from "node:stream/web";
function toReadableStream(value, isBase64) {
  return new ReadableStream({
    pull(controller) {
      controller.enqueue(Buffer.from(value, isBase64 ? "base64" : "utf8"));
      controller.close();
    }
  }, { highWaterMark: 0 });
}
function emptyReadableStream() {
  if (process.env.OPEN_NEXT_FORCE_NON_EMPTY_RESPONSE === "true") {
    return new ReadableStream({
      pull(controller) {
        maybeSomethingBuffer ??= Buffer.from("SOMETHING");
        controller.enqueue(maybeSomethingBuffer);
        controller.close();
      }
    }, { highWaterMark: 0 });
  }
  return new ReadableStream({
    start(controller) {
      controller.close();
    }
  });
}
var maybeSomethingBuffer;
var init_stream = __esm({
  "node_modules/@opennextjs/aws/dist/utils/stream.js"() {
  }
});

// node_modules/@opennextjs/aws/dist/overrides/proxyExternalRequest/fetch.js
var fetch_exports = {};
__export(fetch_exports, {
  default: () => fetch_default
});
var fetchProxy, fetch_default;
var init_fetch = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/proxyExternalRequest/fetch.js"() {
    init_stream();
    fetchProxy = {
      name: "fetch-proxy",
      // @ts-ignore
      proxy: async (internalEvent) => {
        const { url, headers: eventHeaders, method, body } = internalEvent;
        const headers = Object.fromEntries(Object.entries(eventHeaders).filter(([key]) => key.toLowerCase() !== "cf-connecting-ip"));
        const response = await fetch(url, {
          method,
          headers,
          body
        });
        const responseHeaders = {};
        response.headers.forEach((value, key) => {
          responseHeaders[key] = value;
        });
        return {
          type: "core",
          headers: responseHeaders,
          statusCode: response.status,
          isBase64Encoded: true,
          body: response.body ?? emptyReadableStream()
        };
      }
    };
    fetch_default = fetchProxy;
  }
});

// .next/server/edge-runtime-webpack.js
var require_edge_runtime_webpack = __commonJS({
  ".next/server/edge-runtime-webpack.js"() {
    "use strict";
    (() => {
      "use strict";
      var a, b, c, d, e = {}, f = {};
      function g(a2) {
        var b2 = f[a2];
        if (void 0 !== b2) return b2.exports;
        var c2 = f[a2] = { exports: {} }, d2 = true;
        try {
          e[a2](c2, c2.exports, g), d2 = false;
        } finally {
          d2 && delete f[a2];
        }
        return c2.exports;
      }
      g.m = e, g.amdO = {}, a = [], g.O = (b2, c2, d2, e2) => {
        if (c2) {
          e2 = e2 || 0;
          for (var f2 = a.length; f2 > 0 && a[f2 - 1][2] > e2; f2--) a[f2] = a[f2 - 1];
          a[f2] = [c2, d2, e2];
          return;
        }
        for (var h = 1 / 0, f2 = 0; f2 < a.length; f2++) {
          for (var [c2, d2, e2] = a[f2], i = true, j = 0; j < c2.length; j++) (false & e2 || h >= e2) && Object.keys(g.O).every((a2) => g.O[a2](c2[j])) ? c2.splice(j--, 1) : (i = false, e2 < h && (h = e2));
          if (i) {
            a.splice(f2--, 1);
            var k = d2();
            void 0 !== k && (b2 = k);
          }
        }
        return b2;
      }, g.n = (a2) => {
        var b2 = a2 && a2.__esModule ? () => a2.default : () => a2;
        return g.d(b2, { a: b2 }), b2;
      }, g.d = (a2, b2) => {
        for (var c2 in b2) g.o(b2, c2) && !g.o(a2, c2) && Object.defineProperty(a2, c2, { enumerable: true, get: b2[c2] });
      }, g.g = function() {
        if ("object" == typeof globalThis) return globalThis;
        try {
          return this || Function("return this")();
        } catch (a2) {
          if ("object" == typeof window) return window;
        }
      }(), g.o = (a2, b2) => Object.prototype.hasOwnProperty.call(a2, b2), g.r = (a2) => {
        "u" > typeof Symbol && Symbol.toStringTag && Object.defineProperty(a2, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(a2, "__esModule", { value: true });
      }, b = { 149: 0 }, g.O.j = (a2) => 0 === b[a2], c = (a2, c2) => {
        var d2, e2, [f2, h, i] = c2, j = 0;
        if (f2.some((a3) => 0 !== b[a3])) {
          for (d2 in h) g.o(h, d2) && (g.m[d2] = h[d2]);
          if (i) var k = i(g);
        }
        for (a2 && a2(c2); j < f2.length; j++) e2 = f2[j], g.o(b, e2) && b[e2] && b[e2][0](), b[e2] = 0;
        return g.O(k);
      }, (d = self.webpackChunk_N_E = self.webpackChunk_N_E || []).forEach(c.bind(null, 0)), d.push = c.bind(null, d.push.bind(d));
    })();
  }
});

// node-built-in-modules:node:buffer
var node_buffer_exports = {};
import * as node_buffer_star from "node:buffer";
var init_node_buffer = __esm({
  "node-built-in-modules:node:buffer"() {
    __reExport(node_buffer_exports, node_buffer_star);
  }
});

// node-built-in-modules:node:async_hooks
var node_async_hooks_exports = {};
import * as node_async_hooks_star from "node:async_hooks";
var init_node_async_hooks = __esm({
  "node-built-in-modules:node:async_hooks"() {
    __reExport(node_async_hooks_exports, node_async_hooks_star);
  }
});

// .next/server/src/middleware.js
var require_middleware = __commonJS({
  ".next/server/src/middleware.js"() {
    "use strict";
    (self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[550], { 11: (a) => {
      "use strict";
      a.exports = c, a.exports.preferredCharsets = c;
      var b = /^\s*([^\s;]+)\s*(?:;(.*))?$/;
      function c(a2, c2) {
        var g = function(a3) {
          for (var c3 = a3.split(","), d2 = 0, e2 = 0; d2 < c3.length; d2++) {
            var f2 = function(a4, c4) {
              var d3 = b.exec(a4);
              if (!d3) return null;
              var e3 = d3[1], f3 = 1;
              if (d3[2]) for (var g2 = d3[2].split(";"), h2 = 0; h2 < g2.length; h2++) {
                var i = g2[h2].trim().split("=");
                if ("q" === i[0]) {
                  f3 = parseFloat(i[1]);
                  break;
                }
              }
              return { charset: e3, q: f3, i: c4 };
            }(c3[d2].trim(), d2);
            f2 && (c3[e2++] = f2);
          }
          return c3.length = e2, c3;
        }(void 0 === a2 ? "*" : a2 || "");
        if (!c2) return g.filter(f).sort(d).map(e);
        var h = c2.map(function(a3, b2) {
          for (var c3 = { o: -1, q: 0, s: 0 }, d2 = 0; d2 < g.length; d2++) {
            var e2 = function(a4, b3, c4) {
              var d3 = 0;
              if (b3.charset.toLowerCase() === a4.toLowerCase()) d3 |= 1;
              else if ("*" !== b3.charset) return null;
              return { i: c4, o: b3.i, q: b3.q, s: d3 };
            }(a3, g[d2], b2);
            e2 && 0 > (c3.s - e2.s || c3.q - e2.q || c3.o - e2.o) && (c3 = e2);
          }
          return c3;
        });
        return h.filter(f).sort(d).map(function(a3) {
          return c2[h.indexOf(a3)];
        });
      }
      function d(a2, b2) {
        return b2.q - a2.q || b2.s - a2.s || a2.o - b2.o || a2.i - b2.i || 0;
      }
      function e(a2) {
        return a2.charset;
      }
      function f(a2) {
        return a2.q > 0;
      }
    }, 83: (a, b, c) => {
      "use strict";
      c.r(b), c.d(b, { DiagConsoleLogger: () => P, DiagLogLevel: () => k, INVALID_SPANID: () => as, INVALID_SPAN_CONTEXT: () => au, INVALID_TRACEID: () => at, ProxyTracer: () => aM, ProxyTracerProvider: () => aO, ROOT_CONTEXT: () => N, SamplingDecision: () => n, SpanKind: () => o, SpanStatusCode: () => p, TraceFlags: () => m, ValueType: () => l, baggageEntryMetadataFromString: () => L, context: () => aV, createContextKey: () => M, createNoopMeter: () => ah, createTraceState: () => aU, default: () => a9, defaultTextMapGetter: () => ai, defaultTextMapSetter: () => aj, diag: () => aW, isSpanContextValid: () => aH, isValidSpanId: () => aG, isValidTraceId: () => aF, metrics: () => aZ, propagation: () => a6, trace: () => a8 });
      var d, e, f, g, h, i, j, k, l, m, n, o, p, q = "object" == typeof globalThis ? globalThis : "object" == typeof self ? self : "object" == typeof window ? window : "object" == typeof c.g ? c.g : {}, r = "1.9.0", s = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/, t = function(a10) {
        var b2 = /* @__PURE__ */ new Set([a10]), c2 = /* @__PURE__ */ new Set(), d2 = a10.match(s);
        if (!d2) return function() {
          return false;
        };
        var e2 = { major: +d2[1], minor: +d2[2], patch: +d2[3], prerelease: d2[4] };
        if (null != e2.prerelease) return function(b3) {
          return b3 === a10;
        };
        function f2(a11) {
          return c2.add(a11), false;
        }
        return function(a11) {
          if (b2.has(a11)) return true;
          if (c2.has(a11)) return false;
          var d3 = a11.match(s);
          if (!d3) return f2(a11);
          var g2 = { major: +d3[1], minor: +d3[2], patch: +d3[3], prerelease: d3[4] };
          if (null != g2.prerelease || e2.major !== g2.major) return f2(a11);
          if (0 === e2.major) return e2.minor === g2.minor && e2.patch <= g2.patch ? (b2.add(a11), true) : f2(a11);
          return e2.minor <= g2.minor ? (b2.add(a11), true) : f2(a11);
        };
      }(r), u = Symbol.for("opentelemetry.js.api." + r.split(".")[0]);
      function v(a10, b2, c2, d2) {
        void 0 === d2 && (d2 = false);
        var e2, f2 = q[u] = null != (e2 = q[u]) ? e2 : { version: r };
        if (!d2 && f2[a10]) {
          var g2 = Error("@opentelemetry/api: Attempted duplicate registration of API: " + a10);
          return c2.error(g2.stack || g2.message), false;
        }
        if (f2.version !== r) {
          var g2 = Error("@opentelemetry/api: Registration of version v" + f2.version + " for " + a10 + " does not match previously registered API v" + r);
          return c2.error(g2.stack || g2.message), false;
        }
        return f2[a10] = b2, c2.debug("@opentelemetry/api: Registered a global for " + a10 + " v" + r + "."), true;
      }
      function w(a10) {
        var b2, c2, d2 = null == (b2 = q[u]) ? void 0 : b2.version;
        if (d2 && t(d2)) return null == (c2 = q[u]) ? void 0 : c2[a10];
      }
      function x(a10, b2) {
        b2.debug("@opentelemetry/api: Unregistering a global for " + a10 + " v" + r + ".");
        var c2 = q[u];
        c2 && delete c2[a10];
      }
      var y = function(a10, b2) {
        var c2 = "function" == typeof Symbol && a10[Symbol.iterator];
        if (!c2) return a10;
        var d2, e2, f2 = c2.call(a10), g2 = [];
        try {
          for (; (void 0 === b2 || b2-- > 0) && !(d2 = f2.next()).done; ) g2.push(d2.value);
        } catch (a11) {
          e2 = { error: a11 };
        } finally {
          try {
            d2 && !d2.done && (c2 = f2.return) && c2.call(f2);
          } finally {
            if (e2) throw e2.error;
          }
        }
        return g2;
      }, z = function(a10, b2, c2) {
        if (c2 || 2 == arguments.length) for (var d2, e2 = 0, f2 = b2.length; e2 < f2; e2++) !d2 && e2 in b2 || (d2 || (d2 = Array.prototype.slice.call(b2, 0, e2)), d2[e2] = b2[e2]);
        return a10.concat(d2 || Array.prototype.slice.call(b2));
      }, A = function() {
        function a10(a11) {
          this._namespace = a11.namespace || "DiagComponentLogger";
        }
        return a10.prototype.debug = function() {
          for (var a11 = [], b2 = 0; b2 < arguments.length; b2++) a11[b2] = arguments[b2];
          return B("debug", this._namespace, a11);
        }, a10.prototype.error = function() {
          for (var a11 = [], b2 = 0; b2 < arguments.length; b2++) a11[b2] = arguments[b2];
          return B("error", this._namespace, a11);
        }, a10.prototype.info = function() {
          for (var a11 = [], b2 = 0; b2 < arguments.length; b2++) a11[b2] = arguments[b2];
          return B("info", this._namespace, a11);
        }, a10.prototype.warn = function() {
          for (var a11 = [], b2 = 0; b2 < arguments.length; b2++) a11[b2] = arguments[b2];
          return B("warn", this._namespace, a11);
        }, a10.prototype.verbose = function() {
          for (var a11 = [], b2 = 0; b2 < arguments.length; b2++) a11[b2] = arguments[b2];
          return B("verbose", this._namespace, a11);
        }, a10;
      }();
      function B(a10, b2, c2) {
        var d2 = w("diag");
        if (d2) return c2.unshift(b2), d2[a10].apply(d2, z([], y(c2), false));
      }
      (d = k || (k = {}))[d.NONE = 0] = "NONE", d[d.ERROR = 30] = "ERROR", d[d.WARN = 50] = "WARN", d[d.INFO = 60] = "INFO", d[d.DEBUG = 70] = "DEBUG", d[d.VERBOSE = 80] = "VERBOSE", d[d.ALL = 9999] = "ALL";
      var C = function(a10, b2) {
        var c2 = "function" == typeof Symbol && a10[Symbol.iterator];
        if (!c2) return a10;
        var d2, e2, f2 = c2.call(a10), g2 = [];
        try {
          for (; (void 0 === b2 || b2-- > 0) && !(d2 = f2.next()).done; ) g2.push(d2.value);
        } catch (a11) {
          e2 = { error: a11 };
        } finally {
          try {
            d2 && !d2.done && (c2 = f2.return) && c2.call(f2);
          } finally {
            if (e2) throw e2.error;
          }
        }
        return g2;
      }, D = function(a10, b2, c2) {
        if (c2 || 2 == arguments.length) for (var d2, e2 = 0, f2 = b2.length; e2 < f2; e2++) !d2 && e2 in b2 || (d2 || (d2 = Array.prototype.slice.call(b2, 0, e2)), d2[e2] = b2[e2]);
        return a10.concat(d2 || Array.prototype.slice.call(b2));
      }, E = function() {
        function a10() {
          function a11(a12) {
            return function() {
              for (var b3 = [], c2 = 0; c2 < arguments.length; c2++) b3[c2] = arguments[c2];
              var d2 = w("diag");
              if (d2) return d2[a12].apply(d2, D([], C(b3), false));
            };
          }
          var b2 = this;
          b2.setLogger = function(a12, c2) {
            if (void 0 === c2 && (c2 = { logLevel: k.INFO }), a12 === b2) {
              var d2, e2, f2, g2 = Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
              return b2.error(null != (d2 = g2.stack) ? d2 : g2.message), false;
            }
            "number" == typeof c2 && (c2 = { logLevel: c2 });
            var h2 = w("diag"), i2 = function(a13, b3) {
              function c3(c4, d3) {
                var e3 = b3[c4];
                return "function" == typeof e3 && a13 >= d3 ? e3.bind(b3) : function() {
                };
              }
              return a13 < k.NONE ? a13 = k.NONE : a13 > k.ALL && (a13 = k.ALL), b3 = b3 || {}, { error: c3("error", k.ERROR), warn: c3("warn", k.WARN), info: c3("info", k.INFO), debug: c3("debug", k.DEBUG), verbose: c3("verbose", k.VERBOSE) };
            }(null != (e2 = c2.logLevel) ? e2 : k.INFO, a12);
            if (h2 && !c2.suppressOverrideMessage) {
              var j2 = null != (f2 = Error().stack) ? f2 : "<failed to generate stacktrace>";
              h2.warn("Current logger will be overwritten from " + j2), i2.warn("Current logger will overwrite one already registered from " + j2);
            }
            return v("diag", i2, b2, true);
          }, b2.disable = function() {
            x("diag", b2);
          }, b2.createComponentLogger = function(a12) {
            return new A(a12);
          }, b2.verbose = a11("verbose"), b2.debug = a11("debug"), b2.info = a11("info"), b2.warn = a11("warn"), b2.error = a11("error");
        }
        return a10.instance = function() {
          return this._instance || (this._instance = new a10()), this._instance;
        }, a10;
      }(), F = function(a10, b2) {
        var c2 = "function" == typeof Symbol && a10[Symbol.iterator];
        if (!c2) return a10;
        var d2, e2, f2 = c2.call(a10), g2 = [];
        try {
          for (; (void 0 === b2 || b2-- > 0) && !(d2 = f2.next()).done; ) g2.push(d2.value);
        } catch (a11) {
          e2 = { error: a11 };
        } finally {
          try {
            d2 && !d2.done && (c2 = f2.return) && c2.call(f2);
          } finally {
            if (e2) throw e2.error;
          }
        }
        return g2;
      }, G = function(a10) {
        var b2 = "function" == typeof Symbol && Symbol.iterator, c2 = b2 && a10[b2], d2 = 0;
        if (c2) return c2.call(a10);
        if (a10 && "number" == typeof a10.length) return { next: function() {
          return a10 && d2 >= a10.length && (a10 = void 0), { value: a10 && a10[d2++], done: !a10 };
        } };
        throw TypeError(b2 ? "Object is not iterable." : "Symbol.iterator is not defined.");
      }, H = function() {
        function a10(a11) {
          this._entries = a11 ? new Map(a11) : /* @__PURE__ */ new Map();
        }
        return a10.prototype.getEntry = function(a11) {
          var b2 = this._entries.get(a11);
          if (b2) return Object.assign({}, b2);
        }, a10.prototype.getAllEntries = function() {
          return Array.from(this._entries.entries()).map(function(a11) {
            var b2 = F(a11, 2);
            return [b2[0], b2[1]];
          });
        }, a10.prototype.setEntry = function(b2, c2) {
          var d2 = new a10(this._entries);
          return d2._entries.set(b2, c2), d2;
        }, a10.prototype.removeEntry = function(b2) {
          var c2 = new a10(this._entries);
          return c2._entries.delete(b2), c2;
        }, a10.prototype.removeEntries = function() {
          for (var b2, c2, d2 = [], e2 = 0; e2 < arguments.length; e2++) d2[e2] = arguments[e2];
          var f2 = new a10(this._entries);
          try {
            for (var g2 = G(d2), h2 = g2.next(); !h2.done; h2 = g2.next()) {
              var i2 = h2.value;
              f2._entries.delete(i2);
            }
          } catch (a11) {
            b2 = { error: a11 };
          } finally {
            try {
              h2 && !h2.done && (c2 = g2.return) && c2.call(g2);
            } finally {
              if (b2) throw b2.error;
            }
          }
          return f2;
        }, a10.prototype.clear = function() {
          return new a10();
        }, a10;
      }(), I = Symbol("BaggageEntryMetadata"), J = E.instance();
      function K(a10) {
        return void 0 === a10 && (a10 = {}), new H(new Map(Object.entries(a10)));
      }
      function L(a10) {
        return "string" != typeof a10 && (J.error("Cannot create baggage metadata from unknown type: " + typeof a10), a10 = ""), { __TYPE__: I, toString: function() {
          return a10;
        } };
      }
      function M(a10) {
        return Symbol.for(a10);
      }
      var N = new function a10(b2) {
        var c2 = this;
        c2._currentContext = b2 ? new Map(b2) : /* @__PURE__ */ new Map(), c2.getValue = function(a11) {
          return c2._currentContext.get(a11);
        }, c2.setValue = function(b3, d2) {
          var e2 = new a10(c2._currentContext);
          return e2._currentContext.set(b3, d2), e2;
        }, c2.deleteValue = function(b3) {
          var d2 = new a10(c2._currentContext);
          return d2._currentContext.delete(b3), d2;
        };
      }(), O = [{ n: "error", c: "error" }, { n: "warn", c: "warn" }, { n: "info", c: "info" }, { n: "debug", c: "debug" }, { n: "verbose", c: "trace" }], P = function() {
        for (var a10 = 0; a10 < O.length; a10++) this[O[a10].n] = /* @__PURE__ */ function(a11) {
          return function() {
            for (var b2 = [], c2 = 0; c2 < arguments.length; c2++) b2[c2] = arguments[c2];
            if (console) {
              var d2 = console[a11];
              if ("function" != typeof d2 && (d2 = console.log), "function" == typeof d2) return d2.apply(console, b2);
            }
          };
        }(O[a10].c);
      }, Q = (e = function(a10, b2) {
        return (e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(a11, b3) {
          a11.__proto__ = b3;
        } || function(a11, b3) {
          for (var c2 in b3) Object.prototype.hasOwnProperty.call(b3, c2) && (a11[c2] = b3[c2]);
        })(a10, b2);
      }, function(a10, b2) {
        if ("function" != typeof b2 && null !== b2) throw TypeError("Class extends value " + String(b2) + " is not a constructor or null");
        function c2() {
          this.constructor = a10;
        }
        e(a10, b2), a10.prototype = null === b2 ? Object.create(b2) : (c2.prototype = b2.prototype, new c2());
      }), R = function() {
        function a10() {
        }
        return a10.prototype.createGauge = function(a11, b2) {
          return ab;
        }, a10.prototype.createHistogram = function(a11, b2) {
          return ac;
        }, a10.prototype.createCounter = function(a11, b2) {
          return aa;
        }, a10.prototype.createUpDownCounter = function(a11, b2) {
          return ad;
        }, a10.prototype.createObservableGauge = function(a11, b2) {
          return af;
        }, a10.prototype.createObservableCounter = function(a11, b2) {
          return ae;
        }, a10.prototype.createObservableUpDownCounter = function(a11, b2) {
          return ag;
        }, a10.prototype.addBatchObservableCallback = function(a11, b2) {
        }, a10.prototype.removeBatchObservableCallback = function(a11) {
        }, a10;
      }(), S = function() {
      }, T = function(a10) {
        function b2() {
          return null !== a10 && a10.apply(this, arguments) || this;
        }
        return Q(b2, a10), b2.prototype.add = function(a11, b3) {
        }, b2;
      }(S), U = function(a10) {
        function b2() {
          return null !== a10 && a10.apply(this, arguments) || this;
        }
        return Q(b2, a10), b2.prototype.add = function(a11, b3) {
        }, b2;
      }(S), V = function(a10) {
        function b2() {
          return null !== a10 && a10.apply(this, arguments) || this;
        }
        return Q(b2, a10), b2.prototype.record = function(a11, b3) {
        }, b2;
      }(S), W = function(a10) {
        function b2() {
          return null !== a10 && a10.apply(this, arguments) || this;
        }
        return Q(b2, a10), b2.prototype.record = function(a11, b3) {
        }, b2;
      }(S), X = function() {
        function a10() {
        }
        return a10.prototype.addCallback = function(a11) {
        }, a10.prototype.removeCallback = function(a11) {
        }, a10;
      }(), Y = function(a10) {
        function b2() {
          return null !== a10 && a10.apply(this, arguments) || this;
        }
        return Q(b2, a10), b2;
      }(X), Z = function(a10) {
        function b2() {
          return null !== a10 && a10.apply(this, arguments) || this;
        }
        return Q(b2, a10), b2;
      }(X), $ = function(a10) {
        function b2() {
          return null !== a10 && a10.apply(this, arguments) || this;
        }
        return Q(b2, a10), b2;
      }(X), _ = new R(), aa = new T(), ab = new V(), ac = new W(), ad = new U(), ae = new Y(), af = new Z(), ag = new $();
      function ah() {
        return _;
      }
      (f = l || (l = {}))[f.INT = 0] = "INT", f[f.DOUBLE = 1] = "DOUBLE";
      var ai = { get: function(a10, b2) {
        if (null != a10) return a10[b2];
      }, keys: function(a10) {
        return null == a10 ? [] : Object.keys(a10);
      } }, aj = { set: function(a10, b2, c2) {
        null != a10 && (a10[b2] = c2);
      } }, ak = function(a10, b2) {
        var c2 = "function" == typeof Symbol && a10[Symbol.iterator];
        if (!c2) return a10;
        var d2, e2, f2 = c2.call(a10), g2 = [];
        try {
          for (; (void 0 === b2 || b2-- > 0) && !(d2 = f2.next()).done; ) g2.push(d2.value);
        } catch (a11) {
          e2 = { error: a11 };
        } finally {
          try {
            d2 && !d2.done && (c2 = f2.return) && c2.call(f2);
          } finally {
            if (e2) throw e2.error;
          }
        }
        return g2;
      }, al = function(a10, b2, c2) {
        if (c2 || 2 == arguments.length) for (var d2, e2 = 0, f2 = b2.length; e2 < f2; e2++) !d2 && e2 in b2 || (d2 || (d2 = Array.prototype.slice.call(b2, 0, e2)), d2[e2] = b2[e2]);
        return a10.concat(d2 || Array.prototype.slice.call(b2));
      }, am = function() {
        function a10() {
        }
        return a10.prototype.active = function() {
          return N;
        }, a10.prototype.with = function(a11, b2, c2) {
          for (var d2 = [], e2 = 3; e2 < arguments.length; e2++) d2[e2 - 3] = arguments[e2];
          return b2.call.apply(b2, al([c2], ak(d2), false));
        }, a10.prototype.bind = function(a11, b2) {
          return b2;
        }, a10.prototype.enable = function() {
          return this;
        }, a10.prototype.disable = function() {
          return this;
        }, a10;
      }(), an = function(a10, b2) {
        var c2 = "function" == typeof Symbol && a10[Symbol.iterator];
        if (!c2) return a10;
        var d2, e2, f2 = c2.call(a10), g2 = [];
        try {
          for (; (void 0 === b2 || b2-- > 0) && !(d2 = f2.next()).done; ) g2.push(d2.value);
        } catch (a11) {
          e2 = { error: a11 };
        } finally {
          try {
            d2 && !d2.done && (c2 = f2.return) && c2.call(f2);
          } finally {
            if (e2) throw e2.error;
          }
        }
        return g2;
      }, ao = function(a10, b2, c2) {
        if (c2 || 2 == arguments.length) for (var d2, e2 = 0, f2 = b2.length; e2 < f2; e2++) !d2 && e2 in b2 || (d2 || (d2 = Array.prototype.slice.call(b2, 0, e2)), d2[e2] = b2[e2]);
        return a10.concat(d2 || Array.prototype.slice.call(b2));
      }, ap = "context", aq = new am(), ar = function() {
        function a10() {
        }
        return a10.getInstance = function() {
          return this._instance || (this._instance = new a10()), this._instance;
        }, a10.prototype.setGlobalContextManager = function(a11) {
          return v(ap, a11, E.instance());
        }, a10.prototype.active = function() {
          return this._getContextManager().active();
        }, a10.prototype.with = function(a11, b2, c2) {
          for (var d2, e2 = [], f2 = 3; f2 < arguments.length; f2++) e2[f2 - 3] = arguments[f2];
          return (d2 = this._getContextManager()).with.apply(d2, ao([a11, b2, c2], an(e2), false));
        }, a10.prototype.bind = function(a11, b2) {
          return this._getContextManager().bind(a11, b2);
        }, a10.prototype._getContextManager = function() {
          return w(ap) || aq;
        }, a10.prototype.disable = function() {
          this._getContextManager().disable(), x(ap, E.instance());
        }, a10;
      }();
      (g = m || (m = {}))[g.NONE = 0] = "NONE", g[g.SAMPLED = 1] = "SAMPLED";
      var as = "0000000000000000", at = "00000000000000000000000000000000", au = { traceId: at, spanId: as, traceFlags: m.NONE }, av = function() {
        function a10(a11) {
          void 0 === a11 && (a11 = au), this._spanContext = a11;
        }
        return a10.prototype.spanContext = function() {
          return this._spanContext;
        }, a10.prototype.setAttribute = function(a11, b2) {
          return this;
        }, a10.prototype.setAttributes = function(a11) {
          return this;
        }, a10.prototype.addEvent = function(a11, b2) {
          return this;
        }, a10.prototype.addLink = function(a11) {
          return this;
        }, a10.prototype.addLinks = function(a11) {
          return this;
        }, a10.prototype.setStatus = function(a11) {
          return this;
        }, a10.prototype.updateName = function(a11) {
          return this;
        }, a10.prototype.end = function(a11) {
        }, a10.prototype.isRecording = function() {
          return false;
        }, a10.prototype.recordException = function(a11, b2) {
        }, a10;
      }(), aw = M("OpenTelemetry Context Key SPAN");
      function ax(a10) {
        return a10.getValue(aw) || void 0;
      }
      function ay() {
        return ax(ar.getInstance().active());
      }
      function az(a10, b2) {
        return a10.setValue(aw, b2);
      }
      function aA(a10) {
        return a10.deleteValue(aw);
      }
      function aB(a10, b2) {
        return az(a10, new av(b2));
      }
      function aC(a10) {
        var b2;
        return null == (b2 = ax(a10)) ? void 0 : b2.spanContext();
      }
      var aD = /^([0-9a-f]{32})$/i, aE = /^[0-9a-f]{16}$/i;
      function aF(a10) {
        return aD.test(a10) && a10 !== at;
      }
      function aG(a10) {
        return aE.test(a10) && a10 !== as;
      }
      function aH(a10) {
        return aF(a10.traceId) && aG(a10.spanId);
      }
      function aI(a10) {
        return new av(a10);
      }
      var aJ = ar.getInstance(), aK = function() {
        function a10() {
        }
        return a10.prototype.startSpan = function(a11, b2, c2) {
          if (void 0 === c2 && (c2 = aJ.active()), null == b2 ? void 0 : b2.root) return new av();
          var d2, e2 = c2 && aC(c2);
          return "object" == typeof (d2 = e2) && "string" == typeof d2.spanId && "string" == typeof d2.traceId && "number" == typeof d2.traceFlags && aH(e2) ? new av(e2) : new av();
        }, a10.prototype.startActiveSpan = function(a11, b2, c2, d2) {
          if (!(arguments.length < 2)) {
            2 == arguments.length ? g2 = b2 : 3 == arguments.length ? (e2 = b2, g2 = c2) : (e2 = b2, f2 = c2, g2 = d2);
            var e2, f2, g2, h2 = null != f2 ? f2 : aJ.active(), i2 = this.startSpan(a11, e2, h2), j2 = az(h2, i2);
            return aJ.with(j2, g2, void 0, i2);
          }
        }, a10;
      }(), aL = new aK(), aM = function() {
        function a10(a11, b2, c2, d2) {
          this._provider = a11, this.name = b2, this.version = c2, this.options = d2;
        }
        return a10.prototype.startSpan = function(a11, b2, c2) {
          return this._getTracer().startSpan(a11, b2, c2);
        }, a10.prototype.startActiveSpan = function(a11, b2, c2, d2) {
          var e2 = this._getTracer();
          return Reflect.apply(e2.startActiveSpan, e2, arguments);
        }, a10.prototype._getTracer = function() {
          if (this._delegate) return this._delegate;
          var a11 = this._provider.getDelegateTracer(this.name, this.version, this.options);
          return a11 ? (this._delegate = a11, this._delegate) : aL;
        }, a10;
      }(), aN = new (function() {
        function a10() {
        }
        return a10.prototype.getTracer = function(a11, b2, c2) {
          return new aK();
        }, a10;
      }())(), aO = function() {
        function a10() {
        }
        return a10.prototype.getTracer = function(a11, b2, c2) {
          var d2;
          return null != (d2 = this.getDelegateTracer(a11, b2, c2)) ? d2 : new aM(this, a11, b2, c2);
        }, a10.prototype.getDelegate = function() {
          var a11;
          return null != (a11 = this._delegate) ? a11 : aN;
        }, a10.prototype.setDelegate = function(a11) {
          this._delegate = a11;
        }, a10.prototype.getDelegateTracer = function(a11, b2, c2) {
          var d2;
          return null == (d2 = this._delegate) ? void 0 : d2.getTracer(a11, b2, c2);
        }, a10;
      }();
      (h = n || (n = {}))[h.NOT_RECORD = 0] = "NOT_RECORD", h[h.RECORD = 1] = "RECORD", h[h.RECORD_AND_SAMPLED = 2] = "RECORD_AND_SAMPLED", (i = o || (o = {}))[i.INTERNAL = 0] = "INTERNAL", i[i.SERVER = 1] = "SERVER", i[i.CLIENT = 2] = "CLIENT", i[i.PRODUCER = 3] = "PRODUCER", i[i.CONSUMER = 4] = "CONSUMER", (j = p || (p = {}))[j.UNSET = 0] = "UNSET", j[j.OK = 1] = "OK", j[j.ERROR = 2] = "ERROR";
      var aP = "[_0-9a-z-*/]", aQ = RegExp("^(?:[a-z]" + aP + "{0,255}|" + ("[a-z0-9]" + aP + "{0,240}@[a-z]") + aP + "{0,13})$"), aR = /^[ -~]{0,255}[!-~]$/, aS = /,|=/, aT = function() {
        function a10(a11) {
          this._internalState = /* @__PURE__ */ new Map(), a11 && this._parse(a11);
        }
        return a10.prototype.set = function(a11, b2) {
          var c2 = this._clone();
          return c2._internalState.has(a11) && c2._internalState.delete(a11), c2._internalState.set(a11, b2), c2;
        }, a10.prototype.unset = function(a11) {
          var b2 = this._clone();
          return b2._internalState.delete(a11), b2;
        }, a10.prototype.get = function(a11) {
          return this._internalState.get(a11);
        }, a10.prototype.serialize = function() {
          var a11 = this;
          return this._keys().reduce(function(b2, c2) {
            return b2.push(c2 + "=" + a11.get(c2)), b2;
          }, []).join(",");
        }, a10.prototype._parse = function(a11) {
          !(a11.length > 512) && (this._internalState = a11.split(",").reverse().reduce(function(a12, b2) {
            var c2 = b2.trim(), d2 = c2.indexOf("=");
            if (-1 !== d2) {
              var e2 = c2.slice(0, d2), f2 = c2.slice(d2 + 1, b2.length);
              aQ.test(e2) && aR.test(f2) && !aS.test(f2) && a12.set(e2, f2);
            }
            return a12;
          }, /* @__PURE__ */ new Map()), this._internalState.size > 32 && (this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, 32))));
        }, a10.prototype._keys = function() {
          return Array.from(this._internalState.keys()).reverse();
        }, a10.prototype._clone = function() {
          var b2 = new a10();
          return b2._internalState = new Map(this._internalState), b2;
        }, a10;
      }();
      function aU(a10) {
        return new aT(a10);
      }
      var aV = ar.getInstance(), aW = E.instance(), aX = new (function() {
        function a10() {
        }
        return a10.prototype.getMeter = function(a11, b2, c2) {
          return _;
        }, a10;
      }())(), aY = "metrics", aZ = function() {
        function a10() {
        }
        return a10.getInstance = function() {
          return this._instance || (this._instance = new a10()), this._instance;
        }, a10.prototype.setGlobalMeterProvider = function(a11) {
          return v(aY, a11, E.instance());
        }, a10.prototype.getMeterProvider = function() {
          return w(aY) || aX;
        }, a10.prototype.getMeter = function(a11, b2, c2) {
          return this.getMeterProvider().getMeter(a11, b2, c2);
        }, a10.prototype.disable = function() {
          x(aY, E.instance());
        }, a10;
      }().getInstance(), a$ = function() {
        function a10() {
        }
        return a10.prototype.inject = function(a11, b2) {
        }, a10.prototype.extract = function(a11, b2) {
          return a11;
        }, a10.prototype.fields = function() {
          return [];
        }, a10;
      }(), a_ = M("OpenTelemetry Baggage Key");
      function a0(a10) {
        return a10.getValue(a_) || void 0;
      }
      function a1() {
        return a0(ar.getInstance().active());
      }
      function a2(a10, b2) {
        return a10.setValue(a_, b2);
      }
      function a3(a10) {
        return a10.deleteValue(a_);
      }
      var a4 = "propagation", a5 = new a$(), a6 = function() {
        function a10() {
          this.createBaggage = K, this.getBaggage = a0, this.getActiveBaggage = a1, this.setBaggage = a2, this.deleteBaggage = a3;
        }
        return a10.getInstance = function() {
          return this._instance || (this._instance = new a10()), this._instance;
        }, a10.prototype.setGlobalPropagator = function(a11) {
          return v(a4, a11, E.instance());
        }, a10.prototype.inject = function(a11, b2, c2) {
          return void 0 === c2 && (c2 = aj), this._getGlobalPropagator().inject(a11, b2, c2);
        }, a10.prototype.extract = function(a11, b2, c2) {
          return void 0 === c2 && (c2 = ai), this._getGlobalPropagator().extract(a11, b2, c2);
        }, a10.prototype.fields = function() {
          return this._getGlobalPropagator().fields();
        }, a10.prototype.disable = function() {
          x(a4, E.instance());
        }, a10.prototype._getGlobalPropagator = function() {
          return w(a4) || a5;
        }, a10;
      }().getInstance(), a7 = "trace", a8 = function() {
        function a10() {
          this._proxyTracerProvider = new aO(), this.wrapSpanContext = aI, this.isSpanContextValid = aH, this.deleteSpan = aA, this.getSpan = ax, this.getActiveSpan = ay, this.getSpanContext = aC, this.setSpan = az, this.setSpanContext = aB;
        }
        return a10.getInstance = function() {
          return this._instance || (this._instance = new a10()), this._instance;
        }, a10.prototype.setGlobalTracerProvider = function(a11) {
          var b2 = v(a7, this._proxyTracerProvider, E.instance());
          return b2 && this._proxyTracerProvider.setDelegate(a11), b2;
        }, a10.prototype.getTracerProvider = function() {
          return w(a7) || this._proxyTracerProvider;
        }, a10.prototype.getTracer = function(a11, b2) {
          return this.getTracerProvider().getTracer(a11, b2);
        }, a10.prototype.disable = function() {
          x(a7, E.instance()), this._proxyTracerProvider = new aO();
        }, a10;
      }().getInstance();
      let a9 = { context: aV, diag: aW, metrics: aZ, propagation: a6, trace: a8 };
    }, 232: (a) => {
      (() => {
        "use strict";
        var b = { 993: (a2) => {
          var b2 = Object.prototype.hasOwnProperty, c2 = "~";
          function d2() {
          }
          function e2(a3, b3, c3) {
            this.fn = a3, this.context = b3, this.once = c3 || false;
          }
          function f(a3, b3, d3, f2, g2) {
            if ("function" != typeof d3) throw TypeError("The listener must be a function");
            var h2 = new e2(d3, f2 || a3, g2), i = c2 ? c2 + b3 : b3;
            return a3._events[i] ? a3._events[i].fn ? a3._events[i] = [a3._events[i], h2] : a3._events[i].push(h2) : (a3._events[i] = h2, a3._eventsCount++), a3;
          }
          function g(a3, b3) {
            0 == --a3._eventsCount ? a3._events = new d2() : delete a3._events[b3];
          }
          function h() {
            this._events = new d2(), this._eventsCount = 0;
          }
          Object.create && (d2.prototype = /* @__PURE__ */ Object.create(null), new d2().__proto__ || (c2 = false)), h.prototype.eventNames = function() {
            var a3, d3, e3 = [];
            if (0 === this._eventsCount) return e3;
            for (d3 in a3 = this._events) b2.call(a3, d3) && e3.push(c2 ? d3.slice(1) : d3);
            return Object.getOwnPropertySymbols ? e3.concat(Object.getOwnPropertySymbols(a3)) : e3;
          }, h.prototype.listeners = function(a3) {
            var b3 = c2 ? c2 + a3 : a3, d3 = this._events[b3];
            if (!d3) return [];
            if (d3.fn) return [d3.fn];
            for (var e3 = 0, f2 = d3.length, g2 = Array(f2); e3 < f2; e3++) g2[e3] = d3[e3].fn;
            return g2;
          }, h.prototype.listenerCount = function(a3) {
            var b3 = c2 ? c2 + a3 : a3, d3 = this._events[b3];
            return d3 ? d3.fn ? 1 : d3.length : 0;
          }, h.prototype.emit = function(a3, b3, d3, e3, f2, g2) {
            var h2 = c2 ? c2 + a3 : a3;
            if (!this._events[h2]) return false;
            var i, j, k = this._events[h2], l = arguments.length;
            if (k.fn) {
              switch (k.once && this.removeListener(a3, k.fn, void 0, true), l) {
                case 1:
                  return k.fn.call(k.context), true;
                case 2:
                  return k.fn.call(k.context, b3), true;
                case 3:
                  return k.fn.call(k.context, b3, d3), true;
                case 4:
                  return k.fn.call(k.context, b3, d3, e3), true;
                case 5:
                  return k.fn.call(k.context, b3, d3, e3, f2), true;
                case 6:
                  return k.fn.call(k.context, b3, d3, e3, f2, g2), true;
              }
              for (j = 1, i = Array(l - 1); j < l; j++) i[j - 1] = arguments[j];
              k.fn.apply(k.context, i);
            } else {
              var m, n = k.length;
              for (j = 0; j < n; j++) switch (k[j].once && this.removeListener(a3, k[j].fn, void 0, true), l) {
                case 1:
                  k[j].fn.call(k[j].context);
                  break;
                case 2:
                  k[j].fn.call(k[j].context, b3);
                  break;
                case 3:
                  k[j].fn.call(k[j].context, b3, d3);
                  break;
                case 4:
                  k[j].fn.call(k[j].context, b3, d3, e3);
                  break;
                default:
                  if (!i) for (m = 1, i = Array(l - 1); m < l; m++) i[m - 1] = arguments[m];
                  k[j].fn.apply(k[j].context, i);
              }
            }
            return true;
          }, h.prototype.on = function(a3, b3, c3) {
            return f(this, a3, b3, c3, false);
          }, h.prototype.once = function(a3, b3, c3) {
            return f(this, a3, b3, c3, true);
          }, h.prototype.removeListener = function(a3, b3, d3, e3) {
            var f2 = c2 ? c2 + a3 : a3;
            if (!this._events[f2]) return this;
            if (!b3) return g(this, f2), this;
            var h2 = this._events[f2];
            if (h2.fn) h2.fn !== b3 || e3 && !h2.once || d3 && h2.context !== d3 || g(this, f2);
            else {
              for (var i = 0, j = [], k = h2.length; i < k; i++) (h2[i].fn !== b3 || e3 && !h2[i].once || d3 && h2[i].context !== d3) && j.push(h2[i]);
              j.length ? this._events[f2] = 1 === j.length ? j[0] : j : g(this, f2);
            }
            return this;
          }, h.prototype.removeAllListeners = function(a3) {
            var b3;
            return a3 ? (b3 = c2 ? c2 + a3 : a3, this._events[b3] && g(this, b3)) : (this._events = new d2(), this._eventsCount = 0), this;
          }, h.prototype.off = h.prototype.removeListener, h.prototype.addListener = h.prototype.on, h.prefixed = c2, h.EventEmitter = h, a2.exports = h;
        }, 213: (a2) => {
          a2.exports = (a3, b2) => (b2 = b2 || (() => {
          }), a3.then((a4) => new Promise((a5) => {
            a5(b2());
          }).then(() => a4), (a4) => new Promise((a5) => {
            a5(b2());
          }).then(() => {
            throw a4;
          })));
        }, 574: (a2, b2) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.default = function(a3, b3, c2) {
            let d2 = 0, e2 = a3.length;
            for (; e2 > 0; ) {
              let f = e2 / 2 | 0, g = d2 + f;
              0 >= c2(a3[g], b3) ? (d2 = ++g, e2 -= f + 1) : e2 = f;
            }
            return d2;
          };
        }, 821: (a2, b2, c2) => {
          Object.defineProperty(b2, "__esModule", { value: true });
          let d2 = c2(574);
          class e2 {
            constructor() {
              this._queue = [];
            }
            enqueue(a3, b3) {
              let c3 = { priority: (b3 = Object.assign({ priority: 0 }, b3)).priority, run: a3 };
              if (this.size && this._queue[this.size - 1].priority >= b3.priority) return void this._queue.push(c3);
              let e3 = d2.default(this._queue, c3, (a4, b4) => b4.priority - a4.priority);
              this._queue.splice(e3, 0, c3);
            }
            dequeue() {
              let a3 = this._queue.shift();
              return null == a3 ? void 0 : a3.run;
            }
            filter(a3) {
              return this._queue.filter((b3) => b3.priority === a3.priority).map((a4) => a4.run);
            }
            get size() {
              return this._queue.length;
            }
          }
          b2.default = e2;
        }, 816: (a2, b2, c2) => {
          let d2 = c2(213);
          class e2 extends Error {
            constructor(a3) {
              super(a3), this.name = "TimeoutError";
            }
          }
          let f = (a3, b3, c3) => new Promise((f2, g) => {
            if ("number" != typeof b3 || b3 < 0) throw TypeError("Expected `milliseconds` to be a positive number");
            if (b3 === 1 / 0) return void f2(a3);
            let h = setTimeout(() => {
              if ("function" == typeof c3) {
                try {
                  f2(c3());
                } catch (a4) {
                  g(a4);
                }
                return;
              }
              let d3 = "string" == typeof c3 ? c3 : `Promise timed out after ${b3} milliseconds`, h2 = c3 instanceof Error ? c3 : new e2(d3);
              "function" == typeof a3.cancel && a3.cancel(), g(h2);
            }, b3);
            d2(a3.then(f2, g), () => {
              clearTimeout(h);
            });
          });
          a2.exports = f, a2.exports.default = f, a2.exports.TimeoutError = e2;
        } }, c = {};
        function d(a2) {
          var e2 = c[a2];
          if (void 0 !== e2) return e2.exports;
          var f = c[a2] = { exports: {} }, g = true;
          try {
            b[a2](f, f.exports, d), g = false;
          } finally {
            g && delete c[a2];
          }
          return f.exports;
        }
        d.ab = "//";
        var e = {};
        (() => {
          Object.defineProperty(e, "__esModule", { value: true });
          let a2 = d(993), b2 = d(816), c2 = d(821), f = () => {
          }, g = new b2.TimeoutError();
          class h extends a2 {
            constructor(a3) {
              var b3, d2, e2, g2;
              if (super(), this._intervalCount = 0, this._intervalEnd = 0, this._pendingCount = 0, this._resolveEmpty = f, this._resolveIdle = f, !("number" == typeof (a3 = Object.assign({ carryoverConcurrencyCount: false, intervalCap: 1 / 0, interval: 0, concurrency: 1 / 0, autoStart: true, queueClass: c2.default }, a3)).intervalCap && a3.intervalCap >= 1)) throw TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${null != (d2 = null == (b3 = a3.intervalCap) ? void 0 : b3.toString()) ? d2 : ""}\` (${typeof a3.intervalCap})`);
              if (void 0 === a3.interval || !(Number.isFinite(a3.interval) && a3.interval >= 0)) throw TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${null != (g2 = null == (e2 = a3.interval) ? void 0 : e2.toString()) ? g2 : ""}\` (${typeof a3.interval})`);
              this._carryoverConcurrencyCount = a3.carryoverConcurrencyCount, this._isIntervalIgnored = a3.intervalCap === 1 / 0 || 0 === a3.interval, this._intervalCap = a3.intervalCap, this._interval = a3.interval, this._queue = new a3.queueClass(), this._queueClass = a3.queueClass, this.concurrency = a3.concurrency, this._timeout = a3.timeout, this._throwOnTimeout = true === a3.throwOnTimeout, this._isPaused = false === a3.autoStart;
            }
            get _doesIntervalAllowAnother() {
              return this._isIntervalIgnored || this._intervalCount < this._intervalCap;
            }
            get _doesConcurrentAllowAnother() {
              return this._pendingCount < this._concurrency;
            }
            _next() {
              this._pendingCount--, this._tryToStartAnother(), this.emit("next");
            }
            _resolvePromises() {
              this._resolveEmpty(), this._resolveEmpty = f, 0 === this._pendingCount && (this._resolveIdle(), this._resolveIdle = f, this.emit("idle"));
            }
            _onResumeInterval() {
              this._onInterval(), this._initializeIntervalIfNeeded(), this._timeoutId = void 0;
            }
            _isIntervalPaused() {
              let a3 = Date.now();
              if (void 0 === this._intervalId) {
                let b3 = this._intervalEnd - a3;
                if (!(b3 < 0)) return void 0 === this._timeoutId && (this._timeoutId = setTimeout(() => {
                  this._onResumeInterval();
                }, b3)), true;
                this._intervalCount = this._carryoverConcurrencyCount ? this._pendingCount : 0;
              }
              return false;
            }
            _tryToStartAnother() {
              if (0 === this._queue.size) return this._intervalId && clearInterval(this._intervalId), this._intervalId = void 0, this._resolvePromises(), false;
              if (!this._isPaused) {
                let a3 = !this._isIntervalPaused();
                if (this._doesIntervalAllowAnother && this._doesConcurrentAllowAnother) {
                  let b3 = this._queue.dequeue();
                  return !!b3 && (this.emit("active"), b3(), a3 && this._initializeIntervalIfNeeded(), true);
                }
              }
              return false;
            }
            _initializeIntervalIfNeeded() {
              this._isIntervalIgnored || void 0 !== this._intervalId || (this._intervalId = setInterval(() => {
                this._onInterval();
              }, this._interval), this._intervalEnd = Date.now() + this._interval);
            }
            _onInterval() {
              0 === this._intervalCount && 0 === this._pendingCount && this._intervalId && (clearInterval(this._intervalId), this._intervalId = void 0), this._intervalCount = this._carryoverConcurrencyCount ? this._pendingCount : 0, this._processQueue();
            }
            _processQueue() {
              for (; this._tryToStartAnother(); ) ;
            }
            get concurrency() {
              return this._concurrency;
            }
            set concurrency(a3) {
              if (!("number" == typeof a3 && a3 >= 1)) throw TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${a3}\` (${typeof a3})`);
              this._concurrency = a3, this._processQueue();
            }
            async add(a3, c3 = {}) {
              return new Promise((d2, e2) => {
                let f2 = async () => {
                  this._pendingCount++, this._intervalCount++;
                  try {
                    let f3 = void 0 === this._timeout && void 0 === c3.timeout ? a3() : b2.default(Promise.resolve(a3()), void 0 === c3.timeout ? this._timeout : c3.timeout, () => {
                      (void 0 === c3.throwOnTimeout ? this._throwOnTimeout : c3.throwOnTimeout) && e2(g);
                    });
                    d2(await f3);
                  } catch (a4) {
                    e2(a4);
                  }
                  this._next();
                };
                this._queue.enqueue(f2, c3), this._tryToStartAnother(), this.emit("add");
              });
            }
            async addAll(a3, b3) {
              return Promise.all(a3.map(async (a4) => this.add(a4, b3)));
            }
            start() {
              return this._isPaused && (this._isPaused = false, this._processQueue()), this;
            }
            pause() {
              this._isPaused = true;
            }
            clear() {
              this._queue = new this._queueClass();
            }
            async onEmpty() {
              if (0 !== this._queue.size) return new Promise((a3) => {
                let b3 = this._resolveEmpty;
                this._resolveEmpty = () => {
                  b3(), a3();
                };
              });
            }
            async onIdle() {
              if (0 !== this._pendingCount || 0 !== this._queue.size) return new Promise((a3) => {
                let b3 = this._resolveIdle;
                this._resolveIdle = () => {
                  b3(), a3();
                };
              });
            }
            get size() {
              return this._queue.size;
            }
            sizeBy(a3) {
              return this._queue.filter(a3).length;
            }
            get pending() {
              return this._pendingCount;
            }
            get isPaused() {
              return this._isPaused;
            }
            get timeout() {
              return this._timeout;
            }
            set timeout(a3) {
              this._timeout = a3;
            }
          }
          e.default = h;
        })(), a.exports = e;
      })();
    }, 318: (a, b, c) => {
      "use strict";
      var d = c(356).Buffer;
      Object.defineProperty(b, "__esModule", { value: true });
      var e = { handleFetch: function() {
        return j;
      }, interceptFetch: function() {
        return k;
      }, reader: function() {
        return h;
      } };
      for (var f in e) Object.defineProperty(b, f, { enumerable: true, get: e[f] });
      let g = c(643), h = { url: (a2) => a2.url, header: (a2, b2) => a2.headers.get(b2) };
      async function i(a2, b2) {
        let { url: c2, method: e2, headers: f2, body: g2, cache: h2, credentials: i2, integrity: j2, mode: k2, redirect: l, referrer: m, referrerPolicy: n } = b2;
        return { testData: a2, api: "fetch", request: { url: c2, method: e2, headers: [...Array.from(f2), ["next-test-stack", function() {
          let a3 = (Error().stack ?? "").split("\n");
          for (let b3 = 1; b3 < a3.length; b3++) if (a3[b3].length > 0) {
            a3 = a3.slice(b3);
            break;
          }
          return (a3 = (a3 = (a3 = a3.filter((a4) => !a4.includes("/next/dist/"))).slice(0, 5)).map((a4) => a4.replace("webpack-internal:///(rsc)/", "").trim())).join("    ");
        }()]], body: g2 ? d.from(await b2.arrayBuffer()).toString("base64") : null, cache: h2, credentials: i2, integrity: j2, mode: k2, redirect: l, referrer: m, referrerPolicy: n } };
      }
      async function j(a2, b2) {
        let c2 = (0, g.getTestReqInfo)(b2, h);
        if (!c2) return a2(b2);
        let { testData: e2, proxyPort: f2 } = c2, j2 = await i(e2, b2), k2 = await a2(`http://localhost:${f2}`, { method: "POST", body: JSON.stringify(j2), next: { internal: true } });
        if (!k2.ok) throw Object.defineProperty(Error(`Proxy request failed: ${k2.status}`), "__NEXT_ERROR_CODE", { value: "E146", enumerable: false, configurable: true });
        let l = await k2.json(), { api: m } = l;
        switch (m) {
          case "continue":
            return a2(b2);
          case "abort":
          case "unhandled":
            throw Object.defineProperty(Error(`Proxy request aborted [${b2.method} ${b2.url}]`), "__NEXT_ERROR_CODE", { value: "E145", enumerable: false, configurable: true });
          case "fetch":
            return function(a3) {
              let { status: b3, headers: c3, body: e3 } = a3.response;
              return new Response(e3 ? d.from(e3, "base64") : null, { status: b3, headers: new Headers(c3) });
            }(l);
          default:
            return m;
        }
      }
      function k(a2) {
        return c.g.fetch = function(b2, c2) {
          var d2;
          return (null == c2 || null == (d2 = c2.next) ? void 0 : d2.internal) ? a2(b2, c2) : j(a2, new Request(b2, c2));
        }, () => {
          c.g.fetch = a2;
        };
      }
    }, 345: (a, b, c) => {
      "use strict";
      a.exports = c(417);
    }, 356: (a) => {
      "use strict";
      a.exports = (init_node_buffer(), __toCommonJS(node_buffer_exports));
    }, 389: (a) => {
      "use strict";
      a.exports = d, a.exports.preferredLanguages = d;
      var b = /^\s*([^\s\-;]+)(?:-([^\s;]+))?\s*(?:;(.*))?$/;
      function c(a2, c2) {
        var d2 = b.exec(a2);
        if (!d2) return null;
        var e2 = d2[1], f2 = d2[2], g2 = e2;
        f2 && (g2 += "-" + f2);
        var h = 1;
        if (d2[3]) for (var i = d2[3].split(";"), j = 0; j < i.length; j++) {
          var k = i[j].split("=");
          "q" === k[0] && (h = parseFloat(k[1]));
        }
        return { prefix: e2, suffix: f2, q: h, i: c2, full: g2 };
      }
      function d(a2, b2) {
        var d2 = function(a3) {
          for (var b3 = a3.split(","), d3 = 0, e2 = 0; d3 < b3.length; d3++) {
            var f2 = c(b3[d3].trim(), d3);
            f2 && (b3[e2++] = f2);
          }
          return b3.length = e2, b3;
        }(void 0 === a2 ? "*" : a2 || "");
        if (!b2) return d2.filter(g).sort(e).map(f);
        var h = b2.map(function(a3, b3) {
          for (var e2 = { o: -1, q: 0, s: 0 }, f2 = 0; f2 < d2.length; f2++) {
            var g2 = function(a4, b4, d3) {
              var e3 = c(a4);
              if (!e3) return null;
              var f3 = 0;
              if (b4.full.toLowerCase() === e3.full.toLowerCase()) f3 |= 4;
              else if (b4.prefix.toLowerCase() === e3.full.toLowerCase()) f3 |= 2;
              else if (b4.full.toLowerCase() === e3.prefix.toLowerCase()) f3 |= 1;
              else if ("*" !== b4.full) return null;
              return { i: d3, o: b4.i, q: b4.q, s: f3 };
            }(a3, d2[f2], b3);
            g2 && 0 > (e2.s - g2.s || e2.q - g2.q || e2.o - g2.o) && (e2 = g2);
          }
          return e2;
        });
        return h.filter(g).sort(e).map(function(a3) {
          return b2[h.indexOf(a3)];
        });
      }
      function e(a2, b2) {
        return b2.q - a2.q || b2.s - a2.s || a2.o - b2.o || a2.i - b2.i || 0;
      }
      function f(a2) {
        return a2.full;
      }
      function g(a2) {
        return a2.q > 0;
      }
    }, 417: (a, b) => {
      "use strict";
      Symbol.for("react.transitional.element"), Symbol.for("react.portal"), Symbol.for("react.fragment"), Symbol.for("react.strict_mode"), Symbol.for("react.profiler"), Symbol.for("react.forward_ref"), Symbol.for("react.suspense"), Symbol.for("react.memo"), Symbol.for("react.lazy"), Symbol.for("react.activity"), Symbol.for("react.view_transition"), Symbol.iterator;
      Object.prototype.hasOwnProperty;
    }, 423: (a) => {
      "use strict";
      a.exports = d, a.exports.preferredMediaTypes = d;
      var b = /^\s*([^\s\/;]+)\/([^;\s]+)\s*(?:;(.*))?$/;
      function c(a2, c2) {
        var d2 = b.exec(a2);
        if (!d2) return null;
        var e2 = /* @__PURE__ */ Object.create(null), f2 = 1, g2 = d2[2], j = d2[1];
        if (d2[3]) for (var k = function(a3) {
          for (var b2 = a3.split(";"), c3 = 1, d3 = 0; c3 < b2.length; c3++) h(b2[d3]) % 2 == 0 ? b2[++d3] = b2[c3] : b2[d3] += ";" + b2[c3];
          b2.length = d3 + 1;
          for (var c3 = 0; c3 < b2.length; c3++) b2[c3] = b2[c3].trim();
          return b2;
        }(d2[3]).map(i), l = 0; l < k.length; l++) {
          var m = k[l], n = m[0].toLowerCase(), o = m[1], p = o && '"' === o[0] && '"' === o[o.length - 1] ? o.slice(1, -1) : o;
          if ("q" === n) {
            f2 = parseFloat(p);
            break;
          }
          e2[n] = p;
        }
        return { type: j, subtype: g2, params: e2, q: f2, i: c2 };
      }
      function d(a2, b2) {
        var d2 = function(a3) {
          for (var b3 = function(a4) {
            for (var b4 = a4.split(","), c2 = 1, d4 = 0; c2 < b4.length; c2++) h(b4[d4]) % 2 == 0 ? b4[++d4] = b4[c2] : b4[d4] += "," + b4[c2];
            return b4.length = d4 + 1, b4;
          }(a3), d3 = 0, e2 = 0; d3 < b3.length; d3++) {
            var f2 = c(b3[d3].trim(), d3);
            f2 && (b3[e2++] = f2);
          }
          return b3.length = e2, b3;
        }(void 0 === a2 ? "*/*" : a2 || "");
        if (!b2) return d2.filter(g).sort(e).map(f);
        var i2 = b2.map(function(a3, b3) {
          for (var e2 = { o: -1, q: 0, s: 0 }, f2 = 0; f2 < d2.length; f2++) {
            var g2 = function(a4, b4, d3) {
              var e3 = c(a4), f3 = 0;
              if (!e3) return null;
              if (b4.type.toLowerCase() == e3.type.toLowerCase()) f3 |= 4;
              else if ("*" != b4.type) return null;
              if (b4.subtype.toLowerCase() == e3.subtype.toLowerCase()) f3 |= 2;
              else if ("*" != b4.subtype) return null;
              var g3 = Object.keys(b4.params);
              if (g3.length > 0) if (!g3.every(function(a5) {
                return "*" == b4.params[a5] || (b4.params[a5] || "").toLowerCase() == (e3.params[a5] || "").toLowerCase();
              })) return null;
              else f3 |= 1;
              return { i: d3, o: b4.i, q: b4.q, s: f3 };
            }(a3, d2[f2], b3);
            g2 && 0 > (e2.s - g2.s || e2.q - g2.q || e2.o - g2.o) && (e2 = g2);
          }
          return e2;
        });
        return i2.filter(g).sort(e).map(function(a3) {
          return b2[i2.indexOf(a3)];
        });
      }
      function e(a2, b2) {
        return b2.q - a2.q || b2.s - a2.s || a2.o - b2.o || a2.i - b2.i || 0;
      }
      function f(a2) {
        return a2.type + "/" + a2.subtype;
      }
      function g(a2) {
        return a2.q > 0;
      }
      function h(a2) {
        for (var b2 = 0, c2 = 0; -1 !== (c2 = a2.indexOf('"', c2)); ) b2++, c2++;
        return b2;
      }
      function i(a2) {
        var b2, c2, d2 = a2.indexOf("=");
        return -1 === d2 ? b2 = a2 : (b2 = a2.slice(0, d2), c2 = a2.slice(d2 + 1)), [b2, c2];
      }
    }, 464: (a) => {
      "use strict";
      a.exports = d, a.exports.preferredEncodings = d;
      var b = /^\s*([^\s;]+)\s*(?:;(.*))?$/;
      function c(a2, b2, c2) {
        var d2 = 0;
        if (b2.encoding.toLowerCase() === a2.toLowerCase()) d2 |= 1;
        else if ("*" !== b2.encoding) return null;
        return { encoding: a2, i: c2, o: b2.i, q: b2.q, s: d2 };
      }
      function d(a2, d2, h) {
        var i = function(a3) {
          for (var d3 = a3.split(","), e2 = false, f2 = 1, g2 = 0, h2 = 0; g2 < d3.length; g2++) {
            var i2 = function(a4, c2) {
              var d4 = b.exec(a4);
              if (!d4) return null;
              var e3 = d4[1], f3 = 1;
              if (d4[2]) for (var g3 = d4[2].split(";"), h3 = 0; h3 < g3.length; h3++) {
                var i3 = g3[h3].trim().split("=");
                if ("q" === i3[0]) {
                  f3 = parseFloat(i3[1]);
                  break;
                }
              }
              return { encoding: e3, q: f3, i: c2 };
            }(d3[g2].trim(), g2);
            i2 && (d3[h2++] = i2, e2 = e2 || c("identity", i2), f2 = Math.min(f2, i2.q || 1));
          }
          return e2 || (d3[h2++] = { encoding: "identity", q: f2, i: g2 }), d3.length = h2, d3;
        }(a2 || ""), j = h ? function(a3, b2) {
          if (a3.q !== b2.q) return b2.q - a3.q;
          var c2 = h.indexOf(a3.encoding), d3 = h.indexOf(b2.encoding);
          return -1 === c2 && -1 === d3 ? b2.s - a3.s || a3.o - b2.o || a3.i - b2.i : -1 !== c2 && -1 !== d3 ? c2 - d3 : -1 === c2 ? 1 : -1;
        } : e;
        if (!d2) return i.filter(g).sort(j).map(f);
        var k = d2.map(function(a3, b2) {
          for (var d3 = { encoding: a3, o: -1, q: 0, s: 0 }, e2 = 0; e2 < i.length; e2++) {
            var f2 = c(a3, i[e2], b2);
            f2 && 0 > (d3.s - f2.s || d3.q - f2.q || d3.o - f2.o) && (d3 = f2);
          }
          return d3;
        });
        return k.filter(g).sort(j).map(function(a3) {
          return d2[k.indexOf(a3)];
        });
      }
      function e(a2, b2) {
        return b2.q - a2.q || b2.s - a2.s || a2.o - b2.o || a2.i - b2.i;
      }
      function f(a2) {
        return a2.encoding;
      }
      function g(a2) {
        return a2.q > 0;
      }
    }, 521: (a) => {
      "use strict";
      a.exports = (init_node_async_hooks(), __toCommonJS(node_async_hooks_exports));
    }, 579: (a, b, c) => {
      "use strict";
      var d = c(11), e = c(464), f = c(389), g = c(423);
      function h(a2) {
        if (!(this instanceof h)) return new h(a2);
        this.request = a2;
      }
      a.exports = h, a.exports.Negotiator = h, h.prototype.charset = function(a2) {
        var b2 = this.charsets(a2);
        return b2 && b2[0];
      }, h.prototype.charsets = function(a2) {
        return d(this.request.headers["accept-charset"], a2);
      }, h.prototype.encoding = function(a2, b2) {
        var c2 = this.encodings(a2, b2);
        return c2 && c2[0];
      }, h.prototype.encodings = function(a2, b2) {
        return e(this.request.headers["accept-encoding"], a2, (b2 || {}).preferred);
      }, h.prototype.language = function(a2) {
        var b2 = this.languages(a2);
        return b2 && b2[0];
      }, h.prototype.languages = function(a2) {
        return f(this.request.headers["accept-language"], a2);
      }, h.prototype.mediaType = function(a2) {
        var b2 = this.mediaTypes(a2);
        return b2 && b2[0];
      }, h.prototype.mediaTypes = function(a2) {
        return g(this.request.headers.accept, a2);
      }, h.prototype.preferredCharset = h.prototype.charset, h.prototype.preferredCharsets = h.prototype.charsets, h.prototype.preferredEncoding = h.prototype.encoding, h.prototype.preferredEncodings = h.prototype.encodings, h.prototype.preferredLanguage = h.prototype.language, h.prototype.preferredLanguages = h.prototype.languages, h.prototype.preferredMediaType = h.prototype.mediaType, h.prototype.preferredMediaTypes = h.prototype.mediaTypes;
    }, 608: (a, b, c) => {
      "use strict";
      let d, e, f, g, h, i, j;
      c.r(b), c.d(b, { default: () => cP });
      var k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z, A, B = {};
      async function C() {
        return "_ENTRIES" in globalThis && _ENTRIES.middleware_instrumentation && await _ENTRIES.middleware_instrumentation;
      }
      c.r(B), c.d(B, { config: () => cK, default: () => cJ });
      let D = null;
      async function E() {
        if ("phase-production-build" === process.env.NEXT_PHASE) return;
        D || (D = C());
        let a10 = await D;
        if (null == a10 ? void 0 : a10.register) try {
          await a10.register();
        } catch (a11) {
          throw a11.message = `An error occurred while loading instrumentation hook: ${a11.message}`, a11;
        }
      }
      async function F(...a10) {
        let b10 = await C();
        try {
          var c2;
          await (null == b10 || null == (c2 = b10.onRequestError) ? void 0 : c2.call(b10, ...a10));
        } catch (a11) {
          console.error("Error in instrumentation.onRequestError:", a11);
        }
      }
      let G = null;
      function H() {
        return G || (G = E()), G;
      }
      function I(a10) {
        return `The edge runtime does not support Node.js '${a10}' module.
Learn More: https://nextjs.org/docs/messages/node-module-in-edge-runtime`;
      }
      process !== c.g.process && (process.env = c.g.process.env, c.g.process = process);
      try {
        Object.defineProperty(globalThis, "__import_unsupported", { value: function(a10) {
          let b10 = new Proxy(function() {
          }, { get(b11, c2) {
            if ("then" === c2) return {};
            throw Object.defineProperty(Error(I(a10)), "__NEXT_ERROR_CODE", { value: "E394", enumerable: false, configurable: true });
          }, construct() {
            throw Object.defineProperty(Error(I(a10)), "__NEXT_ERROR_CODE", { value: "E394", enumerable: false, configurable: true });
          }, apply(c2, d2, e2) {
            if ("function" == typeof e2[0]) return e2[0](b10);
            throw Object.defineProperty(Error(I(a10)), "__NEXT_ERROR_CODE", { value: "E394", enumerable: false, configurable: true });
          } });
          return new Proxy({}, { get: () => b10 });
        }, enumerable: false, configurable: false });
      } catch {
      }
      H();
      class J extends Error {
        constructor({ page: a10 }) {
          super(`The middleware "${a10}" accepts an async API directly with the form:
  
  export function middleware(request, event) {
    return NextResponse.redirect('/new-location')
  }
  
  Read more: https://nextjs.org/docs/messages/middleware-new-signature
  `);
        }
      }
      class K extends Error {
        constructor() {
          super(`The request.page has been deprecated in favour of \`URLPattern\`.
  Read more: https://nextjs.org/docs/messages/middleware-request-page
  `);
        }
      }
      class L extends Error {
        constructor() {
          super(`The request.ua has been removed in favour of \`userAgent\` function.
  Read more: https://nextjs.org/docs/messages/middleware-parse-user-agent
  `);
        }
      }
      let M = "_N_T_", N = { shared: "shared", reactServerComponents: "rsc", serverSideRendering: "ssr", actionBrowser: "action-browser", apiNode: "api-node", apiEdge: "api-edge", middleware: "middleware", instrument: "instrument", edgeAsset: "edge-asset", appPagesBrowser: "app-pages-browser", pagesDirBrowser: "pages-dir-browser", pagesDirEdge: "pages-dir-edge", pagesDirNode: "pages-dir-node" };
      function O(a10) {
        var b10, c2, d2, e2, f2, g2 = [], h2 = 0;
        function i2() {
          for (; h2 < a10.length && /\s/.test(a10.charAt(h2)); ) h2 += 1;
          return h2 < a10.length;
        }
        for (; h2 < a10.length; ) {
          for (b10 = h2, f2 = false; i2(); ) if ("," === (c2 = a10.charAt(h2))) {
            for (d2 = h2, h2 += 1, i2(), e2 = h2; h2 < a10.length && "=" !== (c2 = a10.charAt(h2)) && ";" !== c2 && "," !== c2; ) h2 += 1;
            h2 < a10.length && "=" === a10.charAt(h2) ? (f2 = true, h2 = e2, g2.push(a10.substring(b10, d2)), b10 = h2) : h2 = d2 + 1;
          } else h2 += 1;
          (!f2 || h2 >= a10.length) && g2.push(a10.substring(b10, a10.length));
        }
        return g2;
      }
      function P(a10) {
        let b10 = {}, c2 = [];
        if (a10) for (let [d2, e2] of a10.entries()) "set-cookie" === d2.toLowerCase() ? (c2.push(...O(e2)), b10[d2] = 1 === c2.length ? c2[0] : c2) : b10[d2] = e2;
        return b10;
      }
      function Q(a10) {
        try {
          return String(new URL(String(a10)));
        } catch (b10) {
          throw Object.defineProperty(Error(`URL is malformed "${String(a10)}". Please use only absolute URLs - https://nextjs.org/docs/messages/middleware-relative-urls`, { cause: b10 }), "__NEXT_ERROR_CODE", { value: "E61", enumerable: false, configurable: true });
        }
      }
      ({ ...N, GROUP: { builtinReact: [N.reactServerComponents, N.actionBrowser], serverOnly: [N.reactServerComponents, N.actionBrowser, N.instrument, N.middleware], neutralTarget: [N.apiNode, N.apiEdge], clientOnly: [N.serverSideRendering, N.appPagesBrowser], bundled: [N.reactServerComponents, N.actionBrowser, N.serverSideRendering, N.appPagesBrowser, N.shared, N.instrument, N.middleware], appPages: [N.reactServerComponents, N.serverSideRendering, N.appPagesBrowser, N.actionBrowser] } });
      let R = Symbol("response"), S = Symbol("passThrough"), T = Symbol("waitUntil");
      class U {
        constructor(a10, b10) {
          this[S] = false, this[T] = b10 ? { kind: "external", function: b10 } : { kind: "internal", promises: [] };
        }
        respondWith(a10) {
          this[R] || (this[R] = Promise.resolve(a10));
        }
        passThroughOnException() {
          this[S] = true;
        }
        waitUntil(a10) {
          if ("external" === this[T].kind) return (0, this[T].function)(a10);
          this[T].promises.push(a10);
        }
      }
      class V extends U {
        constructor(a10) {
          var b10;
          super(a10.request, null == (b10 = a10.context) ? void 0 : b10.waitUntil), this.sourcePage = a10.page;
        }
        get request() {
          throw Object.defineProperty(new J({ page: this.sourcePage }), "__NEXT_ERROR_CODE", { value: "E394", enumerable: false, configurable: true });
        }
        respondWith() {
          throw Object.defineProperty(new J({ page: this.sourcePage }), "__NEXT_ERROR_CODE", { value: "E394", enumerable: false, configurable: true });
        }
      }
      function W(a10) {
        return a10.replace(/\/$/, "") || "/";
      }
      function X(a10) {
        let b10 = a10.indexOf("#"), c2 = a10.indexOf("?"), d2 = c2 > -1 && (b10 < 0 || c2 < b10);
        return d2 || b10 > -1 ? { pathname: a10.substring(0, d2 ? c2 : b10), query: d2 ? a10.substring(c2, b10 > -1 ? b10 : void 0) : "", hash: b10 > -1 ? a10.slice(b10) : "" } : { pathname: a10, query: "", hash: "" };
      }
      function Y(a10, b10) {
        if (!a10.startsWith("/") || !b10) return a10;
        let { pathname: c2, query: d2, hash: e2 } = X(a10);
        return `${b10}${c2}${d2}${e2}`;
      }
      function Z(a10, b10) {
        if (!a10.startsWith("/") || !b10) return a10;
        let { pathname: c2, query: d2, hash: e2 } = X(a10);
        return `${c2}${b10}${d2}${e2}`;
      }
      function $(a10, b10) {
        if ("string" != typeof a10) return false;
        let { pathname: c2 } = X(a10);
        return c2 === b10 || c2.startsWith(b10 + "/");
      }
      let _ = /* @__PURE__ */ new WeakMap();
      function aa(a10, b10) {
        let c2;
        if (!b10) return { pathname: a10 };
        let d2 = _.get(b10);
        d2 || (d2 = b10.map((a11) => a11.toLowerCase()), _.set(b10, d2));
        let e2 = a10.split("/", 2);
        if (!e2[1]) return { pathname: a10 };
        let f2 = e2[1].toLowerCase(), g2 = d2.indexOf(f2);
        return g2 < 0 ? { pathname: a10 } : (c2 = b10[g2], { pathname: a10 = a10.slice(c2.length + 1) || "/", detectedLocale: c2 });
      }
      let ab = /(?!^https?:\/\/)(127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}|\[::1\]|localhost)/;
      function ac(a10, b10) {
        return new URL(String(a10).replace(ab, "localhost"), b10 && String(b10).replace(ab, "localhost"));
      }
      let ad = Symbol("NextURLInternal");
      class ae {
        constructor(a10, b10, c2) {
          let d2, e2;
          "object" == typeof b10 && "pathname" in b10 || "string" == typeof b10 ? (d2 = b10, e2 = c2 || {}) : e2 = c2 || b10 || {}, this[ad] = { url: ac(a10, d2 ?? e2.base), options: e2, basePath: "" }, this.analyze();
        }
        analyze() {
          var a10, b10, c2, d2, e2;
          let f2 = function(a11, b11) {
            let { basePath: c3, i18n: d3, trailingSlash: e3 } = b11.nextConfig ?? {}, f3 = { pathname: a11, trailingSlash: "/" !== a11 ? a11.endsWith("/") : e3 };
            c3 && $(f3.pathname, c3) && (f3.pathname = function(a12, b12) {
              if (!$(a12, b12)) return a12;
              let c4 = a12.slice(b12.length);
              return c4.startsWith("/") ? c4 : `/${c4}`;
            }(f3.pathname, c3), f3.basePath = c3);
            let g3 = f3.pathname;
            if (f3.pathname.startsWith("/_next/data/") && f3.pathname.endsWith(".json")) {
              let a12 = f3.pathname.replace(/^\/_next\/data\//, "").replace(/\.json$/, "").split("/");
              f3.buildId = a12[0], g3 = "index" !== a12[1] ? `/${a12.slice(1).join("/")}` : "/", true === b11.parseData && (f3.pathname = g3);
            }
            if (d3) {
              let a12 = b11.i18nProvider ? b11.i18nProvider.analyze(f3.pathname) : aa(f3.pathname, d3.locales);
              f3.locale = a12.detectedLocale, f3.pathname = a12.pathname ?? f3.pathname, !a12.detectedLocale && f3.buildId && (a12 = b11.i18nProvider ? b11.i18nProvider.analyze(g3) : aa(g3, d3.locales)).detectedLocale && (f3.locale = a12.detectedLocale);
            }
            return f3;
          }(this[ad].url.pathname, { nextConfig: this[ad].options.nextConfig, parseData: true, i18nProvider: this[ad].options.i18nProvider }), g2 = function(a11, b11) {
            let c3;
            if (b11?.host && !Array.isArray(b11.host)) c3 = b11.host.toString().split(":", 1)[0];
            else {
              if (!a11.hostname) return;
              c3 = a11.hostname;
            }
            return c3.toLowerCase();
          }(this[ad].url, this[ad].options.headers);
          this[ad].domainLocale = this[ad].options.i18nProvider ? this[ad].options.i18nProvider.detectDomainLocale(g2) : function(a11, b11, c3) {
            if (a11) {
              for (let d3 of (c3 && (c3 = c3.toLowerCase()), a11)) if (b11 === d3.domain?.split(":", 1)[0].toLowerCase() || c3 === d3.defaultLocale.toLowerCase() || d3.locales?.some((a12) => a12.toLowerCase() === c3)) return d3;
            }
          }(null == (b10 = this[ad].options.nextConfig) || null == (a10 = b10.i18n) ? void 0 : a10.domains, g2);
          let h2 = (null == (c2 = this[ad].domainLocale) ? void 0 : c2.defaultLocale) || (null == (e2 = this[ad].options.nextConfig) || null == (d2 = e2.i18n) ? void 0 : d2.defaultLocale);
          this[ad].url.pathname = f2.pathname, this[ad].defaultLocale = h2, this[ad].basePath = f2.basePath ?? "", this[ad].buildId = f2.buildId, this[ad].locale = f2.locale ?? h2, this[ad].trailingSlash = f2.trailingSlash;
        }
        formatPathname() {
          var a10;
          let b10;
          return b10 = function(a11, b11, c2, d2) {
            if (!b11 || b11 === c2) return a11;
            let e2 = a11.toLowerCase();
            return !d2 && ($(e2, "/api") || $(e2, `/${b11.toLowerCase()}`)) ? a11 : Y(a11, `/${b11}`);
          }((a10 = { basePath: this[ad].basePath, buildId: this[ad].buildId, defaultLocale: this[ad].options.forceLocale ? void 0 : this[ad].defaultLocale, locale: this[ad].locale, pathname: this[ad].url.pathname, trailingSlash: this[ad].trailingSlash }).pathname, a10.locale, a10.buildId ? void 0 : a10.defaultLocale, a10.ignorePrefix), (a10.buildId || !a10.trailingSlash) && (b10 = W(b10)), a10.buildId && (b10 = Z(Y(b10, `/_next/data/${a10.buildId}`), "/" === a10.pathname ? "index.json" : ".json")), b10 = Y(b10, a10.basePath), !a10.buildId && a10.trailingSlash ? b10.endsWith("/") ? b10 : Z(b10, "/") : W(b10);
        }
        formatSearch() {
          return this[ad].url.search;
        }
        get buildId() {
          return this[ad].buildId;
        }
        set buildId(a10) {
          this[ad].buildId = a10;
        }
        get locale() {
          return this[ad].locale ?? "";
        }
        set locale(a10) {
          var b10, c2;
          if (!this[ad].locale || !(null == (c2 = this[ad].options.nextConfig) || null == (b10 = c2.i18n) ? void 0 : b10.locales.includes(a10))) throw Object.defineProperty(TypeError(`The NextURL configuration includes no locale "${a10}"`), "__NEXT_ERROR_CODE", { value: "E597", enumerable: false, configurable: true });
          this[ad].locale = a10;
        }
        get defaultLocale() {
          return this[ad].defaultLocale;
        }
        get domainLocale() {
          return this[ad].domainLocale;
        }
        get searchParams() {
          return this[ad].url.searchParams;
        }
        get host() {
          return this[ad].url.host;
        }
        set host(a10) {
          this[ad].url.host = a10;
        }
        get hostname() {
          return this[ad].url.hostname;
        }
        set hostname(a10) {
          this[ad].url.hostname = a10;
        }
        get port() {
          return this[ad].url.port;
        }
        set port(a10) {
          this[ad].url.port = a10;
        }
        get protocol() {
          return this[ad].url.protocol;
        }
        set protocol(a10) {
          this[ad].url.protocol = a10;
        }
        get href() {
          let a10 = this.formatPathname(), b10 = this.formatSearch();
          return `${this.protocol}//${this.host}${a10}${b10}${this.hash}`;
        }
        set href(a10) {
          this[ad].url = ac(a10), this.analyze();
        }
        get origin() {
          return this[ad].url.origin;
        }
        get pathname() {
          return this[ad].url.pathname;
        }
        set pathname(a10) {
          this[ad].url.pathname = a10;
        }
        get hash() {
          return this[ad].url.hash;
        }
        set hash(a10) {
          this[ad].url.hash = a10;
        }
        get search() {
          return this[ad].url.search;
        }
        set search(a10) {
          this[ad].url.search = a10;
        }
        get password() {
          return this[ad].url.password;
        }
        set password(a10) {
          this[ad].url.password = a10;
        }
        get username() {
          return this[ad].url.username;
        }
        set username(a10) {
          this[ad].url.username = a10;
        }
        get basePath() {
          return this[ad].basePath;
        }
        set basePath(a10) {
          this[ad].basePath = a10.startsWith("/") ? a10 : `/${a10}`;
        }
        toString() {
          return this.href;
        }
        toJSON() {
          return this.href;
        }
        [Symbol.for("edge-runtime.inspect.custom")]() {
          return { href: this.href, origin: this.origin, protocol: this.protocol, username: this.username, password: this.password, host: this.host, hostname: this.hostname, port: this.port, pathname: this.pathname, search: this.search, searchParams: this.searchParams, hash: this.hash };
        }
        clone() {
          return new ae(String(this), this[ad].options);
        }
      }
      var af = c(918);
      let ag = Symbol("internal request");
      class ah extends Request {
        constructor(a10, b10 = {}) {
          const c2 = "string" != typeof a10 && "url" in a10 ? a10.url : String(a10);
          Q(c2), a10 instanceof Request ? super(a10, b10) : super(c2, b10);
          const d2 = new ae(c2, { headers: P(this.headers), nextConfig: b10.nextConfig });
          this[ag] = { cookies: new af.RequestCookies(this.headers), nextUrl: d2, url: d2.toString() };
        }
        [Symbol.for("edge-runtime.inspect.custom")]() {
          return { cookies: this.cookies, nextUrl: this.nextUrl, url: this.url, bodyUsed: this.bodyUsed, cache: this.cache, credentials: this.credentials, destination: this.destination, headers: Object.fromEntries(this.headers), integrity: this.integrity, keepalive: this.keepalive, method: this.method, mode: this.mode, redirect: this.redirect, referrer: this.referrer, referrerPolicy: this.referrerPolicy, signal: this.signal };
        }
        get cookies() {
          return this[ag].cookies;
        }
        get nextUrl() {
          return this[ag].nextUrl;
        }
        get page() {
          throw new K();
        }
        get ua() {
          throw new L();
        }
        get url() {
          return this[ag].url;
        }
      }
      class ai {
        static get(a10, b10, c2) {
          let d2 = Reflect.get(a10, b10, c2);
          return "function" == typeof d2 ? d2.bind(a10) : d2;
        }
        static set(a10, b10, c2, d2) {
          return Reflect.set(a10, b10, c2, d2);
        }
        static has(a10, b10) {
          return Reflect.has(a10, b10);
        }
        static deleteProperty(a10, b10) {
          return Reflect.deleteProperty(a10, b10);
        }
      }
      let aj = Symbol("internal response"), ak = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
      function al(a10, b10) {
        var c2;
        if (null == a10 || null == (c2 = a10.request) ? void 0 : c2.headers) {
          if (!(a10.request.headers instanceof Headers)) throw Object.defineProperty(Error("request.headers must be an instance of Headers"), "__NEXT_ERROR_CODE", { value: "E119", enumerable: false, configurable: true });
          let c3 = [];
          for (let [d2, e2] of a10.request.headers) b10.set("x-middleware-request-" + d2, e2), c3.push(d2);
          b10.set("x-middleware-override-headers", c3.join(","));
        }
      }
      class am extends Response {
        constructor(a10, b10 = {}) {
          super(a10, b10);
          const c2 = this.headers, d2 = new Proxy(new af.ResponseCookies(c2), { get(a11, d3, e2) {
            switch (d3) {
              case "delete":
              case "set":
                return (...e3) => {
                  let f2 = Reflect.apply(a11[d3], a11, e3), g2 = new Headers(c2);
                  return f2 instanceof af.ResponseCookies && c2.set("x-middleware-set-cookie", f2.getAll().map((a12) => (0, af.stringifyCookie)(a12)).join(",")), al(b10, g2), f2;
                };
              default:
                return ai.get(a11, d3, e2);
            }
          } });
          this[aj] = { cookies: d2, url: b10.url ? new ae(b10.url, { headers: P(c2), nextConfig: b10.nextConfig }) : void 0 };
        }
        [Symbol.for("edge-runtime.inspect.custom")]() {
          return { cookies: this.cookies, url: this.url, body: this.body, bodyUsed: this.bodyUsed, headers: Object.fromEntries(this.headers), ok: this.ok, redirected: this.redirected, status: this.status, statusText: this.statusText, type: this.type };
        }
        get cookies() {
          return this[aj].cookies;
        }
        static json(a10, b10) {
          let c2 = Response.json(a10, b10);
          return new am(c2.body, c2);
        }
        static redirect(a10, b10) {
          let c2 = "number" == typeof b10 ? b10 : (null == b10 ? void 0 : b10.status) ?? 307;
          if (!ak.has(c2)) throw Object.defineProperty(RangeError('Failed to execute "redirect" on "response": Invalid status code'), "__NEXT_ERROR_CODE", { value: "E529", enumerable: false, configurable: true });
          let d2 = "object" == typeof b10 ? b10 : {}, e2 = new Headers(null == d2 ? void 0 : d2.headers);
          return e2.set("Location", Q(a10)), new am(null, { ...d2, headers: e2, status: c2 });
        }
        static rewrite(a10, b10) {
          let c2 = new Headers(null == b10 ? void 0 : b10.headers);
          return c2.set("x-middleware-rewrite", Q(a10)), al(b10, c2), new am(null, { ...b10, headers: c2 });
        }
        static next(a10) {
          let b10 = new Headers(null == a10 ? void 0 : a10.headers);
          return b10.set("x-middleware-next", "1"), al(a10, b10), new am(null, { ...a10, headers: b10 });
        }
      }
      function an(a10, b10) {
        let c2 = "string" == typeof b10 ? new URL(b10) : b10, d2 = new URL(a10, b10), e2 = d2.origin === c2.origin;
        return { url: e2 ? d2.toString().slice(c2.origin.length) : d2.toString(), isRelative: e2 };
      }
      let ao = "next-router-prefetch", ap = ["rsc", "next-router-state-tree", ao, "next-hmr-refresh", "next-router-segment-prefetch"], aq = "_rsc";
      class ar extends Error {
        constructor() {
          super("Headers cannot be modified. Read more: https://nextjs.org/docs/app/api-reference/functions/headers");
        }
        static callable() {
          throw new ar();
        }
      }
      class as extends Headers {
        constructor(a10) {
          super(), this.headers = new Proxy(a10, { get(b10, c2, d2) {
            if ("symbol" == typeof c2) return ai.get(b10, c2, d2);
            let e2 = c2.toLowerCase(), f2 = Object.keys(a10).find((a11) => a11.toLowerCase() === e2);
            if (void 0 !== f2) return ai.get(b10, f2, d2);
          }, set(b10, c2, d2, e2) {
            if ("symbol" == typeof c2) return ai.set(b10, c2, d2, e2);
            let f2 = c2.toLowerCase(), g2 = Object.keys(a10).find((a11) => a11.toLowerCase() === f2);
            return ai.set(b10, g2 ?? c2, d2, e2);
          }, has(b10, c2) {
            if ("symbol" == typeof c2) return ai.has(b10, c2);
            let d2 = c2.toLowerCase(), e2 = Object.keys(a10).find((a11) => a11.toLowerCase() === d2);
            return void 0 !== e2 && ai.has(b10, e2);
          }, deleteProperty(b10, c2) {
            if ("symbol" == typeof c2) return ai.deleteProperty(b10, c2);
            let d2 = c2.toLowerCase(), e2 = Object.keys(a10).find((a11) => a11.toLowerCase() === d2);
            return void 0 === e2 || ai.deleteProperty(b10, e2);
          } });
        }
        static seal(a10) {
          return new Proxy(a10, { get(a11, b10, c2) {
            switch (b10) {
              case "append":
              case "delete":
              case "set":
                return ar.callable;
              default:
                return ai.get(a11, b10, c2);
            }
          } });
        }
        merge(a10) {
          return Array.isArray(a10) ? a10.join(", ") : a10;
        }
        static from(a10) {
          return a10 instanceof Headers ? a10 : new as(a10);
        }
        append(a10, b10) {
          let c2 = this.headers[a10];
          "string" == typeof c2 ? this.headers[a10] = [c2, b10] : Array.isArray(c2) ? c2.push(b10) : this.headers[a10] = b10;
        }
        delete(a10) {
          delete this.headers[a10];
        }
        get(a10) {
          let b10 = this.headers[a10];
          return void 0 !== b10 ? this.merge(b10) : null;
        }
        has(a10) {
          return void 0 !== this.headers[a10];
        }
        set(a10, b10) {
          this.headers[a10] = b10;
        }
        forEach(a10, b10) {
          for (let [c2, d2] of this.entries()) a10.call(b10, d2, c2, this);
        }
        *entries() {
          for (let a10 of Object.keys(this.headers)) {
            let b10 = a10.toLowerCase(), c2 = this.get(b10);
            yield [b10, c2];
          }
        }
        *keys() {
          for (let a10 of Object.keys(this.headers)) {
            let b10 = a10.toLowerCase();
            yield b10;
          }
        }
        *values() {
          for (let a10 of Object.keys(this.headers)) {
            let b10 = this.get(a10);
            yield b10;
          }
        }
        [Symbol.iterator]() {
          return this.entries();
        }
      }
      let at = Object.defineProperty(Error("Invariant: AsyncLocalStorage accessed in runtime where it is not available"), "__NEXT_ERROR_CODE", { value: "E504", enumerable: false, configurable: true });
      class au {
        disable() {
          throw at;
        }
        getStore() {
        }
        run() {
          throw at;
        }
        exit() {
          throw at;
        }
        enterWith() {
          throw at;
        }
        static bind(a10) {
          return a10;
        }
      }
      let av = "u" > typeof globalThis && globalThis.AsyncLocalStorage;
      function aw() {
        return av ? new av() : new au();
      }
      let ax = aw();
      class ay extends Error {
        constructor() {
          super("Cookies can only be modified in a Server Action or Route Handler. Read more: https://nextjs.org/docs/app/api-reference/functions/cookies#options");
        }
        static callable() {
          throw new ay();
        }
      }
      class az {
        static seal(a10) {
          return new Proxy(a10, { get(a11, b10, c2) {
            switch (b10) {
              case "clear":
              case "delete":
              case "set":
                return ay.callable;
              default:
                return ai.get(a11, b10, c2);
            }
          } });
        }
      }
      let aA = Symbol.for("next.mutated.cookies");
      class aB {
        static wrap(a10, b10) {
          let c2 = new af.ResponseCookies(new Headers());
          for (let b11 of a10.getAll()) c2.set(b11);
          let d2 = [], e2 = /* @__PURE__ */ new Set(), f2 = () => {
            let a11 = ax.getStore();
            if (a11 && (a11.pathWasRevalidated = 1), d2 = c2.getAll().filter((a12) => e2.has(a12.name)), b10) {
              let a12 = [];
              for (let b11 of d2) {
                let c3 = new af.ResponseCookies(new Headers());
                c3.set(b11), a12.push(c3.toString());
              }
              b10(a12);
            }
          }, g2 = new Proxy(c2, { get(a11, b11, c3) {
            switch (b11) {
              case aA:
                return d2;
              case "delete":
                return function(...b12) {
                  e2.add("string" == typeof b12[0] ? b12[0] : b12[0].name);
                  try {
                    return a11.delete(...b12), g2;
                  } finally {
                    f2();
                  }
                };
              case "set":
                return function(...b12) {
                  e2.add("string" == typeof b12[0] ? b12[0] : b12[0].name);
                  try {
                    return a11.set(...b12), g2;
                  } finally {
                    f2();
                  }
                };
              default:
                return ai.get(a11, b11, c3);
            }
          } });
          return g2;
        }
      }
      function aC(a10, b10) {
        if ("action" !== a10.phase) throw new ay();
      }
      var aD = ((k = aD || {}).handleRequest = "BaseServer.handleRequest", k.run = "BaseServer.run", k.pipe = "BaseServer.pipe", k.getStaticHTML = "BaseServer.getStaticHTML", k.render = "BaseServer.render", k.renderToResponseWithComponents = "BaseServer.renderToResponseWithComponents", k.renderToResponse = "BaseServer.renderToResponse", k.renderToHTML = "BaseServer.renderToHTML", k.renderError = "BaseServer.renderError", k.renderErrorToResponse = "BaseServer.renderErrorToResponse", k.renderErrorToHTML = "BaseServer.renderErrorToHTML", k.render404 = "BaseServer.render404", k), aE = ((l = aE || {}).loadDefaultErrorComponents = "LoadComponents.loadDefaultErrorComponents", l.loadComponents = "LoadComponents.loadComponents", l), aF = ((m = aF || {}).getRequestHandler = "NextServer.getRequestHandler", m.getRequestHandlerWithMetadata = "NextServer.getRequestHandlerWithMetadata", m.getServer = "NextServer.getServer", m.getServerRequestHandler = "NextServer.getServerRequestHandler", m.createServer = "createServer.createServer", m), aG = ((n = aG || {}).compression = "NextNodeServer.compression", n.getBuildId = "NextNodeServer.getBuildId", n.createComponentTree = "NextNodeServer.createComponentTree", n.clientComponentLoading = "NextNodeServer.clientComponentLoading", n.getLayoutOrPageModule = "NextNodeServer.getLayoutOrPageModule", n.generateStaticRoutes = "NextNodeServer.generateStaticRoutes", n.generateFsStaticRoutes = "NextNodeServer.generateFsStaticRoutes", n.generatePublicRoutes = "NextNodeServer.generatePublicRoutes", n.generateImageRoutes = "NextNodeServer.generateImageRoutes.route", n.sendRenderResult = "NextNodeServer.sendRenderResult", n.proxyRequest = "NextNodeServer.proxyRequest", n.runApi = "NextNodeServer.runApi", n.render = "NextNodeServer.render", n.renderHTML = "NextNodeServer.renderHTML", n.imageOptimizer = "NextNodeServer.imageOptimizer", n.getPagePath = "NextNodeServer.getPagePath", n.getRoutesManifest = "NextNodeServer.getRoutesManifest", n.findPageComponents = "NextNodeServer.findPageComponents", n.getFontManifest = "NextNodeServer.getFontManifest", n.getServerComponentManifest = "NextNodeServer.getServerComponentManifest", n.getRequestHandler = "NextNodeServer.getRequestHandler", n.renderToHTML = "NextNodeServer.renderToHTML", n.renderError = "NextNodeServer.renderError", n.renderErrorToHTML = "NextNodeServer.renderErrorToHTML", n.render404 = "NextNodeServer.render404", n.startResponse = "NextNodeServer.startResponse", n.route = "route", n.onProxyReq = "onProxyReq", n.apiResolver = "apiResolver", n.internalFetch = "internalFetch", n), aH = ((o = aH || {}).startServer = "startServer.startServer", o), aI = ((p = aI || {}).getServerSideProps = "Render.getServerSideProps", p.getStaticProps = "Render.getStaticProps", p.renderToString = "Render.renderToString", p.renderDocument = "Render.renderDocument", p.createBodyResult = "Render.createBodyResult", p), aJ = ((q = aJ || {}).renderToString = "AppRender.renderToString", q.renderToReadableStream = "AppRender.renderToReadableStream", q.getBodyResult = "AppRender.getBodyResult", q.fetch = "AppRender.fetch", q), aK = ((r = aK || {}).executeRoute = "Router.executeRoute", r), aL = ((s = aL || {}).runHandler = "Node.runHandler", s), aM = ((t = aM || {}).runHandler = "AppRouteRouteHandlers.runHandler", t), aN = ((u = aN || {}).generateMetadata = "ResolveMetadata.generateMetadata", u.generateViewport = "ResolveMetadata.generateViewport", u), aO = ((v = aO || {}).execute = "Middleware.execute", v);
      let aP = /* @__PURE__ */ new Set(["Middleware.execute", "BaseServer.handleRequest", "Render.getServerSideProps", "Render.getStaticProps", "AppRender.fetch", "AppRender.getBodyResult", "Render.renderDocument", "Node.runHandler", "AppRouteRouteHandlers.runHandler", "ResolveMetadata.generateMetadata", "ResolveMetadata.generateViewport", "NextNodeServer.createComponentTree", "NextNodeServer.findPageComponents", "NextNodeServer.getLayoutOrPageModule", "NextNodeServer.startResponse", "NextNodeServer.clientComponentLoading"]), aQ = /* @__PURE__ */ new Set(["NextNodeServer.findPageComponents", "NextNodeServer.createComponentTree", "NextNodeServer.clientComponentLoading"]);
      function aR(a10) {
        return null !== a10 && "object" == typeof a10 && "then" in a10 && "function" == typeof a10.then;
      }
      let aS = process.env.NEXT_OTEL_PERFORMANCE_PREFIX, { context: aT, propagation: aU, trace: aV, SpanStatusCode: aW, SpanKind: aX, ROOT_CONTEXT: aY } = d = c(83);
      class aZ extends Error {
        constructor(a10, b10) {
          super(), this.bubble = a10, this.result = b10;
        }
      }
      let a$ = (a10, b10) => {
        "object" == typeof b10 && null !== b10 && b10 instanceof aZ && b10.bubble ? a10.setAttribute("next.bubble", true) : (b10 && (a10.recordException(b10), a10.setAttribute("error.type", b10.name)), a10.setStatus({ code: aW.ERROR, message: null == b10 ? void 0 : b10.message })), a10.end();
      }, a_ = /* @__PURE__ */ new Map(), a0 = d.createContextKey("next.rootSpanId"), a1 = 0, a2 = { set(a10, b10, c2) {
        a10.push({ key: b10, value: c2 });
      } };
      class a3 {
        getTracerInstance() {
          return aV.getTracer("next.js", "0.0.1");
        }
        getContext() {
          return aT;
        }
        getTracePropagationData() {
          let a10 = aT.active(), b10 = [];
          return aU.inject(a10, b10, a2), b10;
        }
        getActiveScopeSpan() {
          return aV.getSpan(null == aT ? void 0 : aT.active());
        }
        withPropagatedContext(a10, b10, c2) {
          let d2 = aT.active();
          if (aV.getSpanContext(d2)) return b10();
          let e2 = aU.extract(d2, a10, c2);
          return aT.with(e2, b10);
        }
        trace(...a10) {
          let [b10, c2, d2] = a10, { fn: e2, options: f2 } = "function" == typeof c2 ? { fn: c2, options: {} } : { fn: d2, options: { ...c2 } }, g2 = f2.spanName ?? b10;
          if (!aP.has(b10) && "1" !== process.env.NEXT_OTEL_VERBOSE || f2.hideSpan) return e2();
          let h2 = this.getSpanContext((null == f2 ? void 0 : f2.parentSpan) ?? this.getActiveScopeSpan());
          h2 || (h2 = (null == aT ? void 0 : aT.active()) ?? aY);
          let i2 = h2.getValue(a0), j2 = "number" != typeof i2 || !a_.has(i2), k2 = a1++;
          return f2.attributes = { "next.span_name": g2, "next.span_type": b10, ...f2.attributes }, aT.with(h2.setValue(a0, k2), () => this.getTracerInstance().startActiveSpan(g2, f2, (a11) => {
            let c3;
            aS && b10 && aQ.has(b10) && (c3 = "performance" in globalThis && "measure" in performance ? globalThis.performance.now() : void 0);
            let d3 = false, g3 = () => {
              !d3 && (d3 = true, a_.delete(k2), c3 && performance.measure(`${aS}:next-${(b10.split(".").pop() || "").replace(/[A-Z]/g, (a12) => "-" + a12.toLowerCase())}`, { start: c3, end: performance.now() }));
            };
            if (j2 && a_.set(k2, new Map(Object.entries(f2.attributes ?? {}))), e2.length > 1) try {
              return e2(a11, (b11) => a$(a11, b11));
            } catch (b11) {
              throw a$(a11, b11), b11;
            } finally {
              g3();
            }
            try {
              let b11 = e2(a11);
              if (aR(b11)) return b11.then((b12) => (a11.end(), b12)).catch((b12) => {
                throw a$(a11, b12), b12;
              }).finally(g3);
              return a11.end(), g3(), b11;
            } catch (b11) {
              throw a$(a11, b11), g3(), b11;
            }
          }));
        }
        wrap(...a10) {
          let b10 = this, [c2, d2, e2] = 3 === a10.length ? a10 : [a10[0], {}, a10[1]];
          return aP.has(c2) || "1" === process.env.NEXT_OTEL_VERBOSE ? function() {
            let a11 = d2;
            "function" == typeof a11 && "function" == typeof e2 && (a11 = a11.apply(this, arguments));
            let f2 = arguments.length - 1, g2 = arguments[f2];
            if ("function" != typeof g2) return b10.trace(c2, a11, () => e2.apply(this, arguments));
            {
              let d3 = b10.getContext().bind(aT.active(), g2);
              return b10.trace(c2, a11, (a12, b11) => (arguments[f2] = function(a13) {
                return null == b11 || b11(a13), d3.apply(this, arguments);
              }, e2.apply(this, arguments)));
            }
          } : e2;
        }
        startSpan(...a10) {
          let [b10, c2] = a10, d2 = this.getSpanContext((null == c2 ? void 0 : c2.parentSpan) ?? this.getActiveScopeSpan());
          return this.getTracerInstance().startSpan(b10, c2, d2);
        }
        getSpanContext(a10) {
          return a10 ? aV.setSpan(aT.active(), a10) : void 0;
        }
        getRootSpanAttributes() {
          let a10 = aT.active().getValue(a0);
          return a_.get(a10);
        }
        setRootSpanAttribute(a10, b10) {
          let c2 = aT.active().getValue(a0), d2 = a_.get(c2);
          d2 && !d2.has(a10) && d2.set(a10, b10);
        }
        withSpan(a10, b10) {
          let c2 = aV.setSpan(aT.active(), a10);
          return aT.with(c2, b10);
        }
      }
      let a4 = (g = new a3(), () => g), a5 = "__prerender_bypass";
      Symbol("__next_preview_data"), Symbol(a5);
      class a6 {
        constructor(a10, b10, c2, d2) {
          var e2;
          const f2 = a10 && function(a11, b11) {
            let c3 = as.from(a11.headers);
            return { isOnDemandRevalidate: c3.get("x-prerender-revalidate") === b11.previewModeId, revalidateOnlyGenerated: c3.has("x-prerender-revalidate-if-generated") };
          }(b10, a10).isOnDemandRevalidate, g2 = null == (e2 = c2.get(a5)) ? void 0 : e2.value;
          this._isEnabled = !!(!f2 && g2 && a10 && g2 === a10.previewModeId), this._previewModeId = null == a10 ? void 0 : a10.previewModeId, this._mutableCookies = d2;
        }
        get isEnabled() {
          return this._isEnabled;
        }
        enable() {
          if (!this._previewModeId) throw Object.defineProperty(Error("Invariant: previewProps missing previewModeId this should never happen"), "__NEXT_ERROR_CODE", { value: "E93", enumerable: false, configurable: true });
          this._mutableCookies.set({ name: a5, value: this._previewModeId, httpOnly: true, sameSite: "none", secure: true, path: "/" }), this._isEnabled = true;
        }
        disable() {
          this._mutableCookies.set({ name: a5, value: "", httpOnly: true, sameSite: "none", secure: true, path: "/", expires: /* @__PURE__ */ new Date(0) }), this._isEnabled = false;
        }
      }
      function a7(a10, b10) {
        if ("x-middleware-set-cookie" in a10.headers && "string" == typeof a10.headers["x-middleware-set-cookie"]) {
          let c2 = a10.headers["x-middleware-set-cookie"], d2 = new Headers();
          for (let a11 of O(c2)) d2.append("set-cookie", a11);
          for (let a11 of new af.ResponseCookies(d2).getAll()) b10.set(a11);
        }
      }
      let a8 = aw();
      var a9 = c(232), ba = c.n(a9);
      class bb extends Error {
        constructor(a10, b10) {
          super(`Invariant: ${a10.endsWith(".") ? a10 : a10 + "."} This is a bug in Next.js.`, b10), this.name = "InvariantError";
        }
      }
      c(356).Buffer, process.env.NEXT_PRIVATE_DEBUG_CACHE, Symbol.for("@next/cache-handlers");
      let bc = Symbol.for("@next/cache-handlers-map"), bd = Symbol.for("@next/cache-handlers-set"), be = globalThis;
      function bf() {
        if (be[bc]) return be[bc].entries();
      }
      async function bg(a10, b10) {
        if (!a10) return b10();
        let c2 = bh(a10);
        try {
          return await b10();
        } finally {
          var d2, e2;
          let b11, f2, g2 = (d2 = c2, e2 = bh(a10), b11 = new Set(d2.pendingRevalidatedTags.map((a11) => {
            let b12 = "object" == typeof a11.profile ? JSON.stringify(a11.profile) : a11.profile || "";
            return `${a11.tag}:${b12}`;
          })), f2 = new Set(d2.pendingRevalidateWrites), { pendingRevalidatedTags: e2.pendingRevalidatedTags.filter((a11) => {
            let c3 = "object" == typeof a11.profile ? JSON.stringify(a11.profile) : a11.profile || "";
            return !b11.has(`${a11.tag}:${c3}`);
          }), pendingRevalidates: Object.fromEntries(Object.entries(e2.pendingRevalidates).filter(([a11]) => !(a11 in d2.pendingRevalidates))), pendingRevalidateWrites: e2.pendingRevalidateWrites.filter((a11) => !f2.has(a11)) });
          await bj(a10, g2);
        }
      }
      function bh(a10) {
        return { pendingRevalidatedTags: a10.pendingRevalidatedTags ? [...a10.pendingRevalidatedTags] : [], pendingRevalidates: { ...a10.pendingRevalidates }, pendingRevalidateWrites: a10.pendingRevalidateWrites ? [...a10.pendingRevalidateWrites] : [] };
      }
      async function bi(a10, b10, c2) {
        if (0 === a10.length) return;
        let d2 = function() {
          if (be[bd]) return be[bd].values();
        }(), e2 = [], f2 = /* @__PURE__ */ new Map();
        for (let b11 of a10) {
          let a11, c3 = b11.profile;
          for (let [b12] of f2) if ("string" == typeof b12 && "string" == typeof c3 && b12 === c3 || "object" == typeof b12 && "object" == typeof c3 && JSON.stringify(b12) === JSON.stringify(c3) || b12 === c3) {
            a11 = b12;
            break;
          }
          let d3 = a11 || c3;
          f2.has(d3) || f2.set(d3, []), f2.get(d3).push(b11.tag);
        }
        for (let [a11, h2] of f2) {
          let f3;
          if (a11) {
            let b11;
            if ("object" == typeof a11) b11 = a11;
            else if ("string" == typeof a11) {
              var g2;
              if (!(b11 = null == c2 || null == (g2 = c2.cacheLifeProfiles) ? void 0 : g2[a11])) throw Object.defineProperty(Error(`Invalid profile provided "${a11}" must be configured under cacheLife in next.config or be "max"`), "__NEXT_ERROR_CODE", { value: "E873", enumerable: false, configurable: true });
            }
            b11 && (f3 = { expire: b11.expire });
          }
          for (let b11 of d2 || []) a11 ? e2.push(null == b11.updateTags ? void 0 : b11.updateTags.call(b11, h2, f3)) : e2.push(null == b11.updateTags ? void 0 : b11.updateTags.call(b11, h2));
          b10 && e2.push(b10.revalidateTag(h2, f3));
        }
        await Promise.all(e2);
      }
      async function bj(a10, b10) {
        let c2 = (null == b10 ? void 0 : b10.pendingRevalidatedTags) ?? a10.pendingRevalidatedTags ?? [], d2 = (null == b10 ? void 0 : b10.pendingRevalidates) ?? a10.pendingRevalidates ?? {}, e2 = (null == b10 ? void 0 : b10.pendingRevalidateWrites) ?? a10.pendingRevalidateWrites ?? [];
        return Promise.all([bi(c2, a10.incrementalCache, a10), ...Object.values(d2), ...e2]);
      }
      let bk = Object.defineProperty(Error("Invariant: AsyncLocalStorage accessed in runtime where it is not available"), "__NEXT_ERROR_CODE", { value: "E504", enumerable: false, configurable: true });
      class bl {
        disable() {
          throw bk;
        }
        getStore() {
        }
        run() {
          throw bk;
        }
        exit() {
          throw bk;
        }
        enterWith() {
          throw bk;
        }
        static bind(a10) {
          return a10;
        }
      }
      let bm = "u" > typeof globalThis && globalThis.AsyncLocalStorage, bn = bm ? new bm() : new bl();
      class bo {
        constructor({ waitUntil: a10, onClose: b10, onTaskError: c2 }) {
          this.workUnitStores = /* @__PURE__ */ new Set(), this.waitUntil = a10, this.onClose = b10, this.onTaskError = c2, this.callbackQueue = new (ba())(), this.callbackQueue.pause();
        }
        after(a10) {
          if (aR(a10)) this.waitUntil || bp(), this.waitUntil(a10.catch((a11) => this.reportTaskError("promise", a11)));
          else if ("function" == typeof a10) this.addCallback(a10);
          else throw Object.defineProperty(Error("`after()`: Argument must be a promise or a function"), "__NEXT_ERROR_CODE", { value: "E50", enumerable: false, configurable: true });
        }
        addCallback(a10) {
          var b10;
          this.waitUntil || bp();
          let c2 = a8.getStore();
          c2 && this.workUnitStores.add(c2);
          let d2 = bn.getStore(), e2 = d2 ? d2.rootTaskSpawnPhase : null == c2 ? void 0 : c2.phase;
          this.runCallbacksOnClosePromise || (this.runCallbacksOnClosePromise = this.runCallbacksOnClose(), this.waitUntil(this.runCallbacksOnClosePromise));
          let f2 = (b10 = async () => {
            try {
              await bn.run({ rootTaskSpawnPhase: e2 }, () => a10());
            } catch (a11) {
              this.reportTaskError("function", a11);
            }
          }, bm ? bm.bind(b10) : bl.bind(b10));
          this.callbackQueue.add(f2);
        }
        async runCallbacksOnClose() {
          return await new Promise((a10) => this.onClose(a10)), this.runCallbacks();
        }
        async runCallbacks() {
          if (0 === this.callbackQueue.size) return;
          for (let a11 of this.workUnitStores) a11.phase = "after";
          let a10 = ax.getStore();
          if (!a10) throw Object.defineProperty(new bb("Missing workStore in AfterContext.runCallbacks"), "__NEXT_ERROR_CODE", { value: "E547", enumerable: false, configurable: true });
          return bg(a10, () => (this.callbackQueue.start(), this.callbackQueue.onIdle()));
        }
        reportTaskError(a10, b10) {
          if (console.error("promise" === a10 ? "A promise passed to `after()` rejected:" : "An error occurred in a function passed to `after()`:", b10), this.onTaskError) try {
            null == this.onTaskError || this.onTaskError.call(this, b10);
          } catch (a11) {
            console.error(Object.defineProperty(new bb("`onTaskError` threw while handling an error thrown from an `after` task", { cause: a11 }), "__NEXT_ERROR_CODE", { value: "E569", enumerable: false, configurable: true }));
          }
        }
      }
      function bp() {
        throw Object.defineProperty(Error("`after()` will not work correctly, because `waitUntil` is not available in the current environment."), "__NEXT_ERROR_CODE", { value: "E91", enumerable: false, configurable: true });
      }
      function bq(a10) {
        let b10, c2 = { then: (d2, e2) => (b10 || (b10 = Promise.resolve(a10())), b10.then((a11) => {
          c2.value = a11;
        }).catch(() => {
        }), b10.then(d2, e2)) };
        return c2;
      }
      class br {
        onClose(a10) {
          if (this.isClosed) throw Object.defineProperty(Error("Cannot subscribe to a closed CloseController"), "__NEXT_ERROR_CODE", { value: "E365", enumerable: false, configurable: true });
          this.target.addEventListener("close", a10), this.listeners++;
        }
        dispatchClose() {
          if (this.isClosed) throw Object.defineProperty(Error("Cannot close a CloseController multiple times"), "__NEXT_ERROR_CODE", { value: "E229", enumerable: false, configurable: true });
          this.listeners > 0 && this.target.dispatchEvent(new Event("close")), this.isClosed = true;
        }
        constructor() {
          this.target = new EventTarget(), this.listeners = 0, this.isClosed = false;
        }
      }
      function bs() {
        return { previewModeId: process.env.__NEXT_PREVIEW_MODE_ID || "", previewModeSigningKey: process.env.__NEXT_PREVIEW_MODE_SIGNING_KEY || "", previewModeEncryptionKey: process.env.__NEXT_PREVIEW_MODE_ENCRYPTION_KEY || "" };
      }
      let bt = Symbol.for("@next/request-context");
      async function bu(a10, b10, c2) {
        let d2 = /* @__PURE__ */ new Set();
        for (let b11 of ((a11) => {
          let b12 = ["/layout"];
          if (a11.startsWith("/")) {
            let c3 = a11.split("/");
            for (let a12 = 1; a12 < c3.length + 1; a12++) {
              let d3 = c3.slice(0, a12).join("/");
              d3 && (d3.endsWith("/page") || d3.endsWith("/route") || (d3 = `${d3}${!d3.endsWith("/") ? "/" : ""}layout`), b12.push(d3));
            }
          }
          return b12;
        })(a10)) b11 = `${M}${b11}`, d2.add(b11);
        if (b10.pathname && (!c2 || 0 === c2.size)) {
          let a11 = `${M}${b10.pathname}`;
          d2.add(a11);
        }
        d2.has(`${M}/`) && d2.add(`${M}/index`), d2.has(`${M}/index`) && d2.add(`${M}/`);
        let e2 = Array.from(d2);
        return { tags: e2, expirationsByCacheKind: function(a11) {
          let b11 = /* @__PURE__ */ new Map(), c3 = bf();
          if (c3) for (let [d3, e3] of c3) "getExpiration" in e3 && b11.set(d3, bq(async () => e3.getExpiration(a11)));
          return b11;
        }(e2) };
      }
      class bv extends ah {
        constructor(a10) {
          super(a10.input, a10.init), this.sourcePage = a10.page;
        }
        get request() {
          throw Object.defineProperty(new J({ page: this.sourcePage }), "__NEXT_ERROR_CODE", { value: "E394", enumerable: false, configurable: true });
        }
        respondWith() {
          throw Object.defineProperty(new J({ page: this.sourcePage }), "__NEXT_ERROR_CODE", { value: "E394", enumerable: false, configurable: true });
        }
        waitUntil() {
          throw Object.defineProperty(new J({ page: this.sourcePage }), "__NEXT_ERROR_CODE", { value: "E394", enumerable: false, configurable: true });
        }
      }
      let bw = { keys: (a10) => Array.from(a10.keys()), get: (a10, b10) => a10.get(b10) ?? void 0 }, bx = (a10, b10) => a4().withPropagatedContext(a10.headers, b10, bw), by = false;
      async function bz(a10) {
        var b10, d2, e2, f2;
        let g2, h2, i2, j2, k2;
        !function() {
          if (!by && (by = true, "true" === process.env.NEXT_PRIVATE_TEST_PROXY)) {
            let { interceptTestApis: a11, wrapRequestHandler: b11 } = c(987);
            a11(), bx = b11(bx);
          }
        }(), await H();
        let l2 = void 0 !== globalThis.__BUILD_MANIFEST;
        a10.request.url = a10.request.url.replace(/\.rsc($|\?)/, "$1");
        let m2 = a10.bypassNextUrl ? new URL(a10.request.url) : new ae(a10.request.url, { headers: a10.request.headers, nextConfig: a10.request.nextConfig });
        for (let a11 of [...m2.searchParams.keys()]) {
          let b11 = m2.searchParams.getAll(a11), c2 = function(a12) {
            for (let b12 of ["nxtP", "nxtI"]) if (a12 !== b12 && a12.startsWith(b12)) return a12.substring(b12.length);
            return null;
          }(a11);
          if (c2) {
            for (let a12 of (m2.searchParams.delete(c2), b11)) m2.searchParams.append(c2, a12);
            m2.searchParams.delete(a11);
          }
        }
        let n2 = process.env.__NEXT_BUILD_ID || "";
        "buildId" in m2 && (n2 = m2.buildId || "", m2.buildId = "");
        let o2 = function(a11) {
          let b11 = new Headers();
          for (let [c2, d3] of Object.entries(a11)) for (let a12 of Array.isArray(d3) ? d3 : [d3]) void 0 !== a12 && ("number" == typeof a12 && (a12 = a12.toString()), b11.append(c2, a12));
          return b11;
        }(a10.request.headers), p2 = o2.has("x-nextjs-data"), q2 = "1" === o2.get("rsc");
        p2 && "/index" === m2.pathname && (m2.pathname = "/");
        let r2 = /* @__PURE__ */ new Map();
        if (!l2) for (let a11 of ap) {
          let b11 = o2.get(a11);
          null !== b11 && (r2.set(a11, b11), o2.delete(a11));
        }
        let s2 = m2.searchParams.get(aq), t2 = new bv({ page: a10.page, input: ((j2 = (i2 = "string" == typeof m2) ? new URL(m2) : m2).searchParams.delete(aq), i2 ? j2.toString() : j2).toString(), init: { body: a10.request.body, headers: o2, method: a10.request.method, nextConfig: a10.request.nextConfig, signal: a10.request.signal } });
        p2 && Object.defineProperty(t2, "__isData", { enumerable: false, value: true }), !globalThis.__incrementalCacheShared && a10.IncrementalCache && (globalThis.__incrementalCache = new a10.IncrementalCache({ CurCacheHandler: a10.incrementalCacheHandler, minimalMode: true, fetchCacheKeyPrefix: "", dev: false, requestHeaders: a10.request.headers, getPrerenderManifest: () => ({ version: -1, routes: {}, dynamicRoutes: {}, notFoundRoutes: [], preview: bs() }) }));
        let u2 = a10.request.waitUntil ?? (null == (b10 = null == (k2 = globalThis[bt]) ? void 0 : k2.get()) ? void 0 : b10.waitUntil), v2 = new V({ request: t2, page: a10.page, context: u2 ? { waitUntil: u2 } : void 0 });
        if ((g2 = await bx(t2, () => {
          if ("/middleware" === a10.page || "/src/middleware" === a10.page || "/proxy" === a10.page || "/src/proxy" === a10.page) {
            let b11 = v2.waitUntil.bind(v2), c2 = new br();
            return a4().trace(aO.execute, { spanName: `middleware ${t2.method}`, attributes: { "http.target": t2.nextUrl.pathname, "http.method": t2.method } }, async () => {
              try {
                var d3, e3, f3, g3, i3, j3;
                let k3 = bs(), l3 = await bu("/", t2.nextUrl, null), m3 = (i3 = t2.nextUrl, j3 = (a11) => {
                  h2 = a11;
                }, function(a11, b12, c3, d4, e4, f4, g4, h3, i4, j4, k4, l4) {
                  function m4(a12) {
                    c3 && c3.setHeader("Set-Cookie", a12);
                  }
                  let n3 = {};
                  return { type: "request", phase: a11, implicitTags: f4, url: { pathname: d4.pathname, search: d4.search ?? "" }, rootParams: e4, get headers() {
                    return n3.headers || (n3.headers = function(a12) {
                      let b13 = as.from(a12);
                      for (let a13 of ap) b13.delete(a13);
                      return as.seal(b13);
                    }(b12.headers)), n3.headers;
                  }, get cookies() {
                    if (!n3.cookies) {
                      let a12 = new af.RequestCookies(as.from(b12.headers));
                      a7(b12, a12), n3.cookies = az.seal(a12);
                    }
                    return n3.cookies;
                  }, set cookies(value) {
                    n3.cookies = value;
                  }, get mutableCookies() {
                    if (!n3.mutableCookies) {
                      var o4, p3;
                      let a12, d5 = (o4 = b12.headers, p3 = g4 || (c3 ? m4 : void 0), a12 = new af.RequestCookies(as.from(o4)), aB.wrap(a12, p3));
                      a7(b12, d5), n3.mutableCookies = d5;
                    }
                    return n3.mutableCookies;
                  }, get userspaceMutableCookies() {
                    if (!n3.userspaceMutableCookies) {
                      var q3;
                      let a12;
                      q3 = this, n3.userspaceMutableCookies = a12 = new Proxy(q3.mutableCookies, { get(b13, c4, d5) {
                        switch (c4) {
                          case "delete":
                            return function(...c5) {
                              return aC(q3, "cookies().delete"), b13.delete(...c5), a12;
                            };
                          case "set":
                            return function(...c5) {
                              return aC(q3, "cookies().set"), b13.set(...c5), a12;
                            };
                          default:
                            return ai.get(b13, c4, d5);
                        }
                      } });
                    }
                    return n3.userspaceMutableCookies;
                  }, get draftMode() {
                    return n3.draftMode || (n3.draftMode = new a6(i4, b12, this.cookies, this.mutableCookies)), n3.draftMode;
                  }, renderResumeDataCache: null, isHmrRefresh: j4, serverComponentsHmrCache: k4 || globalThis.__serverComponentsHmrCache, devFallbackParams: null };
                }("action", t2, void 0, i3, {}, l3, j3, null, k3, false, void 0, null)), o3 = function({ page: a11, renderOpts: b12, isPrefetchRequest: c3, buildId: d4, previouslyRevalidatedTags: e4, nonce: f4 }) {
                  var g4;
                  let h3 = !b12.shouldWaitOnAllReady && !b12.supportsDynamicResponse && !b12.isDraftMode && !b12.isPossibleServerAction, i4 = b12.dev ?? false, j4 = i4 || h3 && (!!process.env.NEXT_DEBUG_BUILD || "1" === process.env.NEXT_SSG_FETCH_METRICS), k4 = { isStaticGeneration: h3, page: a11, route: (g4 = a11.split("/").reduce((a12, b13, c4, d5) => b13 ? "(" === b13[0] && b13.endsWith(")") || "@" === b13[0] || ("page" === b13 || "route" === b13) && c4 === d5.length - 1 ? a12 : `${a12}/${b13}` : a12, "")).startsWith("/") ? g4 : `/${g4}`, incrementalCache: b12.incrementalCache || globalThis.__incrementalCache, cacheLifeProfiles: b12.cacheLifeProfiles, isBuildTimePrerendering: b12.nextExport, hasReadableErrorStacks: b12.hasReadableErrorStacks, fetchCache: b12.fetchCache, isOnDemandRevalidate: b12.isOnDemandRevalidate, isDraftMode: b12.isDraftMode, isPrefetchRequest: c3, buildId: d4, reactLoadableManifest: (null == b12 ? void 0 : b12.reactLoadableManifest) || {}, assetPrefix: (null == b12 ? void 0 : b12.assetPrefix) || "", nonce: f4, afterContext: function(a12) {
                    let { waitUntil: b13, onClose: c4, onAfterTaskError: d5 } = a12;
                    return new bo({ waitUntil: b13, onClose: c4, onTaskError: d5 });
                  }(b12), cacheComponentsEnabled: b12.cacheComponents, dev: i4, previouslyRevalidatedTags: e4, refreshTagsByCacheKind: function() {
                    let a12 = /* @__PURE__ */ new Map(), b13 = bf();
                    if (b13) for (let [c4, d5] of b13) "refreshTags" in d5 && a12.set(c4, bq(async () => d5.refreshTags()));
                    return a12;
                  }(), runInCleanSnapshot: bm ? bm.snapshot() : function(a12, ...b13) {
                    return a12(...b13);
                  }, shouldTrackFetchMetrics: j4, reactServerErrorsByDigest: /* @__PURE__ */ new Map() };
                  return b12.store = k4, k4;
                }({ page: "/", renderOpts: { cacheLifeProfiles: null == (e3 = a10.request.nextConfig) || null == (d3 = e3.experimental) ? void 0 : d3.cacheLife, cacheComponents: false, experimental: { isRoutePPREnabled: false, authInterrupts: !!(null == (g3 = a10.request.nextConfig) || null == (f3 = g3.experimental) ? void 0 : f3.authInterrupts) }, supportsDynamicResponse: true, waitUntil: b11, onClose: c2.onClose.bind(c2), onAfterTaskError: void 0 }, isPrefetchRequest: "1" === t2.headers.get(ao), buildId: n2 ?? "", previouslyRevalidatedTags: [] });
                return await ax.run(o3, () => a8.run(m3, a10.handler, t2, v2));
              } finally {
                setTimeout(() => {
                  c2.dispatchClose();
                }, 0);
              }
            });
          }
          return a10.handler(t2, v2);
        })) && !(g2 instanceof Response)) throw Object.defineProperty(TypeError("Expected an instance of Response to be returned"), "__NEXT_ERROR_CODE", { value: "E567", enumerable: false, configurable: true });
        g2 && h2 && g2.headers.set("set-cookie", h2);
        let w2 = null == g2 ? void 0 : g2.headers.get("x-middleware-rewrite");
        if (g2 && w2 && (q2 || !l2)) {
          let b11 = new ae(w2, { forceLocale: true, headers: a10.request.headers, nextConfig: a10.request.nextConfig });
          l2 || b11.host !== t2.nextUrl.host || (b11.buildId = n2 || b11.buildId, g2.headers.set("x-middleware-rewrite", String(b11)));
          let { url: c2, isRelative: h3 } = an(b11.toString(), m2.toString());
          !l2 && p2 && g2.headers.set("x-nextjs-rewrite", c2);
          let i3 = !h3 && (null == (f2 = a10.request.nextConfig) || null == (e2 = f2.experimental) || null == (d2 = e2.clientParamParsingOrigins) ? void 0 : d2.some((a11) => new RegExp(a11).test(b11.origin)));
          q2 && (h3 || i3) && (m2.pathname !== b11.pathname && g2.headers.set("x-nextjs-rewritten-path", b11.pathname), m2.search !== b11.search && g2.headers.set("x-nextjs-rewritten-query", b11.search.slice(1)));
        }
        if (g2 && w2 && q2 && s2) {
          let a11 = new URL(w2);
          a11.searchParams.has(aq) || (a11.searchParams.set(aq, s2), g2.headers.set("x-middleware-rewrite", a11.toString()));
        }
        let x2 = null == g2 ? void 0 : g2.headers.get("Location");
        if (g2 && x2 && !l2) {
          let b11 = new ae(x2, { forceLocale: false, headers: a10.request.headers, nextConfig: a10.request.nextConfig });
          g2 = new Response(g2.body, g2), b11.host === m2.host && (b11.buildId = n2 || b11.buildId, g2.headers.set("Location", an(b11, m2).url)), p2 && (g2.headers.delete("Location"), g2.headers.set("x-nextjs-redirect", an(b11.toString(), m2.toString()).url));
        }
        let y2 = g2 || am.next(), z2 = y2.headers.get("x-middleware-override-headers"), A2 = [];
        if (z2) {
          for (let [a11, b11] of r2) y2.headers.set(`x-middleware-request-${a11}`, b11), A2.push(a11);
          A2.length > 0 && y2.headers.set("x-middleware-override-headers", z2 + "," + A2.join(","));
        }
        return { response: y2, waitUntil: ("internal" === v2[T].kind ? Promise.all(v2[T].promises).then(() => {
        }) : void 0) ?? Promise.resolve(), fetchMetrics: t2.fetchMetrics };
      }
      c(990), "u" < typeof URLPattern || URLPattern;
      var bA = c(345);
      if (/* @__PURE__ */ new WeakMap(), bA.unstable_postpone, false === ("Route %%% needs to bail out of prerendering at this point because it used ^^^. React throws this special object to indicate where. It should not be caught by your own try/catch. Learn more: https://nextjs.org/docs/messages/ppr-caught-error".includes("needs to bail out of prerendering at this point because it used") && "Route %%% needs to bail out of prerendering at this point because it used ^^^. React throws this special object to indicate where. It should not be caught by your own try/catch. Learn more: https://nextjs.org/docs/messages/ppr-caught-error".includes("Learn more: https://nextjs.org/docs/messages/ppr-caught-error"))) throw Object.defineProperty(Error("Invariant: isDynamicPostpone misidentified a postpone reason. This is a bug in Next.js"), "__NEXT_ERROR_CODE", { value: "E296", enumerable: false, configurable: true });
      function bB(a10, b10, c2) {
        return "string" == typeof a10 ? a10 : a10[b10] || c2;
      }
      function bC(a10) {
        let b10 = function() {
          try {
            return "true" === process.env._next_intl_trailing_slash;
          } catch {
            return false;
          }
        }(), [c2, ...d2] = a10.split("#"), e2 = d2.join("#"), f2 = c2;
        if ("/" !== f2) {
          let a11 = f2.endsWith("/");
          b10 && !a11 ? f2 += "/" : !b10 && a11 && (f2 = f2.slice(0, -1));
        }
        return e2 && (f2 += "#" + e2), f2;
      }
      function bD(a10, b10) {
        let c2 = bC(a10), d2 = bC(b10);
        return bF(c2).test(d2);
      }
      function bE(a10, b10) {
        return "never" !== b10.mode && b10.prefixes?.[a10] || "/" + a10;
      }
      function bF(a10) {
        let b10 = a10.replace(/\/\[\[(\.\.\.[^\]]+)\]\]/g, "(?:/(.*))?").replace(/\[\[(\.\.\.[^\]]+)\]\]/g, "(?:/(.*))?").replace(/\[(\.\.\.[^\]]+)\]/g, "(.+)").replace(/\[([^\]]+)\]/g, "([^/]+)");
        return RegExp(`^${b10}$`);
      }
      function bG(a10) {
        return a10.includes("[[...");
      }
      function bH(a10) {
        return a10.includes("[...");
      }
      function bI(a10) {
        return a10.includes("[");
      }
      function bJ(a10, b10) {
        let c2 = a10.split("/"), d2 = b10.split("/"), e2 = Math.max(c2.length, d2.length);
        for (let a11 = 0; a11 < e2; a11++) {
          let b11 = c2[a11], e3 = d2[a11];
          if (!b11 && e3) return -1;
          if (b11 && !e3) return 1;
          if (b11 || e3) {
            if (!bI(b11) && bI(e3)) return -1;
            if (bI(b11) && !bI(e3)) return 1;
            if (!bH(b11) && bH(e3)) return -1;
            if (bH(b11) && !bH(e3)) return 1;
            if (!bG(b11) && bG(e3)) return -1;
            if (bG(b11) && !bG(e3)) return 1;
          }
        }
        return 0;
      }
      function bK(a10, b10, c2, d2) {
        let e2 = "";
        return e2 += function(a11, b11) {
          if (!b11) return a11;
          let c3 = a11 = a11.replace(/\[\[/g, "[").replace(/\]\]/g, "]");
          return Object.entries(b11).forEach(([a12, b12]) => {
            c3 = c3.replace(`[${a12}]`, b12);
          }), c3;
        }(c2, function(a11, b11) {
          let c3 = bC(b11), d3 = bC(a11), e3 = bF(d3).exec(c3);
          if (!e3) return;
          let f2 = {}, g2 = d3.match(/\[([^\]]+)\]/g) ?? [];
          for (let a12 = 1; a12 < e3.length; a12++) {
            let b12 = g2[a12 - 1];
            if (!b12) continue;
            let c4 = b12.replace(/[[\]]/g, ""), d4 = e3[a12] ?? "";
            f2[c4] = d4;
          }
          return f2;
        }(b10, a10)), e2 = bC(e2);
      }
      function bL(a10, b10, c2) {
        a10.endsWith("/") || (a10 += "/");
        let d2 = bM(b10, c2), e2 = RegExp(`^(${d2.map(([, a11]) => a11.replaceAll("/", "\\/")).join("|")})/(.*)`, "i"), f2 = a10.match(e2), g2 = f2 ? "/" + f2[2] : a10;
        return "/" !== g2 && (g2 = bC(g2)), g2;
      }
      function bM(a10, b10, c2 = true) {
        let d2 = a10.map((a11) => [a11, bE(a11, b10)]);
        return c2 && d2.sort((a11, b11) => b11[1].length - a11[1].length), d2;
      }
      function bN(a10, b10, c2, d2) {
        let e2 = bM(b10, c2);
        for (let [b11, c3] of (d2 && e2.sort(([a11], [b12]) => {
          if (a11 === d2.defaultLocale) return -1;
          if (b12 === d2.defaultLocale) return 1;
          let c4 = d2.locales.includes(a11), e3 = d2.locales.includes(b12);
          return c4 && !e3 ? -1 : !c4 && e3 ? 1 : 0;
        }), e2)) {
          let d3, e3;
          if (a10 === c3 || a10.startsWith(c3 + "/")) d3 = e3 = true;
          else {
            let b12 = a10.toLowerCase(), f2 = c3.toLowerCase();
            (b12 === f2 || b12.startsWith(f2 + "/")) && (d3 = false, e3 = true);
          }
          if (e3) return { locale: b11, prefix: c3, matchedPrefix: a10.slice(0, c3.length), exact: d3 };
        }
      }
      function bO(a10, b10, c2) {
        var d2;
        let e2, f2 = a10;
        return b10 && (d2 = f2, e2 = b10, /^\/(\?.*)?$/.test(d2) && (d2 = d2.slice(1)), f2 = e2 += d2), c2 && (f2 += c2), f2;
      }
      function bP(a10) {
        return a10.get("x-forwarded-host") ?? a10.get("host") ?? void 0;
      }
      function bQ(a10, b10) {
        return b10.defaultLocale === a10 || b10.locales.includes(a10);
      }
      function bR(a10, b10, c2) {
        let d2;
        return a10 && bQ(b10, a10) && (d2 = a10), d2 || (d2 = c2.find((a11) => a11.defaultLocale === b10)), d2 || (d2 = c2.find((a11) => a11.locales.includes(b10))), d2;
      }
      RegExp(`\\n\\s+at Suspense \\(<anonymous>\\)(?:(?!\\n\\s+at (?:body|div|main|section|article|aside|header|footer|nav|form|p|span|h1|h2|h3|h4|h5|h6) \\(<anonymous>\\))[\\s\\S])*?\\n\\s+at __next_root_layout_boundary__ \\([^\\n]*\\)`), RegExp(`\\n\\s+at __next_metadata_boundary__[\\n\\s]`), RegExp(`\\n\\s+at __next_viewport_boundary__[\\n\\s]`), RegExp(`\\n\\s+at __next_outlet_boundary__[\\n\\s]`);
      function bS(a10, b10, c2, d2) {
        let e2 = null == d2 || "number" == typeof d2 || "boolean" == typeof d2 ? d2 : c2(d2), f2 = b10.get(e2);
        return void 0 === f2 && (f2 = a10.call(this, d2), b10.set(e2, f2)), f2;
      }
      function bT(a10, b10, c2) {
        let d2 = Array.prototype.slice.call(arguments, 3), e2 = c2(d2), f2 = b10.get(e2);
        return void 0 === f2 && (f2 = a10.apply(this, d2), b10.set(e2, f2)), f2;
      }
      class bU {
        cache;
        constructor() {
          this.cache = /* @__PURE__ */ Object.create(null);
        }
        get(a10) {
          return this.cache[a10];
        }
        set(a10, b10) {
          this.cache[a10] = b10;
        }
      }
      let bV = { "written-new": [{ paradigmLocales: { _locales: "en en_GB es es_419 pt_BR pt_PT" } }, { $enUS: { _value: "AS+CA+GU+MH+MP+PH+PR+UM+US+VI" } }, { $cnsar: { _value: "HK+MO" } }, { $americas: { _value: "019" } }, { $maghreb: { _value: "MA+DZ+TN+LY+MR+EH" } }, { no: { _desired: "nb", _distance: "1" } }, { bs: { _desired: "hr", _distance: "4" } }, { bs: { _desired: "sh", _distance: "4" } }, { hr: { _desired: "sh", _distance: "4" } }, { sr: { _desired: "sh", _distance: "4" } }, { aa: { _desired: "ssy", _distance: "4" } }, { de: { _desired: "gsw", _distance: "4", _oneway: "true" } }, { de: { _desired: "lb", _distance: "4", _oneway: "true" } }, { no: { _desired: "da", _distance: "8" } }, { nb: { _desired: "da", _distance: "8" } }, { ru: { _desired: "ab", _distance: "30", _oneway: "true" } }, { en: { _desired: "ach", _distance: "30", _oneway: "true" } }, { nl: { _desired: "af", _distance: "20", _oneway: "true" } }, { en: { _desired: "ak", _distance: "30", _oneway: "true" } }, { en: { _desired: "am", _distance: "30", _oneway: "true" } }, { es: { _desired: "ay", _distance: "20", _oneway: "true" } }, { ru: { _desired: "az", _distance: "30", _oneway: "true" } }, { ur: { _desired: "bal", _distance: "20", _oneway: "true" } }, { ru: { _desired: "be", _distance: "20", _oneway: "true" } }, { en: { _desired: "bem", _distance: "30", _oneway: "true" } }, { hi: { _desired: "bh", _distance: "30", _oneway: "true" } }, { en: { _desired: "bn", _distance: "30", _oneway: "true" } }, { zh: { _desired: "bo", _distance: "20", _oneway: "true" } }, { fr: { _desired: "br", _distance: "20", _oneway: "true" } }, { es: { _desired: "ca", _distance: "20", _oneway: "true" } }, { fil: { _desired: "ceb", _distance: "30", _oneway: "true" } }, { en: { _desired: "chr", _distance: "20", _oneway: "true" } }, { ar: { _desired: "ckb", _distance: "30", _oneway: "true" } }, { fr: { _desired: "co", _distance: "20", _oneway: "true" } }, { fr: { _desired: "crs", _distance: "20", _oneway: "true" } }, { sk: { _desired: "cs", _distance: "20" } }, { en: { _desired: "cy", _distance: "20", _oneway: "true" } }, { en: { _desired: "ee", _distance: "30", _oneway: "true" } }, { en: { _desired: "eo", _distance: "30", _oneway: "true" } }, { es: { _desired: "eu", _distance: "20", _oneway: "true" } }, { da: { _desired: "fo", _distance: "20", _oneway: "true" } }, { nl: { _desired: "fy", _distance: "20", _oneway: "true" } }, { en: { _desired: "ga", _distance: "20", _oneway: "true" } }, { en: { _desired: "gaa", _distance: "30", _oneway: "true" } }, { en: { _desired: "gd", _distance: "20", _oneway: "true" } }, { es: { _desired: "gl", _distance: "20", _oneway: "true" } }, { es: { _desired: "gn", _distance: "20", _oneway: "true" } }, { hi: { _desired: "gu", _distance: "30", _oneway: "true" } }, { en: { _desired: "ha", _distance: "30", _oneway: "true" } }, { en: { _desired: "haw", _distance: "20", _oneway: "true" } }, { fr: { _desired: "ht", _distance: "20", _oneway: "true" } }, { ru: { _desired: "hy", _distance: "30", _oneway: "true" } }, { en: { _desired: "ia", _distance: "30", _oneway: "true" } }, { en: { _desired: "ig", _distance: "30", _oneway: "true" } }, { en: { _desired: "is", _distance: "20", _oneway: "true" } }, { id: { _desired: "jv", _distance: "20", _oneway: "true" } }, { en: { _desired: "ka", _distance: "30", _oneway: "true" } }, { fr: { _desired: "kg", _distance: "30", _oneway: "true" } }, { ru: { _desired: "kk", _distance: "30", _oneway: "true" } }, { en: { _desired: "km", _distance: "30", _oneway: "true" } }, { en: { _desired: "kn", _distance: "30", _oneway: "true" } }, { en: { _desired: "kri", _distance: "30", _oneway: "true" } }, { tr: { _desired: "ku", _distance: "30", _oneway: "true" } }, { ru: { _desired: "ky", _distance: "30", _oneway: "true" } }, { it: { _desired: "la", _distance: "20", _oneway: "true" } }, { en: { _desired: "lg", _distance: "30", _oneway: "true" } }, { fr: { _desired: "ln", _distance: "30", _oneway: "true" } }, { en: { _desired: "lo", _distance: "30", _oneway: "true" } }, { en: { _desired: "loz", _distance: "30", _oneway: "true" } }, { fr: { _desired: "lua", _distance: "30", _oneway: "true" } }, { hi: { _desired: "mai", _distance: "20", _oneway: "true" } }, { en: { _desired: "mfe", _distance: "30", _oneway: "true" } }, { fr: { _desired: "mg", _distance: "30", _oneway: "true" } }, { en: { _desired: "mi", _distance: "20", _oneway: "true" } }, { en: { _desired: "ml", _distance: "30", _oneway: "true" } }, { ru: { _desired: "mn", _distance: "30", _oneway: "true" } }, { hi: { _desired: "mr", _distance: "30", _oneway: "true" } }, { id: { _desired: "ms", _distance: "30", _oneway: "true" } }, { en: { _desired: "mt", _distance: "30", _oneway: "true" } }, { en: { _desired: "my", _distance: "30", _oneway: "true" } }, { en: { _desired: "ne", _distance: "30", _oneway: "true" } }, { nb: { _desired: "nn", _distance: "20" } }, { no: { _desired: "nn", _distance: "20" } }, { en: { _desired: "nso", _distance: "30", _oneway: "true" } }, { en: { _desired: "ny", _distance: "30", _oneway: "true" } }, { en: { _desired: "nyn", _distance: "30", _oneway: "true" } }, { fr: { _desired: "oc", _distance: "20", _oneway: "true" } }, { en: { _desired: "om", _distance: "30", _oneway: "true" } }, { en: { _desired: "or", _distance: "30", _oneway: "true" } }, { en: { _desired: "pa", _distance: "30", _oneway: "true" } }, { en: { _desired: "pcm", _distance: "20", _oneway: "true" } }, { en: { _desired: "ps", _distance: "30", _oneway: "true" } }, { es: { _desired: "qu", _distance: "30", _oneway: "true" } }, { de: { _desired: "rm", _distance: "20", _oneway: "true" } }, { en: { _desired: "rn", _distance: "30", _oneway: "true" } }, { fr: { _desired: "rw", _distance: "30", _oneway: "true" } }, { hi: { _desired: "sa", _distance: "30", _oneway: "true" } }, { en: { _desired: "sd", _distance: "30", _oneway: "true" } }, { en: { _desired: "si", _distance: "30", _oneway: "true" } }, { en: { _desired: "sn", _distance: "30", _oneway: "true" } }, { en: { _desired: "so", _distance: "30", _oneway: "true" } }, { en: { _desired: "sq", _distance: "30", _oneway: "true" } }, { en: { _desired: "st", _distance: "30", _oneway: "true" } }, { id: { _desired: "su", _distance: "20", _oneway: "true" } }, { en: { _desired: "sw", _distance: "30", _oneway: "true" } }, { en: { _desired: "ta", _distance: "30", _oneway: "true" } }, { en: { _desired: "te", _distance: "30", _oneway: "true" } }, { ru: { _desired: "tg", _distance: "30", _oneway: "true" } }, { en: { _desired: "ti", _distance: "30", _oneway: "true" } }, { ru: { _desired: "tk", _distance: "30", _oneway: "true" } }, { en: { _desired: "tlh", _distance: "30", _oneway: "true" } }, { en: { _desired: "tn", _distance: "30", _oneway: "true" } }, { en: { _desired: "to", _distance: "30", _oneway: "true" } }, { ru: { _desired: "tt", _distance: "30", _oneway: "true" } }, { en: { _desired: "tum", _distance: "30", _oneway: "true" } }, { zh: { _desired: "ug", _distance: "20", _oneway: "true" } }, { ru: { _desired: "uk", _distance: "20", _oneway: "true" } }, { en: { _desired: "ur", _distance: "30", _oneway: "true" } }, { ru: { _desired: "uz", _distance: "30", _oneway: "true" } }, { fr: { _desired: "wo", _distance: "30", _oneway: "true" } }, { en: { _desired: "xh", _distance: "30", _oneway: "true" } }, { en: { _desired: "yi", _distance: "30", _oneway: "true" } }, { en: { _desired: "yo", _distance: "30", _oneway: "true" } }, { zh: { _desired: "za", _distance: "20", _oneway: "true" } }, { en: { _desired: "zu", _distance: "30", _oneway: "true" } }, { ar: { _desired: "aao", _distance: "10", _oneway: "true" } }, { ar: { _desired: "abh", _distance: "10", _oneway: "true" } }, { ar: { _desired: "abv", _distance: "10", _oneway: "true" } }, { ar: { _desired: "acm", _distance: "10", _oneway: "true" } }, { ar: { _desired: "acq", _distance: "10", _oneway: "true" } }, { ar: { _desired: "acw", _distance: "10", _oneway: "true" } }, { ar: { _desired: "acx", _distance: "10", _oneway: "true" } }, { ar: { _desired: "acy", _distance: "10", _oneway: "true" } }, { ar: { _desired: "adf", _distance: "10", _oneway: "true" } }, { ar: { _desired: "aeb", _distance: "10", _oneway: "true" } }, { ar: { _desired: "aec", _distance: "10", _oneway: "true" } }, { ar: { _desired: "afb", _distance: "10", _oneway: "true" } }, { ar: { _desired: "ajp", _distance: "10", _oneway: "true" } }, { ar: { _desired: "apc", _distance: "10", _oneway: "true" } }, { ar: { _desired: "apd", _distance: "10", _oneway: "true" } }, { ar: { _desired: "arq", _distance: "10", _oneway: "true" } }, { ar: { _desired: "ars", _distance: "10", _oneway: "true" } }, { ar: { _desired: "ary", _distance: "10", _oneway: "true" } }, { ar: { _desired: "arz", _distance: "10", _oneway: "true" } }, { ar: { _desired: "auz", _distance: "10", _oneway: "true" } }, { ar: { _desired: "avl", _distance: "10", _oneway: "true" } }, { ar: { _desired: "ayh", _distance: "10", _oneway: "true" } }, { ar: { _desired: "ayl", _distance: "10", _oneway: "true" } }, { ar: { _desired: "ayn", _distance: "10", _oneway: "true" } }, { ar: { _desired: "ayp", _distance: "10", _oneway: "true" } }, { ar: { _desired: "bbz", _distance: "10", _oneway: "true" } }, { ar: { _desired: "pga", _distance: "10", _oneway: "true" } }, { ar: { _desired: "shu", _distance: "10", _oneway: "true" } }, { ar: { _desired: "ssh", _distance: "10", _oneway: "true" } }, { az: { _desired: "azb", _distance: "10", _oneway: "true" } }, { et: { _desired: "vro", _distance: "10", _oneway: "true" } }, { ff: { _desired: "ffm", _distance: "10", _oneway: "true" } }, { ff: { _desired: "fub", _distance: "10", _oneway: "true" } }, { ff: { _desired: "fue", _distance: "10", _oneway: "true" } }, { ff: { _desired: "fuf", _distance: "10", _oneway: "true" } }, { ff: { _desired: "fuh", _distance: "10", _oneway: "true" } }, { ff: { _desired: "fui", _distance: "10", _oneway: "true" } }, { ff: { _desired: "fuq", _distance: "10", _oneway: "true" } }, { ff: { _desired: "fuv", _distance: "10", _oneway: "true" } }, { gn: { _desired: "gnw", _distance: "10", _oneway: "true" } }, { gn: { _desired: "gui", _distance: "10", _oneway: "true" } }, { gn: { _desired: "gun", _distance: "10", _oneway: "true" } }, { gn: { _desired: "nhd", _distance: "10", _oneway: "true" } }, { iu: { _desired: "ikt", _distance: "10", _oneway: "true" } }, { kln: { _desired: "enb", _distance: "10", _oneway: "true" } }, { kln: { _desired: "eyo", _distance: "10", _oneway: "true" } }, { kln: { _desired: "niq", _distance: "10", _oneway: "true" } }, { kln: { _desired: "oki", _distance: "10", _oneway: "true" } }, { kln: { _desired: "pko", _distance: "10", _oneway: "true" } }, { kln: { _desired: "sgc", _distance: "10", _oneway: "true" } }, { kln: { _desired: "tec", _distance: "10", _oneway: "true" } }, { kln: { _desired: "tuy", _distance: "10", _oneway: "true" } }, { kok: { _desired: "gom", _distance: "10", _oneway: "true" } }, { kpe: { _desired: "gkp", _distance: "10", _oneway: "true" } }, { luy: { _desired: "ida", _distance: "10", _oneway: "true" } }, { luy: { _desired: "lkb", _distance: "10", _oneway: "true" } }, { luy: { _desired: "lko", _distance: "10", _oneway: "true" } }, { luy: { _desired: "lks", _distance: "10", _oneway: "true" } }, { luy: { _desired: "lri", _distance: "10", _oneway: "true" } }, { luy: { _desired: "lrm", _distance: "10", _oneway: "true" } }, { luy: { _desired: "lsm", _distance: "10", _oneway: "true" } }, { luy: { _desired: "lto", _distance: "10", _oneway: "true" } }, { luy: { _desired: "lts", _distance: "10", _oneway: "true" } }, { luy: { _desired: "lwg", _distance: "10", _oneway: "true" } }, { luy: { _desired: "nle", _distance: "10", _oneway: "true" } }, { luy: { _desired: "nyd", _distance: "10", _oneway: "true" } }, { luy: { _desired: "rag", _distance: "10", _oneway: "true" } }, { lv: { _desired: "ltg", _distance: "10", _oneway: "true" } }, { mg: { _desired: "bhr", _distance: "10", _oneway: "true" } }, { mg: { _desired: "bjq", _distance: "10", _oneway: "true" } }, { mg: { _desired: "bmm", _distance: "10", _oneway: "true" } }, { mg: { _desired: "bzc", _distance: "10", _oneway: "true" } }, { mg: { _desired: "msh", _distance: "10", _oneway: "true" } }, { mg: { _desired: "skg", _distance: "10", _oneway: "true" } }, { mg: { _desired: "tdx", _distance: "10", _oneway: "true" } }, { mg: { _desired: "tkg", _distance: "10", _oneway: "true" } }, { mg: { _desired: "txy", _distance: "10", _oneway: "true" } }, { mg: { _desired: "xmv", _distance: "10", _oneway: "true" } }, { mg: { _desired: "xmw", _distance: "10", _oneway: "true" } }, { mn: { _desired: "mvf", _distance: "10", _oneway: "true" } }, { ms: { _desired: "bjn", _distance: "10", _oneway: "true" } }, { ms: { _desired: "btj", _distance: "10", _oneway: "true" } }, { ms: { _desired: "bve", _distance: "10", _oneway: "true" } }, { ms: { _desired: "bvu", _distance: "10", _oneway: "true" } }, { ms: { _desired: "coa", _distance: "10", _oneway: "true" } }, { ms: { _desired: "dup", _distance: "10", _oneway: "true" } }, { ms: { _desired: "hji", _distance: "10", _oneway: "true" } }, { ms: { _desired: "id", _distance: "10", _oneway: "true" } }, { ms: { _desired: "jak", _distance: "10", _oneway: "true" } }, { ms: { _desired: "jax", _distance: "10", _oneway: "true" } }, { ms: { _desired: "kvb", _distance: "10", _oneway: "true" } }, { ms: { _desired: "kvr", _distance: "10", _oneway: "true" } }, { ms: { _desired: "kxd", _distance: "10", _oneway: "true" } }, { ms: { _desired: "lce", _distance: "10", _oneway: "true" } }, { ms: { _desired: "lcf", _distance: "10", _oneway: "true" } }, { ms: { _desired: "liw", _distance: "10", _oneway: "true" } }, { ms: { _desired: "max", _distance: "10", _oneway: "true" } }, { ms: { _desired: "meo", _distance: "10", _oneway: "true" } }, { ms: { _desired: "mfa", _distance: "10", _oneway: "true" } }, { ms: { _desired: "mfb", _distance: "10", _oneway: "true" } }, { ms: { _desired: "min", _distance: "10", _oneway: "true" } }, { ms: { _desired: "mqg", _distance: "10", _oneway: "true" } }, { ms: { _desired: "msi", _distance: "10", _oneway: "true" } }, { ms: { _desired: "mui", _distance: "10", _oneway: "true" } }, { ms: { _desired: "orn", _distance: "10", _oneway: "true" } }, { ms: { _desired: "ors", _distance: "10", _oneway: "true" } }, { ms: { _desired: "pel", _distance: "10", _oneway: "true" } }, { ms: { _desired: "pse", _distance: "10", _oneway: "true" } }, { ms: { _desired: "tmw", _distance: "10", _oneway: "true" } }, { ms: { _desired: "urk", _distance: "10", _oneway: "true" } }, { ms: { _desired: "vkk", _distance: "10", _oneway: "true" } }, { ms: { _desired: "vkt", _distance: "10", _oneway: "true" } }, { ms: { _desired: "xmm", _distance: "10", _oneway: "true" } }, { ms: { _desired: "zlm", _distance: "10", _oneway: "true" } }, { ms: { _desired: "zmi", _distance: "10", _oneway: "true" } }, { ne: { _desired: "dty", _distance: "10", _oneway: "true" } }, { om: { _desired: "gax", _distance: "10", _oneway: "true" } }, { om: { _desired: "hae", _distance: "10", _oneway: "true" } }, { om: { _desired: "orc", _distance: "10", _oneway: "true" } }, { or: { _desired: "spv", _distance: "10", _oneway: "true" } }, { ps: { _desired: "pbt", _distance: "10", _oneway: "true" } }, { ps: { _desired: "pst", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qub", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qud", _distance: "10", _oneway: "true" } }, { qu: { _desired: "quf", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qug", _distance: "10", _oneway: "true" } }, { qu: { _desired: "quh", _distance: "10", _oneway: "true" } }, { qu: { _desired: "quk", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qul", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qup", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qur", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qus", _distance: "10", _oneway: "true" } }, { qu: { _desired: "quw", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qux", _distance: "10", _oneway: "true" } }, { qu: { _desired: "quy", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qva", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qvc", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qve", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qvh", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qvi", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qvj", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qvl", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qvm", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qvn", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qvo", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qvp", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qvs", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qvw", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qvz", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qwa", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qwc", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qwh", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qws", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qxa", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qxc", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qxh", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qxl", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qxn", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qxo", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qxp", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qxr", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qxt", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qxu", _distance: "10", _oneway: "true" } }, { qu: { _desired: "qxw", _distance: "10", _oneway: "true" } }, { sc: { _desired: "sdc", _distance: "10", _oneway: "true" } }, { sc: { _desired: "sdn", _distance: "10", _oneway: "true" } }, { sc: { _desired: "sro", _distance: "10", _oneway: "true" } }, { sq: { _desired: "aae", _distance: "10", _oneway: "true" } }, { sq: { _desired: "aat", _distance: "10", _oneway: "true" } }, { sq: { _desired: "aln", _distance: "10", _oneway: "true" } }, { syr: { _desired: "aii", _distance: "10", _oneway: "true" } }, { uz: { _desired: "uzs", _distance: "10", _oneway: "true" } }, { yi: { _desired: "yih", _distance: "10", _oneway: "true" } }, { zh: { _desired: "cdo", _distance: "10", _oneway: "true" } }, { zh: { _desired: "cjy", _distance: "10", _oneway: "true" } }, { zh: { _desired: "cpx", _distance: "10", _oneway: "true" } }, { zh: { _desired: "czh", _distance: "10", _oneway: "true" } }, { zh: { _desired: "czo", _distance: "10", _oneway: "true" } }, { zh: { _desired: "gan", _distance: "10", _oneway: "true" } }, { zh: { _desired: "hak", _distance: "10", _oneway: "true" } }, { zh: { _desired: "hsn", _distance: "10", _oneway: "true" } }, { zh: { _desired: "lzh", _distance: "10", _oneway: "true" } }, { zh: { _desired: "mnp", _distance: "10", _oneway: "true" } }, { zh: { _desired: "nan", _distance: "10", _oneway: "true" } }, { zh: { _desired: "wuu", _distance: "10", _oneway: "true" } }, { zh: { _desired: "yue", _distance: "10", _oneway: "true" } }, { "*": { _desired: "*", _distance: "80" } }, { "en-Latn": { _desired: "am-Ethi", _distance: "10", _oneway: "true" } }, { "ru-Cyrl": { _desired: "az-Latn", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "bn-Beng", _distance: "10", _oneway: "true" } }, { "zh-Hans": { _desired: "bo-Tibt", _distance: "10", _oneway: "true" } }, { "ru-Cyrl": { _desired: "hy-Armn", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "ka-Geor", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "km-Khmr", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "kn-Knda", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "lo-Laoo", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "ml-Mlym", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "my-Mymr", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "ne-Deva", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "or-Orya", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "pa-Guru", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "ps-Arab", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "sd-Arab", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "si-Sinh", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "ta-Taml", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "te-Telu", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "ti-Ethi", _distance: "10", _oneway: "true" } }, { "ru-Cyrl": { _desired: "tk-Latn", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "ur-Arab", _distance: "10", _oneway: "true" } }, { "ru-Cyrl": { _desired: "uz-Latn", _distance: "10", _oneway: "true" } }, { "en-Latn": { _desired: "yi-Hebr", _distance: "10", _oneway: "true" } }, { "sr-Cyrl": { _desired: "sr-Latn", _distance: "5" } }, { "zh-Hans": { _desired: "za-Latn", _distance: "10", _oneway: "true" } }, { "zh-Hans": { _desired: "zh-Hani", _distance: "20", _oneway: "true" } }, { "zh-Hant": { _desired: "zh-Hani", _distance: "20", _oneway: "true" } }, { "ar-Arab": { _desired: "ar-Latn", _distance: "20", _oneway: "true" } }, { "bn-Beng": { _desired: "bn-Latn", _distance: "20", _oneway: "true" } }, { "gu-Gujr": { _desired: "gu-Latn", _distance: "20", _oneway: "true" } }, { "hi-Deva": { _desired: "hi-Latn", _distance: "20", _oneway: "true" } }, { "kn-Knda": { _desired: "kn-Latn", _distance: "20", _oneway: "true" } }, { "ml-Mlym": { _desired: "ml-Latn", _distance: "20", _oneway: "true" } }, { "mr-Deva": { _desired: "mr-Latn", _distance: "20", _oneway: "true" } }, { "ta-Taml": { _desired: "ta-Latn", _distance: "20", _oneway: "true" } }, { "te-Telu": { _desired: "te-Latn", _distance: "20", _oneway: "true" } }, { "zh-Hans": { _desired: "zh-Latn", _distance: "20", _oneway: "true" } }, { "ja-Jpan": { _desired: "ja-Latn", _distance: "5", _oneway: "true" } }, { "ja-Jpan": { _desired: "ja-Hani", _distance: "5", _oneway: "true" } }, { "ja-Jpan": { _desired: "ja-Hira", _distance: "5", _oneway: "true" } }, { "ja-Jpan": { _desired: "ja-Kana", _distance: "5", _oneway: "true" } }, { "ja-Jpan": { _desired: "ja-Hrkt", _distance: "5", _oneway: "true" } }, { "ja-Hrkt": { _desired: "ja-Hira", _distance: "5", _oneway: "true" } }, { "ja-Hrkt": { _desired: "ja-Kana", _distance: "5", _oneway: "true" } }, { "ko-Kore": { _desired: "ko-Hani", _distance: "5", _oneway: "true" } }, { "ko-Kore": { _desired: "ko-Hang", _distance: "5", _oneway: "true" } }, { "ko-Kore": { _desired: "ko-Jamo", _distance: "5", _oneway: "true" } }, { "ko-Hang": { _desired: "ko-Jamo", _distance: "5", _oneway: "true" } }, { "*-*": { _desired: "*-*", _distance: "50" } }, { "ar-*-$maghreb": { _desired: "ar-*-$maghreb", _distance: "4" } }, { "ar-*-$!maghreb": { _desired: "ar-*-$!maghreb", _distance: "4" } }, { "ar-*-*": { _desired: "ar-*-*", _distance: "5" } }, { "en-*-$enUS": { _desired: "en-*-$enUS", _distance: "4" } }, { "en-*-GB": { _desired: "en-*-$!enUS", _distance: "3" } }, { "en-*-$!enUS": { _desired: "en-*-$!enUS", _distance: "4" } }, { "en-*-*": { _desired: "en-*-*", _distance: "5" } }, { "es-*-$americas": { _desired: "es-*-$americas", _distance: "4" } }, { "es-*-$!americas": { _desired: "es-*-$!americas", _distance: "4" } }, { "es-*-*": { _desired: "es-*-*", _distance: "5" } }, { "pt-*-$americas": { _desired: "pt-*-$americas", _distance: "4" } }, { "pt-*-$!americas": { _desired: "pt-*-$!americas", _distance: "4" } }, { "pt-*-*": { _desired: "pt-*-*", _distance: "5" } }, { "zh-Hant-$cnsar": { _desired: "zh-Hant-$cnsar", _distance: "4" } }, { "zh-Hant-$!cnsar": { _desired: "zh-Hant-$!cnsar", _distance: "4" } }, { "zh-Hant-*": { _desired: "zh-Hant-*", _distance: "5" } }, { "*-*-*": { _desired: "*-*-*", _distance: "4" } }] }, bW = { "001": ["001", "001-status-grouping", "002", "005", "009", "011", "013", "014", "015", "017", "018", "019", "021", "029", "030", "034", "035", "039", "053", "054", "057", "061", "142", "143", "145", "150", "151", "154", "155", "AC", "AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AQ", "AR", "AS", "AT", "AU", "AW", "AX", "AZ", "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR", "BS", "BT", "BV", "BW", "BY", "BZ", "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CP", "CQ", "CR", "CU", "CV", "CW", "CX", "CY", "CZ", "DE", "DG", "DJ", "DK", "DM", "DO", "DZ", "EA", "EC", "EE", "EG", "EH", "ER", "ES", "ET", "EU", "EZ", "FI", "FJ", "FK", "FM", "FO", "FR", "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GS", "GT", "GU", "GW", "GY", "HK", "HM", "HN", "HR", "HT", "HU", "IC", "ID", "IE", "IL", "IM", "IN", "IO", "IQ", "IR", "IS", "IT", "JE", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ", "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME", "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ", "OM", "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PN", "PR", "PS", "PT", "PW", "PY", "QA", "QO", "RE", "RO", "RS", "RU", "RW", "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SY", "SZ", "TA", "TC", "TD", "TF", "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ", "UA", "UG", "UM", "UN", "US", "UY", "UZ", "VA", "VC", "VE", "VG", "VI", "VN", "VU", "WF", "WS", "XK", "YE", "YT", "ZA", "ZM", "ZW"], "002": ["002", "002-status-grouping", "011", "014", "015", "017", "018", "202", "AO", "BF", "BI", "BJ", "BW", "CD", "CF", "CG", "CI", "CM", "CV", "DJ", "DZ", "EA", "EG", "EH", "ER", "ET", "GA", "GH", "GM", "GN", "GQ", "GW", "IC", "IO", "KE", "KM", "LR", "LS", "LY", "MA", "MG", "ML", "MR", "MU", "MW", "MZ", "NA", "NE", "NG", "RE", "RW", "SC", "SD", "SH", "SL", "SN", "SO", "SS", "ST", "SZ", "TD", "TF", "TG", "TN", "TZ", "UG", "YT", "ZA", "ZM", "ZW"], "003": ["003", "013", "021", "029", "AG", "AI", "AW", "BB", "BL", "BM", "BQ", "BS", "BZ", "CA", "CR", "CU", "CW", "DM", "DO", "GD", "GL", "GP", "GT", "HN", "HT", "JM", "KN", "KY", "LC", "MF", "MQ", "MS", "MX", "NI", "PA", "PM", "PR", "SV", "SX", "TC", "TT", "US", "VC", "VG", "VI"], "005": ["005", "AR", "BO", "BR", "BV", "CL", "CO", "EC", "FK", "GF", "GS", "GY", "PE", "PY", "SR", "UY", "VE"], "009": ["009", "053", "054", "057", "061", "AC", "AQ", "AS", "AU", "CC", "CK", "CP", "CX", "DG", "FJ", "FM", "GU", "HM", "KI", "MH", "MP", "NC", "NF", "NR", "NU", "NZ", "PF", "PG", "PN", "PW", "QO", "SB", "TA", "TK", "TO", "TV", "UM", "VU", "WF", "WS"], "011": ["011", "BF", "BJ", "CI", "CV", "GH", "GM", "GN", "GW", "LR", "ML", "MR", "NE", "NG", "SH", "SL", "SN", "TG"], "013": ["013", "BZ", "CR", "GT", "HN", "MX", "NI", "PA", "SV"], "014": ["014", "BI", "DJ", "ER", "ET", "IO", "KE", "KM", "MG", "MU", "MW", "MZ", "RE", "RW", "SC", "SO", "SS", "TF", "TZ", "UG", "YT", "ZM", "ZW"], "015": ["015", "DZ", "EA", "EG", "EH", "IC", "LY", "MA", "SD", "TN"], "017": ["017", "AO", "CD", "CF", "CG", "CM", "GA", "GQ", "ST", "TD"], "018": ["018", "BW", "LS", "NA", "SZ", "ZA"], "019": ["003", "005", "013", "019", "019-status-grouping", "021", "029", "419", "AG", "AI", "AR", "AW", "BB", "BL", "BM", "BO", "BQ", "BR", "BS", "BV", "BZ", "CA", "CL", "CO", "CR", "CU", "CW", "DM", "DO", "EC", "FK", "GD", "GF", "GL", "GP", "GS", "GT", "GY", "HN", "HT", "JM", "KN", "KY", "LC", "MF", "MQ", "MS", "MX", "NI", "PA", "PE", "PM", "PR", "PY", "SR", "SV", "SX", "TC", "TT", "US", "UY", "VC", "VE", "VG", "VI"], "021": ["021", "BM", "CA", "GL", "PM", "US"], "029": ["029", "AG", "AI", "AW", "BB", "BL", "BQ", "BS", "CU", "CW", "DM", "DO", "GD", "GP", "HT", "JM", "KN", "KY", "LC", "MF", "MQ", "MS", "PR", "SX", "TC", "TT", "VC", "VG", "VI"], "030": ["030", "CN", "HK", "JP", "KP", "KR", "MN", "MO", "TW"], "034": ["034", "AF", "BD", "BT", "IN", "IR", "LK", "MV", "NP", "PK"], "035": ["035", "BN", "ID", "KH", "LA", "MM", "MY", "PH", "SG", "TH", "TL", "VN"], "039": ["039", "AD", "AL", "BA", "ES", "GI", "GR", "HR", "IT", "ME", "MK", "MT", "PT", "RS", "SI", "SM", "VA", "XK"], "053": ["053", "AU", "CC", "CX", "HM", "NF", "NZ"], "054": ["054", "FJ", "NC", "PG", "SB", "VU"], "057": ["057", "FM", "GU", "KI", "MH", "MP", "NR", "PW", "UM"], "061": ["061", "AS", "CK", "NU", "PF", "PN", "TK", "TO", "TV", "WF", "WS"], 142: ["030", "034", "035", "142", "143", "145", "AE", "AF", "AM", "AZ", "BD", "BH", "BN", "BT", "CN", "CY", "GE", "HK", "ID", "IL", "IN", "IQ", "IR", "JO", "JP", "KG", "KH", "KP", "KR", "KW", "KZ", "LA", "LB", "LK", "MM", "MN", "MO", "MV", "MY", "NP", "OM", "PH", "PK", "PS", "QA", "SA", "SG", "SY", "TH", "TJ", "TL", "TM", "TR", "TW", "UZ", "VN", "YE"], 143: ["143", "KG", "KZ", "TJ", "TM", "UZ"], 145: ["145", "AE", "AM", "AZ", "BH", "CY", "GE", "IL", "IQ", "JO", "KW", "LB", "OM", "PS", "QA", "SA", "SY", "TR", "YE"], 150: ["039", "150", "151", "154", "155", "AD", "AL", "AT", "AX", "BA", "BE", "BG", "BY", "CH", "CQ", "CZ", "DE", "DK", "EE", "ES", "FI", "FO", "FR", "GB", "GG", "GI", "GR", "HR", "HU", "IE", "IM", "IS", "IT", "JE", "LI", "LT", "LU", "LV", "MC", "MD", "ME", "MK", "MT", "NL", "NO", "PL", "PT", "RO", "RS", "RU", "SE", "SI", "SJ", "SK", "SM", "UA", "VA", "XK"], 151: ["151", "BG", "BY", "CZ", "HU", "MD", "PL", "RO", "RU", "SK", "UA"], 154: ["154", "AX", "CQ", "DK", "EE", "FI", "FO", "GB", "GG", "IE", "IM", "IS", "JE", "LT", "LV", "NO", "SE", "SJ"], 155: ["155", "AT", "BE", "CH", "DE", "FR", "LI", "LU", "MC", "NL"], 202: ["011", "014", "017", "018", "202", "AO", "BF", "BI", "BJ", "BW", "CD", "CF", "CG", "CI", "CM", "CV", "DJ", "ER", "ET", "GA", "GH", "GM", "GN", "GQ", "GW", "IO", "KE", "KM", "LR", "LS", "MG", "ML", "MR", "MU", "MW", "MZ", "NA", "NE", "NG", "RE", "RW", "SC", "SH", "SL", "SN", "SO", "SS", "ST", "SZ", "TD", "TF", "TG", "TZ", "UG", "YT", "ZA", "ZM", "ZW"], 419: ["005", "013", "029", "419", "AG", "AI", "AR", "AW", "BB", "BL", "BO", "BQ", "BR", "BS", "BV", "BZ", "CL", "CO", "CR", "CU", "CW", "DM", "DO", "EC", "FK", "GD", "GF", "GP", "GS", "GT", "GY", "HN", "HT", "JM", "KN", "KY", "LC", "MF", "MQ", "MS", "MX", "NI", "PA", "PE", "PR", "PY", "SR", "SV", "SX", "TC", "TT", "UY", "VC", "VE", "VG", "VI"], EU: ["AT", "BE", "BG", "CY", "CZ", "DE", "DK", "EE", "ES", "EU", "FI", "FR", "GR", "HR", "HU", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PL", "PT", "RO", "SE", "SI", "SK"], EZ: ["AT", "BE", "CY", "DE", "EE", "ES", "EZ", "FI", "FR", "GR", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK"], QO: ["AC", "AQ", "CP", "DG", "QO", "TA"], UN: ["AD", "AE", "AF", "AG", "AL", "AM", "AO", "AR", "AT", "AU", "AZ", "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BN", "BO", "BR", "BS", "BT", "BW", "BY", "BZ", "CA", "CD", "CF", "CG", "CH", "CI", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CY", "CZ", "DE", "DJ", "DK", "DM", "DO", "DZ", "EC", "EE", "EG", "ER", "ES", "ET", "FI", "FJ", "FM", "FR", "GA", "GB", "GD", "GE", "GH", "GM", "GN", "GQ", "GR", "GT", "GW", "GY", "HN", "HR", "HT", "HU", "ID", "IE", "IL", "IN", "IQ", "IR", "IS", "IT", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KZ", "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME", "MG", "MH", "MK", "ML", "MM", "MN", "MR", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NE", "NG", "NI", "NL", "NO", "NP", "NR", "NZ", "OM", "PA", "PE", "PG", "PH", "PK", "PL", "PT", "PW", "PY", "QA", "RO", "RS", "RU", "RW", "SA", "SB", "SC", "SD", "SE", "SG", "SI", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SY", "SZ", "TD", "TG", "TH", "TJ", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TZ", "UA", "UG", "UN", "US", "UY", "UZ", "VC", "VE", "VN", "VU", "WS", "YE", "ZA", "ZM", "ZW"] }, bX = /-u(?:-[0-9a-z]{2,8})+/gi;
      function bY(a10, b10, c2 = Error) {
        if (!a10) throw new c2(b10);
      }
      function bZ(a10, b10, c2) {
        let [d2, e2, f2] = b10.split("-"), g2 = true;
        if (f2 && "$" === f2[0]) {
          let b11 = "!" !== f2[1], d3 = (b11 ? c2[f2.slice(1)] : c2[f2.slice(2)]).map((a11) => bW[a11] || [a11]).reduce((a11, b12) => [...a11, ...b12], []);
          g2 &&= d3.indexOf(a10.region || "") > -1 == b11;
        } else g2 &&= !a10.region || "*" === f2 || f2 === a10.region;
        return g2 &&= !a10.script || "*" === e2 || e2 === a10.script, g2 &&= !a10.language || "*" === d2 || d2 === a10.language;
      }
      function b$(a10) {
        return [a10.language, a10.script, a10.region].filter(Boolean).join("-");
      }
      function b_(a10, b10, c2) {
        for (let d2 of c2.matches) {
          let e2 = bZ(a10, d2.desired, c2.matchVariables) && bZ(b10, d2.supported, c2.matchVariables);
          if (d2.oneway || e2 || (e2 = bZ(a10, d2.supported, c2.matchVariables) && bZ(b10, d2.desired, c2.matchVariables)), e2) {
            let e3 = 10 * d2.distance;
            if (c2.paradigmLocales.indexOf(b$(a10)) > -1 != c2.paradigmLocales.indexOf(b$(b10)) > -1) return e3 - 1;
            return e3;
          }
        }
        throw Error("No matching distance found");
      }
      let b0 = (w = function(a10, b10) {
        let c2 = new Intl.Locale(a10).maximize(), d2 = new Intl.Locale(b10).maximize(), f2 = { language: c2.language, script: c2.script || "", region: c2.region || "" }, g2 = { language: d2.language, script: d2.script || "", region: d2.region || "" }, h2 = 0, i2 = function() {
          if (!e) {
            let a11 = bV["written-new"][0]?.paradigmLocales?._locales.split(" "), b11 = bV["written-new"].slice(1, 5);
            e = { matches: bV["written-new"].slice(5).map((a12) => {
              let b12 = Object.keys(a12)[0], c3 = a12[b12];
              return { supported: b12, desired: c3._desired, distance: +c3._distance, oneway: "true" === c3.oneway };
            }, {}), matchVariables: b11.reduce((a12, b12) => {
              let c3 = Object.keys(b12)[0], d3 = b12[c3];
              return a12[c3.slice(1)] = d3._value.split("+"), a12;
            }, {}), paradigmLocales: [...a11, ...a11.map((a12) => new Intl.Locale(a12.replace(/_/g, "-")).maximize().toString())] };
          }
          return e;
        }();
        return f2.language !== g2.language && (h2 += b_({ language: c2.language, script: "", region: "" }, { language: d2.language, script: "", region: "" }, i2)), f2.script !== g2.script && (h2 += b_({ language: c2.language, script: f2.script, region: "" }, { language: d2.language, script: g2.script, region: "" }, i2)), f2.region !== g2.region && (h2 += b_(f2, g2, i2)), h2;
      }, h = (x = { serializer: (a10) => `${a10[0]}|${a10[1]}` }).cache ? x.cache : { create: function() {
        return new bU();
      } }, i = x && x.serializer ? x.serializer : function() {
        return JSON.stringify(arguments);
      }, (x && x.strategy ? x.strategy : function(a10, b10) {
        var c2, d2;
        let e2 = 1 === a10.length ? bS : bT;
        return c2 = b10.cache.create(), d2 = b10.serializer, e2.bind(this, a10, c2, d2);
      })(w, { cache: h, serializer: i })), b1 = /* @__PURE__ */ new WeakMap();
      function b2(a10) {
        return Intl.getCanonicalLocales(a10)[0];
      }
      let b3 = /* @__PURE__ */ new WeakMap();
      var b4 = c(579);
      function b5(a10, b10, c2) {
        let d2, e2 = new b4({ headers: { "accept-language": a10.get("accept-language") || void 0 } }).languages();
        try {
          var f2;
          let a11 = b10.slice().sort((a12, b11) => b11.length - a12.length);
          f2 = function(a12, b11, c3, d3, e3, f3) {
            let g2, h2;
            if ("lookup" === c3.localeMatcher) g2 = function(a13, b12, c4) {
              let d4 = { locale: "" };
              for (let c5 of b12) {
                let b13 = c5.replace(bX, ""), e4 = function(a14, b14) {
                  let c6 = b3.get(a14);
                  c6 || (c6 = new Set(a14), b3.set(a14, c6));
                  let d5 = b14;
                  for (; ; ) {
                    if (c6.has(d5)) return d5;
                    let a15 = d5.lastIndexOf("-");
                    if (!~a15) return;
                    a15 >= 2 && "-" === d5[a15 - 2] && (a15 -= 2), d5 = d5.slice(0, a15);
                  }
                }(a13, b13);
                if (e4) return d4.locale = e4, c5 !== b13 && (d4.extension = c5.slice(b13.length, c5.length)), d4;
              }
              return d4.locale = c4(), d4;
            }(Array.from(a12), b11, f3);
            else {
              var i2;
              let c4, d4, e4, h3, j3;
              i2 = Array.from(a12), e4 = [], h3 = b11.reduce((a13, b12) => {
                let c5 = b12.replace(bX, "");
                return e4.push(c5), a13[c5] = b12, a13;
              }, {}), (j3 = function(a13, b12, c5 = 838) {
                let d5 = 1 / 0, e5 = { matchedDesiredLocale: "", distances: {} }, f4 = b1.get(b12);
                f4 || (f4 = b12.map((a14) => {
                  try {
                    return Intl.getCanonicalLocales([a14])[0] || a14;
                  } catch {
                    return a14;
                  }
                }), b1.set(b12, f4));
                let g3 = new Set(f4);
                for (let b13 = 0; b13 < a13.length; b13++) {
                  let c6 = a13[b13];
                  if (g3.has(c6)) {
                    let a14 = 0 + 40 * b13;
                    if (e5.distances[c6] = { [c6]: a14 }, a14 < d5 && (d5 = a14, e5.matchedDesiredLocale = c6, e5.matchedSupportedLocale = c6), 0 === b13) return e5;
                  }
                }
                for (let b13 = 0; b13 < a13.length; b13++) {
                  let c6 = a13[b13];
                  try {
                    let a14 = new Intl.Locale(c6).maximize().toString();
                    if (a14 !== c6) {
                      let f5 = function(a15) {
                        let b14 = [], c7 = a15;
                        for (; c7; ) {
                          b14.push(c7);
                          let a16 = c7.lastIndexOf("-");
                          if (-1 === a16) break;
                          c7 = c7.substring(0, a16);
                        }
                        return b14;
                      }(a14);
                      for (let h4 = 0; h4 < f5.length; h4++) {
                        let i3 = f5[h4];
                        if (i3 !== c6 && g3.has(i3)) {
                          let f6;
                          try {
                            f6 = new Intl.Locale(i3).maximize().toString() === a14 ? 0 + 40 * b13 : 10 * h4 + 40 * b13;
                          } catch {
                            f6 = 10 * h4 + 40 * b13;
                          }
                          e5.distances[c6] || (e5.distances[c6] = {}), e5.distances[c6][i3] = f6, f6 < d5 && (d5 = f6, e5.matchedDesiredLocale = c6, e5.matchedSupportedLocale = i3);
                          break;
                        }
                      }
                    }
                  } catch {
                  }
                }
                return e5.matchedSupportedLocale && 0 === d5 || (a13.forEach((a14, c6) => {
                  e5.distances[a14] || (e5.distances[a14] = {}), f4.forEach((f5, g4) => {
                    let h4 = b12[g4], i3 = b0(a14, f5) + 0 + 40 * c6;
                    e5.distances[a14][h4] = i3, i3 < d5 && (d5 = i3, e5.matchedDesiredLocale = a14, e5.matchedSupportedLocale = h4);
                  });
                }), d5 >= c5 && (e5.matchedDesiredLocale = void 0, e5.matchedSupportedLocale = void 0)), e5;
              }(e4, i2)).matchedSupportedLocale && j3.matchedDesiredLocale && (c4 = j3.matchedSupportedLocale, d4 = h3[j3.matchedDesiredLocale].slice(j3.matchedDesiredLocale.length) || void 0), g2 = c4 ? { locale: c4, extension: d4 } : { locale: f3() };
            }
            null == g2 && (g2 = { locale: f3(), extension: "" });
            let j2 = g2.locale, k2 = e3[j2], l2 = { locale: "en", dataLocale: j2 };
            h2 = g2.extension ? function(a13) {
              let b12;
              bY(a13 === a13.toLowerCase(), "Expected extension to be lowercase"), bY("-u-" === a13.slice(0, 3), "Expected extension to be a Unicode locale extension");
              let c4 = [], d4 = [], e4 = a13.length, f4 = 3;
              for (; f4 < e4; ) {
                let g3, h3 = a13.indexOf("-", f4);
                g3 = -1 === h3 ? e4 - f4 : h3 - f4;
                let i3 = a13.slice(f4, f4 + g3);
                bY(g3 >= 2, "Expected a subtag to have at least 2 characters"), void 0 === b12 && 2 != g3 ? -1 === c4.indexOf(i3) && c4.push(i3) : 2 === g3 ? (b12 = { key: i3, value: "" }, void 0 === d4.find((a14) => a14.key === b12?.key) && d4.push(b12)) : b12?.value === "" ? b12.value = i3 : (bY(void 0 !== b12, "Expected keyword to be defined"), b12.value += "-" + i3), f4 += g3 + 1;
              }
              return { attributes: c4, keywords: d4 };
            }(g2.extension).keywords : [];
            let m2 = [];
            for (let a13 of d3) {
              let b12, d4 = k2?.[a13] ?? [];
              bY(Array.isArray(d4), `keyLocaleData for ${a13} must be an array`);
              let e4 = d4[0];
              bY(void 0 === e4 || "string" == typeof e4, "value must be a string or undefined");
              let f4 = h2.find((b13) => b13.key === a13);
              if (f4) {
                let c4 = f4.value;
                "" !== c4 ? d4.indexOf(c4) > -1 && (b12 = { key: a13, value: e4 = c4 }) : d4.indexOf("true") > -1 && (b12 = { key: a13, value: e4 = "true" });
              }
              let g3 = c3[a13];
              bY(null == g3 || "string" == typeof g3, "optionsValue must be a string or undefined"), "string" == typeof g3 && "" === (g3 = function(a14, b13) {
                let c4 = b13.toLowerCase();
                return bY(void 0 !== a14, "ukey must be defined"), c4;
              }(a13.toLowerCase(), g3)) && (g3 = "true"), g3 !== e4 && d4.indexOf(g3) > -1 && (e4 = g3, b12 = void 0), b12 && m2.push(b12), l2[a13] = e4;
            }
            return m2.length > 0 && (j2 = function(a13, b12, c4) {
              bY(-1 === a13.indexOf("-u-"), "Expected locale to not have a Unicode locale extension");
              let d4 = "-u";
              for (let a14 of b12) d4 += `-${a14}`;
              for (let a14 of c4) {
                let { key: b13, value: c5 } = a14;
                d4 += `-${b13}`, "" !== c5 && (d4 += `-${c5}`);
              }
              if ("-u" === d4) return b2(a13);
              let e4 = a13.indexOf("-x-");
              return b2(-1 === e4 ? a13 + d4 : a13.slice(0, e4) + d4 + a13.slice(e4));
            }(j2, [], m2)), l2.locale = j2, l2;
          }(a11, Intl.getCanonicalLocales(e2), { localeMatcher: "best fit" }, [], {}, () => c2).locale, d2 = b10.find((a12) => a12.toLowerCase() === f2.toLowerCase());
        } catch {
        }
        return d2;
      }
      function b6(a10, b10) {
        if (a10.localeCookie && b10.has(a10.localeCookie.name)) {
          let c2 = b10.get(a10.localeCookie.name)?.value;
          if (c2 && a10.locales.includes(c2)) return c2;
        }
      }
      function b7(a10, b10, c2, d2) {
        let e2;
        return d2 && (e2 = bN(d2, a10.locales, a10.localePrefix)?.locale), !e2 && a10.localeDetection && (e2 = b6(a10, c2)), !e2 && a10.localeDetection && (e2 = b5(b10, a10.locales, a10.defaultLocale)), e2 || (e2 = a10.defaultLocale), e2;
      }
      let b8 = new TextEncoder(), b9 = new TextDecoder();
      function ca(a10) {
        let b10 = new Uint8Array(a10.length);
        for (let c2 = 0; c2 < a10.length; c2++) {
          let d2 = a10.charCodeAt(c2);
          if (d2 > 127) throw TypeError("non-ASCII string encountered in encode()");
          b10[c2] = d2;
        }
        return b10;
      }
      function cb(a10) {
        if (Uint8Array.fromBase64) return Uint8Array.fromBase64("string" == typeof a10 ? a10 : b9.decode(a10), { alphabet: "base64url" });
        let b10 = a10;
        b10 instanceof Uint8Array && (b10 = b9.decode(b10)), b10 = b10.replace(/-/g, "+").replace(/_/g, "/");
        try {
          var c2 = b10;
          if (Uint8Array.fromBase64) return Uint8Array.fromBase64(c2);
          let a11 = atob(c2), d2 = new Uint8Array(a11.length);
          for (let b11 = 0; b11 < a11.length; b11++) d2[b11] = a11.charCodeAt(b11);
          return d2;
        } catch {
          throw TypeError("The input to be decoded is not correctly encoded.");
        }
      }
      class cc extends Error {
        static code = "ERR_JOSE_GENERIC";
        code = "ERR_JOSE_GENERIC";
        constructor(a10, b10) {
          super(a10, b10), this.name = this.constructor.name, Error.captureStackTrace?.(this, this.constructor);
        }
      }
      class cd extends cc {
        static code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
        code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
        claim;
        reason;
        payload;
        constructor(a10, b10, c2 = "unspecified", d2 = "unspecified") {
          super(a10, { cause: { claim: c2, reason: d2, payload: b10 } }), this.claim = c2, this.reason = d2, this.payload = b10;
        }
      }
      class ce extends cc {
        static code = "ERR_JWT_EXPIRED";
        code = "ERR_JWT_EXPIRED";
        claim;
        reason;
        payload;
        constructor(a10, b10, c2 = "unspecified", d2 = "unspecified") {
          super(a10, { cause: { claim: c2, reason: d2, payload: b10 } }), this.claim = c2, this.reason = d2, this.payload = b10;
        }
      }
      class cf extends cc {
        static code = "ERR_JOSE_ALG_NOT_ALLOWED";
        code = "ERR_JOSE_ALG_NOT_ALLOWED";
      }
      class cg extends cc {
        static code = "ERR_JOSE_NOT_SUPPORTED";
        code = "ERR_JOSE_NOT_SUPPORTED";
      }
      class ch extends cc {
        static code = "ERR_JWS_INVALID";
        code = "ERR_JWS_INVALID";
      }
      class ci extends cc {
        static code = "ERR_JWT_INVALID";
        code = "ERR_JWT_INVALID";
      }
      class cj extends cc {
        [Symbol.asyncIterator];
        static code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
        code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
        constructor(a10 = "multiple matching keys found in the JSON Web Key Set", b10) {
          super(a10, b10);
        }
      }
      class ck extends cc {
        static code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
        code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
        constructor(a10 = "signature verification failed", b10) {
          super(a10, b10);
        }
      }
      let cl = (a10, b10 = "algorithm.name") => TypeError(`CryptoKey does not support this operation, its ${b10} must be ${a10}`);
      function cm(a10) {
        return parseInt(a10.name.slice(4), 10);
      }
      function cn(a10, b10, ...c2) {
        if ((c2 = c2.filter(Boolean)).length > 2) {
          let b11 = c2.pop();
          a10 += `one of type ${c2.join(", ")}, or ${b11}.`;
        } else 2 === c2.length ? a10 += `one of type ${c2[0]} or ${c2[1]}.` : a10 += `of type ${c2[0]}.`;
        return null == b10 ? a10 += ` Received ${b10}` : "function" == typeof b10 && b10.name ? a10 += ` Received function ${b10.name}` : "object" == typeof b10 && null != b10 && b10.constructor?.name && (a10 += ` Received an instance of ${b10.constructor.name}`), a10;
      }
      let co = (a10, b10, ...c2) => cn(`Key for the ${a10} algorithm must be `, b10, ...c2);
      async function cp(a10, b10, c2) {
        if (b10 instanceof Uint8Array) {
          if (!a10.startsWith("HS")) throw TypeError(((a11, ...b11) => cn("Key must be ", a11, ...b11))(b10, "CryptoKey", "KeyObject", "JSON Web Key"));
          return crypto.subtle.importKey("raw", b10, { hash: `SHA-${a10.slice(-3)}`, name: "HMAC" }, false, [c2]);
        }
        return !function(a11, b11, c3) {
          switch (b11) {
            case "HS256":
            case "HS384":
            case "HS512": {
              if ("HMAC" !== a11.algorithm.name) throw cl("HMAC");
              let c4 = parseInt(b11.slice(2), 10);
              if (cm(a11.algorithm.hash) !== c4) throw cl(`SHA-${c4}`, "algorithm.hash");
              break;
            }
            case "RS256":
            case "RS384":
            case "RS512": {
              if ("RSASSA-PKCS1-v1_5" !== a11.algorithm.name) throw cl("RSASSA-PKCS1-v1_5");
              let c4 = parseInt(b11.slice(2), 10);
              if (cm(a11.algorithm.hash) !== c4) throw cl(`SHA-${c4}`, "algorithm.hash");
              break;
            }
            case "PS256":
            case "PS384":
            case "PS512": {
              if ("RSA-PSS" !== a11.algorithm.name) throw cl("RSA-PSS");
              let c4 = parseInt(b11.slice(2), 10);
              if (cm(a11.algorithm.hash) !== c4) throw cl(`SHA-${c4}`, "algorithm.hash");
              break;
            }
            case "Ed25519":
            case "EdDSA":
              if ("Ed25519" !== a11.algorithm.name) throw cl("Ed25519");
              break;
            case "ML-DSA-44":
            case "ML-DSA-65":
            case "ML-DSA-87":
              let d2;
              if (d2 = a11.algorithm, d2.name !== b11) throw cl(b11);
              break;
            case "ES256":
            case "ES384":
            case "ES512": {
              if ("ECDSA" !== a11.algorithm.name) throw cl("ECDSA");
              let c4 = function(a12) {
                switch (a12) {
                  case "ES256":
                    return "P-256";
                  case "ES384":
                    return "P-384";
                  case "ES512":
                    return "P-521";
                  default:
                    throw Error("unreachable");
                }
              }(b11);
              if (a11.algorithm.namedCurve !== c4) throw cl(c4, "algorithm.namedCurve");
              break;
            }
            default:
              throw TypeError("CryptoKey does not support this operation");
          }
          if (c3 && !a11.usages.includes(c3)) throw TypeError(`CryptoKey does not support this operation, its usages must include ${c3}.`);
        }(b10, a10, c2), b10;
      }
      async function cq(a10, b10, c2, d2) {
        let e2 = await cp(a10, b10, "verify");
        !function(a11, b11) {
          if (a11.startsWith("RS") || a11.startsWith("PS")) {
            let { modulusLength: c3 } = b11.algorithm;
            if ("number" != typeof c3 || c3 < 2048) throw TypeError(`${a11} requires key modulusLength to be 2048 bits or larger`);
          }
        }(a10, e2);
        let f2 = function(a11, b11) {
          let c3 = `SHA-${a11.slice(-3)}`;
          switch (a11) {
            case "HS256":
            case "HS384":
            case "HS512":
              return { hash: c3, name: "HMAC" };
            case "PS256":
            case "PS384":
            case "PS512":
              return { hash: c3, name: "RSA-PSS", saltLength: parseInt(a11.slice(-3), 10) >> 3 };
            case "RS256":
            case "RS384":
            case "RS512":
              return { hash: c3, name: "RSASSA-PKCS1-v1_5" };
            case "ES256":
            case "ES384":
            case "ES512":
              return { hash: c3, name: "ECDSA", namedCurve: b11.namedCurve };
            case "Ed25519":
            case "EdDSA":
              return { name: "Ed25519" };
            case "ML-DSA-44":
            case "ML-DSA-65":
            case "ML-DSA-87":
              return { name: a11 };
            default:
              throw new cg(`alg ${a11} is not supported either by JOSE or your javascript runtime`);
          }
        }(a10, e2.algorithm);
        try {
          return await crypto.subtle.verify(f2, e2, c2, d2);
        } catch {
          return false;
        }
      }
      function cr(a10) {
        if ("object" != typeof a10 || null === a10 || "[object Object]" !== Object.prototype.toString.call(a10)) return false;
        if (null === Object.getPrototypeOf(a10)) return true;
        let b10 = a10;
        for (; null !== Object.getPrototypeOf(b10); ) b10 = Object.getPrototypeOf(b10);
        return Object.getPrototypeOf(a10) === b10;
      }
      let cs = (a10) => {
        if (a10?.[Symbol.toStringTag] === "CryptoKey") return true;
        try {
          return a10 instanceof CryptoKey;
        } catch {
          return false;
        }
      }, ct = (a10) => a10?.[Symbol.toStringTag] === "KeyObject", cu = (a10) => cs(a10) || ct(a10), cv = (a10) => cr(a10) && "string" == typeof a10.kty, cw = (a10) => a10?.[Symbol.toStringTag], cx = (a10, b10, c2) => {
        if (void 0 !== b10.use) {
          let a11;
          switch (c2) {
            case "sign":
            case "verify":
              a11 = "sig";
              break;
            case "encrypt":
            case "decrypt":
              a11 = "enc";
          }
          if (b10.use !== a11) throw TypeError(`Invalid key for this operation, its "use" must be "${a11}" when present`);
        }
        if (void 0 !== b10.alg && b10.alg !== a10) throw TypeError(`Invalid key for this operation, its "alg" must be "${a10}" when present`);
        if (Array.isArray(b10.key_ops)) {
          let d2;
          switch (true) {
            case ("sign" === c2 || "verify" === c2):
            case "dir" === a10:
            case a10.includes("CBC-HS"):
              d2 = c2;
              break;
            case a10.startsWith("PBES2"):
              d2 = "deriveBits";
              break;
            case /^A\d{3}(?:GCM)?(?:KW)?$/.test(a10):
              d2 = !a10.includes("GCM") && a10.endsWith("KW") ? "encrypt" === c2 ? "wrapKey" : "unwrapKey" : c2;
              break;
            case ("encrypt" === c2 && a10.startsWith("RSA")):
              d2 = "wrapKey";
              break;
            case "decrypt" === c2:
              d2 = a10.startsWith("RSA") ? "unwrapKey" : "deriveBits";
          }
          if (d2 && b10.key_ops?.includes?.(d2) === false) throw TypeError(`Invalid key for this operation, its "key_ops" must include "${d2}" when present`);
        }
        return true;
      };
      async function cy(a10) {
        if (!a10.alg) throw TypeError('"alg" argument is required when "jwk.alg" is not present');
        let { algorithm: b10, keyUsages: c2 } = function(a11) {
          let b11, c3;
          switch (a11.kty) {
            case "AKP":
              switch (a11.alg) {
                case "ML-DSA-44":
                case "ML-DSA-65":
                case "ML-DSA-87":
                  b11 = { name: a11.alg }, c3 = a11.priv ? ["sign"] : ["verify"];
                  break;
                default:
                  throw new cg('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
              }
              break;
            case "RSA":
              switch (a11.alg) {
                case "PS256":
                case "PS384":
                case "PS512":
                  b11 = { name: "RSA-PSS", hash: `SHA-${a11.alg.slice(-3)}` }, c3 = a11.d ? ["sign"] : ["verify"];
                  break;
                case "RS256":
                case "RS384":
                case "RS512":
                  b11 = { name: "RSASSA-PKCS1-v1_5", hash: `SHA-${a11.alg.slice(-3)}` }, c3 = a11.d ? ["sign"] : ["verify"];
                  break;
                case "RSA-OAEP":
                case "RSA-OAEP-256":
                case "RSA-OAEP-384":
                case "RSA-OAEP-512":
                  b11 = { name: "RSA-OAEP", hash: `SHA-${parseInt(a11.alg.slice(-3), 10) || 1}` }, c3 = a11.d ? ["decrypt", "unwrapKey"] : ["encrypt", "wrapKey"];
                  break;
                default:
                  throw new cg('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
              }
              break;
            case "EC":
              switch (a11.alg) {
                case "ES256":
                  b11 = { name: "ECDSA", namedCurve: "P-256" }, c3 = a11.d ? ["sign"] : ["verify"];
                  break;
                case "ES384":
                  b11 = { name: "ECDSA", namedCurve: "P-384" }, c3 = a11.d ? ["sign"] : ["verify"];
                  break;
                case "ES512":
                  b11 = { name: "ECDSA", namedCurve: "P-521" }, c3 = a11.d ? ["sign"] : ["verify"];
                  break;
                case "ECDH-ES":
                case "ECDH-ES+A128KW":
                case "ECDH-ES+A192KW":
                case "ECDH-ES+A256KW":
                  b11 = { name: "ECDH", namedCurve: a11.crv }, c3 = a11.d ? ["deriveBits"] : [];
                  break;
                default:
                  throw new cg('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
              }
              break;
            case "OKP":
              switch (a11.alg) {
                case "Ed25519":
                case "EdDSA":
                  b11 = { name: "Ed25519" }, c3 = a11.d ? ["sign"] : ["verify"];
                  break;
                case "ECDH-ES":
                case "ECDH-ES+A128KW":
                case "ECDH-ES+A192KW":
                case "ECDH-ES+A256KW":
                  b11 = { name: a11.crv }, c3 = a11.d ? ["deriveBits"] : [];
                  break;
                default:
                  throw new cg('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
              }
              break;
            default:
              throw new cg('Invalid or unsupported JWK "kty" (Key Type) Parameter value');
          }
          return { algorithm: b11, keyUsages: c3 };
        }(a10), d2 = { ...a10 };
        return "AKP" !== d2.kty && delete d2.alg, delete d2.use, crypto.subtle.importKey("jwk", d2, b10, a10.ext ?? (!a10.d && !a10.priv), a10.key_ops ?? c2);
      }
      let cz = async (a10, b10, c2, d2 = false) => {
        let e2 = (f ||= /* @__PURE__ */ new WeakMap()).get(a10);
        if (e2?.[c2]) return e2[c2];
        let g2 = await cy({ ...b10, alg: c2 });
        return d2 && Object.freeze(a10), e2 ? e2[c2] = g2 : f.set(a10, { [c2]: g2 }), g2;
      };
      async function cA(a10, b10) {
        if (a10 instanceof Uint8Array || cs(a10)) return a10;
        if (ct(a10)) {
          if ("secret" === a10.type) return a10.export();
          if ("toCryptoKey" in a10 && "function" == typeof a10.toCryptoKey) try {
            return ((a11, b11) => {
              let c3, d2 = (f ||= /* @__PURE__ */ new WeakMap()).get(a11);
              if (d2?.[b11]) return d2[b11];
              let e2 = "public" === a11.type, g2 = !!e2;
              if ("x25519" === a11.asymmetricKeyType) {
                switch (b11) {
                  case "ECDH-ES":
                  case "ECDH-ES+A128KW":
                  case "ECDH-ES+A192KW":
                  case "ECDH-ES+A256KW":
                    break;
                  default:
                    throw TypeError("given KeyObject instance cannot be used for this algorithm");
                }
                c3 = a11.toCryptoKey(a11.asymmetricKeyType, g2, e2 ? [] : ["deriveBits"]);
              }
              if ("ed25519" === a11.asymmetricKeyType) {
                if ("EdDSA" !== b11 && "Ed25519" !== b11) throw TypeError("given KeyObject instance cannot be used for this algorithm");
                c3 = a11.toCryptoKey(a11.asymmetricKeyType, g2, [e2 ? "verify" : "sign"]);
              }
              switch (a11.asymmetricKeyType) {
                case "ml-dsa-44":
                case "ml-dsa-65":
                case "ml-dsa-87":
                  if (b11 !== a11.asymmetricKeyType.toUpperCase()) throw TypeError("given KeyObject instance cannot be used for this algorithm");
                  c3 = a11.toCryptoKey(a11.asymmetricKeyType, g2, [e2 ? "verify" : "sign"]);
              }
              if ("rsa" === a11.asymmetricKeyType) {
                let d3;
                switch (b11) {
                  case "RSA-OAEP":
                    d3 = "SHA-1";
                    break;
                  case "RS256":
                  case "PS256":
                  case "RSA-OAEP-256":
                    d3 = "SHA-256";
                    break;
                  case "RS384":
                  case "PS384":
                  case "RSA-OAEP-384":
                    d3 = "SHA-384";
                    break;
                  case "RS512":
                  case "PS512":
                  case "RSA-OAEP-512":
                    d3 = "SHA-512";
                    break;
                  default:
                    throw TypeError("given KeyObject instance cannot be used for this algorithm");
                }
                if (b11.startsWith("RSA-OAEP")) return a11.toCryptoKey({ name: "RSA-OAEP", hash: d3 }, g2, e2 ? ["encrypt"] : ["decrypt"]);
                c3 = a11.toCryptoKey({ name: b11.startsWith("PS") ? "RSA-PSS" : "RSASSA-PKCS1-v1_5", hash: d3 }, g2, [e2 ? "verify" : "sign"]);
              }
              if ("ec" === a11.asymmetricKeyType) {
                let d3 = (/* @__PURE__ */ new Map([["prime256v1", "P-256"], ["secp384r1", "P-384"], ["secp521r1", "P-521"]])).get(a11.asymmetricKeyDetails?.namedCurve);
                if (!d3) throw TypeError("given KeyObject instance cannot be used for this algorithm");
                "ES256" === b11 && "P-256" === d3 && (c3 = a11.toCryptoKey({ name: "ECDSA", namedCurve: d3 }, g2, [e2 ? "verify" : "sign"])), "ES384" === b11 && "P-384" === d3 && (c3 = a11.toCryptoKey({ name: "ECDSA", namedCurve: d3 }, g2, [e2 ? "verify" : "sign"])), "ES512" === b11 && "P-521" === d3 && (c3 = a11.toCryptoKey({ name: "ECDSA", namedCurve: d3 }, g2, [e2 ? "verify" : "sign"])), b11.startsWith("ECDH-ES") && (c3 = a11.toCryptoKey({ name: "ECDH", namedCurve: d3 }, g2, e2 ? [] : ["deriveBits"]));
              }
              if (!c3) throw TypeError("given KeyObject instance cannot be used for this algorithm");
              return d2 ? d2[b11] = c3 : f.set(a11, { [b11]: c3 }), c3;
            })(a10, b10);
          } catch (a11) {
            if (a11 instanceof TypeError) throw a11;
          }
          let c2 = a10.export({ format: "jwk" });
          return cz(a10, c2, b10);
        }
        if (cv(a10)) return a10.k ? cb(a10.k) : cz(a10, a10, b10, true);
        throw Error("unreachable");
      }
      async function cB(a10, b10, c2) {
        let d2, e2;
        if (!cr(a10)) throw new ch("Flattened JWS must be an object");
        if (void 0 === a10.protected && void 0 === a10.header) throw new ch('Flattened JWS must have either of the "protected" or "header" members');
        if (void 0 !== a10.protected && "string" != typeof a10.protected) throw new ch("JWS Protected Header incorrect type");
        if (void 0 === a10.payload) throw new ch("JWS Payload missing");
        if ("string" != typeof a10.signature) throw new ch("JWS Signature missing or incorrect type");
        if (void 0 !== a10.header && !cr(a10.header)) throw new ch("JWS Unprotected Header incorrect type");
        let f2 = {};
        if (a10.protected) try {
          let b11 = cb(a10.protected);
          f2 = JSON.parse(b9.decode(b11));
        } catch {
          throw new ch("JWS Protected Header is invalid");
        }
        if (!function(...a11) {
          let b11, c3 = a11.filter(Boolean);
          if (0 === c3.length || 1 === c3.length) return true;
          for (let a12 of c3) {
            let c4 = Object.keys(a12);
            if (!b11 || 0 === b11.size) {
              b11 = new Set(c4);
              continue;
            }
            for (let a13 of c4) {
              if (b11.has(a13)) return false;
              b11.add(a13);
            }
          }
          return true;
        }(f2, a10.header)) throw new ch("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
        let g2 = { ...f2, ...a10.header }, h2 = function(a11, b11, c3, d3, e3) {
          let f3;
          if (void 0 !== e3.crit && d3?.crit === void 0) throw new a11('"crit" (Critical) Header Parameter MUST be integrity protected');
          if (!d3 || void 0 === d3.crit) return /* @__PURE__ */ new Set();
          if (!Array.isArray(d3.crit) || 0 === d3.crit.length || d3.crit.some((a12) => "string" != typeof a12 || 0 === a12.length)) throw new a11('"crit" (Critical) Header Parameter MUST be an array of non-empty strings when present');
          for (let g3 of (f3 = void 0 !== c3 ? new Map([...Object.entries(c3), ...b11.entries()]) : b11, d3.crit)) {
            if (!f3.has(g3)) throw new cg(`Extension Header Parameter "${g3}" is not recognized`);
            if (void 0 === e3[g3]) throw new a11(`Extension Header Parameter "${g3}" is missing`);
            if (f3.get(g3) && void 0 === d3[g3]) throw new a11(`Extension Header Parameter "${g3}" MUST be integrity protected`);
          }
          return new Set(d3.crit);
        }(ch, /* @__PURE__ */ new Map([["b64", true]]), c2?.crit, f2, g2), i2 = true;
        if (h2.has("b64") && "boolean" != typeof (i2 = f2.b64)) throw new ch('The "b64" (base64url-encode payload) Header Parameter must be a boolean');
        let { alg: j2 } = g2;
        if ("string" != typeof j2 || !j2) throw new ch('JWS "alg" (Algorithm) Header Parameter missing or invalid');
        let k2 = c2 && function(a11, b11) {
          if (void 0 !== b11 && (!Array.isArray(b11) || b11.some((a12) => "string" != typeof a12))) throw TypeError(`"${a11}" option must be an array of strings`);
          if (b11) return new Set(b11);
        }("algorithms", c2.algorithms);
        if (k2 && !k2.has(j2)) throw new cf('"alg" (Algorithm) Header Parameter value not allowed');
        if (i2) {
          if ("string" != typeof a10.payload) throw new ch("JWS Payload must be a string");
        } else if ("string" != typeof a10.payload && !(a10.payload instanceof Uint8Array)) throw new ch("JWS Payload must be a string or an Uint8Array instance");
        let l2 = false;
        "function" == typeof b10 && (b10 = await b10(f2, a10), l2 = true);
        var m2 = b10, n2 = "verify";
        switch (j2.substring(0, 2)) {
          case "A1":
          case "A2":
          case "di":
          case "HS":
          case "PB":
            ((a11, b11, c3) => {
              if (!(b11 instanceof Uint8Array)) {
                if (cv(b11)) {
                  if ("oct" === b11.kty && "string" == typeof b11.k && cx(a11, b11, c3)) return;
                  throw TypeError('JSON Web Key for symmetric algorithms must have JWK "kty" (Key Type) equal to "oct" and the JWK "k" (Key Value) present');
                }
                if (!cu(b11)) throw TypeError(co(a11, b11, "CryptoKey", "KeyObject", "JSON Web Key", "Uint8Array"));
                if ("secret" !== b11.type) throw TypeError(`${cw(b11)} instances for symmetric algorithms must be of type "secret"`);
              }
            })(j2, m2, n2);
            break;
          default:
            ((a11, b11, c3) => {
              if (cv(b11)) switch (c3) {
                case "decrypt":
                case "sign":
                  if ("oct" !== b11.kty && ("AKP" === b11.kty && "string" == typeof b11.priv || "string" == typeof b11.d) && cx(a11, b11, c3)) return;
                  throw TypeError("JSON Web Key for this operation must be a private JWK");
                case "encrypt":
                case "verify":
                  if ("oct" !== b11.kty && void 0 === b11.d && void 0 === b11.priv && cx(a11, b11, c3)) return;
                  throw TypeError("JSON Web Key for this operation must be a public JWK");
              }
              if (!cu(b11)) throw TypeError(co(a11, b11, "CryptoKey", "KeyObject", "JSON Web Key"));
              if ("secret" === b11.type) throw TypeError(`${cw(b11)} instances for asymmetric algorithms must not be of type "secret"`);
              if ("public" === b11.type) switch (c3) {
                case "sign":
                  throw TypeError(`${cw(b11)} instances for asymmetric algorithm signing must be of type "private"`);
                case "decrypt":
                  throw TypeError(`${cw(b11)} instances for asymmetric algorithm decryption must be of type "private"`);
              }
              if ("private" === b11.type) switch (c3) {
                case "verify":
                  throw TypeError(`${cw(b11)} instances for asymmetric algorithm verifying must be of type "public"`);
                case "encrypt":
                  throw TypeError(`${cw(b11)} instances for asymmetric algorithm encryption must be of type "public"`);
              }
            })(j2, m2, n2);
        }
        let o2 = function(...a11) {
          let b11 = new Uint8Array(a11.reduce((a12, { length: b12 }) => a12 + b12, 0)), c3 = 0;
          for (let d3 of a11) b11.set(d3, c3), c3 += d3.length;
          return b11;
        }(void 0 !== a10.protected ? ca(a10.protected) : new Uint8Array(), ca("."), "string" == typeof a10.payload ? i2 ? ca(a10.payload) : b8.encode(a10.payload) : a10.payload);
        try {
          d2 = cb(a10.signature);
        } catch {
          throw new ch("Failed to base64url decode the signature");
        }
        let p2 = await cA(b10, j2);
        if (!await cq(j2, p2, d2, o2)) throw new ck();
        if (i2) try {
          e2 = cb(a10.payload);
        } catch {
          throw new ch("Failed to base64url decode the payload");
        }
        else e2 = "string" == typeof a10.payload ? b8.encode(a10.payload) : a10.payload;
        let q2 = { payload: e2 };
        return (void 0 !== a10.protected && (q2.protectedHeader = f2), void 0 !== a10.header && (q2.unprotectedHeader = a10.header), l2) ? { ...q2, key: p2 } : q2;
      }
      async function cC(a10, b10, c2) {
        if (a10 instanceof Uint8Array && (a10 = b9.decode(a10)), "string" != typeof a10) throw new ch("Compact JWS must be a string or Uint8Array");
        let { 0: d2, 1: e2, 2: f2, length: g2 } = a10.split(".");
        if (3 !== g2) throw new ch("Invalid Compact JWS");
        let h2 = await cB({ payload: e2, protected: d2, signature: f2 }, b10, c2), i2 = { payload: h2.payload, protectedHeader: h2.protectedHeader };
        return "function" == typeof b10 ? { ...i2, key: h2.key } : i2;
      }
      let cD = /^(\+|\-)? ?(\d+|\d+\.\d+) ?(seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)(?: (ago|from now))?$/i;
      function cE(a10) {
        let b10, c2 = cD.exec(a10);
        if (!c2 || c2[4] && c2[1]) throw TypeError("Invalid time period format");
        let d2 = parseFloat(c2[2]);
        switch (c2[3].toLowerCase()) {
          case "sec":
          case "secs":
          case "second":
          case "seconds":
          case "s":
            b10 = Math.round(d2);
            break;
          case "minute":
          case "minutes":
          case "min":
          case "mins":
          case "m":
            b10 = Math.round(60 * d2);
            break;
          case "hour":
          case "hours":
          case "hr":
          case "hrs":
          case "h":
            b10 = Math.round(3600 * d2);
            break;
          case "day":
          case "days":
          case "d":
            b10 = Math.round(86400 * d2);
            break;
          case "week":
          case "weeks":
          case "w":
            b10 = Math.round(604800 * d2);
            break;
          default:
            b10 = Math.round(31557600 * d2);
        }
        return "-" === c2[1] || "ago" === c2[4] ? -b10 : b10;
      }
      let cF = (a10) => a10.includes("/") ? a10.toLowerCase() : `application/${a10.toLowerCase()}`;
      async function cG(a10, b10, c2) {
        let d2 = await cC(a10, b10, c2);
        if (d2.protectedHeader.crit?.includes("b64") && false === d2.protectedHeader.b64) throw new ci("JWTs MUST NOT use unencoded payload");
        let e2 = { payload: function(a11, b11, c3 = {}) {
          var d3, e3;
          let f2, g2;
          try {
            f2 = JSON.parse(b9.decode(b11));
          } catch {
          }
          if (!cr(f2)) throw new ci("JWT Claims Set must be a top-level JSON object");
          let { typ: h2 } = c3;
          if (h2 && ("string" != typeof a11.typ || cF(a11.typ) !== cF(h2))) throw new cd('unexpected "typ" JWT header value', f2, "typ", "check_failed");
          let { requiredClaims: i2 = [], issuer: j2, subject: k2, audience: l2, maxTokenAge: m2 } = c3, n2 = [...i2];
          for (let a12 of (void 0 !== m2 && n2.push("iat"), void 0 !== l2 && n2.push("aud"), void 0 !== k2 && n2.push("sub"), void 0 !== j2 && n2.push("iss"), new Set(n2.reverse()))) if (!(a12 in f2)) throw new cd(`missing required "${a12}" claim`, f2, a12, "missing");
          if (j2 && !(Array.isArray(j2) ? j2 : [j2]).includes(f2.iss)) throw new cd('unexpected "iss" claim value', f2, "iss", "check_failed");
          if (k2 && f2.sub !== k2) throw new cd('unexpected "sub" claim value', f2, "sub", "check_failed");
          if (l2 && (d3 = f2.aud, e3 = "string" == typeof l2 ? [l2] : l2, "string" == typeof d3 ? !e3.includes(d3) : !(Array.isArray(d3) && e3.some(Set.prototype.has.bind(new Set(d3)))))) throw new cd('unexpected "aud" claim value', f2, "aud", "check_failed");
          switch (typeof c3.clockTolerance) {
            case "string":
              g2 = cE(c3.clockTolerance);
              break;
            case "number":
              g2 = c3.clockTolerance;
              break;
            case "undefined":
              g2 = 0;
              break;
            default:
              throw TypeError("Invalid clockTolerance option type");
          }
          let { currentDate: o2 } = c3, p2 = Math.floor((o2 || /* @__PURE__ */ new Date()).getTime() / 1e3);
          if ((void 0 !== f2.iat || m2) && "number" != typeof f2.iat) throw new cd('"iat" claim must be a number', f2, "iat", "invalid");
          if (void 0 !== f2.nbf) {
            if ("number" != typeof f2.nbf) throw new cd('"nbf" claim must be a number', f2, "nbf", "invalid");
            if (f2.nbf > p2 + g2) throw new cd('"nbf" claim timestamp check failed', f2, "nbf", "check_failed");
          }
          if (void 0 !== f2.exp) {
            if ("number" != typeof f2.exp) throw new cd('"exp" claim must be a number', f2, "exp", "invalid");
            if (f2.exp <= p2 - g2) throw new ce('"exp" claim timestamp check failed', f2, "exp", "check_failed");
          }
          if (m2) {
            let a12 = p2 - f2.iat;
            if (a12 - g2 > ("number" == typeof m2 ? m2 : cE(m2))) throw new ce('"iat" claim timestamp check failed (too far in the past)', f2, "iat", "check_failed");
            if (a12 < 0 - g2) throw new cd('"iat" claim timestamp check failed (it should be in the past)', f2, "iat", "check_failed");
          }
          return f2;
        }(d2.protectedHeader, d2.payload, c2), protectedHeader: d2.protectedHeader };
        return "function" == typeof b10 ? { ...e2, key: d2.key } : e2;
      }
      async function cH(a10) {
        try {
          return (await cG(a10, function() {
            let a11 = process.env.JWT_SECRET;
            if (!a11) throw Error("JWT_SECRET is missing");
            return new TextEncoder().encode(a11);
          }())).payload;
        } catch {
          return null;
        }
      }
      let cI = (j = { ...y = { locales: ["de", "en"], defaultLocale: "de", localePrefix: "always" }, localePrefix: "object" == typeof (A = y.localePrefix) ? A : { mode: A || "always" }, localeCookie: !!((z = y.localeCookie) ?? 1) && { name: "NEXT_LOCALE", sameSite: "lax", ..."object" == typeof z && z }, localeDetection: y.localeDetection ?? true, alternateLinks: y.alternateLinks ?? true }, function(a10) {
        var b10, c2;
        let d2;
        try {
          d2 = decodeURI(a10.nextUrl.pathname);
        } catch {
          return am.next();
        }
        let e2 = d2.replace(/\\/g, "%5C").replace(/\/+/g, "/"), { domain: f2, locale: g2 } = (b10 = a10.headers, c2 = a10.cookies, j.domains ? function(a11, b11, c3, d3) {
          let e3, f3 = function(a12, b12) {
            let c4 = bP(a12);
            if (c4) return b12.find((a13) => a13.domain === c4);
          }(b11, a11.domains);
          if (!f3) return { locale: b7(a11, b11, c3, d3) };
          if (d3) {
            let b12 = bN(d3, a11.locales, a11.localePrefix, f3)?.locale;
            if (b12) {
              if (!bQ(b12, f3)) return { locale: b12, domain: f3 };
              e3 = b12;
            }
          }
          if (!e3 && a11.localeDetection) {
            let b12 = b6(a11, c3);
            b12 && bQ(b12, f3) && (e3 = b12);
          }
          if (!e3 && a11.localeDetection) {
            let a12 = b5(b11, f3.locales, f3.defaultLocale);
            a12 && (e3 = a12);
          }
          return e3 || (e3 = f3.defaultLocale), { locale: e3, domain: f3 };
        }(j, b10, c2, e2) : { locale: b7(j, b10, c2, e2) }), h2 = f2 ? f2.defaultLocale === g2 : g2 === j.defaultLocale, i2 = j.domains?.filter((a11) => bQ(g2, a11)) || [], k2 = null != j.domains && !f2;
        function l2(b11) {
          var c3;
          let d3 = new URL(b11, a10.url);
          a10.nextUrl.basePath && (c3 = d3.pathname, d3.pathname = bC(a10.nextUrl.basePath + c3));
          let e3 = new Headers(a10.headers);
          return e3.set("X-NEXT-INTL-LOCALE", g2), bC(a10.nextUrl.pathname) !== bC(d3.pathname) ? am.rewrite(d3, { request: { headers: e3 } }) : am.next({ request: { headers: e3 } });
        }
        function m2(b11, c3) {
          var d3;
          let e3 = new URL(b11, a10.url);
          if (e3.pathname = bC(e3.pathname), i2.length > 0 && !c3 && f2) {
            let a11 = bR(f2, g2, i2);
            a11 && (c3 = a11.domain, a11.defaultLocale === g2 && "as-needed" === j.localePrefix.mode && (e3.pathname = bL(e3.pathname, j.locales, j.localePrefix)));
          }
          return c3 && (e3.host = c3, a10.headers.get("x-forwarded-host")) && (e3.protocol = a10.headers.get("x-forwarded-proto") ?? a10.nextUrl.protocol, e3.port = c3.split(":")[1] ?? a10.headers.get("x-forwarded-port") ?? ""), a10.nextUrl.basePath && (d3 = e3.pathname, e3.pathname = bC(a10.nextUrl.basePath + d3)), t2 = true, am.redirect(e3.toString());
        }
        let n2 = bL(e2, j.locales, j.localePrefix), o2 = bN(e2, j.locales, j.localePrefix, f2), p2 = null != o2, q2 = "never" === j.localePrefix.mode || h2 && "as-needed" === j.localePrefix.mode, r2, s2, t2, u2 = n2, v2 = j.pathnames;
        if (v2) {
          let b11;
          if ([b11, s2] = function(a11, b12, c3) {
            for (let d3 of Object.keys(a11).sort(bJ)) {
              let e3 = a11[d3];
              if ("string" == typeof e3) {
                if (bD(e3, b12)) return [void 0, d3];
              } else {
                let f3 = Object.entries(e3), g3 = f3.findIndex(([a12]) => a12 === c3);
                for (let [c4] of (g3 > 0 && f3.unshift(f3.splice(g3, 1)[0]), f3)) if (bD(bB(a11[d3], c4, d3), b12)) return [c4, d3];
              }
            }
            for (let c4 of Object.keys(a11)) if (bD(c4, b12)) return [void 0, c4];
            return [void 0, void 0];
          }(v2, n2, g2), s2) {
            let c3 = v2[s2], d3 = bB(c3, g2, s2);
            if (bD(d3, n2)) u2 = bK(n2, d3, s2);
            else {
              let e3;
              e3 = b11 ? bB(c3, b11, s2) : s2;
              let f3 = q2 ? void 0 : bE(g2, j.localePrefix);
              r2 = m2(bO(bK(n2, e3, d3), f3, a10.nextUrl.search));
            }
          }
        }
        if (!r2) if ("/" !== u2 || p2) {
          let b11 = bO(u2, `/${g2}`, a10.nextUrl.search);
          if (p2) {
            let c3 = bO(n2, o2.prefix, a10.nextUrl.search);
            if ("never" === j.localePrefix.mode) r2 = m2(bO(n2, void 0, a10.nextUrl.search));
            else if (o2.exact) if (h2 && q2) r2 = m2(bO(n2, void 0, a10.nextUrl.search));
            else if (j.domains) {
              let a11 = bR(f2, o2.locale, i2);
              r2 = f2?.domain === a11?.domain || k2 ? l2(b11) : m2(c3, a11?.domain);
            } else r2 = l2(b11);
            else r2 = m2(c3);
          } else r2 = q2 ? l2(b11) : m2(bO(n2, bE(g2, j.localePrefix), a10.nextUrl.search));
        } else r2 = q2 ? l2(bO(u2, `/${g2}`, a10.nextUrl.search)) : m2(bO(n2, bE(g2, j.localePrefix), a10.nextUrl.search));
        return function(a11, b11, c3, d3, e3) {
          if (!d3.localeCookie) return;
          let { name: f3, ...g3 } = d3.localeCookie, h3 = a11.cookies.has(f3);
          h3 && a11.cookies.get(f3)?.value !== c3 ? b11.cookies.set(f3, c3, { path: a11.nextUrl.basePath || void 0, ...g3 }) : h3 || b5(a11.headers, e3?.locales || d3.locales, d3.defaultLocale) === c3 || b11.cookies.set(f3, c3, { path: a11.nextUrl.basePath || void 0, ...g3 });
        }(a10, r2, g2, j, f2), !t2 && "never" !== j.localePrefix.mode && j.alternateLinks && j.locales.length > 1 && r2.headers.set("Link", function({ internalTemplateName: a11, localizedPathnames: b11, request: c3, resolvedLocale: d3, routing: e3 }) {
          let f3 = c3.nextUrl.clone(), g3 = bP(c3.headers);
          function h3(a12, b12) {
            var d4;
            return a12.pathname = bC(a12.pathname), c3.nextUrl.basePath && ((a12 = new URL(a12)).pathname = (d4 = a12.pathname, bC(c3.nextUrl.basePath + d4))), `<${a12.toString()}>; rel="alternate"; hreflang="${b12}"`;
          }
          function i3(c4, e4) {
            return b11 && "object" == typeof b11 ? bK(c4, b11[d3] ?? a11, b11[e4] ?? a11) : c4;
          }
          g3 && (f3.port = "", f3.host = g3), f3.protocol = c3.headers.get("x-forwarded-proto") ?? f3.protocol, f3.pathname = bL(f3.pathname, e3.locales, e3.localePrefix);
          let j2 = bM(e3.locales, e3.localePrefix, false).flatMap(([a12, c4]) => {
            let d4;
            function g4(a13) {
              return "/" === a13 ? c4 : c4 + a13;
            }
            if (e3.domains) return e3.domains.filter((b12) => bQ(a12, b12)).map((b12) => ((d4 = new URL(f3)).port = "", d4.host = b12.domain, d4.pathname = i3(f3.pathname, a12), a12 === b12.defaultLocale && "always" !== e3.localePrefix.mode || (d4.pathname = g4(d4.pathname)), h3(d4, a12)));
            {
              let c5;
              c5 = b11 && "object" == typeof b11 ? i3(f3.pathname, a12) : f3.pathname, a12 === e3.defaultLocale && "always" !== e3.localePrefix.mode || (c5 = g4(c5)), d4 = new URL(c5, f3);
            }
            return h3(d4, a12);
          });
          if (!e3.domains || 0 === e3.domains.length) {
            let a12 = i3(f3.pathname, e3.defaultLocale);
            if (a12) {
              let b12 = new URL(a12, f3);
              j2.push(h3(b12, "x-default"));
            }
          }
          return j2.join(", ");
        }({ routing: j, internalTemplateName: s2, localizedPathnames: null != s2 && v2 ? v2[s2] : void 0, request: a10, resolvedLocale: g2 })), r2;
      });
      async function cJ(a10) {
        let b10 = cI(a10), { pathname: c2 } = a10.nextUrl;
        if (!function(a11) {
          return !!/^\/(de|en)(\/|$)/.test(a11) && !/^\/(de|en)\/(login|register)\/?$/.test(a11) && (!!/^\/(de|en)\/?$/.test(a11) || /^\/(de|en)\/(business|competitors|analysis|reports|settings|admin)(\/|$)/.test(a11));
        }(c2)) return b10;
        let d2 = c2.startsWith("/en") ? "en" : "de", e2 = a10.cookies.get("access_token")?.value;
        if (!e2) return am.redirect(new URL(`/${d2}/login`, a10.url));
        let f2 = await cH(e2);
        return f2 && "access" === f2.type ? /\/(de|en)\/admin/.test(c2) && "admin" !== f2.role ? am.redirect(new URL(`/${d2}`, a10.url)) : b10 : am.redirect(new URL(`/${d2}/login`, a10.url));
      }
      let cK = { matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"] };
      Object.values({ NOT_FOUND: 404, FORBIDDEN: 403, UNAUTHORIZED: 401 });
      let cL = { ...B }, cM = "/src/middleware", cN = (0, cL.middleware || cL.default);
      class cO extends Error {
        constructor(a10) {
          super(a10), this.stack = "";
        }
      }
      if ("function" != typeof cN) throw new cO(`The Middleware file "${cM}" must export a function named \`middleware\` or a default function.`);
      let cP = (a10) => bz({ ...a10, page: cM, handler: async (...a11) => {
        try {
          return await cN(...a11);
        } catch (e2) {
          let b10 = a11[0], c2 = new URL(b10.url), d2 = c2.pathname + c2.search;
          throw await F(e2, { path: d2, method: b10.method, headers: Object.fromEntries(b10.headers.entries()) }, { routerKind: "Pages Router", routePath: "/proxy", routeType: "proxy", revalidateReason: void 0 }), e2;
        }
      } });
    }, 643: (a, b, c) => {
      "use strict";
      Object.defineProperty(b, "__esModule", { value: true });
      var d = { getTestReqInfo: function() {
        return i;
      }, withRequest: function() {
        return h;
      } };
      for (var e in d) Object.defineProperty(b, e, { enumerable: true, get: d[e] });
      let f = new (c(521)).AsyncLocalStorage();
      function g(a2, b2) {
        let c2 = b2.header(a2, "next-test-proxy-port");
        if (!c2) return;
        let d2 = b2.url(a2);
        return { url: d2, proxyPort: Number(c2), testData: b2.header(a2, "next-test-data") || "" };
      }
      function h(a2, b2, c2) {
        let d2 = g(a2, b2);
        return d2 ? f.run(d2, c2) : c2();
      }
      function i(a2, b2) {
        let c2 = f.getStore();
        return c2 || (a2 && b2 ? g(a2, b2) : void 0);
      }
    }, 852: (a) => {
      (() => {
        "use strict";
        "u" > typeof __nccwpck_require__ && (__nccwpck_require__.ab = "//");
        var b, c, d, e, f = {};
        f.parse = function(a2, c2) {
          if ("string" != typeof a2) throw TypeError("argument str must be a string");
          for (var e2 = {}, f2 = a2.split(d), g = (c2 || {}).decode || b, h = 0; h < f2.length; h++) {
            var i = f2[h], j = i.indexOf("=");
            if (!(j < 0)) {
              var k = i.substr(0, j).trim(), l = i.substr(++j, i.length).trim();
              '"' == l[0] && (l = l.slice(1, -1)), void 0 == e2[k] && (e2[k] = function(a3, b2) {
                try {
                  return b2(a3);
                } catch (b3) {
                  return a3;
                }
              }(l, g));
            }
          }
          return e2;
        }, f.serialize = function(a2, b2, d2) {
          var f2 = d2 || {}, g = f2.encode || c;
          if ("function" != typeof g) throw TypeError("option encode is invalid");
          if (!e.test(a2)) throw TypeError("argument name is invalid");
          var h = g(b2);
          if (h && !e.test(h)) throw TypeError("argument val is invalid");
          var i = a2 + "=" + h;
          if (null != f2.maxAge) {
            var j = f2.maxAge - 0;
            if (isNaN(j) || !isFinite(j)) throw TypeError("option maxAge is invalid");
            i += "; Max-Age=" + Math.floor(j);
          }
          if (f2.domain) {
            if (!e.test(f2.domain)) throw TypeError("option domain is invalid");
            i += "; Domain=" + f2.domain;
          }
          if (f2.path) {
            if (!e.test(f2.path)) throw TypeError("option path is invalid");
            i += "; Path=" + f2.path;
          }
          if (f2.expires) {
            if ("function" != typeof f2.expires.toUTCString) throw TypeError("option expires is invalid");
            i += "; Expires=" + f2.expires.toUTCString();
          }
          if (f2.httpOnly && (i += "; HttpOnly"), f2.secure && (i += "; Secure"), f2.sameSite) switch ("string" == typeof f2.sameSite ? f2.sameSite.toLowerCase() : f2.sameSite) {
            case true:
            case "strict":
              i += "; SameSite=Strict";
              break;
            case "lax":
              i += "; SameSite=Lax";
              break;
            case "none":
              i += "; SameSite=None";
              break;
            default:
              throw TypeError("option sameSite is invalid");
          }
          return i;
        }, b = decodeURIComponent, c = encodeURIComponent, d = /; */, e = /^[\u0009\u0020-\u007e\u0080-\u00ff]+$/, a.exports = f;
      })();
    }, 918: (a) => {
      "use strict";
      var b = Object.defineProperty, c = Object.getOwnPropertyDescriptor, d = Object.getOwnPropertyNames, e = Object.prototype.hasOwnProperty, f = {}, g = { RequestCookies: () => n, ResponseCookies: () => o, parseCookie: () => j, parseSetCookie: () => k, stringifyCookie: () => i };
      for (var h in g) b(f, h, { get: g[h], enumerable: true });
      function i(a2) {
        var b2;
        let c2 = ["path" in a2 && a2.path && `Path=${a2.path}`, "expires" in a2 && (a2.expires || 0 === a2.expires) && `Expires=${("number" == typeof a2.expires ? new Date(a2.expires) : a2.expires).toUTCString()}`, "maxAge" in a2 && "number" == typeof a2.maxAge && `Max-Age=${a2.maxAge}`, "domain" in a2 && a2.domain && `Domain=${a2.domain}`, "secure" in a2 && a2.secure && "Secure", "httpOnly" in a2 && a2.httpOnly && "HttpOnly", "sameSite" in a2 && a2.sameSite && `SameSite=${a2.sameSite}`, "partitioned" in a2 && a2.partitioned && "Partitioned", "priority" in a2 && a2.priority && `Priority=${a2.priority}`].filter(Boolean), d2 = `${a2.name}=${encodeURIComponent(null != (b2 = a2.value) ? b2 : "")}`;
        return 0 === c2.length ? d2 : `${d2}; ${c2.join("; ")}`;
      }
      function j(a2) {
        let b2 = /* @__PURE__ */ new Map();
        for (let c2 of a2.split(/; */)) {
          if (!c2) continue;
          let a3 = c2.indexOf("=");
          if (-1 === a3) {
            b2.set(c2, "true");
            continue;
          }
          let [d2, e2] = [c2.slice(0, a3), c2.slice(a3 + 1)];
          try {
            b2.set(d2, decodeURIComponent(null != e2 ? e2 : "true"));
          } catch {
          }
        }
        return b2;
      }
      function k(a2) {
        if (!a2) return;
        let [[b2, c2], ...d2] = j(a2), { domain: e2, expires: f2, httponly: g2, maxage: h2, path: i2, samesite: k2, secure: n2, partitioned: o2, priority: p } = Object.fromEntries(d2.map(([a3, b3]) => [a3.toLowerCase().replace(/-/g, ""), b3]));
        {
          var q, r, s = { name: b2, value: decodeURIComponent(c2), domain: e2, ...f2 && { expires: new Date(f2) }, ...g2 && { httpOnly: true }, ..."string" == typeof h2 && { maxAge: Number(h2) }, path: i2, ...k2 && { sameSite: l.includes(q = (q = k2).toLowerCase()) ? q : void 0 }, ...n2 && { secure: true }, ...p && { priority: m.includes(r = (r = p).toLowerCase()) ? r : void 0 }, ...o2 && { partitioned: true } };
          let a3 = {};
          for (let b3 in s) s[b3] && (a3[b3] = s[b3]);
          return a3;
        }
      }
      a.exports = ((a2, f2, g2, h2) => {
        if (f2 && "object" == typeof f2 || "function" == typeof f2) for (let i2 of d(f2)) e.call(a2, i2) || i2 === g2 || b(a2, i2, { get: () => f2[i2], enumerable: !(h2 = c(f2, i2)) || h2.enumerable });
        return a2;
      })(b({}, "__esModule", { value: true }), f);
      var l = ["strict", "lax", "none"], m = ["low", "medium", "high"], n = class {
        constructor(a2) {
          this._parsed = /* @__PURE__ */ new Map(), this._headers = a2;
          const b2 = a2.get("cookie");
          if (b2) for (const [a3, c2] of j(b2)) this._parsed.set(a3, { name: a3, value: c2 });
        }
        [Symbol.iterator]() {
          return this._parsed[Symbol.iterator]();
        }
        get size() {
          return this._parsed.size;
        }
        get(...a2) {
          let b2 = "string" == typeof a2[0] ? a2[0] : a2[0].name;
          return this._parsed.get(b2);
        }
        getAll(...a2) {
          var b2;
          let c2 = Array.from(this._parsed);
          if (!a2.length) return c2.map(([a3, b3]) => b3);
          let d2 = "string" == typeof a2[0] ? a2[0] : null == (b2 = a2[0]) ? void 0 : b2.name;
          return c2.filter(([a3]) => a3 === d2).map(([a3, b3]) => b3);
        }
        has(a2) {
          return this._parsed.has(a2);
        }
        set(...a2) {
          let [b2, c2] = 1 === a2.length ? [a2[0].name, a2[0].value] : a2, d2 = this._parsed;
          return d2.set(b2, { name: b2, value: c2 }), this._headers.set("cookie", Array.from(d2).map(([a3, b3]) => i(b3)).join("; ")), this;
        }
        delete(a2) {
          let b2 = this._parsed, c2 = Array.isArray(a2) ? a2.map((a3) => b2.delete(a3)) : b2.delete(a2);
          return this._headers.set("cookie", Array.from(b2).map(([a3, b3]) => i(b3)).join("; ")), c2;
        }
        clear() {
          return this.delete(Array.from(this._parsed.keys())), this;
        }
        [Symbol.for("edge-runtime.inspect.custom")]() {
          return `RequestCookies ${JSON.stringify(Object.fromEntries(this._parsed))}`;
        }
        toString() {
          return [...this._parsed.values()].map((a2) => `${a2.name}=${encodeURIComponent(a2.value)}`).join("; ");
        }
      }, o = class {
        constructor(a2) {
          var b2, c2, d2;
          this._parsed = /* @__PURE__ */ new Map(), this._headers = a2;
          const e2 = null != (d2 = null != (c2 = null == (b2 = a2.getSetCookie) ? void 0 : b2.call(a2)) ? c2 : a2.get("set-cookie")) ? d2 : [];
          for (const a3 of Array.isArray(e2) ? e2 : function(a4) {
            if (!a4) return [];
            var b3, c3, d3, e3, f2, g2 = [], h2 = 0;
            function i2() {
              for (; h2 < a4.length && /\s/.test(a4.charAt(h2)); ) h2 += 1;
              return h2 < a4.length;
            }
            for (; h2 < a4.length; ) {
              for (b3 = h2, f2 = false; i2(); ) if ("," === (c3 = a4.charAt(h2))) {
                for (d3 = h2, h2 += 1, i2(), e3 = h2; h2 < a4.length && "=" !== (c3 = a4.charAt(h2)) && ";" !== c3 && "," !== c3; ) h2 += 1;
                h2 < a4.length && "=" === a4.charAt(h2) ? (f2 = true, h2 = e3, g2.push(a4.substring(b3, d3)), b3 = h2) : h2 = d3 + 1;
              } else h2 += 1;
              (!f2 || h2 >= a4.length) && g2.push(a4.substring(b3, a4.length));
            }
            return g2;
          }(e2)) {
            const b3 = k(a3);
            b3 && this._parsed.set(b3.name, b3);
          }
        }
        get(...a2) {
          let b2 = "string" == typeof a2[0] ? a2[0] : a2[0].name;
          return this._parsed.get(b2);
        }
        getAll(...a2) {
          var b2;
          let c2 = Array.from(this._parsed.values());
          if (!a2.length) return c2;
          let d2 = "string" == typeof a2[0] ? a2[0] : null == (b2 = a2[0]) ? void 0 : b2.name;
          return c2.filter((a3) => a3.name === d2);
        }
        has(a2) {
          return this._parsed.has(a2);
        }
        set(...a2) {
          let [b2, c2, d2] = 1 === a2.length ? [a2[0].name, a2[0].value, a2[0]] : a2, e2 = this._parsed;
          return e2.set(b2, function(a3 = { name: "", value: "" }) {
            return "number" == typeof a3.expires && (a3.expires = new Date(a3.expires)), a3.maxAge && (a3.expires = new Date(Date.now() + 1e3 * a3.maxAge)), (null === a3.path || void 0 === a3.path) && (a3.path = "/"), a3;
          }({ name: b2, value: c2, ...d2 })), function(a3, b3) {
            for (let [, c3] of (b3.delete("set-cookie"), a3)) {
              let a4 = i(c3);
              b3.append("set-cookie", a4);
            }
          }(e2, this._headers), this;
        }
        delete(...a2) {
          let [b2, c2] = "string" == typeof a2[0] ? [a2[0]] : [a2[0].name, a2[0]];
          return this.set({ ...c2, name: b2, value: "", expires: /* @__PURE__ */ new Date(0) });
        }
        [Symbol.for("edge-runtime.inspect.custom")]() {
          return `ResponseCookies ${JSON.stringify(Object.fromEntries(this._parsed))}`;
        }
        toString() {
          return [...this._parsed.values()].map(i).join("; ");
        }
      };
    }, 987: (a, b, c) => {
      "use strict";
      Object.defineProperty(b, "__esModule", { value: true });
      var d = { interceptTestApis: function() {
        return h;
      }, wrapRequestHandler: function() {
        return i;
      } };
      for (var e in d) Object.defineProperty(b, e, { enumerable: true, get: d[e] });
      let f = c(643), g = c(318);
      function h() {
        return (0, g.interceptFetch)(c.g.fetch);
      }
      function i(a2) {
        return (b2, c2) => (0, f.withRequest)(b2, g.reader, () => a2(b2, c2));
      }
    }, 990: (a, b, c) => {
      var d, e = { 226: function(e2, f2) {
        !function(g2, h) {
          "use strict";
          var i = "function", j = "undefined", k = "object", l = "string", m = "major", n = "model", o = "name", p = "type", q = "vendor", r = "version", s = "architecture", t = "console", u = "mobile", v = "tablet", w = "smarttv", x = "wearable", y = "embedded", z = "Amazon", A = "Apple", B = "ASUS", C = "BlackBerry", D = "Browser", E = "Chrome", F = "Firefox", G = "Google", H = "Huawei", I = "Microsoft", J = "Motorola", K = "Opera", L = "Samsung", M = "Sharp", N = "Sony", O = "Xiaomi", P = "Zebra", Q = "Facebook", R = "Chromium OS", S = "Mac OS", T = function(a2, b2) {
            var c2 = {};
            for (var d2 in a2) b2[d2] && b2[d2].length % 2 == 0 ? c2[d2] = b2[d2].concat(a2[d2]) : c2[d2] = a2[d2];
            return c2;
          }, U = function(a2) {
            for (var b2 = {}, c2 = 0; c2 < a2.length; c2++) b2[a2[c2].toUpperCase()] = a2[c2];
            return b2;
          }, V = function(a2, b2) {
            return typeof a2 === l && -1 !== W(b2).indexOf(W(a2));
          }, W = function(a2) {
            return a2.toLowerCase();
          }, X = function(a2, b2) {
            if (typeof a2 === l) return a2 = a2.replace(/^\s\s*/, ""), typeof b2 === j ? a2 : a2.substring(0, 350);
          }, Y = function(a2, b2) {
            for (var c2, d2, e3, f3, g3, h2, j2 = 0; j2 < b2.length && !g3; ) {
              var l2 = b2[j2], m2 = b2[j2 + 1];
              for (c2 = d2 = 0; c2 < l2.length && !g3 && l2[c2]; ) if (g3 = l2[c2++].exec(a2)) for (e3 = 0; e3 < m2.length; e3++) h2 = g3[++d2], typeof (f3 = m2[e3]) === k && f3.length > 0 ? 2 === f3.length ? typeof f3[1] == i ? this[f3[0]] = f3[1].call(this, h2) : this[f3[0]] = f3[1] : 3 === f3.length ? typeof f3[1] !== i || f3[1].exec && f3[1].test ? this[f3[0]] = h2 ? h2.replace(f3[1], f3[2]) : void 0 : this[f3[0]] = h2 ? f3[1].call(this, h2, f3[2]) : void 0 : 4 === f3.length && (this[f3[0]] = h2 ? f3[3].call(this, h2.replace(f3[1], f3[2])) : void 0) : this[f3] = h2 || void 0;
              j2 += 2;
            }
          }, Z = function(a2, b2) {
            for (var c2 in b2) if (typeof b2[c2] === k && b2[c2].length > 0) {
              for (var d2 = 0; d2 < b2[c2].length; d2++) if (V(b2[c2][d2], a2)) return "?" === c2 ? void 0 : c2;
            } else if (V(b2[c2], a2)) return "?" === c2 ? void 0 : c2;
            return a2;
          }, $ = { ME: "4.90", "NT 3.11": "NT3.51", "NT 4.0": "NT4.0", 2e3: "NT 5.0", XP: ["NT 5.1", "NT 5.2"], Vista: "NT 6.0", 7: "NT 6.1", 8: "NT 6.2", 8.1: "NT 6.3", 10: ["NT 6.4", "NT 10.0"], RT: "ARM" }, _ = { browser: [[/\b(?:crmo|crios)\/([\w\.]+)/i], [r, [o, "Chrome"]], [/edg(?:e|ios|a)?\/([\w\.]+)/i], [r, [o, "Edge"]], [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i], [o, r], [/opios[\/ ]+([\w\.]+)/i], [r, [o, K + " Mini"]], [/\bopr\/([\w\.]+)/i], [r, [o, K]], [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer)[\/ ]?([\w\.]*)/i, /(avant |iemobile|slim)(?:browser)?[\/ ]?([\w\.]*)/i, /(ba?idubrowser)[\/ ]?([\w\.]+)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|bolt|iron|vivaldi|iridium|phantomjs|bowser|quark|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|qq|duckduckgo)\/([-\w\.]+)/i, /(heytap|ovi)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i], [o, r], [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i], [r, [o, "UC" + D]], [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i], [r, [o, "WeChat(Win) Desktop"]], [/micromessenger\/([\w\.]+)/i], [r, [o, "WeChat"]], [/konqueror\/([\w\.]+)/i], [r, [o, "Konqueror"]], [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i], [r, [o, "IE"]], [/ya(?:search)?browser\/([\w\.]+)/i], [r, [o, "Yandex"]], [/(avast|avg)\/([\w\.]+)/i], [[o, /(.+)/, "$1 Secure " + D], r], [/\bfocus\/([\w\.]+)/i], [r, [o, F + " Focus"]], [/\bopt\/([\w\.]+)/i], [r, [o, K + " Touch"]], [/coc_coc\w+\/([\w\.]+)/i], [r, [o, "Coc Coc"]], [/dolfin\/([\w\.]+)/i], [r, [o, "Dolphin"]], [/coast\/([\w\.]+)/i], [r, [o, K + " Coast"]], [/miuibrowser\/([\w\.]+)/i], [r, [o, "MIUI " + D]], [/fxios\/([-\w\.]+)/i], [r, [o, F]], [/\bqihu|(qi?ho?o?|360)browser/i], [[o, "360 " + D]], [/(oculus|samsung|sailfish|huawei)browser\/([\w\.]+)/i], [[o, /(.+)/, "$1 " + D], r], [/(comodo_dragon)\/([\w\.]+)/i], [[o, /_/g, " "], r], [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|baiduboxapp|2345Explorer)[\/ ]?([\w\.]+)/i], [o, r], [/(metasr)[\/ ]?([\w\.]+)/i, /(lbbrowser)/i, /\[(linkedin)app\]/i], [o], [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i], [[o, Q], r], [/(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(chromium|instagram)[\/ ]([-\w\.]+)/i], [o, r], [/\bgsa\/([\w\.]+) .*safari\//i], [r, [o, "GSA"]], [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i], [r, [o, "TikTok"]], [/headlesschrome(?:\/([\w\.]+)| )/i], [r, [o, E + " Headless"]], [/ wv\).+(chrome)\/([\w\.]+)/i], [[o, E + " WebView"], r], [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i], [r, [o, "Android " + D]], [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i], [o, r], [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i], [r, [o, "Mobile Safari"]], [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i], [r, o], [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i], [o, [r, Z, { "1.0": "/8", 1.2: "/1", 1.3: "/3", "2.0": "/412", "2.0.2": "/416", "2.0.3": "/417", "2.0.4": "/419", "?": "/" }]], [/(webkit|khtml)\/([\w\.]+)/i], [o, r], [/(navigator|netscape\d?)\/([-\w\.]+)/i], [[o, "Netscape"], r], [/mobile vr; rv:([\w\.]+)\).+firefox/i], [r, [o, F + " Reality"]], [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror|klar)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(polaris|lynx|dillo|icab|doris|amaya|w3m|netsurf|sleipnir|obigo|mosaic|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /(links) \(([\w\.]+)/i, /panasonic;(viera)/i], [o, r], [/(cobalt)\/([\w\.]+)/i], [o, [r, /master.|lts./, ""]]], cpu: [[/(?:(amd|x(?:(?:86|64)[-_])?|wow|win)64)[;\)]/i], [[s, "amd64"]], [/(ia32(?=;))/i], [[s, W]], [/((?:i[346]|x)86)[;\)]/i], [[s, "ia32"]], [/\b(aarch64|arm(v?8e?l?|_?64))\b/i], [[s, "arm64"]], [/\b(arm(?:v[67])?ht?n?[fl]p?)\b/i], [[s, "armhf"]], [/windows (ce|mobile); ppc;/i], [[s, "arm"]], [/((?:ppc|powerpc)(?:64)?)(?: mac|;|\))/i], [[s, /ower/, "", W]], [/(sun4\w)[;\)]/i], [[s, "sparc"]], [/((?:avr32|ia64(?=;))|68k(?=\))|\barm(?=v(?:[1-7]|[5-7]1)l?|;|eabi)|(?=atmel )avr|(?:irix|mips|sparc)(?:64)?\b|pa-risc)/i], [[s, W]]], device: [[/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i], [n, [q, L], [p, v]], [/\b((?:s[cgp]h|gt|sm)-\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]([-\w]+)/i, /sec-(sgh\w+)/i], [n, [q, L], [p, u]], [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i], [n, [q, A], [p, u]], [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i], [n, [q, A], [p, v]], [/(macintosh);/i], [n, [q, A]], [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i], [n, [q, M], [p, u]], [/\b((?:ag[rs][23]?|bah2?|sht?|btv)-a?[lw]\d{2})\b(?!.+d\/s)/i], [n, [q, H], [p, v]], [/(?:huawei|honor)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i], [n, [q, H], [p, u]], [/\b(poco[\w ]+)(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite)?)(?: bui|\))/i], [[n, /_/g, " "], [q, O], [p, u]], [/\b(mi[-_ ]?(?:pad)(?:[\w_ ]+))(?: bui|\))/i], [[n, /_/g, " "], [q, O], [p, v]], [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i], [n, [q, "OPPO"], [p, u]], [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i], [n, [q, "Vivo"], [p, u]], [/\b(rmx[12]\d{3})(?: bui|;|\))/i], [n, [q, "Realme"], [p, u]], [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i], [n, [q, J], [p, u]], [/\b(mz60\d|xoom[2 ]{0,2}) build\//i], [n, [q, J], [p, v]], [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i], [n, [q, "LG"], [p, v]], [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv)\w+)/i, /\blg-?([\d\w]+) bui/i], [n, [q, "LG"], [p, u]], [/(ideatab[-\w ]+)/i, /lenovo ?(s[56]000[-\w]+|tab(?:[\w ]+)|yt[-\d\w]{6}|tb[-\d\w]{6})/i], [n, [q, "Lenovo"], [p, v]], [/(?:maemo|nokia).*(n900|lumia \d+)/i, /nokia[-_ ]?([-\w\.]*)/i], [[n, /_/g, " "], [q, "Nokia"], [p, u]], [/(pixel c)\b/i], [n, [q, G], [p, v]], [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i], [n, [q, G], [p, u]], [/droid.+ (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i], [n, [q, N], [p, u]], [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i], [[n, "Xperia Tablet"], [q, N], [p, v]], [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i], [n, [q, "OnePlus"], [p, u]], [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i], [n, [q, z], [p, v]], [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i], [[n, /(.+)/g, "Fire Phone $1"], [q, z], [p, u]], [/(playbook);[-\w\),; ]+(rim)/i], [n, q, [p, v]], [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i], [n, [q, C], [p, u]], [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i], [n, [q, B], [p, v]], [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i], [n, [q, B], [p, u]], [/(nexus 9)/i], [n, [q, "HTC"], [p, v]], [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i], [q, [n, /_/g, " "], [p, u]], [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i], [n, [q, "Acer"], [p, v]], [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i], [n, [q, "Meizu"], [p, u]], [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus|dell|meizu|motorola|polytron)[-_ ]?([-\w]*)/i, /(hp) ([\w ]+\w)/i, /(asus)-?(\w+)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w]+)/i, /(jolla)/i, /(oppo) ?([\w ]+) bui/i], [q, n, [p, u]], [/(kobo)\s(ereader|touch)/i, /(archos) (gamepad2?)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i], [q, n, [p, v]], [/(surface duo)/i], [n, [q, I], [p, v]], [/droid [\d\.]+; (fp\du?)(?: b|\))/i], [n, [q, "Fairphone"], [p, u]], [/(u304aa)/i], [n, [q, "AT&T"], [p, u]], [/\bsie-(\w*)/i], [n, [q, "Siemens"], [p, u]], [/\b(rct\w+) b/i], [n, [q, "RCA"], [p, v]], [/\b(venue[\d ]{2,7}) b/i], [n, [q, "Dell"], [p, v]], [/\b(q(?:mv|ta)\w+) b/i], [n, [q, "Verizon"], [p, v]], [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i], [n, [q, "Barnes & Noble"], [p, v]], [/\b(tm\d{3}\w+) b/i], [n, [q, "NuVision"], [p, v]], [/\b(k88) b/i], [n, [q, "ZTE"], [p, v]], [/\b(nx\d{3}j) b/i], [n, [q, "ZTE"], [p, u]], [/\b(gen\d{3}) b.+49h/i], [n, [q, "Swiss"], [p, u]], [/\b(zur\d{3}) b/i], [n, [q, "Swiss"], [p, v]], [/\b((zeki)?tb.*\b) b/i], [n, [q, "Zeki"], [p, v]], [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i], [[q, "Dragon Touch"], n, [p, v]], [/\b(ns-?\w{0,9}) b/i], [n, [q, "Insignia"], [p, v]], [/\b((nxa|next)-?\w{0,9}) b/i], [n, [q, "NextBook"], [p, v]], [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i], [[q, "Voice"], n, [p, u]], [/\b(lvtel\-)?(v1[12]) b/i], [[q, "LvTel"], n, [p, u]], [/\b(ph-1) /i], [n, [q, "Essential"], [p, u]], [/\b(v(100md|700na|7011|917g).*\b) b/i], [n, [q, "Envizen"], [p, v]], [/\b(trio[-\w\. ]+) b/i], [n, [q, "MachSpeed"], [p, v]], [/\btu_(1491) b/i], [n, [q, "Rotor"], [p, v]], [/(shield[\w ]+) b/i], [n, [q, "Nvidia"], [p, v]], [/(sprint) (\w+)/i], [q, n, [p, u]], [/(kin\.[onetw]{3})/i], [[n, /\./g, " "], [q, I], [p, u]], [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i], [n, [q, P], [p, v]], [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i], [n, [q, P], [p, u]], [/smart-tv.+(samsung)/i], [q, [p, w]], [/hbbtv.+maple;(\d+)/i], [[n, /^/, "SmartTV"], [q, L], [p, w]], [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i], [[q, "LG"], [p, w]], [/(apple) ?tv/i], [q, [n, A + " TV"], [p, w]], [/crkey/i], [[n, E + "cast"], [q, G], [p, w]], [/droid.+aft(\w)( bui|\))/i], [n, [q, z], [p, w]], [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i], [n, [q, M], [p, w]], [/(bravia[\w ]+)( bui|\))/i], [n, [q, N], [p, w]], [/(mitv-\w{5}) bui/i], [n, [q, O], [p, w]], [/Hbbtv.*(technisat) (.*);/i], [q, n, [p, w]], [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i], [[q, X], [n, X], [p, w]], [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i], [[p, w]], [/(ouya)/i, /(nintendo) ([wids3utch]+)/i], [q, n, [p, t]], [/droid.+; (shield) bui/i], [n, [q, "Nvidia"], [p, t]], [/(playstation [345portablevi]+)/i], [n, [q, N], [p, t]], [/\b(xbox(?: one)?(?!; xbox))[\); ]/i], [n, [q, I], [p, t]], [/((pebble))app/i], [q, n, [p, x]], [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i], [n, [q, A], [p, x]], [/droid.+; (glass) \d/i], [n, [q, G], [p, x]], [/droid.+; (wt63?0{2,3})\)/i], [n, [q, P], [p, x]], [/(quest( 2| pro)?)/i], [n, [q, Q], [p, x]], [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i], [q, [p, y]], [/(aeobc)\b/i], [n, [q, z], [p, y]], [/droid .+?; ([^;]+?)(?: bui|\) applew).+? mobile safari/i], [n, [p, u]], [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i], [n, [p, v]], [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i], [[p, v]], [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i], [[p, u]], [/(android[-\w\. ]{0,9});.+buil/i], [n, [q, "Generic"]]], engine: [[/windows.+ edge\/([\w\.]+)/i], [r, [o, "EdgeHTML"]], [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i], [r, [o, "Blink"]], [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i], [o, r], [/rv\:([\w\.]{1,9})\b.+(gecko)/i], [r, o]], os: [[/microsoft (windows) (vista|xp)/i], [o, r], [/(windows) nt 6\.2; (arm)/i, /(windows (?:phone(?: os)?|mobile))[\/ ]?([\d\.\w ]*)/i, /(windows)[\/ ]?([ntce\d\. ]+\w)(?!.+xbox)/i], [o, [r, Z, $]], [/(win(?=3|9|n)|win 9x )([nt\d\.]+)/i], [[o, "Windows"], [r, Z, $]], [/ip[honead]{2,4}\b(?:.*os ([\w]+) like mac|; opera)/i, /ios;fbsv\/([\d\.]+)/i, /cfnetwork\/.+darwin/i], [[r, /_/g, "."], [o, "iOS"]], [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i], [[o, S], [r, /_/g, "."]], [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i], [r, o], [/(android|webos|qnx|bada|rim tablet os|maemo|meego|sailfish)[-\/ ]?([\w\.]*)/i, /(blackberry)\w*\/([\w\.]*)/i, /(tizen|kaios)[\/ ]([\w\.]+)/i, /\((series40);/i], [o, r], [/\(bb(10);/i], [r, [o, C]], [/(?:symbian ?os|symbos|s60(?=;)|series60)[-\/ ]?([\w\.]*)/i], [r, [o, "Symbian"]], [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i], [r, [o, F + " OS"]], [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i], [r, [o, "webOS"]], [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i], [r, [o, "watchOS"]], [/crkey\/([\d\.]+)/i], [r, [o, E + "cast"]], [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i], [[o, R], r], [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux) ?([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i], [o, r], [/(sunos) ?([\w\.\d]*)/i], [[o, "Solaris"], r], [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i], [o, r]] }, aa = function(a2, b2) {
            if (typeof a2 === k && (b2 = a2, a2 = void 0), !(this instanceof aa)) return new aa(a2, b2).getResult();
            var c2 = typeof g2 !== j && g2.navigator ? g2.navigator : void 0, d2 = a2 || (c2 && c2.userAgent ? c2.userAgent : ""), e3 = c2 && c2.userAgentData ? c2.userAgentData : void 0, f3 = b2 ? T(_, b2) : _, h2 = c2 && c2.userAgent == d2;
            return this.getBrowser = function() {
              var a3, b3 = {};
              return b3[o] = void 0, b3[r] = void 0, Y.call(b3, d2, f3.browser), b3[m] = typeof (a3 = b3[r]) === l ? a3.replace(/[^\d\.]/g, "").split(".")[0] : void 0, h2 && c2 && c2.brave && typeof c2.brave.isBrave == i && (b3[o] = "Brave"), b3;
            }, this.getCPU = function() {
              var a3 = {};
              return a3[s] = void 0, Y.call(a3, d2, f3.cpu), a3;
            }, this.getDevice = function() {
              var a3 = {};
              return a3[q] = void 0, a3[n] = void 0, a3[p] = void 0, Y.call(a3, d2, f3.device), h2 && !a3[p] && e3 && e3.mobile && (a3[p] = u), h2 && "Macintosh" == a3[n] && c2 && typeof c2.standalone !== j && c2.maxTouchPoints && c2.maxTouchPoints > 2 && (a3[n] = "iPad", a3[p] = v), a3;
            }, this.getEngine = function() {
              var a3 = {};
              return a3[o] = void 0, a3[r] = void 0, Y.call(a3, d2, f3.engine), a3;
            }, this.getOS = function() {
              var a3 = {};
              return a3[o] = void 0, a3[r] = void 0, Y.call(a3, d2, f3.os), h2 && !a3[o] && e3 && "Unknown" != e3.platform && (a3[o] = e3.platform.replace(/chrome os/i, R).replace(/macos/i, S)), a3;
            }, this.getResult = function() {
              return { ua: this.getUA(), browser: this.getBrowser(), engine: this.getEngine(), os: this.getOS(), device: this.getDevice(), cpu: this.getCPU() };
            }, this.getUA = function() {
              return d2;
            }, this.setUA = function(a3) {
              return d2 = typeof a3 === l && a3.length > 350 ? X(a3, 350) : a3, this;
            }, this.setUA(d2), this;
          };
          aa.VERSION = "1.0.35", aa.BROWSER = U([o, r, m]), aa.CPU = U([s]), aa.DEVICE = U([n, q, p, t, u, w, v, x, y]), aa.ENGINE = aa.OS = U([o, r]), typeof f2 !== j ? (e2.exports && (f2 = e2.exports = aa), f2.UAParser = aa) : c.amdO ? void 0 === (d = function() {
            return aa;
          }.call(b, c, b, a)) || (a.exports = d) : typeof g2 !== j && (g2.UAParser = aa);
          var ab = typeof g2 !== j && (g2.jQuery || g2.Zepto);
          if (ab && !ab.ua) {
            var ac = new aa();
            ab.ua = ac.getResult(), ab.ua.get = function() {
              return ac.getUA();
            }, ab.ua.set = function(a2) {
              ac.setUA(a2);
              var b2 = ac.getResult();
              for (var c2 in b2) ab.ua[c2] = b2[c2];
            };
          }
        }("object" == typeof window ? window : this);
      } }, f = {};
      function g(a2) {
        var b2 = f[a2];
        if (void 0 !== b2) return b2.exports;
        var c2 = f[a2] = { exports: {} }, d2 = true;
        try {
          e[a2].call(c2.exports, c2, c2.exports, g), d2 = false;
        } finally {
          d2 && delete f[a2];
        }
        return c2.exports;
      }
      g.ab = "//", a.exports = g(226);
    } }, (a) => {
      var b = a(a.s = 608);
      (_ENTRIES = "u" < typeof _ENTRIES ? {} : _ENTRIES)["middleware_src/middleware"] = b;
    }]);
  }
});

// node_modules/@opennextjs/aws/dist/core/edgeFunctionHandler.js
var edgeFunctionHandler_exports = {};
__export(edgeFunctionHandler_exports, {
  default: () => edgeFunctionHandler
});
async function edgeFunctionHandler(request) {
  const path3 = new URL(request.url).pathname;
  const routes = globalThis._ROUTES;
  const correspondingRoute = routes.find((route) => route.regex.some((r) => new RegExp(r).test(path3)));
  if (!correspondingRoute) {
    throw new Error(`No route found for ${request.url}`);
  }
  const entry = await self._ENTRIES[`middleware_${correspondingRoute.name}`];
  const result = await entry.default({
    page: correspondingRoute.page,
    request: {
      ...request,
      page: {
        name: correspondingRoute.name
      }
    }
  });
  globalThis.__openNextAls.getStore()?.pendingPromiseRunner.add(result.waitUntil);
  const response = result.response;
  return response;
}
var init_edgeFunctionHandler = __esm({
  "node_modules/@opennextjs/aws/dist/core/edgeFunctionHandler.js"() {
    globalThis._ENTRIES = {};
    globalThis.self = globalThis;
    globalThis._ROUTES = [{ "name": "src/middleware", "page": "/", "regex": ["^(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/((?!api|_next|_vercel|.*\\..*).*))(\\.json)?[\\/#\\?]?$"] }];
    require_edge_runtime_webpack();
    require_middleware();
  }
});

// node_modules/@opennextjs/aws/dist/utils/promise.js
init_logger();
var DetachedPromise = class {
  resolve;
  reject;
  promise;
  constructor() {
    let resolve;
    let reject;
    this.promise = new Promise((res, rej) => {
      resolve = res;
      reject = rej;
    });
    this.resolve = resolve;
    this.reject = reject;
  }
};
var DetachedPromiseRunner = class {
  promises = [];
  withResolvers() {
    const detachedPromise = new DetachedPromise();
    this.promises.push(detachedPromise);
    return detachedPromise;
  }
  add(promise) {
    const detachedPromise = new DetachedPromise();
    this.promises.push(detachedPromise);
    promise.then(detachedPromise.resolve, detachedPromise.reject);
  }
  async await() {
    debug(`Awaiting ${this.promises.length} detached promises`);
    const results = await Promise.allSettled(this.promises.map((p) => p.promise));
    const rejectedPromises = results.filter((r) => r.status === "rejected");
    rejectedPromises.forEach((r) => {
      error(r.reason);
    });
  }
};
async function awaitAllDetachedPromise() {
  const store = globalThis.__openNextAls.getStore();
  const promisesToAwait = store?.pendingPromiseRunner.await() ?? Promise.resolve();
  if (store?.waitUntil) {
    store.waitUntil(promisesToAwait);
    return;
  }
  await promisesToAwait;
}
function provideNextAfterProvider() {
  const NEXT_REQUEST_CONTEXT_SYMBOL = Symbol.for("@next/request-context");
  const VERCEL_REQUEST_CONTEXT_SYMBOL = Symbol.for("@vercel/request-context");
  const store = globalThis.__openNextAls.getStore();
  const waitUntil = store?.waitUntil ?? ((promise) => store?.pendingPromiseRunner.add(promise));
  const nextAfterContext = {
    get: () => ({
      waitUntil
    })
  };
  globalThis[NEXT_REQUEST_CONTEXT_SYMBOL] = nextAfterContext;
  if (process.env.EMULATE_VERCEL_REQUEST_CONTEXT) {
    globalThis[VERCEL_REQUEST_CONTEXT_SYMBOL] = nextAfterContext;
  }
}
function runWithOpenNextRequestContext({ isISRRevalidation, waitUntil, requestId = Math.random().toString(36) }, fn) {
  return globalThis.__openNextAls.run({
    requestId,
    pendingPromiseRunner: new DetachedPromiseRunner(),
    isISRRevalidation,
    waitUntil,
    writtenTags: /* @__PURE__ */ new Set()
  }, async () => {
    provideNextAfterProvider();
    let result;
    try {
      result = await fn();
    } finally {
      await awaitAllDetachedPromise();
    }
    return result;
  });
}

// node_modules/@opennextjs/aws/dist/adapters/middleware.js
init_logger();

// node_modules/@opennextjs/aws/dist/core/createGenericHandler.js
init_logger();

// node_modules/@opennextjs/aws/dist/core/resolve.js
async function resolveConverter(converter2) {
  if (typeof converter2 === "function") {
    return converter2();
  }
  const m_1 = await Promise.resolve().then(() => (init_edge(), edge_exports));
  return m_1.default;
}
async function resolveWrapper(wrapper) {
  if (typeof wrapper === "function") {
    return wrapper();
  }
  const m_1 = await Promise.resolve().then(() => (init_cloudflare_edge(), cloudflare_edge_exports));
  return m_1.default;
}
async function resolveOriginResolver(originResolver) {
  if (typeof originResolver === "function") {
    return originResolver();
  }
  const m_1 = await Promise.resolve().then(() => (init_pattern_env(), pattern_env_exports));
  return m_1.default;
}
async function resolveAssetResolver(assetResolver) {
  if (typeof assetResolver === "function") {
    return assetResolver();
  }
  const m_1 = await Promise.resolve().then(() => (init_dummy(), dummy_exports));
  return m_1.default;
}
async function resolveProxyRequest(proxyRequest) {
  if (typeof proxyRequest === "function") {
    return proxyRequest();
  }
  const m_1 = await Promise.resolve().then(() => (init_fetch(), fetch_exports));
  return m_1.default;
}

// node_modules/@opennextjs/aws/dist/core/createGenericHandler.js
async function createGenericHandler(handler3) {
  const config = await import("./open-next.config.mjs").then((m) => m.default);
  globalThis.openNextConfig = config;
  const handlerConfig = config[handler3.type];
  const override = handlerConfig && "override" in handlerConfig ? handlerConfig.override : void 0;
  const converter2 = await resolveConverter(override?.converter);
  const { name, wrapper } = await resolveWrapper(override?.wrapper);
  debug("Using wrapper", name);
  return wrapper(handler3.handler, converter2);
}

// node_modules/@opennextjs/aws/dist/core/routing/util.js
import crypto2 from "node:crypto";
import { parse as parseQs, stringify as stringifyQs } from "node:querystring";

// node_modules/@opennextjs/aws/dist/adapters/config/index.js
init_logger();
import path from "node:path";
globalThis.__dirname ??= "";
var NEXT_DIR = path.join(__dirname, ".next");
var OPEN_NEXT_DIR = path.join(__dirname, ".open-next");
debug({ NEXT_DIR, OPEN_NEXT_DIR });
var NextConfig = { "env": {}, "typescript": { "ignoreBuildErrors": false }, "typedRoutes": false, "distDir": ".next", "cleanDistDir": true, "assetPrefix": "", "cacheMaxMemorySize": 52428800, "configOrigin": "next.config.ts", "useFileSystemPublicRoutes": true, "generateEtags": true, "pageExtensions": ["tsx", "ts", "jsx", "js"], "poweredByHeader": true, "compress": true, "images": { "deviceSizes": [640, 750, 828, 1080, 1200, 1920, 2048, 3840], "imageSizes": [32, 48, 64, 96, 128, 256, 384], "path": "/_next/image", "loader": "default", "loaderFile": "", "domains": [], "disableStaticImages": false, "minimumCacheTTL": 14400, "formats": ["image/webp"], "maximumRedirects": 3, "maximumResponseBody": 5e7, "dangerouslyAllowLocalIP": false, "dangerouslyAllowSVG": false, "contentSecurityPolicy": "script-src 'none'; frame-src 'none'; sandbox;", "contentDispositionType": "attachment", "localPatterns": [{ "pathname": "**", "search": "" }], "remotePatterns": [], "qualities": [75], "unoptimized": false }, "devIndicators": { "position": "bottom-left" }, "onDemandEntries": { "maxInactiveAge": 6e4, "pagesBufferLength": 5 }, "basePath": "", "sassOptions": {}, "trailingSlash": false, "i18n": null, "productionBrowserSourceMaps": false, "excludeDefaultMomentLocales": true, "reactProductionProfiling": false, "reactStrictMode": null, "reactMaxHeadersLength": 6e3, "httpAgentOptions": { "keepAlive": true }, "logging": {}, "compiler": {}, "expireTime": 31536e3, "staticPageGenerationTimeout": 60, "output": "standalone", "modularizeImports": { "@mui/icons-material": { "transform": "@mui/icons-material/{{member}}" }, "lodash": { "transform": "lodash/{{member}}" } }, "outputFileTracingRoot": "/Users/admin/Documents/Codex/BaustoffLeadsRadar/CompetitorIQ", "cacheComponents": false, "cacheLife": { "default": { "stale": 300, "revalidate": 900, "expire": 4294967294 }, "seconds": { "stale": 30, "revalidate": 1, "expire": 60 }, "minutes": { "stale": 300, "revalidate": 60, "expire": 3600 }, "hours": { "stale": 300, "revalidate": 3600, "expire": 86400 }, "days": { "stale": 300, "revalidate": 86400, "expire": 604800 }, "weeks": { "stale": 300, "revalidate": 604800, "expire": 2592e3 }, "max": { "stale": 300, "revalidate": 2592e3, "expire": 31536e3 } }, "cacheHandlers": {}, "experimental": { "useSkewCookie": false, "cssChunking": true, "multiZoneDraftMode": false, "appNavFailHandling": false, "prerenderEarlyExit": true, "serverMinification": true, "linkNoTouchStart": false, "caseSensitiveRoutes": false, "dynamicOnHover": false, "preloadEntriesOnStart": true, "clientRouterFilter": true, "clientRouterFilterRedirects": false, "fetchCacheKeyPrefix": "", "proxyPrefetch": "flexible", "optimisticClientCache": true, "manualClientBasePath": false, "cpus": 13, "memoryBasedWorkersCount": false, "imgOptConcurrency": null, "imgOptTimeoutInSeconds": 7, "imgOptMaxInputPixels": 268402689, "imgOptSequentialRead": null, "imgOptSkipMetadata": null, "isrFlushToDisk": true, "workerThreads": false, "optimizeCss": false, "nextScriptWorkers": false, "scrollRestoration": false, "externalDir": false, "disableOptimizedLoading": false, "gzipSize": true, "craCompat": false, "esmExternals": true, "fullySpecified": false, "swcTraceProfiling": false, "forceSwcTransforms": false, "largePageDataBytes": 128e3, "typedEnv": false, "parallelServerCompiles": false, "parallelServerBuildTraces": false, "ppr": false, "authInterrupts": false, "webpackMemoryOptimizations": false, "optimizeServerReact": true, "viewTransition": false, "removeUncaughtErrorAndRejectionListeners": false, "validateRSCRequestHeaders": false, "staleTimes": { "dynamic": 0, "static": 300 }, "reactDebugChannel": false, "serverComponentsHmrCache": true, "staticGenerationMaxConcurrency": 8, "staticGenerationMinPagesPerWorker": 25, "transitionIndicator": false, "inlineCss": false, "useCache": false, "globalNotFound": false, "browserDebugInfoInTerminal": false, "lockDistDir": true, "isolatedDevBuild": true, "proxyClientMaxBodySize": 10485760, "hideLogsAfterAbort": false, "mcpServer": true, "turbopackFileSystemCacheForDev": true, "turbopackFileSystemCacheForBuild": false, "turbopackInferModuleSideEffects": false, "optimizePackageImports": ["lucide-react", "date-fns", "lodash-es", "ramda", "antd", "react-bootstrap", "ahooks", "@ant-design/icons", "@headlessui/react", "@headlessui-float/react", "@heroicons/react/20/solid", "@heroicons/react/24/solid", "@heroicons/react/24/outline", "@visx/visx", "@tremor/react", "rxjs", "@mui/material", "@mui/icons-material", "recharts", "react-use", "effect", "@effect/schema", "@effect/platform", "@effect/platform-node", "@effect/platform-browser", "@effect/platform-bun", "@effect/sql", "@effect/sql-mssql", "@effect/sql-mysql2", "@effect/sql-pg", "@effect/sql-sqlite-node", "@effect/sql-sqlite-bun", "@effect/sql-sqlite-wasm", "@effect/sql-sqlite-react-native", "@effect/rpc", "@effect/rpc-http", "@effect/typeclass", "@effect/experimental", "@effect/opentelemetry", "@material-ui/core", "@material-ui/icons", "@tabler/icons-react", "mui-core", "react-icons/ai", "react-icons/bi", "react-icons/bs", "react-icons/cg", "react-icons/ci", "react-icons/di", "react-icons/fa", "react-icons/fa6", "react-icons/fc", "react-icons/fi", "react-icons/gi", "react-icons/go", "react-icons/gr", "react-icons/hi", "react-icons/hi2", "react-icons/im", "react-icons/io", "react-icons/io5", "react-icons/lia", "react-icons/lib", "react-icons/lu", "react-icons/md", "react-icons/pi", "react-icons/ri", "react-icons/rx", "react-icons/si", "react-icons/sl", "react-icons/tb", "react-icons/tfi", "react-icons/ti", "react-icons/vsc", "react-icons/wi"], "trustHostHeader": false, "isExperimentalCompile": false }, "htmlLimitedBots": "[\\w-]+-Google|Google-[\\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight", "bundlePagesRouterDependencies": false, "configFileName": "next.config.ts", "turbopack": { "resolveAlias": { "next-intl/config": "./src/i18n/request.ts" }, "root": "/Users/admin/Documents/Codex/BaustoffLeadsRadar/CompetitorIQ" }, "distDirRoot": ".next" };
var BuildId = "Ug5DqH5zuHogJiO2G66jH";
var RoutesManifest = { "basePath": "", "rewrites": { "beforeFiles": [], "afterFiles": [], "fallback": [] }, "redirects": [{ "source": "/:path+/", "destination": "/:path+", "internal": true, "priority": true, "statusCode": 308, "regex": "^(?:/((?:[^/]+?)(?:/(?:[^/]+?))*))/$" }], "routes": { "static": [{ "page": "/", "regex": "^/(?:/)?$", "routeKeys": {}, "namedRegex": "^/(?:/)?$" }, { "page": "/_global-error", "regex": "^/_global\\-error(?:/)?$", "routeKeys": {}, "namedRegex": "^/_global\\-error(?:/)?$" }, { "page": "/_not-found", "regex": "^/_not\\-found(?:/)?$", "routeKeys": {}, "namedRegex": "^/_not\\-found(?:/)?$" }, { "page": "/api/admin/invites", "regex": "^/api/admin/invites(?:/)?$", "routeKeys": {}, "namedRegex": "^/api/admin/invites(?:/)?$" }, { "page": "/api/admin/settings", "regex": "^/api/admin/settings(?:/)?$", "routeKeys": {}, "namedRegex": "^/api/admin/settings(?:/)?$" }, { "page": "/api/admin/users", "regex": "^/api/admin/users(?:/)?$", "routeKeys": {}, "namedRegex": "^/api/admin/users(?:/)?$" }, { "page": "/api/analysis/generate", "regex": "^/api/analysis/generate(?:/)?$", "routeKeys": {}, "namedRegex": "^/api/analysis/generate(?:/)?$" }, { "page": "/api/analysis/status", "regex": "^/api/analysis/status(?:/)?$", "routeKeys": {}, "namedRegex": "^/api/analysis/status(?:/)?$" }, { "page": "/api/auth/login", "regex": "^/api/auth/login(?:/)?$", "routeKeys": {}, "namedRegex": "^/api/auth/login(?:/)?$" }, { "page": "/api/auth/me", "regex": "^/api/auth/me(?:/)?$", "routeKeys": {}, "namedRegex": "^/api/auth/me(?:/)?$" }, { "page": "/api/auth/refresh", "regex": "^/api/auth/refresh(?:/)?$", "routeKeys": {}, "namedRegex": "^/api/auth/refresh(?:/)?$" }, { "page": "/api/auth/register", "regex": "^/api/auth/register(?:/)?$", "routeKeys": {}, "namedRegex": "^/api/auth/register(?:/)?$" }, { "page": "/api/business", "regex": "^/api/business(?:/)?$", "routeKeys": {}, "namedRegex": "^/api/business(?:/)?$" }, { "page": "/api/business/classify", "regex": "^/api/business/classify(?:/)?$", "routeKeys": {}, "namedRegex": "^/api/business/classify(?:/)?$" }, { "page": "/api/competitors", "regex": "^/api/competitors(?:/)?$", "routeKeys": {}, "namedRegex": "^/api/competitors(?:/)?$" }, { "page": "/api/competitors/search", "regex": "^/api/competitors/search(?:/)?$", "routeKeys": {}, "namedRegex": "^/api/competitors/search(?:/)?$" }, { "page": "/favicon.ico", "regex": "^/favicon\\.ico(?:/)?$", "routeKeys": {}, "namedRegex": "^/favicon\\.ico(?:/)?$" }], "dynamic": [{ "page": "/api/analysis/[id]", "regex": "^/api/analysis/([^/]+?)(?:/)?$", "routeKeys": { "nxtPid": "nxtPid" }, "namedRegex": "^/api/analysis/(?<nxtPid>[^/]+?)(?:/)?$" }, { "page": "/api/competitors/[id]/profile", "regex": "^/api/competitors/([^/]+?)/profile(?:/)?$", "routeKeys": { "nxtPid": "nxtPid" }, "namedRegex": "^/api/competitors/(?<nxtPid>[^/]+?)/profile(?:/)?$" }, { "page": "/api/competitors/[id]/reviews", "regex": "^/api/competitors/([^/]+?)/reviews(?:/)?$", "routeKeys": { "nxtPid": "nxtPid" }, "namedRegex": "^/api/competitors/(?<nxtPid>[^/]+?)/reviews(?:/)?$" }, { "page": "/[locale]", "regex": "^/([^/]+?)(?:/)?$", "routeKeys": { "nxtPlocale": "nxtPlocale" }, "namedRegex": "^/(?<nxtPlocale>[^/]+?)(?:/)?$" }, { "page": "/[locale]/admin", "regex": "^/([^/]+?)/admin(?:/)?$", "routeKeys": { "nxtPlocale": "nxtPlocale" }, "namedRegex": "^/(?<nxtPlocale>[^/]+?)/admin(?:/)?$" }, { "page": "/[locale]/admin/invites", "regex": "^/([^/]+?)/admin/invites(?:/)?$", "routeKeys": { "nxtPlocale": "nxtPlocale" }, "namedRegex": "^/(?<nxtPlocale>[^/]+?)/admin/invites(?:/)?$" }, { "page": "/[locale]/admin/users", "regex": "^/([^/]+?)/admin/users(?:/)?$", "routeKeys": { "nxtPlocale": "nxtPlocale" }, "namedRegex": "^/(?<nxtPlocale>[^/]+?)/admin/users(?:/)?$" }, { "page": "/[locale]/analysis", "regex": "^/([^/]+?)/analysis(?:/)?$", "routeKeys": { "nxtPlocale": "nxtPlocale" }, "namedRegex": "^/(?<nxtPlocale>[^/]+?)/analysis(?:/)?$" }, { "page": "/[locale]/analysis/[id]", "regex": "^/([^/]+?)/analysis/([^/]+?)(?:/)?$", "routeKeys": { "nxtPlocale": "nxtPlocale", "nxtPid": "nxtPid" }, "namedRegex": "^/(?<nxtPlocale>[^/]+?)/analysis/(?<nxtPid>[^/]+?)(?:/)?$" }, { "page": "/[locale]/business/setup", "regex": "^/([^/]+?)/business/setup(?:/)?$", "routeKeys": { "nxtPlocale": "nxtPlocale" }, "namedRegex": "^/(?<nxtPlocale>[^/]+?)/business/setup(?:/)?$" }, { "page": "/[locale]/competitors", "regex": "^/([^/]+?)/competitors(?:/)?$", "routeKeys": { "nxtPlocale": "nxtPlocale" }, "namedRegex": "^/(?<nxtPlocale>[^/]+?)/competitors(?:/)?$" }, { "page": "/[locale]/competitors/[id]", "regex": "^/([^/]+?)/competitors/([^/]+?)(?:/)?$", "routeKeys": { "nxtPlocale": "nxtPlocale", "nxtPid": "nxtPid" }, "namedRegex": "^/(?<nxtPlocale>[^/]+?)/competitors/(?<nxtPid>[^/]+?)(?:/)?$" }, { "page": "/[locale]/login", "regex": "^/([^/]+?)/login(?:/)?$", "routeKeys": { "nxtPlocale": "nxtPlocale" }, "namedRegex": "^/(?<nxtPlocale>[^/]+?)/login(?:/)?$" }, { "page": "/[locale]/register", "regex": "^/([^/]+?)/register(?:/)?$", "routeKeys": { "nxtPlocale": "nxtPlocale" }, "namedRegex": "^/(?<nxtPlocale>[^/]+?)/register(?:/)?$" }, { "page": "/[locale]/reports", "regex": "^/([^/]+?)/reports(?:/)?$", "routeKeys": { "nxtPlocale": "nxtPlocale" }, "namedRegex": "^/(?<nxtPlocale>[^/]+?)/reports(?:/)?$" }, { "page": "/[locale]/settings", "regex": "^/([^/]+?)/settings(?:/)?$", "routeKeys": { "nxtPlocale": "nxtPlocale" }, "namedRegex": "^/(?<nxtPlocale>[^/]+?)/settings(?:/)?$" }], "data": { "static": [], "dynamic": [] } }, "locales": [] };
var ConfigHeaders = [];
var PrerenderManifest = { "version": 4, "routes": { "/_global-error": { "experimentalBypassFor": [{ "type": "header", "key": "next-action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/_global-error", "dataRoute": "/_global-error.rsc", "allowHeader": ["host", "x-matched-path", "x-prerender-revalidate", "x-prerender-revalidate-if-generated", "x-next-revalidated-tags", "x-next-revalidate-tag-token"] }, "/_not-found": { "initialStatus": 404, "experimentalBypassFor": [{ "type": "header", "key": "next-action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/_not-found", "dataRoute": "/_not-found.rsc", "allowHeader": ["host", "x-matched-path", "x-prerender-revalidate", "x-prerender-revalidate-if-generated", "x-next-revalidated-tags", "x-next-revalidate-tag-token"] }, "/favicon.ico": { "initialHeaders": { "cache-control": "public, max-age=0, must-revalidate", "content-type": "image/x-icon", "x-next-cache-tags": "_N_T_/layout,_N_T_/favicon.ico/layout,_N_T_/favicon.ico/route,_N_T_/favicon.ico" }, "experimentalBypassFor": [{ "type": "header", "key": "next-action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/favicon.ico", "dataRoute": null, "allowHeader": ["host", "x-matched-path", "x-prerender-revalidate", "x-prerender-revalidate-if-generated", "x-next-revalidated-tags", "x-next-revalidate-tag-token"] }, "/": { "experimentalBypassFor": [{ "type": "header", "key": "next-action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/", "dataRoute": "/index.rsc", "allowHeader": ["host", "x-matched-path", "x-prerender-revalidate", "x-prerender-revalidate-if-generated", "x-next-revalidated-tags", "x-next-revalidate-tag-token"] } }, "dynamicRoutes": {}, "notFoundRoutes": [], "preview": { "previewModeId": "61ffa7a17ea50fdd99fcbfdc15b15de8", "previewModeSigningKey": "b801b981163cc10e147a6b4420f78f47b3906c9f842fd7c540eb480b0c022dfb", "previewModeEncryptionKey": "653f8517c35d08cd9050666376b3aa111f3f44b67e53c0103ba0af52b3142e5a" } };
var MiddlewareManifest = { "version": 3, "middleware": { "/": { "files": ["server/edge-runtime-webpack.js", "server/src/middleware.js"], "name": "src/middleware", "page": "/", "matchers": [{ "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/((?!api|_next|_vercel|.*\\..*).*))(\\.json)?[\\/#\\?]?$", "originalSource": "/((?!api|_next|_vercel|.*\\..*).*)" }], "wasm": [], "assets": [], "env": { "__NEXT_BUILD_ID": "Ug5DqH5zuHogJiO2G66jH", "NEXT_SERVER_ACTIONS_ENCRYPTION_KEY": "fj/EIuysy/dlgJQLMqjZEXbpsetlXb0Ek835oYUd1OQ=", "__NEXT_PREVIEW_MODE_ID": "61ffa7a17ea50fdd99fcbfdc15b15de8", "__NEXT_PREVIEW_MODE_SIGNING_KEY": "b801b981163cc10e147a6b4420f78f47b3906c9f842fd7c540eb480b0c022dfb", "__NEXT_PREVIEW_MODE_ENCRYPTION_KEY": "653f8517c35d08cd9050666376b3aa111f3f44b67e53c0103ba0af52b3142e5a" } } }, "functions": {}, "sortedMiddleware": ["/"] };
var AppPathRoutesManifest = { "/_not-found/page": "/_not-found", "/_global-error/page": "/_global-error", "/api/admin/settings/route": "/api/admin/settings", "/api/admin/users/route": "/api/admin/users", "/api/analysis/[id]/route": "/api/analysis/[id]", "/api/admin/invites/route": "/api/admin/invites", "/api/analysis/generate/route": "/api/analysis/generate", "/api/auth/login/route": "/api/auth/login", "/api/auth/me/route": "/api/auth/me", "/api/analysis/status/route": "/api/analysis/status", "/api/auth/register/route": "/api/auth/register", "/api/business/classify/route": "/api/business/classify", "/api/business/route": "/api/business", "/api/auth/refresh/route": "/api/auth/refresh", "/api/competitors/[id]/profile/route": "/api/competitors/[id]/profile", "/api/competitors/[id]/reviews/route": "/api/competitors/[id]/reviews", "/favicon.ico/route": "/favicon.ico", "/api/competitors/route": "/api/competitors", "/api/competitors/search/route": "/api/competitors/search", "/page": "/", "/[locale]/admin/users/page": "/[locale]/admin/users", "/[locale]/admin/page": "/[locale]/admin", "/[locale]/admin/invites/page": "/[locale]/admin/invites", "/[locale]/(auth)/login/page": "/[locale]/login", "/[locale]/(auth)/register/page": "/[locale]/register", "/[locale]/(dashboard)/analysis/page": "/[locale]/analysis", "/[locale]/(dashboard)/business/setup/page": "/[locale]/business/setup", "/[locale]/(dashboard)/page": "/[locale]", "/[locale]/(dashboard)/reports/page": "/[locale]/reports", "/[locale]/(dashboard)/competitors/page": "/[locale]/competitors", "/[locale]/(dashboard)/competitors/[id]/page": "/[locale]/competitors/[id]", "/[locale]/(dashboard)/settings/page": "/[locale]/settings", "/[locale]/(dashboard)/analysis/[id]/page": "/[locale]/analysis/[id]" };
var FunctionsConfigManifest = { "version": 1, "functions": {} };
var PagesManifest = { "/404": "pages/404.html", "/500": "pages/500.html" };
process.env.NEXT_BUILD_ID = BuildId;
process.env.NEXT_PREVIEW_MODE_ID = PrerenderManifest?.preview?.previewModeId;

// node_modules/@opennextjs/aws/dist/http/openNextResponse.js
init_logger();
init_util();
import { Transform } from "node:stream";

// node_modules/@opennextjs/aws/dist/core/routing/util.js
init_util();
init_logger();
import { ReadableStream as ReadableStream2 } from "node:stream/web";

// node_modules/@opennextjs/aws/dist/utils/binary.js
var commonBinaryMimeTypes = /* @__PURE__ */ new Set([
  "application/octet-stream",
  // Docs
  "application/epub+zip",
  "application/msword",
  "application/pdf",
  "application/rtf",
  "application/vnd.amazon.ebook",
  "application/vnd.ms-excel",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  // Fonts
  "font/otf",
  "font/woff",
  "font/woff2",
  // Images
  "image/bmp",
  "image/gif",
  "image/jpeg",
  "image/png",
  "image/tiff",
  "image/vnd.microsoft.icon",
  "image/webp",
  // Audio
  "audio/3gpp",
  "audio/aac",
  "audio/basic",
  "audio/flac",
  "audio/mpeg",
  "audio/ogg",
  "audio/wavaudio/webm",
  "audio/x-aiff",
  "audio/x-midi",
  "audio/x-wav",
  // Video
  "video/3gpp",
  "video/mp2t",
  "video/mpeg",
  "video/ogg",
  "video/quicktime",
  "video/webm",
  "video/x-msvideo",
  // Archives
  "application/java-archive",
  "application/vnd.apple.installer+xml",
  "application/x-7z-compressed",
  "application/x-apple-diskimage",
  "application/x-bzip",
  "application/x-bzip2",
  "application/x-gzip",
  "application/x-java-archive",
  "application/x-rar-compressed",
  "application/x-tar",
  "application/x-zip",
  "application/zip",
  // Serialized data
  "application/x-protobuf"
]);
function isBinaryContentType(contentType) {
  if (!contentType)
    return false;
  const value = contentType.split(";")[0];
  return commonBinaryMimeTypes.has(value);
}

// node_modules/@opennextjs/aws/dist/core/routing/i18n/index.js
init_stream();
init_logger();

// node_modules/@opennextjs/aws/dist/core/routing/i18n/accept-header.js
function parse(raw, preferences, options) {
  const lowers = /* @__PURE__ */ new Map();
  const header = raw.replace(/[ \t]/g, "");
  if (preferences) {
    let pos = 0;
    for (const preference of preferences) {
      const lower = preference.toLowerCase();
      lowers.set(lower, { orig: preference, pos: pos++ });
      if (options.prefixMatch) {
        const parts2 = lower.split("-");
        while (parts2.pop(), parts2.length > 0) {
          const joined = parts2.join("-");
          if (!lowers.has(joined)) {
            lowers.set(joined, { orig: preference, pos: pos++ });
          }
        }
      }
    }
  }
  const parts = header.split(",");
  const selections = [];
  const map = /* @__PURE__ */ new Set();
  for (let i = 0; i < parts.length; ++i) {
    const part = parts[i];
    if (!part) {
      continue;
    }
    const params = part.split(";");
    if (params.length > 2) {
      throw new Error(`Invalid ${options.type} header`);
    }
    const token = params[0].toLowerCase();
    if (!token) {
      throw new Error(`Invalid ${options.type} header`);
    }
    const selection = { token, pos: i, q: 1 };
    if (preferences && lowers.has(token)) {
      selection.pref = lowers.get(token).pos;
    }
    map.add(selection.token);
    if (params.length === 2) {
      const q = params[1];
      const [key, value] = q.split("=");
      if (!value || key !== "q" && key !== "Q") {
        throw new Error(`Invalid ${options.type} header`);
      }
      const score = Number.parseFloat(value);
      if (score === 0) {
        continue;
      }
      if (Number.isFinite(score) && score <= 1 && score >= 1e-3) {
        selection.q = score;
      }
    }
    selections.push(selection);
  }
  selections.sort((a, b) => {
    if (b.q !== a.q) {
      return b.q - a.q;
    }
    if (b.pref !== a.pref) {
      if (a.pref === void 0) {
        return 1;
      }
      if (b.pref === void 0) {
        return -1;
      }
      return a.pref - b.pref;
    }
    return a.pos - b.pos;
  });
  const values = selections.map((selection) => selection.token);
  if (!preferences || !preferences.length) {
    return values;
  }
  const preferred = [];
  for (const selection of values) {
    if (selection === "*") {
      for (const [preference, value] of lowers) {
        if (!map.has(preference)) {
          preferred.push(value.orig);
        }
      }
    } else {
      const lower = selection.toLowerCase();
      if (lowers.has(lower)) {
        preferred.push(lowers.get(lower).orig);
      }
    }
  }
  return preferred;
}
function acceptLanguage(header = "", preferences) {
  return parse(header, preferences, {
    type: "accept-language",
    prefixMatch: true
  })[0] || void 0;
}

// node_modules/@opennextjs/aws/dist/core/routing/i18n/index.js
function isLocalizedPath(path3) {
  return NextConfig.i18n?.locales.includes(path3.split("/")[1].toLowerCase()) ?? false;
}
function getLocaleFromCookie(cookies) {
  const i18n = NextConfig.i18n;
  const nextLocale = cookies.NEXT_LOCALE?.toLowerCase();
  return nextLocale ? i18n?.locales.find((locale) => nextLocale === locale.toLowerCase()) : void 0;
}
function detectDomainLocale({ hostname, detectedLocale }) {
  const i18n = NextConfig.i18n;
  const domains = i18n?.domains;
  if (!domains) {
    return;
  }
  const lowercasedLocale = detectedLocale?.toLowerCase();
  for (const domain of domains) {
    const domainHostname = domain.domain.split(":", 1)[0].toLowerCase();
    if (hostname === domainHostname || lowercasedLocale === domain.defaultLocale.toLowerCase() || domain.locales?.some((locale) => lowercasedLocale === locale.toLowerCase())) {
      return domain;
    }
  }
}
function detectLocale(internalEvent, i18n) {
  const domainLocale = detectDomainLocale({
    hostname: internalEvent.headers.host
  });
  if (i18n.localeDetection === false) {
    return domainLocale?.defaultLocale ?? i18n.defaultLocale;
  }
  const cookiesLocale = getLocaleFromCookie(internalEvent.cookies);
  const preferredLocale = acceptLanguage(internalEvent.headers["accept-language"], i18n?.locales);
  debug({
    cookiesLocale,
    preferredLocale,
    defaultLocale: i18n.defaultLocale,
    domainLocale
  });
  return domainLocale?.defaultLocale ?? cookiesLocale ?? preferredLocale ?? i18n.defaultLocale;
}
function localizePath(internalEvent) {
  const i18n = NextConfig.i18n;
  if (!i18n) {
    return internalEvent.rawPath;
  }
  if (isLocalizedPath(internalEvent.rawPath)) {
    return internalEvent.rawPath;
  }
  const detectedLocale = detectLocale(internalEvent, i18n);
  return `/${detectedLocale}${internalEvent.rawPath}`;
}
function handleLocaleRedirect(internalEvent) {
  const i18n = NextConfig.i18n;
  if (!i18n || i18n.localeDetection === false || internalEvent.rawPath !== "/") {
    return false;
  }
  const preferredLocale = acceptLanguage(internalEvent.headers["accept-language"], i18n?.locales);
  const detectedLocale = detectLocale(internalEvent, i18n);
  const domainLocale = detectDomainLocale({
    hostname: internalEvent.headers.host
  });
  const preferredDomain = detectDomainLocale({
    detectedLocale: preferredLocale
  });
  if (domainLocale && preferredDomain) {
    const isPDomain = preferredDomain.domain === domainLocale.domain;
    const isPLocale = preferredDomain.defaultLocale === preferredLocale;
    if (!isPDomain || !isPLocale) {
      const scheme = `http${preferredDomain.http ? "" : "s"}`;
      const rlocale = isPLocale ? "" : preferredLocale;
      return {
        type: "core",
        statusCode: 307,
        headers: {
          Location: `${scheme}://${preferredDomain.domain}/${rlocale}`
        },
        body: emptyReadableStream(),
        isBase64Encoded: false
      };
    }
  }
  const defaultLocale = domainLocale?.defaultLocale ?? i18n.defaultLocale;
  if (detectedLocale.toLowerCase() !== defaultLocale.toLowerCase()) {
    return {
      type: "core",
      statusCode: 307,
      headers: {
        Location: constructNextUrl(internalEvent.url, `/${detectedLocale}`)
      },
      body: emptyReadableStream(),
      isBase64Encoded: false
    };
  }
  return false;
}

// node_modules/@opennextjs/aws/dist/core/routing/queue.js
function generateShardId(rawPath, maxConcurrency, prefix) {
  let a = cyrb128(rawPath);
  let t = a += 1831565813;
  t = Math.imul(t ^ t >>> 15, t | 1);
  t ^= t + Math.imul(t ^ t >>> 7, t | 61);
  const randomFloat = ((t ^ t >>> 14) >>> 0) / 4294967296;
  const randomInt = Math.floor(randomFloat * maxConcurrency);
  return `${prefix}-${randomInt}`;
}
function generateMessageGroupId(rawPath) {
  const maxConcurrency = Number.parseInt(process.env.MAX_REVALIDATE_CONCURRENCY ?? "10");
  return generateShardId(rawPath, maxConcurrency, "revalidate");
}
function cyrb128(str) {
  let h1 = 1779033703;
  let h2 = 3144134277;
  let h3 = 1013904242;
  let h4 = 2773480762;
  for (let i = 0, k; i < str.length; i++) {
    k = str.charCodeAt(i);
    h1 = h2 ^ Math.imul(h1 ^ k, 597399067);
    h2 = h3 ^ Math.imul(h2 ^ k, 2869860233);
    h3 = h4 ^ Math.imul(h3 ^ k, 951274213);
    h4 = h1 ^ Math.imul(h4 ^ k, 2716044179);
  }
  h1 = Math.imul(h3 ^ h1 >>> 18, 597399067);
  h2 = Math.imul(h4 ^ h2 >>> 22, 2869860233);
  h3 = Math.imul(h1 ^ h3 >>> 17, 951274213);
  h4 = Math.imul(h2 ^ h4 >>> 19, 2716044179);
  h1 ^= h2 ^ h3 ^ h4, h2 ^= h1, h3 ^= h1, h4 ^= h1;
  return h1 >>> 0;
}

// node_modules/@opennextjs/aws/dist/core/routing/util.js
function isExternal(url, host) {
  if (!url)
    return false;
  const pattern = /^https?:\/\//;
  if (!pattern.test(url))
    return false;
  if (host) {
    try {
      const parsedUrl = new URL(url);
      return parsedUrl.host !== host;
    } catch {
      return !url.includes(host);
    }
  }
  return true;
}
function convertFromQueryString(query) {
  if (query === "")
    return {};
  const queryParts = query.split("&");
  return getQueryFromIterator(queryParts.map((p) => {
    const [key, value] = p.split("=");
    return [key, value];
  }));
}
function getUrlParts(url, isExternal2) {
  if (!isExternal2) {
    const regex2 = /\/([^?]*)\??(.*)/;
    const match3 = url.match(regex2);
    return {
      hostname: "",
      pathname: match3?.[1] ? `/${match3[1]}` : url,
      protocol: "",
      queryString: match3?.[2] ?? ""
    };
  }
  const regex = /^(https?:)\/\/?([^\/\s]+)(\/[^?]*)?(\?.*)?/;
  const match2 = url.match(regex);
  if (!match2) {
    throw new Error(`Invalid external URL: ${url}`);
  }
  return {
    protocol: match2[1] ?? "https:",
    hostname: match2[2],
    pathname: match2[3] ?? "",
    queryString: match2[4]?.slice(1) ?? ""
  };
}
function constructNextUrl(baseUrl, path3) {
  const nextBasePath = NextConfig.basePath ?? "";
  const url = new URL(`${nextBasePath}${path3}`, baseUrl);
  return url.href;
}
function convertToQueryString(query) {
  const queryStrings = [];
  Object.entries(query).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((entry) => queryStrings.push(`${key}=${entry}`));
    } else {
      queryStrings.push(`${key}=${value}`);
    }
  });
  return queryStrings.length > 0 ? `?${queryStrings.join("&")}` : "";
}
function getMiddlewareMatch(middlewareManifest2, functionsManifest) {
  if (functionsManifest?.functions?.["/_middleware"]) {
    return functionsManifest.functions["/_middleware"].matchers?.map(({ regexp }) => new RegExp(regexp)) ?? [/.*/];
  }
  const rootMiddleware = middlewareManifest2.middleware["/"];
  if (!rootMiddleware?.matchers)
    return [];
  return rootMiddleware.matchers.map(({ regexp }) => new RegExp(regexp));
}
function escapeRegex(str, { isPath } = {}) {
  const result = str.replaceAll("(.)", "_\xB51_").replaceAll("(..)", "_\xB52_").replaceAll("(...)", "_\xB53_");
  return isPath ? result : result.replaceAll("+", "_\xB54_");
}
function unescapeRegex(str) {
  return str.replaceAll("_\xB51_", "(.)").replaceAll("_\xB52_", "(..)").replaceAll("_\xB53_", "(...)").replaceAll("_\xB54_", "+");
}
function convertBodyToReadableStream(method, body) {
  if (method === "GET" || method === "HEAD")
    return void 0;
  if (!body)
    return void 0;
  return new ReadableStream2({
    start(controller) {
      controller.enqueue(body);
      controller.close();
    }
  });
}
var CommonHeaders;
(function(CommonHeaders2) {
  CommonHeaders2["CACHE_CONTROL"] = "cache-control";
  CommonHeaders2["NEXT_CACHE"] = "x-nextjs-cache";
})(CommonHeaders || (CommonHeaders = {}));
function normalizeLocationHeader(location, baseUrl, encodeQuery = false) {
  if (!URL.canParse(location)) {
    return location;
  }
  const locationURL = new URL(location);
  const origin = new URL(baseUrl).origin;
  let search = locationURL.search;
  if (encodeQuery && search) {
    search = `?${stringifyQs(parseQs(search.slice(1)))}`;
  }
  const href = `${locationURL.origin}${locationURL.pathname}${search}${locationURL.hash}`;
  if (locationURL.origin === origin) {
    return href.slice(origin.length);
  }
  return href;
}

// node_modules/@opennextjs/aws/dist/core/routingHandler.js
init_logger();

// node_modules/@opennextjs/aws/dist/core/routing/cacheInterceptor.js
import { createHash } from "node:crypto";
init_stream();

// node_modules/@opennextjs/aws/dist/utils/cache.js
init_logger();
async function hasBeenRevalidated(key, tags, cacheEntry) {
  if (globalThis.openNextConfig.dangerous?.disableTagCache) {
    return false;
  }
  const value = cacheEntry.value;
  if (!value) {
    return true;
  }
  if ("type" in cacheEntry && cacheEntry.type === "page") {
    return false;
  }
  const lastModified = cacheEntry.lastModified ?? Date.now();
  if (globalThis.tagCache.mode === "nextMode") {
    return tags.length === 0 ? false : await globalThis.tagCache.hasBeenRevalidated(tags, lastModified);
  }
  const _lastModified = await globalThis.tagCache.getLastModified(key, lastModified);
  return _lastModified === -1;
}
function getTagsFromValue(value) {
  if (!value) {
    return [];
  }
  try {
    const cacheTags = value.meta?.headers?.["x-next-cache-tags"]?.split(",") ?? [];
    delete value.meta?.headers?.["x-next-cache-tags"];
    return cacheTags;
  } catch (e) {
    return [];
  }
}

// node_modules/@opennextjs/aws/dist/core/routing/cacheInterceptor.js
init_logger();
var CACHE_ONE_YEAR = 60 * 60 * 24 * 365;
var CACHE_ONE_MONTH = 60 * 60 * 24 * 30;
var VARY_HEADER = "RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch, Next-Url";
var NEXT_SEGMENT_PREFETCH_HEADER = "next-router-segment-prefetch";
var NEXT_PRERENDER_HEADER = "x-nextjs-prerender";
var NEXT_POSTPONED_HEADER = "x-nextjs-postponed";
async function computeCacheControl(path3, body, host, revalidate, lastModified) {
  let finalRevalidate = CACHE_ONE_YEAR;
  const existingRoute = Object.entries(PrerenderManifest?.routes ?? {}).find((p) => p[0] === path3)?.[1];
  if (revalidate === void 0 && existingRoute) {
    finalRevalidate = existingRoute.initialRevalidateSeconds === false ? CACHE_ONE_YEAR : existingRoute.initialRevalidateSeconds;
  } else if (revalidate !== void 0) {
    finalRevalidate = revalidate === false ? CACHE_ONE_YEAR : revalidate;
  }
  const age = Math.round((Date.now() - (lastModified ?? 0)) / 1e3);
  const hash = (str) => createHash("md5").update(str).digest("hex");
  const etag = hash(body);
  if (revalidate === 0) {
    return {
      "cache-control": "private, no-cache, no-store, max-age=0, must-revalidate",
      "x-opennext-cache": "ERROR",
      etag
    };
  }
  if (finalRevalidate !== CACHE_ONE_YEAR) {
    const sMaxAge = Math.max(finalRevalidate - age, 1);
    debug("sMaxAge", {
      finalRevalidate,
      age,
      lastModified,
      revalidate
    });
    const isStale = sMaxAge === 1;
    if (isStale) {
      let url = NextConfig.trailingSlash ? `${path3}/` : path3;
      if (NextConfig.basePath) {
        url = `${NextConfig.basePath}${url}`;
      }
      await globalThis.queue.send({
        MessageBody: {
          host,
          url,
          eTag: etag,
          lastModified: lastModified ?? Date.now()
        },
        MessageDeduplicationId: hash(`${path3}-${lastModified}-${etag}`),
        MessageGroupId: generateMessageGroupId(path3)
      });
    }
    return {
      "cache-control": `s-maxage=${sMaxAge}, stale-while-revalidate=${CACHE_ONE_MONTH}`,
      "x-opennext-cache": isStale ? "STALE" : "HIT",
      etag
    };
  }
  return {
    "cache-control": `s-maxage=${CACHE_ONE_YEAR}, stale-while-revalidate=${CACHE_ONE_MONTH}`,
    "x-opennext-cache": "HIT",
    etag
  };
}
function getBodyForAppRouter(event, cachedValue) {
  if (cachedValue.type !== "app") {
    throw new Error("getBodyForAppRouter called with non-app cache value");
  }
  try {
    const segmentHeader = `${event.headers[NEXT_SEGMENT_PREFETCH_HEADER]}`;
    const isSegmentResponse = Boolean(segmentHeader) && segmentHeader in (cachedValue.segmentData || {});
    const body = isSegmentResponse ? cachedValue.segmentData[segmentHeader] : cachedValue.rsc;
    return {
      body,
      additionalHeaders: isSegmentResponse ? { [NEXT_PRERENDER_HEADER]: "1", [NEXT_POSTPONED_HEADER]: "2" } : {}
    };
  } catch (e) {
    error("Error while getting body for app router from cache:", e);
    return { body: cachedValue.rsc, additionalHeaders: {} };
  }
}
async function generateResult(event, localizedPath, cachedValue, lastModified) {
  debug("Returning result from experimental cache");
  let body = "";
  let type = "application/octet-stream";
  let isDataRequest = false;
  let additionalHeaders = {};
  if (cachedValue.type === "app") {
    isDataRequest = Boolean(event.headers.rsc);
    if (isDataRequest) {
      const { body: appRouterBody, additionalHeaders: appHeaders } = getBodyForAppRouter(event, cachedValue);
      body = appRouterBody;
      additionalHeaders = appHeaders;
    } else {
      body = cachedValue.html;
    }
    type = isDataRequest ? "text/x-component" : "text/html; charset=utf-8";
  } else if (cachedValue.type === "page") {
    isDataRequest = Boolean(event.query.__nextDataReq);
    body = isDataRequest ? JSON.stringify(cachedValue.json) : cachedValue.html;
    type = isDataRequest ? "application/json" : "text/html; charset=utf-8";
  } else {
    throw new Error("generateResult called with unsupported cache value type, only 'app' and 'page' are supported");
  }
  const cacheControl = await computeCacheControl(localizedPath, body, event.headers.host, cachedValue.revalidate, lastModified);
  return {
    type: "core",
    // Sometimes other status codes can be cached, like 404. For these cases, we should return the correct status code
    // Also set the status code to the rewriteStatusCode if defined
    // This can happen in handleMiddleware in routingHandler.
    // `NextResponse.rewrite(url, { status: xxx})
    // The rewrite status code should take precedence over the cached one
    statusCode: event.rewriteStatusCode ?? cachedValue.meta?.status ?? 200,
    body: toReadableStream(body, false),
    isBase64Encoded: false,
    headers: {
      ...cacheControl,
      "content-type": type,
      ...cachedValue.meta?.headers,
      vary: VARY_HEADER,
      ...additionalHeaders
    }
  };
}
function escapePathDelimiters(segment, escapeEncoded) {
  return segment.replace(new RegExp(`([/#?]${escapeEncoded ? "|%(2f|23|3f|5c)" : ""})`, "gi"), (char) => encodeURIComponent(char));
}
function decodePathParams(pathname) {
  return pathname.split("/").map((segment) => {
    try {
      return escapePathDelimiters(decodeURIComponent(segment), true);
    } catch (e) {
      return segment;
    }
  }).join("/");
}
async function cacheInterceptor(event) {
  if (Boolean(event.headers["next-action"]) || Boolean(event.headers["x-prerender-revalidate"]))
    return event;
  const cookies = event.headers.cookie || "";
  const hasPreviewData = cookies.includes("__prerender_bypass") || cookies.includes("__next_preview_data");
  if (hasPreviewData) {
    debug("Preview mode detected, passing through to handler");
    return event;
  }
  let localizedPath = localizePath(event);
  if (NextConfig.basePath) {
    localizedPath = localizedPath.replace(NextConfig.basePath, "");
  }
  localizedPath = localizedPath.replace(/\/$/, "");
  localizedPath = decodePathParams(localizedPath);
  debug("Checking cache for", localizedPath, PrerenderManifest);
  const isISR = Object.keys(PrerenderManifest?.routes ?? {}).includes(localizedPath ?? "/") || Object.values(PrerenderManifest?.dynamicRoutes ?? {}).some((dr) => new RegExp(dr.routeRegex).test(localizedPath));
  debug("isISR", isISR);
  if (isISR) {
    try {
      const cachedData = await globalThis.incrementalCache.get(localizedPath ?? "/index");
      debug("cached data in interceptor", cachedData);
      if (!cachedData?.value) {
        return event;
      }
      if (cachedData.value?.type === "app" || cachedData.value?.type === "route") {
        const tags = getTagsFromValue(cachedData.value);
        const _hasBeenRevalidated = cachedData.shouldBypassTagCache ? false : await hasBeenRevalidated(localizedPath, tags, cachedData);
        if (_hasBeenRevalidated) {
          return event;
        }
      }
      const host = event.headers.host;
      switch (cachedData?.value?.type) {
        case "app":
        case "page":
          return generateResult(event, localizedPath, cachedData.value, cachedData.lastModified);
        case "redirect": {
          const cacheControl = await computeCacheControl(localizedPath, "", host, cachedData.value.revalidate, cachedData.lastModified);
          return {
            type: "core",
            statusCode: cachedData.value.meta?.status ?? 307,
            body: emptyReadableStream(),
            headers: {
              ...cachedData.value.meta?.headers ?? {},
              ...cacheControl
            },
            isBase64Encoded: false
          };
        }
        case "route": {
          const cacheControl = await computeCacheControl(localizedPath, cachedData.value.body, host, cachedData.value.revalidate, cachedData.lastModified);
          const isBinary = isBinaryContentType(String(cachedData.value.meta?.headers?.["content-type"]));
          return {
            type: "core",
            statusCode: event.rewriteStatusCode ?? cachedData.value.meta?.status ?? 200,
            body: toReadableStream(cachedData.value.body, isBinary),
            headers: {
              ...cacheControl,
              ...cachedData.value.meta?.headers,
              vary: VARY_HEADER
            },
            isBase64Encoded: isBinary
          };
        }
        default:
          return event;
      }
    } catch (e) {
      debug("Error while fetching cache", e);
      return event;
    }
  }
  return event;
}

// node_modules/path-to-regexp/dist.es2015/index.js
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count--;
          if (count === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
function parse2(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path3 = "";
  var tryConsume = function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  };
  var mustConsume = function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  };
  var consumeText = function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  };
  var isSafe = function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  };
  var safePattern = function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  };
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path3 += prefix;
        prefix = "";
      }
      if (path3) {
        result.push(path3);
        path3 = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path3 += value;
      continue;
    }
    if (path3) {
      result.push(path3);
      path3 = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
function compile(str, options) {
  return tokensToFunction(parse2(str, options), options);
}
function tokensToFunction(tokens, options) {
  if (options === void 0) {
    options = {};
  }
  var reFlags = flags(options);
  var _a = options.encode, encode = _a === void 0 ? function(x) {
    return x;
  } : _a, _b = options.validate, validate = _b === void 0 ? true : _b;
  var matches = tokens.map(function(token) {
    if (typeof token === "object") {
      return new RegExp("^(?:".concat(token.pattern, ")$"), reFlags);
    }
  });
  return function(data) {
    var path3 = "";
    for (var i = 0; i < tokens.length; i++) {
      var token = tokens[i];
      if (typeof token === "string") {
        path3 += token;
        continue;
      }
      var value = data ? data[token.name] : void 0;
      var optional = token.modifier === "?" || token.modifier === "*";
      var repeat = token.modifier === "*" || token.modifier === "+";
      if (Array.isArray(value)) {
        if (!repeat) {
          throw new TypeError('Expected "'.concat(token.name, '" to not repeat, but got an array'));
        }
        if (value.length === 0) {
          if (optional)
            continue;
          throw new TypeError('Expected "'.concat(token.name, '" to not be empty'));
        }
        for (var j = 0; j < value.length; j++) {
          var segment = encode(value[j], token);
          if (validate && !matches[i].test(segment)) {
            throw new TypeError('Expected all "'.concat(token.name, '" to match "').concat(token.pattern, '", but got "').concat(segment, '"'));
          }
          path3 += token.prefix + segment + token.suffix;
        }
        continue;
      }
      if (typeof value === "string" || typeof value === "number") {
        var segment = encode(String(value), token);
        if (validate && !matches[i].test(segment)) {
          throw new TypeError('Expected "'.concat(token.name, '" to match "').concat(token.pattern, '", but got "').concat(segment, '"'));
        }
        path3 += token.prefix + segment + token.suffix;
        continue;
      }
      if (optional)
        continue;
      var typeOfMessage = repeat ? "an array" : "a string";
      throw new TypeError('Expected "'.concat(token.name, '" to be ').concat(typeOfMessage));
    }
    return path3;
  };
}
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path3 = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    };
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path: path3, index, params };
  };
}
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
function regexpToRegexp(path3, keys) {
  if (!keys)
    return path3;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path3.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path3.source);
  }
  return path3;
}
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path3) {
    return pathToRegexp(path3, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
function stringToRegexp(path3, keys, options) {
  return tokensToRegexp(parse2(path3, options), keys, options);
}
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
function pathToRegexp(path3, keys, options) {
  if (path3 instanceof RegExp)
    return regexpToRegexp(path3, keys);
  if (Array.isArray(path3))
    return arrayToRegexp(path3, keys, options);
  return stringToRegexp(path3, keys, options);
}

// node_modules/@opennextjs/aws/dist/utils/normalize-path.js
import path2 from "node:path";
function normalizeRepeatedSlashes(url) {
  const urlNoQuery = url.host + url.pathname;
  return `${url.protocol}//${urlNoQuery.replace(/\\/g, "/").replace(/\/\/+/g, "/")}${url.search}`;
}

// node_modules/@opennextjs/aws/dist/core/routing/matcher.js
init_stream();
init_logger();

// node_modules/@opennextjs/aws/dist/core/routing/routeMatcher.js
var optionalLocalePrefixRegex = `^/(?:${RoutesManifest.locales.map((locale) => `${locale}/?`).join("|")})?`;
var optionalBasepathPrefixRegex = RoutesManifest.basePath ? `^${RoutesManifest.basePath}/?` : "^/";
var optionalPrefix = optionalLocalePrefixRegex.replace("^/", optionalBasepathPrefixRegex);
function routeMatcher(routeDefinitions) {
  const regexp = routeDefinitions.map((route) => ({
    page: route.page,
    regexp: new RegExp(route.regex.replace("^/", optionalPrefix))
  }));
  const appPathsSet = /* @__PURE__ */ new Set();
  const routePathsSet = /* @__PURE__ */ new Set();
  for (const [k, v] of Object.entries(AppPathRoutesManifest)) {
    if (k.endsWith("page")) {
      appPathsSet.add(v);
    } else if (k.endsWith("route")) {
      routePathsSet.add(v);
    }
  }
  return function matchRoute(path3) {
    const foundRoutes = regexp.filter((route) => route.regexp.test(path3));
    return foundRoutes.map((foundRoute) => {
      let routeType = "page";
      if (appPathsSet.has(foundRoute.page)) {
        routeType = "app";
      } else if (routePathsSet.has(foundRoute.page)) {
        routeType = "route";
      }
      return {
        route: foundRoute.page,
        type: routeType
      };
    });
  };
}
var staticRouteMatcher = routeMatcher([
  ...RoutesManifest.routes.static,
  ...getStaticAPIRoutes()
]);
var dynamicRouteMatcher = routeMatcher(RoutesManifest.routes.dynamic);
function getStaticAPIRoutes() {
  const createRouteDefinition = (route) => ({
    page: route,
    regex: `^${route}(?:/)?$`
  });
  const dynamicRoutePages = new Set(RoutesManifest.routes.dynamic.map(({ page }) => page));
  const pagesStaticAPIRoutes = Object.keys(PagesManifest).filter((route) => route.startsWith("/api/") && !dynamicRoutePages.has(route)).map(createRouteDefinition);
  const appPathsStaticAPIRoutes = Object.values(AppPathRoutesManifest).filter((route) => (route.startsWith("/api/") || route === "/api") && !dynamicRoutePages.has(route)).map(createRouteDefinition);
  return [...pagesStaticAPIRoutes, ...appPathsStaticAPIRoutes];
}

// node_modules/@opennextjs/aws/dist/core/routing/matcher.js
var routeHasMatcher = (headers, cookies, query) => (redirect) => {
  switch (redirect.type) {
    case "header":
      return !!headers?.[redirect.key.toLowerCase()] && new RegExp(redirect.value ?? "").test(headers[redirect.key.toLowerCase()] ?? "");
    case "cookie":
      return !!cookies?.[redirect.key] && new RegExp(redirect.value ?? "").test(cookies[redirect.key] ?? "");
    case "query":
      return query[redirect.key] && Array.isArray(redirect.value) ? redirect.value.reduce((prev, current) => prev || new RegExp(current).test(query[redirect.key]), false) : new RegExp(redirect.value ?? "").test(query[redirect.key] ?? "");
    case "host":
      return headers?.host !== "" && new RegExp(redirect.value ?? "").test(headers.host);
    default:
      return false;
  }
};
function checkHas(matcher, has, inverted = false) {
  return has ? has.reduce((acc, cur) => {
    if (acc === false)
      return false;
    return inverted ? !matcher(cur) : matcher(cur);
  }, true) : true;
}
var getParamsFromSource = (source) => (value) => {
  debug("value", value);
  const _match = source(value);
  return _match ? _match.params : {};
};
var computeParamHas = (headers, cookies, query) => (has) => {
  if (!has.value)
    return {};
  const matcher = new RegExp(`^${has.value}$`);
  const fromSource = (value) => {
    const matches = value.match(matcher);
    return matches?.groups ?? {};
  };
  switch (has.type) {
    case "header":
      return fromSource(headers[has.key.toLowerCase()] ?? "");
    case "cookie":
      return fromSource(cookies[has.key] ?? "");
    case "query":
      return Array.isArray(query[has.key]) ? fromSource(query[has.key].join(",")) : fromSource(query[has.key] ?? "");
    case "host":
      return fromSource(headers.host ?? "");
  }
};
function convertMatch(match2, toDestination, destination) {
  if (!match2) {
    return destination;
  }
  const { params } = match2;
  const isUsingParams = Object.keys(params).length > 0;
  return isUsingParams ? toDestination(params) : destination;
}
function getNextConfigHeaders(event, configHeaders) {
  if (!configHeaders) {
    return {};
  }
  const matcher = routeHasMatcher(event.headers, event.cookies, event.query);
  const requestHeaders = {};
  const localizedRawPath = localizePath(event);
  for (const { headers, has, missing, regex, source, locale } of configHeaders) {
    const path3 = locale === false ? event.rawPath : localizedRawPath;
    if (new RegExp(regex).test(path3) && checkHas(matcher, has) && checkHas(matcher, missing, true)) {
      const fromSource = match(source);
      const _match = fromSource(path3);
      headers.forEach((h) => {
        try {
          const key = convertMatch(_match, compile(h.key), h.key);
          const value = convertMatch(_match, compile(h.value), h.value);
          requestHeaders[key] = value;
        } catch {
          debug(`Error matching header ${h.key} with value ${h.value}`);
          requestHeaders[h.key] = h.value;
        }
      });
    }
  }
  return requestHeaders;
}
function handleRewrites(event, rewrites) {
  const { rawPath, headers, query, cookies, url } = event;
  const localizedRawPath = localizePath(event);
  const matcher = routeHasMatcher(headers, cookies, query);
  const computeHas = computeParamHas(headers, cookies, query);
  const rewrite = rewrites.find((route) => {
    const path3 = route.locale === false ? rawPath : localizedRawPath;
    return new RegExp(route.regex).test(path3) && checkHas(matcher, route.has) && checkHas(matcher, route.missing, true);
  });
  let finalQuery = query;
  let rewrittenUrl = url;
  const isExternalRewrite = isExternal(rewrite?.destination);
  debug("isExternalRewrite", isExternalRewrite);
  if (rewrite) {
    const { pathname, protocol, hostname, queryString } = getUrlParts(rewrite.destination, isExternalRewrite);
    const pathToUse = rewrite.locale === false ? rawPath : localizedRawPath;
    debug("urlParts", { pathname, protocol, hostname, queryString });
    const toDestinationPath = compile(escapeRegex(pathname, { isPath: true }));
    const toDestinationHost = compile(escapeRegex(hostname));
    const toDestinationQuery = compile(escapeRegex(queryString));
    const params = {
      // params for the source
      ...getParamsFromSource(match(escapeRegex(rewrite.source, { isPath: true })))(pathToUse),
      // params for the has
      ...rewrite.has?.reduce((acc, cur) => {
        return Object.assign(acc, computeHas(cur));
      }, {}),
      // params for the missing
      ...rewrite.missing?.reduce((acc, cur) => {
        return Object.assign(acc, computeHas(cur));
      }, {})
    };
    const isUsingParams = Object.keys(params).length > 0;
    let rewrittenQuery = queryString;
    let rewrittenHost = hostname;
    let rewrittenPath = pathname;
    if (isUsingParams) {
      rewrittenPath = unescapeRegex(toDestinationPath(params));
      rewrittenHost = unescapeRegex(toDestinationHost(params));
      rewrittenQuery = unescapeRegex(toDestinationQuery(params));
    }
    if (NextConfig.i18n && !isExternalRewrite) {
      const strippedPathLocale = rewrittenPath.replace(new RegExp(`^/(${NextConfig.i18n.locales.join("|")})`), "");
      if (strippedPathLocale.startsWith("/api/")) {
        rewrittenPath = strippedPathLocale;
      }
    }
    rewrittenUrl = isExternalRewrite ? `${protocol}//${rewrittenHost}${rewrittenPath}` : new URL(rewrittenPath, event.url).href;
    finalQuery = {
      ...query,
      ...convertFromQueryString(rewrittenQuery)
    };
    rewrittenUrl += convertToQueryString(finalQuery);
    debug("rewrittenUrl", { rewrittenUrl, finalQuery, isUsingParams });
  }
  return {
    internalEvent: {
      ...event,
      query: finalQuery,
      rawPath: new URL(rewrittenUrl).pathname,
      url: rewrittenUrl
    },
    __rewrite: rewrite,
    isExternalRewrite
  };
}
function handleRepeatedSlashRedirect(event) {
  if (event.rawPath.match(/(\\|\/\/)/)) {
    return {
      type: event.type,
      statusCode: 308,
      headers: {
        Location: normalizeRepeatedSlashes(new URL(event.url))
      },
      body: emptyReadableStream(),
      isBase64Encoded: false
    };
  }
  return false;
}
function handleTrailingSlashRedirect(event) {
  const url = new URL(event.rawPath, "http://localhost");
  if (
    // Someone is trying to redirect to a different origin, let's not do that
    url.host !== "localhost" || NextConfig.skipTrailingSlashRedirect || // We should not apply trailing slash redirect to API routes
    event.rawPath.startsWith("/api/")
  ) {
    return false;
  }
  const emptyBody = emptyReadableStream();
  if (NextConfig.trailingSlash && !event.headers["x-nextjs-data"] && !event.rawPath.endsWith("/") && !event.rawPath.match(/[\w-]+\.[\w]+$/g)) {
    const headersLocation = event.url.split("?");
    return {
      type: event.type,
      statusCode: 308,
      headers: {
        Location: `${headersLocation[0]}/${headersLocation[1] ? `?${headersLocation[1]}` : ""}`
      },
      body: emptyBody,
      isBase64Encoded: false
    };
  }
  if (!NextConfig.trailingSlash && event.rawPath.endsWith("/") && event.rawPath !== "/") {
    const headersLocation = event.url.split("?");
    return {
      type: event.type,
      statusCode: 308,
      headers: {
        Location: `${headersLocation[0].replace(/\/$/, "")}${headersLocation[1] ? `?${headersLocation[1]}` : ""}`
      },
      body: emptyBody,
      isBase64Encoded: false
    };
  }
  return false;
}
function handleRedirects(event, redirects) {
  const repeatedSlashRedirect = handleRepeatedSlashRedirect(event);
  if (repeatedSlashRedirect)
    return repeatedSlashRedirect;
  const trailingSlashRedirect = handleTrailingSlashRedirect(event);
  if (trailingSlashRedirect)
    return trailingSlashRedirect;
  const localeRedirect = handleLocaleRedirect(event);
  if (localeRedirect)
    return localeRedirect;
  const { internalEvent, __rewrite } = handleRewrites(event, redirects.filter((r) => !r.internal));
  if (__rewrite && !__rewrite.internal) {
    return {
      type: event.type,
      statusCode: __rewrite.statusCode ?? 308,
      headers: {
        Location: internalEvent.url
      },
      body: emptyReadableStream(),
      isBase64Encoded: false
    };
  }
}
function fixDataPage(internalEvent, buildId) {
  const { rawPath, query } = internalEvent;
  const basePath = NextConfig.basePath ?? "";
  const dataPattern = `${basePath}/_next/data/${buildId}`;
  if (rawPath.startsWith("/_next/data") && !rawPath.startsWith(dataPattern)) {
    return {
      type: internalEvent.type,
      statusCode: 404,
      body: toReadableStream("{}"),
      headers: {
        "Content-Type": "application/json"
      },
      isBase64Encoded: false
    };
  }
  if (rawPath.startsWith(dataPattern) && rawPath.endsWith(".json")) {
    const newPath = `${basePath}${rawPath.slice(dataPattern.length, -".json".length).replace(/^\/index$/, "/")}`;
    query.__nextDataReq = "1";
    return {
      ...internalEvent,
      rawPath: newPath,
      query,
      url: new URL(`${newPath}${convertToQueryString(query)}`, internalEvent.url).href
    };
  }
  return internalEvent;
}
function handleFallbackFalse(internalEvent, prerenderManifest) {
  const { rawPath } = internalEvent;
  const { dynamicRoutes = {}, routes = {} } = prerenderManifest ?? {};
  const prerenderedFallbackRoutes = Object.entries(dynamicRoutes).filter(([, { fallback }]) => fallback === false);
  const routeFallback = prerenderedFallbackRoutes.some(([, { routeRegex }]) => {
    const routeRegexExp = new RegExp(routeRegex);
    return routeRegexExp.test(rawPath);
  });
  const locales = NextConfig.i18n?.locales;
  const routesAlreadyHaveLocale = locales?.includes(rawPath.split("/")[1]) || // If we don't use locales, we don't need to add the default locale
  locales === void 0;
  let localizedPath = routesAlreadyHaveLocale ? rawPath : `/${NextConfig.i18n?.defaultLocale}${rawPath}`;
  if (
    // Not if localizedPath is "/" tho, because that would not make it find `isPregenerated` below since it would be try to match an empty string.
    localizedPath !== "/" && NextConfig.trailingSlash && localizedPath.endsWith("/")
  ) {
    localizedPath = localizedPath.slice(0, -1);
  }
  const matchedStaticRoute = staticRouteMatcher(localizedPath);
  const prerenderedFallbackRoutesName = prerenderedFallbackRoutes.map(([name]) => name);
  const matchedDynamicRoute = dynamicRouteMatcher(localizedPath).filter(({ route }) => !prerenderedFallbackRoutesName.includes(route));
  const isPregenerated = Object.keys(routes).includes(localizedPath);
  if (routeFallback && !isPregenerated && matchedStaticRoute.length === 0 && matchedDynamicRoute.length === 0) {
    return {
      event: {
        ...internalEvent,
        rawPath: "/404",
        url: constructNextUrl(internalEvent.url, "/404"),
        headers: {
          ...internalEvent.headers,
          "x-invoke-status": "404"
        }
      },
      isISR: false
    };
  }
  return {
    event: internalEvent,
    isISR: routeFallback || isPregenerated
  };
}

// node_modules/@opennextjs/aws/dist/core/routing/middleware.js
init_stream();
init_utils();
var middlewareManifest = MiddlewareManifest;
var functionsConfigManifest = FunctionsConfigManifest;
var middleMatch = getMiddlewareMatch(middlewareManifest, functionsConfigManifest);
var REDIRECTS = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
function defaultMiddlewareLoader() {
  return Promise.resolve().then(() => (init_edgeFunctionHandler(), edgeFunctionHandler_exports));
}
async function handleMiddleware(internalEvent, initialSearch, middlewareLoader = defaultMiddlewareLoader) {
  const headers = internalEvent.headers;
  if (headers["x-isr"] && headers["x-prerender-revalidate"] === PrerenderManifest?.preview?.previewModeId)
    return internalEvent;
  const normalizedPath = localizePath(internalEvent);
  const hasMatch = middleMatch.some((r) => r.test(normalizedPath));
  if (!hasMatch)
    return internalEvent;
  const initialUrl = new URL(normalizedPath, internalEvent.url);
  initialUrl.search = initialSearch;
  const url = initialUrl.href;
  const middleware = await middlewareLoader();
  const result = await middleware.default({
    // `geo` is pre Next 15.
    geo: {
      // The city name is percent-encoded.
      // See https://github.com/vercel/vercel/blob/4cb6143/packages/functions/src/headers.ts#L94C19-L94C37
      city: decodeURIComponent(headers["x-open-next-city"]),
      country: headers["x-open-next-country"],
      region: headers["x-open-next-region"],
      latitude: headers["x-open-next-latitude"],
      longitude: headers["x-open-next-longitude"]
    },
    headers,
    method: internalEvent.method || "GET",
    nextConfig: {
      basePath: NextConfig.basePath,
      i18n: NextConfig.i18n,
      trailingSlash: NextConfig.trailingSlash
    },
    url,
    body: convertBodyToReadableStream(internalEvent.method, internalEvent.body)
  });
  const statusCode = result.status;
  const responseHeaders = result.headers;
  const reqHeaders = {};
  const resHeaders = {};
  const filteredHeaders = [
    "x-middleware-override-headers",
    "x-middleware-next",
    "x-middleware-rewrite",
    // We need to drop `content-encoding` because it will be decoded
    "content-encoding"
  ];
  const xMiddlewareKey = "x-middleware-request-";
  responseHeaders.forEach((value, key) => {
    if (key.startsWith(xMiddlewareKey)) {
      const k = key.substring(xMiddlewareKey.length);
      reqHeaders[k] = value;
    } else {
      if (filteredHeaders.includes(key.toLowerCase()))
        return;
      if (key.toLowerCase() === "set-cookie") {
        resHeaders[key] = resHeaders[key] ? [...resHeaders[key], value] : [value];
      } else if (REDIRECTS.has(statusCode) && key.toLowerCase() === "location") {
        resHeaders[key] = normalizeLocationHeader(value, internalEvent.url);
      } else {
        resHeaders[key] = value;
      }
    }
  });
  const rewriteUrl = responseHeaders.get("x-middleware-rewrite");
  let isExternalRewrite = false;
  let middlewareQuery = internalEvent.query;
  let newUrl = internalEvent.url;
  if (rewriteUrl) {
    newUrl = rewriteUrl;
    if (isExternal(newUrl, internalEvent.headers.host)) {
      isExternalRewrite = true;
    } else {
      const rewriteUrlObject = new URL(rewriteUrl);
      middlewareQuery = getQueryFromSearchParams(rewriteUrlObject.searchParams);
      if ("__nextDataReq" in internalEvent.query) {
        middlewareQuery.__nextDataReq = internalEvent.query.__nextDataReq;
      }
    }
  }
  if (!rewriteUrl && !responseHeaders.get("x-middleware-next")) {
    const body = result.body ?? emptyReadableStream();
    return {
      type: internalEvent.type,
      statusCode,
      headers: resHeaders,
      body,
      isBase64Encoded: false
    };
  }
  return {
    responseHeaders: resHeaders,
    url: newUrl,
    rawPath: new URL(newUrl).pathname,
    type: internalEvent.type,
    headers: { ...internalEvent.headers, ...reqHeaders },
    body: internalEvent.body,
    method: internalEvent.method,
    query: middlewareQuery,
    cookies: internalEvent.cookies,
    remoteAddress: internalEvent.remoteAddress,
    isExternalRewrite,
    rewriteStatusCode: rewriteUrl && !isExternalRewrite ? statusCode : void 0
  };
}

// node_modules/@opennextjs/aws/dist/core/routingHandler.js
var MIDDLEWARE_HEADER_PREFIX = "x-middleware-response-";
var MIDDLEWARE_HEADER_PREFIX_LEN = MIDDLEWARE_HEADER_PREFIX.length;
var INTERNAL_HEADER_PREFIX = "x-opennext-";
var INTERNAL_HEADER_INITIAL_URL = `${INTERNAL_HEADER_PREFIX}initial-url`;
var INTERNAL_HEADER_LOCALE = `${INTERNAL_HEADER_PREFIX}locale`;
var INTERNAL_HEADER_RESOLVED_ROUTES = `${INTERNAL_HEADER_PREFIX}resolved-routes`;
var INTERNAL_HEADER_REWRITE_STATUS_CODE = `${INTERNAL_HEADER_PREFIX}rewrite-status-code`;
var INTERNAL_EVENT_REQUEST_ID = `${INTERNAL_HEADER_PREFIX}request-id`;
var geoHeaderToNextHeader = {
  "x-open-next-city": "x-vercel-ip-city",
  "x-open-next-country": "x-vercel-ip-country",
  "x-open-next-region": "x-vercel-ip-country-region",
  "x-open-next-latitude": "x-vercel-ip-latitude",
  "x-open-next-longitude": "x-vercel-ip-longitude"
};
function applyMiddlewareHeaders(eventOrResult, middlewareHeaders) {
  const isResult = isInternalResult(eventOrResult);
  const headers = eventOrResult.headers;
  const keyPrefix = isResult ? "" : MIDDLEWARE_HEADER_PREFIX;
  Object.entries(middlewareHeaders).forEach(([key, value]) => {
    if (value) {
      headers[keyPrefix + key] = Array.isArray(value) ? value.join(",") : value;
    }
  });
}
async function routingHandler(event, { assetResolver }) {
  try {
    for (const [openNextGeoName, nextGeoName] of Object.entries(geoHeaderToNextHeader)) {
      const value = event.headers[openNextGeoName];
      if (value) {
        event.headers[nextGeoName] = value;
      }
    }
    for (const key of Object.keys(event.headers)) {
      if (key.startsWith(INTERNAL_HEADER_PREFIX) || key.startsWith(MIDDLEWARE_HEADER_PREFIX)) {
        delete event.headers[key];
      }
    }
    let headers = getNextConfigHeaders(event, ConfigHeaders);
    let eventOrResult = fixDataPage(event, BuildId);
    if (isInternalResult(eventOrResult)) {
      return eventOrResult;
    }
    const redirect = handleRedirects(eventOrResult, RoutesManifest.redirects);
    if (redirect) {
      redirect.headers.Location = normalizeLocationHeader(redirect.headers.Location, event.url, true);
      debug("redirect", redirect);
      return redirect;
    }
    const middlewareEventOrResult = await handleMiddleware(
      eventOrResult,
      // We need to pass the initial search without any decoding
      // TODO: we'd need to refactor InternalEvent to include the initial querystring directly
      // Should be done in another PR because it is a breaking change
      new URL(event.url).search
    );
    if (isInternalResult(middlewareEventOrResult)) {
      return middlewareEventOrResult;
    }
    const middlewareHeadersPrioritized = globalThis.openNextConfig.dangerous?.middlewareHeadersOverrideNextConfigHeaders ?? false;
    if (middlewareHeadersPrioritized) {
      headers = {
        ...headers,
        ...middlewareEventOrResult.responseHeaders
      };
    } else {
      headers = {
        ...middlewareEventOrResult.responseHeaders,
        ...headers
      };
    }
    let isExternalRewrite = middlewareEventOrResult.isExternalRewrite ?? false;
    eventOrResult = middlewareEventOrResult;
    if (!isExternalRewrite) {
      const beforeRewrite = handleRewrites(eventOrResult, RoutesManifest.rewrites.beforeFiles);
      eventOrResult = beforeRewrite.internalEvent;
      isExternalRewrite = beforeRewrite.isExternalRewrite;
      if (!isExternalRewrite) {
        const assetResult = await assetResolver?.maybeGetAssetResult?.(eventOrResult);
        if (assetResult) {
          applyMiddlewareHeaders(assetResult, headers);
          return assetResult;
        }
      }
    }
    const foundStaticRoute = staticRouteMatcher(eventOrResult.rawPath);
    const isStaticRoute = !isExternalRewrite && foundStaticRoute.length > 0;
    if (!(isStaticRoute || isExternalRewrite)) {
      const afterRewrite = handleRewrites(eventOrResult, RoutesManifest.rewrites.afterFiles);
      eventOrResult = afterRewrite.internalEvent;
      isExternalRewrite = afterRewrite.isExternalRewrite;
    }
    let isISR = false;
    if (!isExternalRewrite) {
      const fallbackResult = handleFallbackFalse(eventOrResult, PrerenderManifest);
      eventOrResult = fallbackResult.event;
      isISR = fallbackResult.isISR;
    }
    const foundDynamicRoute = dynamicRouteMatcher(eventOrResult.rawPath);
    const isDynamicRoute = !isExternalRewrite && foundDynamicRoute.length > 0;
    if (!(isDynamicRoute || isStaticRoute || isExternalRewrite)) {
      const fallbackRewrites = handleRewrites(eventOrResult, RoutesManifest.rewrites.fallback);
      eventOrResult = fallbackRewrites.internalEvent;
      isExternalRewrite = fallbackRewrites.isExternalRewrite;
    }
    const isNextImageRoute = eventOrResult.rawPath.startsWith("/_next/image");
    const isRouteFoundBeforeAllRewrites = isStaticRoute || isDynamicRoute || isExternalRewrite;
    if (!(isRouteFoundBeforeAllRewrites || isNextImageRoute || // We need to check again once all rewrites have been applied
    staticRouteMatcher(eventOrResult.rawPath).length > 0 || dynamicRouteMatcher(eventOrResult.rawPath).length > 0)) {
      eventOrResult = {
        ...eventOrResult,
        rawPath: "/404",
        url: constructNextUrl(eventOrResult.url, "/404"),
        headers: {
          ...eventOrResult.headers,
          "x-middleware-response-cache-control": "private, no-cache, no-store, max-age=0, must-revalidate"
        }
      };
    }
    if (globalThis.openNextConfig.dangerous?.enableCacheInterception && !isInternalResult(eventOrResult)) {
      debug("Cache interception enabled");
      eventOrResult = await cacheInterceptor(eventOrResult);
      if (isInternalResult(eventOrResult)) {
        applyMiddlewareHeaders(eventOrResult, headers);
        return eventOrResult;
      }
    }
    applyMiddlewareHeaders(eventOrResult, headers);
    const resolvedRoutes = [
      ...foundStaticRoute,
      ...foundDynamicRoute
    ];
    debug("resolvedRoutes", resolvedRoutes);
    return {
      internalEvent: eventOrResult,
      isExternalRewrite,
      origin: false,
      isISR,
      resolvedRoutes,
      initialURL: event.url,
      locale: NextConfig.i18n ? detectLocale(eventOrResult, NextConfig.i18n) : void 0,
      rewriteStatusCode: middlewareEventOrResult.rewriteStatusCode
    };
  } catch (e) {
    error("Error in routingHandler", e);
    return {
      internalEvent: {
        type: "core",
        method: "GET",
        rawPath: "/500",
        url: constructNextUrl(event.url, "/500"),
        headers: {
          ...event.headers
        },
        query: event.query,
        cookies: event.cookies,
        remoteAddress: event.remoteAddress
      },
      isExternalRewrite: false,
      origin: false,
      isISR: false,
      resolvedRoutes: [],
      initialURL: event.url,
      locale: NextConfig.i18n ? detectLocale(event, NextConfig.i18n) : void 0
    };
  }
}
function isInternalResult(eventOrResult) {
  return eventOrResult != null && "statusCode" in eventOrResult;
}

// node_modules/@opennextjs/aws/dist/adapters/middleware.js
globalThis.internalFetch = fetch;
globalThis.__openNextAls = new AsyncLocalStorage();
var defaultHandler = async (internalEvent, options) => {
  const middlewareConfig = globalThis.openNextConfig.middleware;
  const originResolver = await resolveOriginResolver(middlewareConfig?.originResolver);
  const externalRequestProxy = await resolveProxyRequest(middlewareConfig?.override?.proxyExternalRequest);
  const assetResolver = await resolveAssetResolver(middlewareConfig?.assetResolver);
  const requestId = Math.random().toString(36);
  return runWithOpenNextRequestContext({
    isISRRevalidation: internalEvent.headers["x-isr"] === "1",
    waitUntil: options?.waitUntil,
    requestId
  }, async () => {
    const result = await routingHandler(internalEvent, { assetResolver });
    if ("internalEvent" in result) {
      debug("Middleware intercepted event", internalEvent);
      if (!result.isExternalRewrite) {
        const origin = await originResolver.resolve(result.internalEvent.rawPath);
        return {
          type: "middleware",
          internalEvent: {
            ...result.internalEvent,
            headers: {
              ...result.internalEvent.headers,
              [INTERNAL_HEADER_INITIAL_URL]: internalEvent.url,
              [INTERNAL_HEADER_RESOLVED_ROUTES]: JSON.stringify(result.resolvedRoutes),
              [INTERNAL_EVENT_REQUEST_ID]: requestId,
              [INTERNAL_HEADER_REWRITE_STATUS_CODE]: String(result.rewriteStatusCode)
            }
          },
          isExternalRewrite: result.isExternalRewrite,
          origin,
          isISR: result.isISR,
          initialURL: result.initialURL,
          resolvedRoutes: result.resolvedRoutes
        };
      }
      try {
        return externalRequestProxy.proxy(result.internalEvent);
      } catch (e) {
        error("External request failed.", e);
        return {
          type: "middleware",
          internalEvent: {
            ...result.internalEvent,
            headers: {
              ...result.internalEvent.headers,
              [INTERNAL_EVENT_REQUEST_ID]: requestId
            },
            rawPath: "/500",
            url: constructNextUrl(result.internalEvent.url, "/500"),
            method: "GET"
          },
          // On error we need to rewrite to the 500 page which is an internal rewrite
          isExternalRewrite: false,
          origin: false,
          isISR: result.isISR,
          initialURL: result.internalEvent.url,
          resolvedRoutes: [{ route: "/500", type: "page" }]
        };
      }
    }
    if (process.env.OPEN_NEXT_REQUEST_ID_HEADER || globalThis.openNextDebug) {
      result.headers[INTERNAL_EVENT_REQUEST_ID] = requestId;
    }
    debug("Middleware response", result);
    return result;
  });
};
var handler2 = await createGenericHandler({
  handler: defaultHandler,
  type: "middleware"
});
var middleware_default = {
  fetch: handler2
};
export {
  middleware_default as default,
  handler2 as handler
};
