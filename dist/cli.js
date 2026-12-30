#!/usr/bin/env node
import { createRequire as __ensWatchCreateRequire } from 'node:module';
const require = __ensWatchCreateRequire(import.meta.url);
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: !0 });
};

// node_modules/abitype/dist/esm/version.js
var version, init_version = __esm({
  "node_modules/abitype/dist/esm/version.js"() {
    version = "1.2.3";
  }
});

// node_modules/abitype/dist/esm/errors.js
var BaseError, init_errors = __esm({
  "node_modules/abitype/dist/esm/errors.js"() {
    init_version();
    BaseError = class _BaseError extends Error {
      constructor(shortMessage, args = {}) {
        let details = args.cause instanceof _BaseError ? args.cause.details : args.cause?.message ? args.cause.message : args.details, docsPath8 = args.cause instanceof _BaseError && args.cause.docsPath || args.docsPath, message = [
          shortMessage || "An error occurred.",
          "",
          ...args.metaMessages ? [...args.metaMessages, ""] : [],
          ...docsPath8 ? [`Docs: https://abitype.dev${docsPath8}`] : [],
          ...details ? [`Details: ${details}`] : [],
          `Version: abitype@${version}`
        ].join(`
`);
        super(message), Object.defineProperty(this, "details", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0
        }), Object.defineProperty(this, "docsPath", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0
        }), Object.defineProperty(this, "metaMessages", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0
        }), Object.defineProperty(this, "shortMessage", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "AbiTypeError"
        }), args.cause && (this.cause = args.cause), this.details = details, this.docsPath = docsPath8, this.metaMessages = args.metaMessages, this.shortMessage = shortMessage;
      }
    };
  }
});

// node_modules/abitype/dist/esm/regex.js
function execTyped(regex, string) {
  return regex.exec(string)?.groups;
}
var bytesRegex, integerRegex, isTupleRegex, init_regex = __esm({
  "node_modules/abitype/dist/esm/regex.js"() {
    bytesRegex = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/, integerRegex = /^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/, isTupleRegex = /^\(.+?\).*?$/;
  }
});

// node_modules/abitype/dist/esm/human-readable/formatAbiParameter.js
function formatAbiParameter(abiParameter) {
  let type = abiParameter.type;
  if (tupleRegex.test(abiParameter.type) && "components" in abiParameter) {
    type = "(";
    let length = abiParameter.components.length;
    for (let i = 0; i < length; i++) {
      let component = abiParameter.components[i];
      type += formatAbiParameter(component), i < length - 1 && (type += ", ");
    }
    let result = execTyped(tupleRegex, abiParameter.type);
    return type += `)${result?.array || ""}`, formatAbiParameter({
      ...abiParameter,
      type
    });
  }
  return "indexed" in abiParameter && abiParameter.indexed && (type = `${type} indexed`), abiParameter.name ? `${type} ${abiParameter.name}` : type;
}
var tupleRegex, init_formatAbiParameter = __esm({
  "node_modules/abitype/dist/esm/human-readable/formatAbiParameter.js"() {
    init_regex();
    tupleRegex = /^tuple(?<array>(\[(\d*)\])*)$/;
  }
});

// node_modules/abitype/dist/esm/human-readable/formatAbiParameters.js
function formatAbiParameters(abiParameters) {
  let params = "", length = abiParameters.length;
  for (let i = 0; i < length; i++) {
    let abiParameter = abiParameters[i];
    params += formatAbiParameter(abiParameter), i !== length - 1 && (params += ", ");
  }
  return params;
}
var init_formatAbiParameters = __esm({
  "node_modules/abitype/dist/esm/human-readable/formatAbiParameters.js"() {
    init_formatAbiParameter();
  }
});

// node_modules/abitype/dist/esm/human-readable/formatAbiItem.js
function formatAbiItem(abiItem) {
  return abiItem.type === "function" ? `function ${abiItem.name}(${formatAbiParameters(abiItem.inputs)})${abiItem.stateMutability && abiItem.stateMutability !== "nonpayable" ? ` ${abiItem.stateMutability}` : ""}${abiItem.outputs?.length ? ` returns (${formatAbiParameters(abiItem.outputs)})` : ""}` : abiItem.type === "event" ? `event ${abiItem.name}(${formatAbiParameters(abiItem.inputs)})` : abiItem.type === "error" ? `error ${abiItem.name}(${formatAbiParameters(abiItem.inputs)})` : abiItem.type === "constructor" ? `constructor(${formatAbiParameters(abiItem.inputs)})${abiItem.stateMutability === "payable" ? " payable" : ""}` : abiItem.type === "fallback" ? `fallback() external${abiItem.stateMutability === "payable" ? " payable" : ""}` : "receive() external payable";
}
var init_formatAbiItem = __esm({
  "node_modules/abitype/dist/esm/human-readable/formatAbiItem.js"() {
    init_formatAbiParameters();
  }
});

// node_modules/abitype/dist/esm/human-readable/runtime/signatures.js
function isErrorSignature(signature) {
  return errorSignatureRegex.test(signature);
}
function execErrorSignature(signature) {
  return execTyped(errorSignatureRegex, signature);
}
function isEventSignature(signature) {
  return eventSignatureRegex.test(signature);
}
function execEventSignature(signature) {
  return execTyped(eventSignatureRegex, signature);
}
function isFunctionSignature(signature) {
  return functionSignatureRegex.test(signature);
}
function execFunctionSignature(signature) {
  return execTyped(functionSignatureRegex, signature);
}
function isStructSignature(signature) {
  return structSignatureRegex.test(signature);
}
function execStructSignature(signature) {
  return execTyped(structSignatureRegex, signature);
}
function isConstructorSignature(signature) {
  return constructorSignatureRegex.test(signature);
}
function execConstructorSignature(signature) {
  return execTyped(constructorSignatureRegex, signature);
}
function isFallbackSignature(signature) {
  return fallbackSignatureRegex.test(signature);
}
function execFallbackSignature(signature) {
  return execTyped(fallbackSignatureRegex, signature);
}
function isReceiveSignature(signature) {
  return receiveSignatureRegex.test(signature);
}
var errorSignatureRegex, eventSignatureRegex, functionSignatureRegex, structSignatureRegex, constructorSignatureRegex, fallbackSignatureRegex, receiveSignatureRegex, modifiers, eventModifiers, functionModifiers, init_signatures = __esm({
  "node_modules/abitype/dist/esm/human-readable/runtime/signatures.js"() {
    init_regex();
    errorSignatureRegex = /^error (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)$/;
    eventSignatureRegex = /^event (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)$/;
    functionSignatureRegex = /^function (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)(?: (?<scope>external|public{1}))?(?: (?<stateMutability>pure|view|nonpayable|payable{1}))?(?: returns\s?\((?<returns>.*?)\))?$/;
    structSignatureRegex = /^struct (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*) \{(?<properties>.*?)\}$/;
    constructorSignatureRegex = /^constructor\((?<parameters>.*?)\)(?:\s(?<stateMutability>payable{1}))?$/;
    fallbackSignatureRegex = /^fallback\(\) external(?:\s(?<stateMutability>payable{1}))?$/;
    receiveSignatureRegex = /^receive\(\) external payable$/;
    modifiers = /* @__PURE__ */ new Set([
      "memory",
      "indexed",
      "storage",
      "calldata"
    ]), eventModifiers = /* @__PURE__ */ new Set(["indexed"]), functionModifiers = /* @__PURE__ */ new Set([
      "calldata",
      "memory",
      "storage"
    ]);
  }
});

// node_modules/abitype/dist/esm/human-readable/errors/abiItem.js
var InvalidAbiItemError, UnknownTypeError, UnknownSolidityTypeError, init_abiItem = __esm({
  "node_modules/abitype/dist/esm/human-readable/errors/abiItem.js"() {
    init_errors();
    InvalidAbiItemError = class extends BaseError {
      constructor({ signature }) {
        super("Failed to parse ABI item.", {
          details: `parseAbiItem(${JSON.stringify(signature, null, 2)})`,
          docsPath: "/api/human#parseabiitem-1"
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "InvalidAbiItemError"
        });
      }
    }, UnknownTypeError = class extends BaseError {
      constructor({ type }) {
        super("Unknown type.", {
          metaMessages: [
            `Type "${type}" is not a valid ABI type. Perhaps you forgot to include a struct signature?`
          ]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "UnknownTypeError"
        });
      }
    }, UnknownSolidityTypeError = class extends BaseError {
      constructor({ type }) {
        super("Unknown type.", {
          metaMessages: [`Type "${type}" is not a valid ABI type.`]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "UnknownSolidityTypeError"
        });
      }
    };
  }
});

// node_modules/abitype/dist/esm/human-readable/errors/abiParameter.js
var InvalidAbiParametersError, InvalidParameterError, SolidityProtectedKeywordError, InvalidModifierError, InvalidFunctionModifierError, InvalidAbiTypeParameterError, init_abiParameter = __esm({
  "node_modules/abitype/dist/esm/human-readable/errors/abiParameter.js"() {
    init_errors();
    InvalidAbiParametersError = class extends BaseError {
      constructor({ params }) {
        super("Failed to parse ABI parameters.", {
          details: `parseAbiParameters(${JSON.stringify(params, null, 2)})`,
          docsPath: "/api/human#parseabiparameters-1"
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "InvalidAbiParametersError"
        });
      }
    }, InvalidParameterError = class extends BaseError {
      constructor({ param }) {
        super("Invalid ABI parameter.", {
          details: param
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "InvalidParameterError"
        });
      }
    }, SolidityProtectedKeywordError = class extends BaseError {
      constructor({ param, name }) {
        super("Invalid ABI parameter.", {
          details: param,
          metaMessages: [
            `"${name}" is a protected Solidity keyword. More info: https://docs.soliditylang.org/en/latest/cheatsheet.html`
          ]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "SolidityProtectedKeywordError"
        });
      }
    }, InvalidModifierError = class extends BaseError {
      constructor({ param, type, modifier }) {
        super("Invalid ABI parameter.", {
          details: param,
          metaMessages: [
            `Modifier "${modifier}" not allowed${type ? ` in "${type}" type` : ""}.`
          ]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "InvalidModifierError"
        });
      }
    }, InvalidFunctionModifierError = class extends BaseError {
      constructor({ param, type, modifier }) {
        super("Invalid ABI parameter.", {
          details: param,
          metaMessages: [
            `Modifier "${modifier}" not allowed${type ? ` in "${type}" type` : ""}.`,
            `Data location can only be specified for array, struct, or mapping types, but "${modifier}" was given.`
          ]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "InvalidFunctionModifierError"
        });
      }
    }, InvalidAbiTypeParameterError = class extends BaseError {
      constructor({ abiParameter }) {
        super("Invalid ABI parameter.", {
          details: JSON.stringify(abiParameter, null, 2),
          metaMessages: ["ABI parameter type is invalid."]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "InvalidAbiTypeParameterError"
        });
      }
    };
  }
});

// node_modules/abitype/dist/esm/human-readable/errors/signature.js
var InvalidSignatureError, UnknownSignatureError, InvalidStructSignatureError, init_signature = __esm({
  "node_modules/abitype/dist/esm/human-readable/errors/signature.js"() {
    init_errors();
    InvalidSignatureError = class extends BaseError {
      constructor({ signature, type }) {
        super(`Invalid ${type} signature.`, {
          details: signature
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "InvalidSignatureError"
        });
      }
    }, UnknownSignatureError = class extends BaseError {
      constructor({ signature }) {
        super("Unknown signature.", {
          details: signature
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "UnknownSignatureError"
        });
      }
    }, InvalidStructSignatureError = class extends BaseError {
      constructor({ signature }) {
        super("Invalid struct signature.", {
          details: signature,
          metaMessages: ["No properties exist."]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "InvalidStructSignatureError"
        });
      }
    };
  }
});

// node_modules/abitype/dist/esm/human-readable/errors/struct.js
var CircularReferenceError, init_struct = __esm({
  "node_modules/abitype/dist/esm/human-readable/errors/struct.js"() {
    init_errors();
    CircularReferenceError = class extends BaseError {
      constructor({ type }) {
        super("Circular reference detected.", {
          metaMessages: [`Struct "${type}" is a circular reference.`]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "CircularReferenceError"
        });
      }
    };
  }
});

// node_modules/abitype/dist/esm/human-readable/errors/splitParameters.js
var InvalidParenthesisError, init_splitParameters = __esm({
  "node_modules/abitype/dist/esm/human-readable/errors/splitParameters.js"() {
    init_errors();
    InvalidParenthesisError = class extends BaseError {
      constructor({ current, depth }) {
        super("Unbalanced parentheses.", {
          metaMessages: [
            `"${current.trim()}" has too many ${depth > 0 ? "opening" : "closing"} parentheses.`
          ],
          details: `Depth "${depth}"`
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "InvalidParenthesisError"
        });
      }
    };
  }
});

// node_modules/abitype/dist/esm/human-readable/runtime/cache.js
function getParameterCacheKey(param, type, structs) {
  let structKey = "";
  if (structs)
    for (let struct of Object.entries(structs)) {
      if (!struct)
        continue;
      let propertyKey = "";
      for (let property of struct[1])
        propertyKey += `[${property.type}${property.name ? `:${property.name}` : ""}]`;
      structKey += `(${struct[0]}{${propertyKey}})`;
    }
  return type ? `${type}:${param}${structKey}` : `${param}${structKey}`;
}
var parameterCache, init_cache = __esm({
  "node_modules/abitype/dist/esm/human-readable/runtime/cache.js"() {
    parameterCache = /* @__PURE__ */ new Map([
      // Unnamed
      ["address", { type: "address" }],
      ["bool", { type: "bool" }],
      ["bytes", { type: "bytes" }],
      ["bytes32", { type: "bytes32" }],
      ["int", { type: "int256" }],
      ["int256", { type: "int256" }],
      ["string", { type: "string" }],
      ["uint", { type: "uint256" }],
      ["uint8", { type: "uint8" }],
      ["uint16", { type: "uint16" }],
      ["uint24", { type: "uint24" }],
      ["uint32", { type: "uint32" }],
      ["uint64", { type: "uint64" }],
      ["uint96", { type: "uint96" }],
      ["uint112", { type: "uint112" }],
      ["uint160", { type: "uint160" }],
      ["uint192", { type: "uint192" }],
      ["uint256", { type: "uint256" }],
      // Named
      ["address owner", { type: "address", name: "owner" }],
      ["address to", { type: "address", name: "to" }],
      ["bool approved", { type: "bool", name: "approved" }],
      ["bytes _data", { type: "bytes", name: "_data" }],
      ["bytes data", { type: "bytes", name: "data" }],
      ["bytes signature", { type: "bytes", name: "signature" }],
      ["bytes32 hash", { type: "bytes32", name: "hash" }],
      ["bytes32 r", { type: "bytes32", name: "r" }],
      ["bytes32 root", { type: "bytes32", name: "root" }],
      ["bytes32 s", { type: "bytes32", name: "s" }],
      ["string name", { type: "string", name: "name" }],
      ["string symbol", { type: "string", name: "symbol" }],
      ["string tokenURI", { type: "string", name: "tokenURI" }],
      ["uint tokenId", { type: "uint256", name: "tokenId" }],
      ["uint8 v", { type: "uint8", name: "v" }],
      ["uint256 balance", { type: "uint256", name: "balance" }],
      ["uint256 tokenId", { type: "uint256", name: "tokenId" }],
      ["uint256 value", { type: "uint256", name: "value" }],
      // Indexed
      [
        "event:address indexed from",
        { type: "address", name: "from", indexed: !0 }
      ],
      ["event:address indexed to", { type: "address", name: "to", indexed: !0 }],
      [
        "event:uint indexed tokenId",
        { type: "uint256", name: "tokenId", indexed: !0 }
      ],
      [
        "event:uint256 indexed tokenId",
        { type: "uint256", name: "tokenId", indexed: !0 }
      ]
    ]);
  }
});

// node_modules/abitype/dist/esm/human-readable/runtime/utils.js
function parseSignature(signature, structs = {}) {
  if (isFunctionSignature(signature))
    return parseFunctionSignature(signature, structs);
  if (isEventSignature(signature))
    return parseEventSignature(signature, structs);
  if (isErrorSignature(signature))
    return parseErrorSignature(signature, structs);
  if (isConstructorSignature(signature))
    return parseConstructorSignature(signature, structs);
  if (isFallbackSignature(signature))
    return parseFallbackSignature(signature);
  if (isReceiveSignature(signature))
    return {
      type: "receive",
      stateMutability: "payable"
    };
  throw new UnknownSignatureError({ signature });
}
function parseFunctionSignature(signature, structs = {}) {
  let match = execFunctionSignature(signature);
  if (!match)
    throw new InvalidSignatureError({ signature, type: "function" });
  let inputParams = splitParameters(match.parameters), inputs = [], inputLength = inputParams.length;
  for (let i = 0; i < inputLength; i++)
    inputs.push(parseAbiParameter(inputParams[i], {
      modifiers: functionModifiers,
      structs,
      type: "function"
    }));
  let outputs = [];
  if (match.returns) {
    let outputParams = splitParameters(match.returns), outputLength = outputParams.length;
    for (let i = 0; i < outputLength; i++)
      outputs.push(parseAbiParameter(outputParams[i], {
        modifiers: functionModifiers,
        structs,
        type: "function"
      }));
  }
  return {
    name: match.name,
    type: "function",
    stateMutability: match.stateMutability ?? "nonpayable",
    inputs,
    outputs
  };
}
function parseEventSignature(signature, structs = {}) {
  let match = execEventSignature(signature);
  if (!match)
    throw new InvalidSignatureError({ signature, type: "event" });
  let params = splitParameters(match.parameters), abiParameters = [], length = params.length;
  for (let i = 0; i < length; i++)
    abiParameters.push(parseAbiParameter(params[i], {
      modifiers: eventModifiers,
      structs,
      type: "event"
    }));
  return { name: match.name, type: "event", inputs: abiParameters };
}
function parseErrorSignature(signature, structs = {}) {
  let match = execErrorSignature(signature);
  if (!match)
    throw new InvalidSignatureError({ signature, type: "error" });
  let params = splitParameters(match.parameters), abiParameters = [], length = params.length;
  for (let i = 0; i < length; i++)
    abiParameters.push(parseAbiParameter(params[i], { structs, type: "error" }));
  return { name: match.name, type: "error", inputs: abiParameters };
}
function parseConstructorSignature(signature, structs = {}) {
  let match = execConstructorSignature(signature);
  if (!match)
    throw new InvalidSignatureError({ signature, type: "constructor" });
  let params = splitParameters(match.parameters), abiParameters = [], length = params.length;
  for (let i = 0; i < length; i++)
    abiParameters.push(parseAbiParameter(params[i], { structs, type: "constructor" }));
  return {
    type: "constructor",
    stateMutability: match.stateMutability ?? "nonpayable",
    inputs: abiParameters
  };
}
function parseFallbackSignature(signature) {
  let match = execFallbackSignature(signature);
  if (!match)
    throw new InvalidSignatureError({ signature, type: "fallback" });
  return {
    type: "fallback",
    stateMutability: match.stateMutability ?? "nonpayable"
  };
}
function parseAbiParameter(param, options) {
  let parameterCacheKey = getParameterCacheKey(param, options?.type, options?.structs);
  if (parameterCache.has(parameterCacheKey))
    return parameterCache.get(parameterCacheKey);
  let isTuple = isTupleRegex.test(param), match = execTyped(isTuple ? abiParameterWithTupleRegex : abiParameterWithoutTupleRegex, param);
  if (!match)
    throw new InvalidParameterError({ param });
  if (match.name && isSolidityKeyword(match.name))
    throw new SolidityProtectedKeywordError({ param, name: match.name });
  let name = match.name ? { name: match.name } : {}, indexed = match.modifier === "indexed" ? { indexed: !0 } : {}, structs = options?.structs ?? {}, type, components = {};
  if (isTuple) {
    type = "tuple";
    let params = splitParameters(match.type), components_ = [], length = params.length;
    for (let i = 0; i < length; i++)
      components_.push(parseAbiParameter(params[i], { structs }));
    components = { components: components_ };
  } else if (match.type in structs)
    type = "tuple", components = { components: structs[match.type] };
  else if (dynamicIntegerRegex.test(match.type))
    type = `${match.type}256`;
  else if (match.type === "address payable")
    type = "address";
  else if (type = match.type, options?.type !== "struct" && !isSolidityType(type))
    throw new UnknownSolidityTypeError({ type });
  if (match.modifier) {
    if (!options?.modifiers?.has?.(match.modifier))
      throw new InvalidModifierError({
        param,
        type: options?.type,
        modifier: match.modifier
      });
    if (functionModifiers.has(match.modifier) && !isValidDataLocation(type, !!match.array))
      throw new InvalidFunctionModifierError({
        param,
        type: options?.type,
        modifier: match.modifier
      });
  }
  let abiParameter = {
    type: `${type}${match.array ?? ""}`,
    ...name,
    ...indexed,
    ...components
  };
  return parameterCache.set(parameterCacheKey, abiParameter), abiParameter;
}
function splitParameters(params, result = [], current = "", depth = 0) {
  let length = params.trim().length;
  for (let i = 0; i < length; i++) {
    let char = params[i], tail = params.slice(i + 1);
    switch (char) {
      case ",":
        return depth === 0 ? splitParameters(tail, [...result, current.trim()]) : splitParameters(tail, result, `${current}${char}`, depth);
      case "(":
        return splitParameters(tail, result, `${current}${char}`, depth + 1);
      case ")":
        return splitParameters(tail, result, `${current}${char}`, depth - 1);
      default:
        return splitParameters(tail, result, `${current}${char}`, depth);
    }
  }
  if (current === "")
    return result;
  if (depth !== 0)
    throw new InvalidParenthesisError({ current, depth });
  return result.push(current.trim()), result;
}
function isSolidityType(type) {
  return type === "address" || type === "bool" || type === "function" || type === "string" || bytesRegex.test(type) || integerRegex.test(type);
}
function isSolidityKeyword(name) {
  return name === "address" || name === "bool" || name === "function" || name === "string" || name === "tuple" || bytesRegex.test(name) || integerRegex.test(name) || protectedKeywordsRegex.test(name);
}
function isValidDataLocation(type, isArray) {
  return isArray || type === "bytes" || type === "string" || type === "tuple";
}
var abiParameterWithoutTupleRegex, abiParameterWithTupleRegex, dynamicIntegerRegex, protectedKeywordsRegex, init_utils = __esm({
  "node_modules/abitype/dist/esm/human-readable/runtime/utils.js"() {
    init_regex();
    init_abiItem();
    init_abiParameter();
    init_signature();
    init_splitParameters();
    init_cache();
    init_signatures();
    abiParameterWithoutTupleRegex = /^(?<type>[a-zA-Z$_][a-zA-Z0-9$_]*(?:\spayable)?)(?<array>(?:\[\d*?\])+?)?(?:\s(?<modifier>calldata|indexed|memory|storage{1}))?(?:\s(?<name>[a-zA-Z$_][a-zA-Z0-9$_]*))?$/, abiParameterWithTupleRegex = /^\((?<type>.+?)\)(?<array>(?:\[\d*?\])+?)?(?:\s(?<modifier>calldata|indexed|memory|storage{1}))?(?:\s(?<name>[a-zA-Z$_][a-zA-Z0-9$_]*))?$/, dynamicIntegerRegex = /^u?int$/;
    protectedKeywordsRegex = /^(?:after|alias|anonymous|apply|auto|byte|calldata|case|catch|constant|copyof|default|defined|error|event|external|false|final|function|immutable|implements|in|indexed|inline|internal|let|mapping|match|memory|mutable|null|of|override|partial|private|promise|public|pure|reference|relocatable|return|returns|sizeof|static|storage|struct|super|supports|switch|this|true|try|typedef|typeof|var|view|virtual)$/;
  }
});

// node_modules/abitype/dist/esm/human-readable/runtime/structs.js
function parseStructs(signatures) {
  let shallowStructs = {}, signaturesLength = signatures.length;
  for (let i = 0; i < signaturesLength; i++) {
    let signature = signatures[i];
    if (!isStructSignature(signature))
      continue;
    let match = execStructSignature(signature);
    if (!match)
      throw new InvalidSignatureError({ signature, type: "struct" });
    let properties = match.properties.split(";"), components = [], propertiesLength = properties.length;
    for (let k = 0; k < propertiesLength; k++) {
      let trimmed = properties[k].trim();
      if (!trimmed)
        continue;
      let abiParameter = parseAbiParameter(trimmed, {
        type: "struct"
      });
      components.push(abiParameter);
    }
    if (!components.length)
      throw new InvalidStructSignatureError({ signature });
    shallowStructs[match.name] = components;
  }
  let resolvedStructs = {}, entries = Object.entries(shallowStructs), entriesLength = entries.length;
  for (let i = 0; i < entriesLength; i++) {
    let [name, parameters] = entries[i];
    resolvedStructs[name] = resolveStructs(parameters, shallowStructs);
  }
  return resolvedStructs;
}
function resolveStructs(abiParameters = [], structs = {}, ancestors = /* @__PURE__ */ new Set()) {
  let components = [], length = abiParameters.length;
  for (let i = 0; i < length; i++) {
    let abiParameter = abiParameters[i];
    if (isTupleRegex.test(abiParameter.type))
      components.push(abiParameter);
    else {
      let match = execTyped(typeWithoutTupleRegex, abiParameter.type);
      if (!match?.type)
        throw new InvalidAbiTypeParameterError({ abiParameter });
      let { array, type } = match;
      if (type in structs) {
        if (ancestors.has(type))
          throw new CircularReferenceError({ type });
        components.push({
          ...abiParameter,
          type: `tuple${array ?? ""}`,
          components: resolveStructs(structs[type], structs, /* @__PURE__ */ new Set([...ancestors, type]))
        });
      } else if (isSolidityType(type))
        components.push(abiParameter);
      else
        throw new UnknownTypeError({ type });
    }
  }
  return components;
}
var typeWithoutTupleRegex, init_structs = __esm({
  "node_modules/abitype/dist/esm/human-readable/runtime/structs.js"() {
    init_regex();
    init_abiItem();
    init_abiParameter();
    init_signature();
    init_struct();
    init_signatures();
    init_utils();
    typeWithoutTupleRegex = /^(?<type>[a-zA-Z$_][a-zA-Z0-9$_]*)(?<array>(?:\[\d*?\])+?)?$/;
  }
});

// node_modules/abitype/dist/esm/human-readable/parseAbi.js
function parseAbi(signatures) {
  let structs = parseStructs(signatures), abi2 = [], length = signatures.length;
  for (let i = 0; i < length; i++) {
    let signature = signatures[i];
    isStructSignature(signature) || abi2.push(parseSignature(signature, structs));
  }
  return abi2;
}
var init_parseAbi = __esm({
  "node_modules/abitype/dist/esm/human-readable/parseAbi.js"() {
    init_signatures();
    init_structs();
    init_utils();
  }
});

// node_modules/abitype/dist/esm/human-readable/parseAbiItem.js
function parseAbiItem(signature) {
  let abiItem;
  if (typeof signature == "string")
    abiItem = parseSignature(signature);
  else {
    let structs = parseStructs(signature), length = signature.length;
    for (let i = 0; i < length; i++) {
      let signature_ = signature[i];
      if (!isStructSignature(signature_)) {
        abiItem = parseSignature(signature_, structs);
        break;
      }
    }
  }
  if (!abiItem)
    throw new InvalidAbiItemError({ signature });
  return abiItem;
}
var init_parseAbiItem = __esm({
  "node_modules/abitype/dist/esm/human-readable/parseAbiItem.js"() {
    init_abiItem();
    init_signatures();
    init_structs();
    init_utils();
  }
});

// node_modules/abitype/dist/esm/human-readable/parseAbiParameters.js
function parseAbiParameters(params) {
  let abiParameters = [];
  if (typeof params == "string") {
    let parameters = splitParameters(params), length = parameters.length;
    for (let i = 0; i < length; i++)
      abiParameters.push(parseAbiParameter(parameters[i], { modifiers }));
  } else {
    let structs = parseStructs(params), length = params.length;
    for (let i = 0; i < length; i++) {
      let signature = params[i];
      if (isStructSignature(signature))
        continue;
      let parameters = splitParameters(signature), length2 = parameters.length;
      for (let k = 0; k < length2; k++)
        abiParameters.push(parseAbiParameter(parameters[k], { modifiers, structs }));
    }
  }
  if (abiParameters.length === 0)
    throw new InvalidAbiParametersError({ params });
  return abiParameters;
}
var init_parseAbiParameters = __esm({
  "node_modules/abitype/dist/esm/human-readable/parseAbiParameters.js"() {
    init_abiParameter();
    init_signatures();
    init_structs();
    init_utils();
    init_utils();
  }
});

// node_modules/abitype/dist/esm/exports/index.js
var init_exports = __esm({
  "node_modules/abitype/dist/esm/exports/index.js"() {
    init_formatAbiItem();
    init_formatAbiParameters();
    init_parseAbi();
    init_parseAbiItem();
    init_parseAbiParameters();
  }
});

// node_modules/viem/_esm/utils/getAction.js
function getAction(client, actionFn, name) {
  let action_implicit = client[actionFn.name];
  if (typeof action_implicit == "function")
    return action_implicit;
  let action_explicit = client[name];
  return typeof action_explicit == "function" ? action_explicit : (params) => actionFn(client, params);
}
var init_getAction = __esm({
  "node_modules/viem/_esm/utils/getAction.js"() {
  }
});

// node_modules/viem/_esm/utils/abi/formatAbiItem.js
function formatAbiItem2(abiItem, { includeName = !1 } = {}) {
  if (abiItem.type !== "function" && abiItem.type !== "event" && abiItem.type !== "error")
    throw new InvalidDefinitionTypeError(abiItem.type);
  return `${abiItem.name}(${formatAbiParams(abiItem.inputs, { includeName })})`;
}
function formatAbiParams(params, { includeName = !1 } = {}) {
  return params ? params.map((param) => formatAbiParam(param, { includeName })).join(includeName ? ", " : ",") : "";
}
function formatAbiParam(param, { includeName }) {
  return param.type.startsWith("tuple") ? `(${formatAbiParams(param.components, { includeName })})${param.type.slice(5)}` : param.type + (includeName && param.name ? ` ${param.name}` : "");
}
var init_formatAbiItem2 = __esm({
  "node_modules/viem/_esm/utils/abi/formatAbiItem.js"() {
    init_abi();
  }
});

// node_modules/viem/_esm/utils/data/size.js
function size(value) {
  return typeof value == "string" && value.startsWith("0x") ? Math.ceil((value.length - 2) / 2) : value.length;
}
var init_size = __esm({
  "node_modules/viem/_esm/utils/data/size.js"() {
  }
});

// node_modules/viem/_esm/errors/version.js
var version2, init_version2 = __esm({
  "node_modules/viem/_esm/errors/version.js"() {
    version2 = "2.58.8";
  }
});

// node_modules/viem/_esm/errors/base.js
function walk(err, fn) {
  return fn?.(err) ? err : err && typeof err == "object" && "cause" in err && err.cause !== void 0 ? walk(err.cause, fn) : fn ? null : err;
}
var errorConfig, BaseError2, init_base = __esm({
  "node_modules/viem/_esm/errors/base.js"() {
    init_version2();
    errorConfig = {
      getDocsUrl: ({ docsBaseUrl, docsPath: docsPath8 = "", docsSlug }) => docsPath8 ? `${docsBaseUrl ?? "https://viem.sh"}${docsPath8}${docsSlug ? `#${docsSlug}` : ""}` : void 0,
      version: `viem@${version2}`
    }, BaseError2 = class _BaseError extends Error {
      details;
      docsPath;
      metaMessages;
      shortMessage;
      version;
      name = "BaseError";
      constructor(shortMessage, args = {}) {
        let details = args.cause instanceof _BaseError ? args.cause.details : args.cause?.message ? args.cause.message : args.details, docsPath8 = args.cause instanceof _BaseError && args.cause.docsPath || args.docsPath, docsUrl = errorConfig.getDocsUrl?.({ ...args, docsPath: docsPath8 }), message = [
          shortMessage || "An error occurred.",
          "",
          ...args.metaMessages ? [...args.metaMessages, ""] : [],
          ...docsUrl ? [`Docs: ${docsUrl}`] : [],
          ...details ? [`Details: ${details}`] : [],
          ...errorConfig.version ? [`Version: ${errorConfig.version}`] : []
        ].join(`
`);
        super(message, args.cause ? { cause: args.cause } : void 0), this.details = details, this.docsPath = docsPath8, this.metaMessages = args.metaMessages, this.name = args.name ?? this.name, this.shortMessage = shortMessage, this.version = version2;
      }
      walk(fn) {
        return walk(this, fn);
      }
    };
  }
});

// node_modules/viem/_esm/errors/abi.js
var AbiConstructorNotFoundError, AbiConstructorParamsNotFoundError, AbiDecodingDataSizeTooSmallError, AbiDecodingZeroDataError, AbiEncodingArrayLengthMismatchError, AbiEncodingBytesSizeMismatchError, AbiEncodingLengthMismatchError, AbiErrorInputsNotFoundError, AbiErrorNotFoundError, AbiErrorSignatureNotFoundError, AbiEventSignatureEmptyTopicsError, AbiEventSignatureNotFoundError, AbiEventNotFoundError, AbiFunctionNotFoundError, AbiFunctionOutputsNotFoundError, AbiFunctionSignatureNotFoundError, AbiItemAmbiguityError, BytesSizeMismatchError, DecodeLogDataMismatch, DecodeLogTopicsMismatch, InvalidAbiEncodingTypeError, InvalidAbiDecodingTypeError, InvalidArrayError, InvalidDefinitionTypeError, init_abi = __esm({
  "node_modules/viem/_esm/errors/abi.js"() {
    init_formatAbiItem2();
    init_size();
    init_base();
    AbiConstructorNotFoundError = class extends BaseError2 {
      constructor({ docsPath: docsPath8 }) {
        super([
          "A constructor was not found on the ABI.",
          "Make sure you are using the correct ABI and that the constructor exists on it."
        ].join(`
`), {
          docsPath: docsPath8,
          name: "AbiConstructorNotFoundError"
        });
      }
    }, AbiConstructorParamsNotFoundError = class extends BaseError2 {
      constructor({ docsPath: docsPath8 }) {
        super([
          "Constructor arguments were provided (`args`), but a constructor parameters (`inputs`) were not found on the ABI.",
          "Make sure you are using the correct ABI, and that the `inputs` attribute on the constructor exists."
        ].join(`
`), {
          docsPath: docsPath8,
          name: "AbiConstructorParamsNotFoundError"
        });
      }
    }, AbiDecodingDataSizeTooSmallError = class extends BaseError2 {
      data;
      params;
      size;
      constructor({ data, params, size: size4 }) {
        super([`Data size of ${size4} bytes is too small for given parameters.`].join(`
`), {
          metaMessages: [
            `Params: (${formatAbiParams(params, { includeName: !0 })})`,
            `Data:   ${data} (${size4} bytes)`
          ],
          name: "AbiDecodingDataSizeTooSmallError"
        }), this.data = data, this.params = params, this.size = size4;
      }
    }, AbiDecodingZeroDataError = class extends BaseError2 {
      constructor({ cause } = {}) {
        super('Cannot decode zero data ("0x") with ABI parameters.', {
          name: "AbiDecodingZeroDataError",
          cause
        });
      }
    }, AbiEncodingArrayLengthMismatchError = class extends BaseError2 {
      constructor({ expectedLength, givenLength, type }) {
        super([
          `ABI encoding array length mismatch for type ${type}.`,
          `Expected length: ${expectedLength}`,
          `Given length: ${givenLength}`
        ].join(`
`), { name: "AbiEncodingArrayLengthMismatchError" });
      }
    }, AbiEncodingBytesSizeMismatchError = class extends BaseError2 {
      constructor({ expectedSize, value }) {
        super(`Size of bytes "${value}" (bytes${size(value)}) does not match expected size (bytes${expectedSize}).`, { name: "AbiEncodingBytesSizeMismatchError" });
      }
    }, AbiEncodingLengthMismatchError = class extends BaseError2 {
      constructor({ expectedLength, givenLength }) {
        super([
          "ABI encoding params/values length mismatch.",
          `Expected length (params): ${expectedLength}`,
          `Given length (values): ${givenLength}`
        ].join(`
`), { name: "AbiEncodingLengthMismatchError" });
      }
    }, AbiErrorInputsNotFoundError = class extends BaseError2 {
      constructor(errorName, { docsPath: docsPath8 }) {
        super([
          `Arguments (\`args\`) were provided to "${errorName}", but "${errorName}" on the ABI does not contain any parameters (\`inputs\`).`,
          "Cannot encode error result without knowing what the parameter types are.",
          "Make sure you are using the correct ABI and that the inputs exist on it."
        ].join(`
`), {
          docsPath: docsPath8,
          name: "AbiErrorInputsNotFoundError"
        });
      }
    }, AbiErrorNotFoundError = class extends BaseError2 {
      constructor(errorName, { docsPath: docsPath8 } = {}) {
        super([
          `Error ${errorName ? `"${errorName}" ` : ""}not found on ABI.`,
          "Make sure you are using the correct ABI and that the error exists on it."
        ].join(`
`), {
          docsPath: docsPath8,
          name: "AbiErrorNotFoundError"
        });
      }
    }, AbiErrorSignatureNotFoundError = class extends BaseError2 {
      signature;
      constructor(signature, { docsPath: docsPath8, cause }) {
        super([
          `Encoded error signature "${signature}" not found on ABI.`,
          "Make sure you are using the correct ABI and that the error exists on it.",
          `You can look up the decoded signature here: https://4byte.sourcify.dev/?q=${signature}.`
        ].join(`
`), {
          docsPath: docsPath8,
          name: "AbiErrorSignatureNotFoundError",
          cause
        }), this.signature = signature;
      }
    }, AbiEventSignatureEmptyTopicsError = class extends BaseError2 {
      constructor({ docsPath: docsPath8 }) {
        super("Cannot extract event signature from empty topics.", {
          docsPath: docsPath8,
          name: "AbiEventSignatureEmptyTopicsError"
        });
      }
    }, AbiEventSignatureNotFoundError = class extends BaseError2 {
      constructor(signature, { docsPath: docsPath8 }) {
        super([
          `Encoded event signature "${signature}" not found on ABI.`,
          "Make sure you are using the correct ABI and that the event exists on it.",
          `You can look up the signature here: https://4byte.sourcify.dev/?q=${signature}.`
        ].join(`
`), {
          docsPath: docsPath8,
          name: "AbiEventSignatureNotFoundError"
        });
      }
    }, AbiEventNotFoundError = class extends BaseError2 {
      constructor(eventName, { docsPath: docsPath8 } = {}) {
        super([
          `Event ${eventName ? `"${eventName}" ` : ""}not found on ABI.`,
          "Make sure you are using the correct ABI and that the event exists on it."
        ].join(`
`), {
          docsPath: docsPath8,
          name: "AbiEventNotFoundError"
        });
      }
    }, AbiFunctionNotFoundError = class extends BaseError2 {
      constructor(functionName, { docsPath: docsPath8 } = {}) {
        super([
          `Function ${functionName ? `"${functionName}" ` : ""}not found on ABI.`,
          "Make sure you are using the correct ABI and that the function exists on it."
        ].join(`
`), {
          docsPath: docsPath8,
          name: "AbiFunctionNotFoundError"
        });
      }
    }, AbiFunctionOutputsNotFoundError = class extends BaseError2 {
      constructor(functionName, { docsPath: docsPath8 }) {
        super([
          `Function "${functionName}" does not contain any \`outputs\` on ABI.`,
          "Cannot decode function result without knowing what the parameter types are.",
          "Make sure you are using the correct ABI and that the function exists on it."
        ].join(`
`), {
          docsPath: docsPath8,
          name: "AbiFunctionOutputsNotFoundError"
        });
      }
    }, AbiFunctionSignatureNotFoundError = class extends BaseError2 {
      constructor(signature, { docsPath: docsPath8 }) {
        super([
          `Encoded function signature "${signature}" not found on ABI.`,
          "Make sure you are using the correct ABI and that the function exists on it.",
          `You can look up the signature here: https://4byte.sourcify.dev/?q=${signature}.`
        ].join(`
`), {
          docsPath: docsPath8,
          name: "AbiFunctionSignatureNotFoundError"
        });
      }
    }, AbiItemAmbiguityError = class extends BaseError2 {
      constructor(x, y) {
        super("Found ambiguous types in overloaded ABI items.", {
          metaMessages: [
            `\`${x.type}\` in \`${formatAbiItem2(x.abiItem)}\`, and`,
            `\`${y.type}\` in \`${formatAbiItem2(y.abiItem)}\``,
            "",
            "These types encode differently and cannot be distinguished at runtime.",
            "Remove one of the ambiguous items in the ABI."
          ],
          name: "AbiItemAmbiguityError"
        });
      }
    }, BytesSizeMismatchError = class extends BaseError2 {
      constructor({ expectedSize, givenSize }) {
        super(`Expected bytes${expectedSize}, got bytes${givenSize}.`, {
          name: "BytesSizeMismatchError"
        });
      }
    }, DecodeLogDataMismatch = class extends BaseError2 {
      abiItem;
      data;
      params;
      size;
      constructor({ abiItem, data, params, size: size4 }) {
        super([
          `Data size of ${size4} bytes is too small for non-indexed event parameters.`
        ].join(`
`), {
          metaMessages: [
            `Params: (${formatAbiParams(params, { includeName: !0 })})`,
            `Data:   ${data} (${size4} bytes)`
          ],
          name: "DecodeLogDataMismatch"
        }), this.abiItem = abiItem, this.data = data, this.params = params, this.size = size4;
      }
    }, DecodeLogTopicsMismatch = class extends BaseError2 {
      abiItem;
      constructor({ abiItem, param }) {
        super([
          `Expected a topic for indexed event parameter${param.name ? ` "${param.name}"` : ""} on event "${formatAbiItem2(abiItem, { includeName: !0 })}".`
        ].join(`
`), { name: "DecodeLogTopicsMismatch" }), this.abiItem = abiItem;
      }
    }, InvalidAbiEncodingTypeError = class extends BaseError2 {
      constructor(type, { docsPath: docsPath8 }) {
        super([
          `Type "${type}" is not a valid encoding type.`,
          "Please provide a valid ABI type."
        ].join(`
`), { docsPath: docsPath8, name: "InvalidAbiEncodingTypeError" });
      }
    }, InvalidAbiDecodingTypeError = class extends BaseError2 {
      constructor(type, { docsPath: docsPath8 }) {
        super([
          `Type "${type}" is not a valid decoding type.`,
          "Please provide a valid ABI type."
        ].join(`
`), { docsPath: docsPath8, name: "InvalidAbiDecodingTypeError" });
      }
    }, InvalidArrayError = class extends BaseError2 {
      constructor(value) {
        super([`Value "${value}" is not a valid array.`].join(`
`), {
          name: "InvalidArrayError"
        });
      }
    }, InvalidDefinitionTypeError = class extends BaseError2 {
      constructor(type) {
        super([
          `"${type}" is not a valid definition type.`,
          'Valid types: "function", "event", "error"'
        ].join(`
`), { name: "InvalidDefinitionTypeError" });
      }
    };
  }
});

// node_modules/viem/_esm/errors/log.js
var FilterTypeNotSupportedError, init_log = __esm({
  "node_modules/viem/_esm/errors/log.js"() {
    init_base();
    FilterTypeNotSupportedError = class extends BaseError2 {
      constructor(type) {
        super(`Filter type "${type}" is not supported.`, {
          name: "FilterTypeNotSupportedError"
        });
      }
    };
  }
});

// node_modules/viem/_esm/utils/data/isHex.js
function isHex(value, { even = !1, strict = !0 } = {}) {
  return !value || typeof value != "string" || even && value.length % 2 !== 0 ? !1 : strict ? /^0x[0-9a-fA-F]*$/.test(value) : value.startsWith("0x");
}
var init_isHex = __esm({
  "node_modules/viem/_esm/utils/data/isHex.js"() {
  }
});

// node_modules/viem/_esm/errors/data.js
var SliceOffsetOutOfBoundsError, SizeExceedsPaddingSizeError, InvalidBytesLengthError, init_data = __esm({
  "node_modules/viem/_esm/errors/data.js"() {
    init_base();
    SliceOffsetOutOfBoundsError = class extends BaseError2 {
      constructor({ offset, position, size: size4 }) {
        super(`Slice ${position === "start" ? "starting" : "ending"} at offset "${offset}" is out-of-bounds (size: ${size4}).`, { name: "SliceOffsetOutOfBoundsError" });
      }
    }, SizeExceedsPaddingSizeError = class extends BaseError2 {
      constructor({ size: size4, targetSize, type }) {
        super(`${type.charAt(0).toUpperCase()}${type.slice(1).toLowerCase()} size (${size4}) exceeds padding size (${targetSize}).`, { name: "SizeExceedsPaddingSizeError" });
      }
    }, InvalidBytesLengthError = class extends BaseError2 {
      constructor({ size: size4, targetSize, type }) {
        super(`${type.charAt(0).toUpperCase()}${type.slice(1).toLowerCase()} is expected to be ${targetSize} ${type} long, but is ${size4} ${type} long.`, { name: "InvalidBytesLengthError" });
      }
    };
  }
});

// node_modules/viem/_esm/utils/data/pad.js
function pad(hexOrBytes, { dir, size: size4 = 32 } = {}) {
  return typeof hexOrBytes == "string" ? padHex(hexOrBytes, { dir, size: size4 }) : padBytes(hexOrBytes, { dir, size: size4 });
}
function padHex(hex_, { dir, size: size4 = 32 } = {}) {
  if (size4 === null)
    return hex_;
  let hex = hex_.startsWith("0x") ? hex_.slice(2) : hex_.replace("0x", "");
  if (hex.length > size4 * 2)
    throw new SizeExceedsPaddingSizeError({
      size: Math.ceil(hex.length / 2),
      targetSize: size4,
      type: "hex"
    });
  return `0x${hex[dir === "right" ? "padEnd" : "padStart"](size4 * 2, "0")}`;
}
function padBytes(bytes, { dir, size: size4 = 32 } = {}) {
  if (size4 === null)
    return bytes;
  if (bytes.length > size4)
    throw new SizeExceedsPaddingSizeError({
      size: bytes.length,
      targetSize: size4,
      type: "bytes"
    });
  let paddedBytes = new Uint8Array(size4);
  if (Number.isSafeInteger(size4))
    return bytes.length > 0 && paddedBytes.set(bytes, dir === "right" ? 0 : size4 - bytes.length), paddedBytes;
  for (let i = 0; i < size4; i++) {
    let padEnd = dir === "right";
    paddedBytes[padEnd ? i : size4 - i - 1] = bytes[padEnd ? i : bytes.length - i - 1];
  }
  return paddedBytes;
}
var init_pad = __esm({
  "node_modules/viem/_esm/utils/data/pad.js"() {
    init_data();
  }
});

// node_modules/viem/_esm/errors/encoding.js
var IntegerOutOfRangeError, InvalidBytesBooleanError, InvalidHexBooleanError, SizeOverflowError, init_encoding = __esm({
  "node_modules/viem/_esm/errors/encoding.js"() {
    init_base();
    IntegerOutOfRangeError = class extends BaseError2 {
      constructor({ max, min, signed: signed2, size: size4, value }) {
        super(`Number "${value}" is not in safe ${size4 ? `${size4 * 8}-bit ${signed2 ? "signed" : "unsigned"} ` : ""}integer range ${max ? `(${min} to ${max})` : `(above ${min})`}`, { name: "IntegerOutOfRangeError" });
      }
    }, InvalidBytesBooleanError = class extends BaseError2 {
      constructor(bytes) {
        super(`Bytes value "${bytes}" is not a valid boolean. The bytes array must contain a single byte of either a 0 or 1 value.`, {
          name: "InvalidBytesBooleanError"
        });
      }
    }, InvalidHexBooleanError = class extends BaseError2 {
      constructor(hex) {
        super(`Hex value "${hex}" is not a valid boolean. The hex value must be "0x0" (false) or "0x1" (true).`, { name: "InvalidHexBooleanError" });
      }
    }, SizeOverflowError = class extends BaseError2 {
      constructor({ givenSize, maxSize }) {
        super(`Size cannot exceed ${maxSize} bytes. Given size: ${givenSize} bytes.`, { name: "SizeOverflowError" });
      }
    };
  }
});

// node_modules/viem/_esm/utils/data/trim.js
function trim(hexOrBytes, { dir = "left" } = {}) {
  if (typeof hexOrBytes == "string") {
    let data2 = hexOrBytes.startsWith("0x") ? hexOrBytes.slice(2) : hexOrBytes.replace("0x", ""), count2 = 0;
    if (dir === "left") {
      for (; count2 < data2.length - 1 && data2.charCodeAt(count2) === 48; )
        count2++;
      data2 = data2.slice(count2);
    } else {
      for (; count2 < data2.length - 2 && data2.charCodeAt(data2.length - count2 - 1) === 48 && data2.charCodeAt(data2.length - count2 - 2) === 48; )
        count2 += 2;
      data2 = data2.slice(0, data2.length - count2);
    }
    return data2.length === 1 && dir === "right" && (data2 = `${data2}0`), `0x${data2.length % 2 === 1 ? `0${data2}` : data2}`;
  }
  let data = hexOrBytes, count = 0;
  if (dir === "left") {
    for (; count < data.length - 1 && data[count] === 0; )
      count++;
    return data.slice(count);
  }
  for (; count < data.length - 1 && data[data.length - count - 1] === 0; )
    count++;
  return data.slice(0, data.length - count);
}
var init_trim = __esm({
  "node_modules/viem/_esm/utils/data/trim.js"() {
  }
});

// node_modules/viem/_esm/utils/encoding/fromHex.js
function assertSize(hexOrBytes, { size: size4 }) {
  if (size(hexOrBytes) > size4)
    throw new SizeOverflowError({
      givenSize: size(hexOrBytes),
      maxSize: size4
    });
}
function hexToBigInt(hex, opts = {}) {
  let { signed: signed2 } = opts;
  opts.size && assertSize(hex, { size: opts.size });
  let value = BigInt(hex);
  if (!signed2)
    return value;
  let size4 = Math.ceil((hex.length - 2) / 2), max = (1n << BigInt(size4) * 8n - 1n) - 1n;
  return value <= max ? value : typeof hex == "string" && hex.startsWith("0x") ? BigInt.asIntN(size4 * 8, value) : value - BigInt(`0x${"f".padStart(size4 * 2, "f")}`) - 1n;
}
function hexToBool(hex_, opts = {}) {
  let hex = hex_;
  if (opts.size && (assertSize(hex, { size: opts.size }), hex = trim(hex)), trim(hex) === "0x00")
    return !1;
  if (trim(hex) === "0x01")
    return !0;
  throw new InvalidHexBooleanError(hex);
}
function hexToNumber(hex, opts = {}) {
  let { signed: signed2, size: size4 } = opts;
  if (!signed2 && !size4 && typeof hex == "string" && hex.startsWith("0x")) {
    let number2 = Number(hex);
    if (Number.isSafeInteger(number2))
      return number2;
  }
  let value = hexToBigInt(hex, opts), number = Number(value);
  if (!Number.isSafeInteger(number))
    throw new IntegerOutOfRangeError({
      max: `${Number.MAX_SAFE_INTEGER}`,
      min: `${Number.MIN_SAFE_INTEGER}`,
      signed: signed2,
      size: size4,
      value: `${value}n`
    });
  return number;
}
var init_fromHex = __esm({
  "node_modules/viem/_esm/utils/encoding/fromHex.js"() {
    init_encoding();
    init_size();
    init_trim();
  }
});

// node_modules/viem/_esm/utils/encoding/toHex.js
function toHex(value, opts = {}) {
  return typeof value == "number" || typeof value == "bigint" ? numberToHex(value, opts) : typeof value == "string" ? stringToHex(value, opts) : typeof value == "boolean" ? boolToHex(value, opts) : bytesToHex(value, opts);
}
function boolToHex(value, opts = {}) {
  let hex = `0x${Number(value)}`;
  return typeof opts.size == "number" ? (assertSize(hex, { size: opts.size }), pad(hex, { size: opts.size })) : hex;
}
function bytesToHex(value, opts = {}) {
  let string = "";
  if (nativeToHex && value instanceof Uint8Array && value.length > 0)
    string = nativeToHex.call(value);
  else
    for (let i = 0; i < value.length; i++)
      string += hexes[value[i]];
  let hex = `0x${string}`;
  return typeof opts.size == "number" ? (assertSize(hex, { size: opts.size }), pad(hex, { dir: "right", size: opts.size })) : hex;
}
function numberToHex(value_, opts = {}) {
  let { signed: signed2, size: size4 } = opts;
  if (!signed2 && (typeof value_ == "bigint" ? value_ >= 0n : Number.isSafeInteger(value_) && value_ >= 0)) {
    let hex2 = value_.toString(16);
    if (!size4)
      return `0x${hex2}`;
    if (Number.isSafeInteger(size4) && size4 > 0 && hex2.length <= size4 * 2)
      return `0x${hex2.padStart(size4 * 2, "0")}`;
  }
  let value = BigInt(value_), maxValue;
  size4 ? signed2 ? maxValue = (1n << BigInt(size4) * 8n - 1n) - 1n : maxValue = 2n ** (BigInt(size4) * 8n) - 1n : typeof value_ == "number" && (maxValue = BigInt(Number.MAX_SAFE_INTEGER));
  let minValue = typeof maxValue == "bigint" && signed2 ? -maxValue - 1n : 0;
  if (maxValue && value > maxValue || value < minValue) {
    let suffix = typeof value_ == "bigint" ? "n" : "";
    throw new IntegerOutOfRangeError({
      max: maxValue ? `${maxValue}${suffix}` : void 0,
      min: `${minValue}${suffix}`,
      signed: signed2,
      size: size4,
      value: `${value_}${suffix}`
    });
  }
  let hex = `0x${(signed2 && value < 0 ? (1n << BigInt(size4 * 8)) + BigInt(value) : value).toString(16)}`;
  return size4 ? pad(hex, { size: size4 }) : hex;
}
function stringToHex(value_, opts = {}) {
  return bytesToHex(stringToBytes(value_), opts);
}
var hexes, nativeToHex, init_toHex = __esm({
  "node_modules/viem/_esm/utils/encoding/toHex.js"() {
    init_encoding();
    init_pad();
    init_fromHex();
    init_toBytes();
    hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_v, i) => i.toString(16).padStart(2, "0")), nativeToHex = Uint8Array.prototype.toHex;
  }
});

// node_modules/viem/_esm/utils/encoding/toBytes.js
function toBytes(value, opts = {}) {
  if (typeof value == "number" || typeof value == "bigint")
    return numberToBytes(value, opts);
  if (typeof value == "boolean")
    return boolToBytes(value, opts);
  if (!opts.size && typeof value == "string" && value.startsWith("0x")) {
    let bytes = decodeHex(value);
    if (bytes)
      return bytes;
  }
  return isHex(value) ? hexToBytes(value, opts) : stringToBytes(value, opts);
}
function boolToBytes(value, opts = {}) {
  let bytes = new Uint8Array(1);
  return bytes[0] = Number(value), typeof opts.size == "number" ? (assertSize(bytes, { size: opts.size }), pad(bytes, { size: opts.size })) : bytes;
}
function decodeHex(hex, size4) {
  let odd = hex.length & 1, length = hex.length - 1 >> 1, bytes = new Uint8Array(size4 || length), i = 0, j = 2;
  if (odd) {
    let code = hex.charCodeAt(j++), nibble = code < 128 ? nibbles[code] : -1;
    if (nibble < 0)
      return;
    bytes[i++] = nibble;
  }
  for (; i < length; i++) {
    let a = hex.charCodeAt(j++), b = hex.charCodeAt(j++), high = a < 128 ? nibbles[a] : -1, low = b < 128 ? nibbles[b] : -1;
    if ((high | low) < 0)
      return;
    bytes[i] = high << 4 | low;
  }
  return bytes;
}
function charCodeToBase16(char) {
  if (char >= charCodeMap.zero && char <= charCodeMap.nine)
    return char - charCodeMap.zero;
  if (char >= charCodeMap.A && char <= charCodeMap.F)
    return char - (charCodeMap.A - 10);
  if (char >= charCodeMap.a && char <= charCodeMap.f)
    return char - (charCodeMap.a - 10);
}
function hexToBytes(hex, opts = {}) {
  let size4 = opts.size;
  if (typeof hex == "string" && hex.length >= 2 && (!size4 || Number.isSafeInteger(size4) && size4 > 0)) {
    size4 && assertSize(hex, { size: size4 });
    let bytes2 = decodeHex(hex, size4);
    if (bytes2)
      return bytes2;
  }
  let hexString = hex.slice(2);
  hexString.length % 2 && (hexString = `0${hexString}`), opts.size && (assertSize(hex, { size: opts.size }), hexString = hexString.padEnd(opts.size * 2, "0"));
  let length = hexString.length / 2, bytes = new Uint8Array(length);
  for (let index2 = 0, j = 0; index2 < length; index2++) {
    let nibbleLeft = charCodeToBase16(hexString.charCodeAt(j++)), nibbleRight = charCodeToBase16(hexString.charCodeAt(j++));
    if (nibbleLeft === void 0 || nibbleRight === void 0)
      throw new BaseError2(`Invalid byte sequence ("${hexString[j - 2]}${hexString[j - 1]}" in "${hexString}").`);
    bytes[index2] = nibbleLeft * 16 + nibbleRight;
  }
  return bytes;
}
function numberToBytes(value, opts) {
  let hex = numberToHex(value, opts);
  return hexToBytes(hex);
}
function stringToBytes(value, opts = {}) {
  let bytes = (() => {
    if (typeof value == "string" && value.length <= 64) {
      let bytes2 = new Uint8Array(value.length), i = 0;
      for (; i < value.length; i++) {
        let code = value.charCodeAt(i);
        if (code > 127)
          break;
        bytes2[i] = code;
      }
      if (i === value.length)
        return bytes2;
    }
    return encoder.encode(value);
  })();
  return typeof opts.size == "number" ? (assertSize(bytes, { size: opts.size }), pad(bytes, { dir: "right", size: opts.size })) : bytes;
}
var encoder, nibbles, charCodeMap, init_toBytes = __esm({
  "node_modules/viem/_esm/utils/encoding/toBytes.js"() {
    init_base();
    init_isHex();
    init_pad();
    init_fromHex();
    init_toHex();
    encoder = /* @__PURE__ */ new TextEncoder();
    nibbles = /* @__PURE__ */ (() => {
      let table = new Int8Array(128).fill(-1);
      for (let i = 0; i < 10; i++)
        table[48 + i] = i;
      for (let i = 0; i < 6; i++)
        table[65 + i] = table[97 + i] = 10 + i;
      return table;
    })();
    charCodeMap = {
      zero: 48,
      nine: 57,
      A: 65,
      F: 70,
      a: 97,
      f: 102
    };
  }
});

// node_modules/@noble/hashes/esm/_u64.js
function fromBig(n, le = !1) {
  return le ? { h: Number(n & U32_MASK64), l: Number(n >> _32n & U32_MASK64) } : { h: Number(n >> _32n & U32_MASK64) | 0, l: Number(n & U32_MASK64) | 0 };
}
function split(lst, le = !1) {
  let len = lst.length, Ah = new Uint32Array(len), Al = new Uint32Array(len);
  for (let i = 0; i < len; i++) {
    let { h, l } = fromBig(lst[i], le);
    [Ah[i], Al[i]] = [h, l];
  }
  return [Ah, Al];
}
var U32_MASK64, _32n, rotlSH, rotlSL, rotlBH, rotlBL, init_u64 = __esm({
  "node_modules/@noble/hashes/esm/_u64.js"() {
    U32_MASK64 = /* @__PURE__ */ BigInt(4294967295), _32n = /* @__PURE__ */ BigInt(32);
    rotlSH = (h, l, s) => h << s | l >>> 32 - s, rotlSL = (h, l, s) => l << s | h >>> 32 - s, rotlBH = (h, l, s) => l << s - 32 | h >>> 64 - s, rotlBL = (h, l, s) => h << s - 32 | l >>> 64 - s;
  }
});

// node_modules/@noble/hashes/esm/cryptoNode.js
import * as nc from "node:crypto";
var crypto2, init_cryptoNode = __esm({
  "node_modules/@noble/hashes/esm/cryptoNode.js"() {
    crypto2 = nc && typeof nc == "object" && "webcrypto" in nc ? nc.webcrypto : nc && typeof nc == "object" && "randomBytes" in nc ? nc : void 0;
  }
});

// node_modules/@noble/hashes/esm/utils.js
function isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
}
function anumber(n) {
  if (!Number.isSafeInteger(n) || n < 0)
    throw new Error("positive integer expected, got " + n);
}
function abytes(b, ...lengths) {
  if (!isBytes(b))
    throw new Error("Uint8Array expected");
  if (lengths.length > 0 && !lengths.includes(b.length))
    throw new Error("Uint8Array expected of length " + lengths + ", got length=" + b.length);
}
function ahash(h) {
  if (typeof h != "function" || typeof h.create != "function")
    throw new Error("Hash should be wrapped by utils.createHasher");
  anumber(h.outputLen), anumber(h.blockLen);
}
function aexists(instance, checkFinished = !0) {
  if (instance.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (checkFinished && instance.finished)
    throw new Error("Hash#digest() has already been called");
}
function aoutput(out, instance) {
  abytes(out);
  let min = instance.outputLen;
  if (out.length < min)
    throw new Error("digestInto() expects output buffer of length at least " + min);
}
function u32(arr) {
  return new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
}
function clean(...arrays) {
  for (let i = 0; i < arrays.length; i++)
    arrays[i].fill(0);
}
function createView(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
function rotr(word2, shift) {
  return word2 << 32 - shift | word2 >>> shift;
}
function byteSwap(word2) {
  return word2 << 24 & 4278190080 | word2 << 8 & 16711680 | word2 >>> 8 & 65280 | word2 >>> 24 & 255;
}
function byteSwap32(arr) {
  for (let i = 0; i < arr.length; i++)
    arr[i] = byteSwap(arr[i]);
  return arr;
}
function utf8ToBytes(str) {
  if (typeof str != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(str));
}
function toBytes2(data) {
  return typeof data == "string" && (data = utf8ToBytes(data)), abytes(data), data;
}
function concatBytes(...arrays) {
  let sum = 0;
  for (let i = 0; i < arrays.length; i++) {
    let a = arrays[i];
    abytes(a), sum += a.length;
  }
  let res = new Uint8Array(sum);
  for (let i = 0, pad4 = 0; i < arrays.length; i++) {
    let a = arrays[i];
    res.set(a, pad4), pad4 += a.length;
  }
  return res;
}
function createHasher(hashCons) {
  let hashC = (msg) => hashCons().update(toBytes2(msg)).digest(), tmp = hashCons();
  return hashC.outputLen = tmp.outputLen, hashC.blockLen = tmp.blockLen, hashC.create = () => hashCons(), hashC;
}
function randomBytes(bytesLength = 32) {
  if (crypto2 && typeof crypto2.getRandomValues == "function")
    return crypto2.getRandomValues(new Uint8Array(bytesLength));
  if (crypto2 && typeof crypto2.randomBytes == "function")
    return Uint8Array.from(crypto2.randomBytes(bytesLength));
  throw new Error("crypto.getRandomValues must be defined");
}
var isLE, swap32IfBE, Hash, init_utils2 = __esm({
  "node_modules/@noble/hashes/esm/utils.js"() {
    init_cryptoNode();
    isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
    swap32IfBE = isLE ? (u) => u : byteSwap32;
    Hash = class {
    };
  }
});

// node_modules/@noble/hashes/esm/sha3.js
function keccakP(s, rounds = 24) {
  let B = new Uint32Array(10);
  for (let round = 24 - rounds; round < 24; round++) {
    for (let x = 0; x < 10; x++)
      B[x] = s[x] ^ s[x + 10] ^ s[x + 20] ^ s[x + 30] ^ s[x + 40];
    for (let x = 0; x < 10; x += 2) {
      let idx1 = (x + 8) % 10, idx0 = (x + 2) % 10, B0 = B[idx0], B1 = B[idx0 + 1], Th = rotlH(B0, B1, 1) ^ B[idx1], Tl = rotlL(B0, B1, 1) ^ B[idx1 + 1];
      for (let y = 0; y < 50; y += 10)
        s[x + y] ^= Th, s[x + y + 1] ^= Tl;
    }
    let curH = s[2], curL = s[3];
    for (let t = 0; t < 24; t++) {
      let shift = SHA3_ROTL[t], Th = rotlH(curH, curL, shift), Tl = rotlL(curH, curL, shift), PI = SHA3_PI[t];
      curH = s[PI], curL = s[PI + 1], s[PI] = Th, s[PI + 1] = Tl;
    }
    for (let y = 0; y < 50; y += 10) {
      for (let x = 0; x < 10; x++)
        B[x] = s[y + x];
      for (let x = 0; x < 10; x++)
        s[y + x] ^= ~B[(x + 2) % 10] & B[(x + 4) % 10];
    }
    s[0] ^= SHA3_IOTA_H[round], s[1] ^= SHA3_IOTA_L[round];
  }
  clean(B);
}
var _0n, _1n, _2n, _7n, _256n, _0x71n, SHA3_PI, SHA3_ROTL, _SHA3_IOTA, IOTAS, SHA3_IOTA_H, SHA3_IOTA_L, rotlH, rotlL, Keccak, gen, keccak_256, init_sha3 = __esm({
  "node_modules/@noble/hashes/esm/sha3.js"() {
    init_u64();
    init_utils2();
    _0n = BigInt(0), _1n = BigInt(1), _2n = BigInt(2), _7n = BigInt(7), _256n = BigInt(256), _0x71n = BigInt(113), SHA3_PI = [], SHA3_ROTL = [], _SHA3_IOTA = [];
    for (let round = 0, R = _1n, x = 1, y = 0; round < 24; round++) {
      [x, y] = [y, (2 * x + 3 * y) % 5], SHA3_PI.push(2 * (5 * y + x)), SHA3_ROTL.push((round + 1) * (round + 2) / 2 % 64);
      let t = _0n;
      for (let j = 0; j < 7; j++)
        R = (R << _1n ^ (R >> _7n) * _0x71n) % _256n, R & _2n && (t ^= _1n << (_1n << /* @__PURE__ */ BigInt(j)) - _1n);
      _SHA3_IOTA.push(t);
    }
    IOTAS = split(_SHA3_IOTA, !0), SHA3_IOTA_H = IOTAS[0], SHA3_IOTA_L = IOTAS[1], rotlH = (h, l, s) => s > 32 ? rotlBH(h, l, s) : rotlSH(h, l, s), rotlL = (h, l, s) => s > 32 ? rotlBL(h, l, s) : rotlSL(h, l, s);
    Keccak = class _Keccak extends Hash {
      // NOTE: we accept arguments in bytes instead of bits here.
      constructor(blockLen, suffix, outputLen, enableXOF = !1, rounds = 24) {
        if (super(), this.pos = 0, this.posOut = 0, this.finished = !1, this.destroyed = !1, this.enableXOF = !1, this.blockLen = blockLen, this.suffix = suffix, this.outputLen = outputLen, this.enableXOF = enableXOF, this.rounds = rounds, anumber(outputLen), !(0 < blockLen && blockLen < 200))
          throw new Error("only keccak-f1600 function is supported");
        this.state = new Uint8Array(200), this.state32 = u32(this.state);
      }
      clone() {
        return this._cloneInto();
      }
      keccak() {
        swap32IfBE(this.state32), keccakP(this.state32, this.rounds), swap32IfBE(this.state32), this.posOut = 0, this.pos = 0;
      }
      update(data) {
        aexists(this), data = toBytes2(data), abytes(data);
        let { blockLen, state } = this, len = data.length;
        for (let pos = 0; pos < len; ) {
          let take = Math.min(blockLen - this.pos, len - pos);
          for (let i = 0; i < take; i++)
            state[this.pos++] ^= data[pos++];
          this.pos === blockLen && this.keccak();
        }
        return this;
      }
      finish() {
        if (this.finished)
          return;
        this.finished = !0;
        let { state, suffix, pos, blockLen } = this;
        state[pos] ^= suffix, (suffix & 128) !== 0 && pos === blockLen - 1 && this.keccak(), state[blockLen - 1] ^= 128, this.keccak();
      }
      writeInto(out) {
        aexists(this, !1), abytes(out), this.finish();
        let bufferOut = this.state, { blockLen } = this;
        for (let pos = 0, len = out.length; pos < len; ) {
          this.posOut >= blockLen && this.keccak();
          let take = Math.min(blockLen - this.posOut, len - pos);
          out.set(bufferOut.subarray(this.posOut, this.posOut + take), pos), this.posOut += take, pos += take;
        }
        return out;
      }
      xofInto(out) {
        if (!this.enableXOF)
          throw new Error("XOF is not possible for this instance");
        return this.writeInto(out);
      }
      xof(bytes) {
        return anumber(bytes), this.xofInto(new Uint8Array(bytes));
      }
      digestInto(out) {
        if (aoutput(out, this), this.finished)
          throw new Error("digest() was already called");
        return this.writeInto(out), this.destroy(), out;
      }
      digest() {
        return this.digestInto(new Uint8Array(this.outputLen));
      }
      destroy() {
        this.destroyed = !0, clean(this.state);
      }
      _cloneInto(to) {
        let { blockLen, suffix, outputLen, rounds, enableXOF } = this;
        return to || (to = new _Keccak(blockLen, suffix, outputLen, enableXOF, rounds)), to.state32.set(this.state32), to.pos = this.pos, to.posOut = this.posOut, to.finished = this.finished, to.rounds = rounds, to.suffix = suffix, to.outputLen = outputLen, to.enableXOF = enableXOF, to.destroyed = this.destroyed, to;
      }
    }, gen = (suffix, blockLen, outputLen) => createHasher(() => new Keccak(blockLen, suffix, outputLen)), keccak_256 = gen(1, 136, 256 / 8);
  }
});

// node_modules/viem/_esm/utils/hash/keccak256.js
function keccak256(value, to_) {
  let to = to_ || "hex", bytes = keccak_256(isHex(value, { strict: !1 }) ? toBytes(value) : value);
  return to === "bytes" ? bytes : toHex(bytes);
}
var init_keccak256 = __esm({
  "node_modules/viem/_esm/utils/hash/keccak256.js"() {
    init_sha3();
    init_isHex();
    init_toBytes();
    init_toHex();
  }
});

// node_modules/viem/_esm/utils/lru.js
var LruMap, init_lru = __esm({
  "node_modules/viem/_esm/utils/lru.js"() {
    LruMap = class extends Map {
      maxSize;
      constructor(size4) {
        super(), this.maxSize = size4;
      }
      get(key) {
        let value = super.get(key);
        return super.has(key) && (super.delete(key), super.set(key, value)), value;
      }
      set(key, value) {
        if (super.has(key) && super.delete(key), super.set(key, value), this.maxSize && this.size > this.maxSize) {
          let firstKey = super.keys().next().value;
          firstKey !== void 0 && super.delete(firstKey);
        }
        return this;
      }
    };
  }
});

// node_modules/viem/_esm/utils/hash/hashSignature.js
function hashSignature(sig) {
  return hash(sig);
}
var hash, init_hashSignature = __esm({
  "node_modules/viem/_esm/utils/hash/hashSignature.js"() {
    init_toBytes();
    init_keccak256();
    hash = (value) => keccak256(toBytes(value));
  }
});

// node_modules/viem/_esm/utils/hash/normalizeSignature.js
function normalizeSignature(signature) {
  let active = !0, current = "", level = 0, result = "", valid = !1;
  for (let i = 0; i < signature.length; i++) {
    let char = signature[i];
    if ((char === "(" || char === ")" || char === ",") && (active = !0), char === "(" && level++, char === ")" && level--, !!active) {
      if (level === 0) {
        if (char === " " && (result === "event" || result === "function" || result === "error" || result === ""))
          result = "";
        else if (result += char, char === ")") {
          valid = !0;
          break;
        }
        continue;
      }
      if (char === " ") {
        !current.endsWith(",") && !current.endsWith("(") && (current = "", active = !1);
        continue;
      }
      result += char, current += char;
    }
  }
  if (!valid)
    throw new BaseError2("Unable to normalize signature.");
  return result;
}
var init_normalizeSignature = __esm({
  "node_modules/viem/_esm/utils/hash/normalizeSignature.js"() {
    init_base();
  }
});

// node_modules/viem/_esm/utils/hash/toSignature.js
var toSignature, init_toSignature = __esm({
  "node_modules/viem/_esm/utils/hash/toSignature.js"() {
    init_exports();
    init_normalizeSignature();
    toSignature = (def) => {
      let def_ = typeof def == "string" ? def : formatAbiItem(def);
      return normalizeSignature(def_);
    };
  }
});

// node_modules/viem/_esm/utils/hash/toSignatureHash.js
function toSignatureHash(fn) {
  let definition = typeof fn == "string" ? fn : formatAbiItem(fn), cached = signatureHashCache.get(definition);
  if (cached)
    return cached;
  let hash3 = hashSignature(toSignature(definition));
  return signatureHashCache.set(definition, hash3), hash3;
}
var signatureHashCache, init_toSignatureHash = __esm({
  "node_modules/viem/_esm/utils/hash/toSignatureHash.js"() {
    init_exports();
    init_lru();
    init_hashSignature();
    init_toSignature();
    signatureHashCache = /* @__PURE__ */ new LruMap(8192);
  }
});

// node_modules/viem/_esm/utils/hash/toEventSelector.js
var toEventSelector, init_toEventSelector = __esm({
  "node_modules/viem/_esm/utils/hash/toEventSelector.js"() {
    init_toSignatureHash();
    toEventSelector = toSignatureHash;
  }
});

// node_modules/viem/_esm/errors/address.js
var InvalidAddressError, init_address = __esm({
  "node_modules/viem/_esm/errors/address.js"() {
    init_base();
    InvalidAddressError = class extends BaseError2 {
      constructor({ address }) {
        super(`Address "${address}" is invalid.`, {
          metaMessages: [
            "- Address must be a hex value of 20 bytes (40 hex characters).",
            "- Address must match its checksum counterpart."
          ],
          name: "InvalidAddressError"
        });
      }
    };
  }
});

// node_modules/viem/_esm/utils/address/getAddress.js
function checksumAddress(address_, chainId) {
  let lower = address_.toLowerCase(), cacheKey2 = `${lower}.${chainId}`, cached = checksumAddressCache.get(cacheKey2);
  if (cached)
    return cached;
  let hexAddress = chainId ? `${chainId}${lower}` : lower.substring(2), hash3 = keccak256(stringToBytes(hexAddress), "bytes"), address = (chainId ? hexAddress.substring(`${chainId}0x`.length) : hexAddress).split("");
  for (let i = 0; i < 40; i += 2)
    hash3[i >> 1] >> 4 >= 8 && address[i] && (address[i] = address[i].toUpperCase()), (hash3[i >> 1] & 15) >= 8 && address[i + 1] && (address[i + 1] = address[i + 1].toUpperCase());
  let result = `0x${address.join("")}`;
  return checksumAddressCache.set(cacheKey2, result), result;
}
function getAddress(address, chainId) {
  if (!isAddress(address, { strict: !1 }))
    throw new InvalidAddressError({ address });
  return checksumAddress(address, chainId);
}
var checksumAddressCache, init_getAddress = __esm({
  "node_modules/viem/_esm/utils/address/getAddress.js"() {
    init_address();
    init_toBytes();
    init_keccak256();
    init_lru();
    init_isAddress();
    checksumAddressCache = /* @__PURE__ */ new LruMap(8192);
  }
});

// node_modules/viem/_esm/utils/address/isAddress.js
function isAddress(address, options) {
  let { strict = !0 } = options ?? {};
  if (!addressRegex.test(address))
    return !1;
  if (!strict || address.toLowerCase() === address)
    return !0;
  let result = isAddressCache.get(address);
  return result === void 0 && (result = checksumAddress(address) === address, isAddressCache.set(address, result)), result;
}
var addressRegex, isAddressCache, init_isAddress = __esm({
  "node_modules/viem/_esm/utils/address/isAddress.js"() {
    init_lru();
    init_getAddress();
    addressRegex = /^0x[a-fA-F0-9]{40}$/, isAddressCache = /* @__PURE__ */ new LruMap(8192);
  }
});

// node_modules/viem/_esm/utils/data/concat.js
function concat(values) {
  return typeof values[0] == "string" ? concatHex(values) : concatBytes2(values);
}
function concatBytes2(values) {
  let length = 0;
  for (let arr of values)
    length += arr.length;
  let result = new Uint8Array(length), offset = 0;
  for (let arr of values)
    result.set(arr, offset), offset += arr.length;
  return result;
}
function concatHex(values) {
  let result = "";
  for (let value of values)
    result += value.startsWith("0x") ? value.slice(2) : value.replace("0x", "");
  return `0x${result}`;
}
var init_concat = __esm({
  "node_modules/viem/_esm/utils/data/concat.js"() {
  }
});

// node_modules/viem/_esm/utils/regex.js
var bytesRegex2, integerRegex2, init_regex2 = __esm({
  "node_modules/viem/_esm/utils/regex.js"() {
    bytesRegex2 = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/, integerRegex2 = /^(u?int)(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/;
  }
});

// node_modules/viem/_esm/utils/abi/encodeAbiParameters.js
function encodeAbiParameters(params, values) {
  if (params.length !== values.length)
    throw new AbiEncodingLengthMismatchError({
      expectedLength: params.length,
      givenLength: values.length
    });
  let compiled = new Array(params.length), parts = new Array(params.length);
  for (let i = 0; i < params.length; i++)
    compiled[i] = compile(params[i]), parts[i] = encode(compiled[i], values[i]);
  return ["0x", encodeParts(compiled, parts)].join("");
}
function compile(param) {
  let compiled = {
    child: void 0,
    components: void 0,
    dynamic: !1,
    kind: "other",
    length: null,
    max: 0n,
    min: 0n,
    param,
    signed: !1,
    size: 0
  };
  if (typeof param != "object" || param === null)
    return compiled;
  let { type } = param;
  if (typeof type != "string")
    return compiled;
  let arrayComponents = getArrayComponents(type);
  if (arrayComponents) {
    let [length, innerType] = arrayComponents, child = compile({ ...param, type: innerType });
    return compiled.kind = "array", compiled.length = length, compiled.child = child, compiled.dynamic = length === null || child.dynamic, compiled;
  }
  if (type === "tuple") {
    let { components } = param;
    return components == null || (compiled.kind = "tuple", compiled.components = Array.from({ length: components.length }, (_, i) => compile(components[i])), compiled.dynamic = compiled.components.some(({ dynamic }) => dynamic)), compiled;
  }
  if (type === "address")
    compiled.kind = "address";
  else if (type === "bool")
    compiled.kind = "bool";
  else if (type.startsWith("uint") || type.startsWith("int")) {
    let signed2 = type.startsWith("int"), [, , size4 = "256"] = integerRegex2.exec(type) ?? [], key = signed2 ? `i${size4}` : size4, bounds = integerBounds.get(key);
    if (!bounds) {
      let max = 2n ** (BigInt(size4) - (signed2 ? 1n : 0n)) - 1n;
      bounds = [signed2 ? -max - 1n : 0n, max], integerBounds.set(key, bounds);
    }
    compiled.kind = "number", compiled.signed = signed2, compiled.size = Number(size4), compiled.min = bounds[0], compiled.max = bounds[1];
  } else type.startsWith("bytes") ? (compiled.kind = "bytes", compiled.size = bytesRegex2.test(type) ? Number(type.slice(5)) : -1, compiled.dynamic = !type.split("bytes")[1]) : type === "string" && (compiled.kind = "string", compiled.dynamic = !0);
  return compiled;
}
function encode(compiled, value) {
  let { kind, param } = compiled;
  if (kind === "array")
    return encodeArrayValue(compiled, value);
  if (kind === "tuple")
    return encodeTupleValue(compiled, value);
  if (kind === "address") {
    if (!isAddress(value))
      throw new InvalidAddressError({ address: value });
    return `000000000000000000000000${value.toLowerCase().slice(2)}`;
  }
  if (kind === "bool") {
    if (typeof value != "boolean")
      throw new BaseError2(`Invalid boolean value: "${value}" (type: ${typeof value}). Expected: \`true\` or \`false\`.`);
    return value ? `${zeros.slice(1)}1` : zeros;
  }
  if (kind === "bytes") {
    let { size: size4 } = compiled;
    if (typeof value == "string" && value.length % 2 === 0 && value.startsWith("0x") && value.indexOf("0x", 2) === -1) {
      let data = value.slice(2), length = data.length / 2;
      if (size4 === 0)
        return word(length) + data.padEnd(Math.ceil(length / 32) * 64, "0");
      if (length === size4)
        return data.padEnd(64, "0");
    }
    return encodeBytes(value, { param }).encoded.slice(2);
  }
  if (kind === "number") {
    let { max, min, signed: signed2, size: size4 } = compiled;
    if (value > max || value < min)
      throw new IntegerOutOfRangeError({
        max: max.toString(),
        min: min.toString(),
        signed: signed2,
        size: size4 / 8,
        value: value.toString()
      });
    if (typeof value != "bigint" && !(typeof value == "number" && Number.isSafeInteger(value)))
      return numberToHex(value, { size: 32, signed: signed2 }).slice(2);
    let hex = (value < 0 ? (1n << 256n) + BigInt(value) : value).toString(16);
    return zeros.slice(hex.length) + hex;
  }
  if (kind === "string") {
    let data = stringToHex(value).slice(2), remainder = data.length % 64;
    return word(data.length / 2) + data + (remainder ? zeros.slice(remainder) : "");
  }
  let type = param.type;
  throw getArrayComponents(type), type === "tuple" && param.components.length, new InvalidAbiEncodingTypeError(type, {
    docsPath: "/docs/contract/encodeAbiParameters"
  });
}
function encodeArrayValue(compiled, value) {
  let { length } = compiled, child = compiled.child;
  if (!Array.isArray(value))
    throw new InvalidArrayError(value);
  if (length !== null && value.length !== length)
    throw new AbiEncodingArrayLengthMismatchError({
      expectedLength: length,
      givenLength: value.length,
      type: `${child.param.type}[${length}]`
    });
  let dynamicChild = value.length === 0 ? isDynamicType(child.param) : child.dynamic, data = "";
  if (dynamicChild) {
    let head = "", offset = value.length * 32;
    for (let i = 0; i < value.length; i++) {
      let part = encode(child, value[i]);
      head += word(offset), data += part, offset += Math.ceil(part.length / 2);
    }
    data = head + data;
  } else
    for (let i = 0; i < value.length; i++)
      data += encode(child, value[i]);
  return length === null ? word(value.length) + data : data;
}
function encodeTupleValue(compiled, value) {
  let components = compiled.components, isArray = Array.isArray(value), parts = new Array(components.length);
  for (let i = 0; i < components.length; i++) {
    let component = components[i];
    parts[i] = encode(component, value[isArray ? i : component.param.name]);
  }
  if (compiled.dynamic)
    return encodeParts(components, parts);
  let data = "";
  for (let i = 0; i < parts.length; i++)
    data += parts[i];
  return data;
}
function encodeParts(compiled, parts) {
  let offset = 0;
  for (let i = 0; i < parts.length; i++)
    offset += compiled[i].dynamic ? 32 : Math.ceil(parts[i].length / 2);
  let head = "", tail = "";
  for (let i = 0; i < parts.length; i++) {
    let part = parts[i];
    compiled[i].dynamic ? (head += word(offset), tail += part, offset += Math.ceil(part.length / 2)) : head += part;
  }
  return head + tail;
}
function word(value) {
  let hex = value.toString(16);
  return zeros.slice(hex.length) + hex;
}
function encodeBytes(value, { param }) {
  let [, paramSize] = param.type.split("bytes"), hex = value.length % 2 ? `0x0${value.slice(2)}` : value, bytesSize = size(hex);
  if (!paramSize) {
    let value_ = hex;
    return bytesSize % 32 !== 0 && (value_ = padHex(value_, {
      dir: "right",
      size: Math.ceil(bytesSize / 32) * 32
    })), {
      dynamic: !0,
      encoded: concatHex([
        padHex(numberToHex(bytesSize, { size: 32 })),
        value_
      ])
    };
  }
  if (bytesSize !== Number.parseInt(paramSize, 10))
    throw new AbiEncodingBytesSizeMismatchError({
      expectedSize: Number.parseInt(paramSize, 10),
      value
    });
  return { dynamic: !1, encoded: padHex(hex, { dir: "right" }) };
}
function getArrayComponents(type) {
  let matches = type.match(/^(.*)\[(\d+)?\]$/);
  return matches ? (
    // Return `null` if the array is dynamic.
    [matches[2] ? Number(matches[2]) : null, matches[1]]
  ) : void 0;
}
function isDynamicType(param) {
  let { type } = param;
  if (type === "string" || type === "bytes" || type.endsWith("[]"))
    return !0;
  if (type === "tuple")
    return param.components.some(isDynamicType);
  let arrayComponents = getArrayComponents(type);
  return arrayComponents ? isDynamicType({ ...param, type: arrayComponents[1] }) : !1;
}
var zeros, integerBounds, init_encodeAbiParameters = __esm({
  "node_modules/viem/_esm/utils/abi/encodeAbiParameters.js"() {
    init_abi();
    init_address();
    init_base();
    init_encoding();
    init_isAddress();
    init_concat();
    init_pad();
    init_size();
    init_toHex();
    init_regex2();
    zeros = "0".repeat(64), integerBounds = /* @__PURE__ */ new Map();
  }
});

// node_modules/viem/_esm/utils/data/slice.js
function slice(value, start, end, { strict } = {}) {
  return isHex(value, { strict: !1 }) ? sliceHex(value, start, end, {
    strict
  }) : sliceBytes(value, start, end, {
    strict
  });
}
function assertStartOffset(value, start) {
  if (typeof start == "number" && start > 0 && start > size(value) - 1)
    throw new SliceOffsetOutOfBoundsError({
      offset: start,
      position: "start",
      size: size(value)
    });
}
function assertEndOffset(value, start, end) {
  if (typeof start == "number" && typeof end == "number" && size(value) !== end - start)
    throw new SliceOffsetOutOfBoundsError({
      offset: end,
      position: "end",
      size: size(value)
    });
}
function sliceBytes(value_, start, end, { strict } = {}) {
  assertStartOffset(value_, start);
  let value = value_.slice(start, end);
  return strict && assertEndOffset(value, start, end), value;
}
function sliceHex(value_, start, end, { strict } = {}) {
  assertStartOffset(value_, start);
  let value = `0x${(value_.startsWith("0x") ? value_.slice(2) : value_.replace("0x", "")).slice((start ?? 0) * 2, (end ?? value_.length) * 2)}`;
  return strict && assertEndOffset(value, start, end), value;
}
var init_slice = __esm({
  "node_modules/viem/_esm/utils/data/slice.js"() {
    init_data();
    init_isHex();
    init_size();
  }
});

// node_modules/viem/_esm/utils/hash/toFunctionSelector.js
var toFunctionSelector, init_toFunctionSelector = __esm({
  "node_modules/viem/_esm/utils/hash/toFunctionSelector.js"() {
    init_slice();
    init_toSignatureHash();
    toFunctionSelector = (fn) => slice(toSignatureHash(fn), 0, 4);
  }
});

// node_modules/viem/_esm/utils/abi/getAbiItem.js
function getAbiItem(parameters) {
  let { abi: abi2, args = [], name } = parameters, isSelector = isHex(name, { strict: !1 }), abiItems = abi2.filter((abiItem) => isSelector ? abiItem.type === "function" ? toFunctionSelector(abiItem) === name : abiItem.type === "event" ? toEventSelector(abiItem) === name : !1 : "name" in abiItem && abiItem.name === name);
  if (abiItems.length === 0)
    return;
  if (abiItems.length === 1)
    return abiItems[0];
  let matchedAbiItem;
  for (let abiItem of abiItems) {
    if (!("inputs" in abiItem))
      continue;
    if (!args || args.length === 0) {
      if (!abiItem.inputs || abiItem.inputs.length === 0)
        return abiItem;
      continue;
    }
    if (!abiItem.inputs || abiItem.inputs.length === 0 || abiItem.inputs.length !== args.length)
      continue;
    if (args.every((arg, index2) => {
      let abiParameter = "inputs" in abiItem && abiItem.inputs[index2];
      return abiParameter ? isArgOfType(arg, abiParameter) : !1;
    })) {
      if (matchedAbiItem && "inputs" in matchedAbiItem && matchedAbiItem.inputs) {
        let ambiguousTypes = getAmbiguousTypes(abiItem.inputs, matchedAbiItem.inputs, args);
        if (ambiguousTypes)
          throw new AbiItemAmbiguityError({
            abiItem,
            type: ambiguousTypes[0]
          }, {
            abiItem: matchedAbiItem,
            type: ambiguousTypes[1]
          });
      }
      matchedAbiItem = abiItem;
    }
  }
  return matchedAbiItem || abiItems[0];
}
function isArgOfType(arg, abiParameter) {
  let argType = typeof arg, abiParameterType = abiParameter.type;
  switch (abiParameterType) {
    case "address":
      return isAddress(arg, { strict: !1 });
    case "bool":
      return argType === "boolean";
    case "function":
      return argType === "string";
    case "string":
      return argType === "string";
    default: {
      if (abiParameterType === "tuple" && "components" in abiParameter)
        return Object.values(abiParameter.components).every((component, index2) => argType === "object" && isArgOfType(getComponentValue(arg, component, index2), component));
      if (/^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/.test(abiParameterType)) {
        if (typeof arg != "bigint" && typeof arg != "number" || typeof arg == "number" && !Number.isInteger(arg))
          return !1;
        let signed2 = abiParameterType.startsWith("int"), bits = Number.parseInt(abiParameterType.replace(/^u?int/, "") || "256", 10), max = 2n ** (BigInt(bits) - (signed2 ? 1n : 0n)) - 1n, min = signed2 ? -max - 1n : 0n;
        return arg >= min && arg <= max;
      }
      if (/^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/.test(abiParameterType)) {
        if (typeof arg != "string" && !(arg instanceof Uint8Array))
          return !1;
        let bytes = abiParameterType.slice(5);
        return bytes ? typeof arg == "string" && !isHex(arg) ? !1 : size(arg) === Number.parseInt(bytes, 10) : arg instanceof Uint8Array || isHex(arg);
      }
      let arrayComponents = getArrayComponents(abiParameterType);
      if (arrayComponents) {
        let [length, type] = arrayComponents;
        return Array.isArray(arg) && (length === null || arg.length === length) && arg.every((x) => isArgOfType(x, { ...abiParameter, type }));
      }
      return !1;
    }
  }
}
function getAmbiguousTypes(sourceParameters, targetParameters, args) {
  for (let parameterIndex in sourceParameters) {
    let sourceParameter = sourceParameters[parameterIndex], targetParameter = targetParameters[parameterIndex];
    if (!targetParameter)
      continue;
    if (sourceParameter.type === "tuple" && targetParameter.type === "tuple" && "components" in sourceParameter && "components" in targetParameter) {
      let value2 = args[parameterIndex], types2 = getAmbiguousTypes(sourceParameter.components, targetParameter.components, sourceParameter.components.map((component, index2) => getComponentValue(value2, component, index2)));
      if (types2)
        return types2;
      continue;
    }
    let sourceArray = getArrayComponents(sourceParameter.type), targetArray = getArrayComponents(targetParameter.type);
    if (sourceArray && targetArray) {
      let types2 = getAmbiguousTypes([{ ...sourceParameter, type: sourceArray[1] }], [{ ...targetParameter, type: targetArray[1] }], [args[parameterIndex]?.[0]]);
      if (types2)
        return types2;
      if (sourceArray[1] === targetArray[1] && sourceParameter.type !== targetParameter.type)
        return [sourceParameter.type, targetParameter.type];
      continue;
    }
    let types = [sourceParameter.type, targetParameter.type], value = args[parameterIndex];
    if (types.includes("address") && (types.includes("string") || types.includes("bytes")) ? value === void 0 || isAddress(value, { strict: !1 }) : sourceParameter.type !== targetParameter.type)
      return types;
  }
}
function getComponentValue(arg, component, index2) {
  return Array.isArray(arg) ? arg[index2] : arg?.[component.name];
}
var init_getAbiItem = __esm({
  "node_modules/viem/_esm/utils/abi/getAbiItem.js"() {
    init_abi();
    init_isHex();
    init_isAddress();
    init_size();
    init_toEventSelector();
    init_toFunctionSelector();
    init_encodeAbiParameters();
  }
});

// node_modules/viem/_esm/utils/abi/encodeEventTopics.js
function encodeEventTopics(parameters) {
  let { abi: abi2, eventName, args } = parameters, abiItem = abi2[0];
  if (eventName) {
    let item = getAbiItem({ abi: abi2, name: eventName });
    if (!item)
      throw new AbiEventNotFoundError(eventName, { docsPath });
    abiItem = item;
  }
  if (abiItem.type !== "event")
    throw new AbiEventNotFoundError(void 0, { docsPath });
  let topics = [];
  if (args && "inputs" in abiItem) {
    let indexedInputs = abiItem.inputs?.filter((param) => "indexed" in param && param.indexed), args_ = Array.isArray(args) ? args : Object.values(args).length > 0 ? indexedInputs?.map((x) => args[x.name]) ?? [] : [];
    args_.length > 0 && (topics = indexedInputs?.map((param, i) => Array.isArray(args_[i]) ? args_[i].map((_, j) => encodeArg({ param, value: args_[i][j] })) : typeof args_[i] < "u" && args_[i] !== null ? encodeArg({ param, value: args_[i] }) : null) ?? []);
  }
  if (abiItem.anonymous)
    return topics;
  let definition = formatAbiItem2(abiItem);
  return [toEventSelector(definition), ...topics];
}
function encodeArg({ param, value }) {
  if (param.type === "string")
    return keccak256(stringToBytes(value));
  if (param.type === "bytes")
    return keccak256(toBytes(value));
  if (param.type === "tuple" || param.type.match(/^(.*)\[(\d+)?\]$/))
    throw new FilterTypeNotSupportedError(param.type);
  return encodeAbiParameters([param], [value]);
}
var docsPath, init_encodeEventTopics = __esm({
  "node_modules/viem/_esm/utils/abi/encodeEventTopics.js"() {
    init_abi();
    init_log();
    init_toBytes();
    init_keccak256();
    init_toEventSelector();
    init_encodeAbiParameters();
    init_formatAbiItem2();
    init_getAbiItem();
    docsPath = "/docs/contract/encodeEventTopics";
  }
});

// node_modules/viem/_esm/utils/filters/createFilterRequestScope.js
function createFilterRequestScope(client, { method }) {
  let requestMap = {};
  return client.transport.type === "fallback" && client.transport.onResponse?.(({ method: method_, response: id, status, transport }) => {
    status === "success" && method === method_ && (requestMap[id] = transport.request);
  }), ((id) => requestMap[id] || client.request);
}
var init_createFilterRequestScope = __esm({
  "node_modules/viem/_esm/utils/filters/createFilterRequestScope.js"() {
  }
});

// node_modules/viem/_esm/actions/public/createContractEventFilter.js
async function createContractEventFilter(client, parameters) {
  let { address, abi: abi2, args, eventName, fromBlock, strict, toBlock } = parameters, getRequest = createFilterRequestScope(client, {
    method: "eth_newFilter"
  }), topics = eventName ? encodeEventTopics({
    abi: abi2,
    args,
    eventName
  }) : void 0, id = await client.request({
    method: "eth_newFilter",
    params: [
      {
        address,
        fromBlock: typeof fromBlock == "bigint" ? numberToHex(fromBlock) : fromBlock,
        toBlock: typeof toBlock == "bigint" ? numberToHex(toBlock) : toBlock,
        topics
      }
    ]
  });
  return {
    abi: abi2,
    args,
    eventName,
    id,
    request: getRequest(id),
    strict: !!strict,
    type: "event"
  };
}
var init_createContractEventFilter = __esm({
  "node_modules/viem/_esm/actions/public/createContractEventFilter.js"() {
    init_encodeEventTopics();
    init_toHex();
    init_createFilterRequestScope();
  }
});

// node_modules/viem/_esm/accounts/utils/parseAccount.js
function parseAccount(account) {
  return typeof account == "string" ? { address: account, type: "json-rpc" } : account;
}
var init_parseAccount = __esm({
  "node_modules/viem/_esm/accounts/utils/parseAccount.js"() {
  }
});

// node_modules/viem/_esm/utils/abi/prepareEncodeFunctionData.js
function prepareEncodeFunctionData(parameters) {
  let { abi: abi2, args, functionName } = parameters, abiItem = abi2[0];
  if (functionName) {
    let item = getAbiItem({
      abi: abi2,
      args,
      name: functionName
    });
    if (!item)
      throw new AbiFunctionNotFoundError(functionName, { docsPath: docsPath2 });
    abiItem = item;
  }
  if (abiItem.type !== "function")
    throw new AbiFunctionNotFoundError(void 0, { docsPath: docsPath2 });
  let signature = formatAbiItem2(abiItem), selector = selectors.get(signature);
  return selector || (selector = toFunctionSelector(signature), selectors.set(signature, selector)), {
    abi: [abiItem],
    functionName: selector
  };
}
var docsPath2, selectors, init_prepareEncodeFunctionData = __esm({
  "node_modules/viem/_esm/utils/abi/prepareEncodeFunctionData.js"() {
    init_abi();
    init_toFunctionSelector();
    init_lru();
    init_formatAbiItem2();
    init_getAbiItem();
    docsPath2 = "/docs/contract/encodeFunctionData", selectors = /* @__PURE__ */ new LruMap(1024);
  }
});

// node_modules/viem/_esm/utils/abi/encodeFunctionData.js
function encodeFunctionData(parameters) {
  let { args } = parameters, { abi: abi2, functionName } = parameters.abi.length === 1 && parameters.functionName?.startsWith("0x") ? parameters : prepareEncodeFunctionData(parameters), abiItem = abi2[0], signature = functionName;
  if (!("inputs" in abiItem && abiItem.inputs))
    return signature;
  let data = encodeAbiParameters(abiItem.inputs, args ?? []);
  return `${signature}${data.slice(2)}`;
}
var init_encodeFunctionData = __esm({
  "node_modules/viem/_esm/utils/abi/encodeFunctionData.js"() {
    init_encodeAbiParameters();
    init_prepareEncodeFunctionData();
  }
});

// node_modules/viem/_esm/constants/solidity.js
var panicReasons, solidityError, solidityPanic, init_solidity = __esm({
  "node_modules/viem/_esm/constants/solidity.js"() {
    panicReasons = {
      1: "An `assert` condition failed.",
      17: "Arithmetic operation resulted in underflow or overflow.",
      18: "Division or modulo by zero (e.g. `5 / 0` or `23 % 0`).",
      33: "Attempted to convert to an invalid type.",
      34: "Attempted to access a storage byte array that is incorrectly encoded.",
      49: "Performed `.pop()` on an empty array",
      50: "Array index is out of bounds.",
      65: "Allocated too much memory or created an array which is too large.",
      81: "Attempted to call a zero-initialized variable of internal function type."
    }, solidityError = {
      inputs: [
        {
          name: "message",
          type: "string"
        }
      ],
      name: "Error",
      type: "error"
    }, solidityPanic = {
      inputs: [
        {
          name: "reason",
          type: "uint256"
        }
      ],
      name: "Panic",
      type: "error"
    };
  }
});

// node_modules/viem/_esm/errors/cursor.js
var NegativeOffsetError, PositionOutOfBoundsError, RecursiveReadLimitExceededError, init_cursor = __esm({
  "node_modules/viem/_esm/errors/cursor.js"() {
    init_base();
    NegativeOffsetError = class extends BaseError2 {
      constructor({ offset }) {
        super(`Offset \`${offset}\` cannot be negative.`, {
          name: "NegativeOffsetError"
        });
      }
    }, PositionOutOfBoundsError = class extends BaseError2 {
      constructor({ length, position }) {
        super(`Position \`${position}\` is out of bounds (\`0 < position < ${length}\`).`, { name: "PositionOutOfBoundsError" });
      }
    }, RecursiveReadLimitExceededError = class extends BaseError2 {
      constructor({ count, limit }) {
        super(`Recursive read limit of \`${limit}\` exceeded (recursive read count: \`${count}\`).`, { name: "RecursiveReadLimitExceededError" });
      }
    };
  }
});

// node_modules/viem/_esm/utils/cursor.js
function createCursor(bytes, { recursiveReadLimit = 8192 } = {}) {
  let cursor = Object.create(staticCursor);
  return cursor.bytes = bytes, cursor._dataView = void 0, cursor.positionReads = void 0, cursor.recursiveReadLimit = recursiveReadLimit, cursor;
}
var staticCursor, init_cursor2 = __esm({
  "node_modules/viem/_esm/utils/cursor.js"() {
    init_cursor();
    staticCursor = {
      bytes: new Uint8Array(),
      // Created on first use: most cursors (e.g. ABI decoding) only read bytes.
      get dataView() {
        let cursor = this;
        return cursor._dataView ??= new DataView(this.bytes.buffer ?? this.bytes, this.bytes.byteOffset, this.bytes.byteLength), cursor._dataView;
      },
      position: 0,
      positionReads: void 0,
      recursiveReadCount: 0,
      recursiveReadLimit: Number.POSITIVE_INFINITY,
      assertReadLimit() {
        if (this.recursiveReadCount >= this.recursiveReadLimit)
          throw new RecursiveReadLimitExceededError({
            count: this.recursiveReadCount + 1,
            limit: this.recursiveReadLimit
          });
      },
      assertPosition(position) {
        if (position < 0 || position > this.bytes.length - 1)
          throw new PositionOutOfBoundsError({
            length: this.bytes.length,
            position
          });
      },
      decrementPosition(offset) {
        if (offset < 0)
          throw new NegativeOffsetError({ offset });
        let position = this.position - offset;
        this.assertPosition(position), this.position = position;
      },
      incrementPosition(offset) {
        if (offset < 0)
          throw new NegativeOffsetError({ offset });
        let position = this.position + offset;
        this.assertPosition(position), this.position = position;
      },
      inspectByte(position_) {
        let position = position_ ?? this.position;
        return this.assertPosition(position), this.bytes[position];
      },
      inspectBytes(length, position_) {
        let position = position_ ?? this.position;
        return this.assertPosition(position + length - 1), this.bytes.subarray(position, position + length);
      },
      inspectUint8(position_) {
        let position = position_ ?? this.position;
        return this.assertPosition(position), this.bytes[position];
      },
      inspectUint16(position_) {
        let position = position_ ?? this.position;
        return this.assertPosition(position + 1), this.dataView.getUint16(position);
      },
      inspectUint24(position_) {
        let position = position_ ?? this.position;
        return this.assertPosition(position + 2), (this.dataView.getUint16(position) << 8) + this.dataView.getUint8(position + 2);
      },
      inspectUint32(position_) {
        let position = position_ ?? this.position;
        return this.assertPosition(position + 3), this.dataView.getUint32(position);
      },
      pushByte(byte) {
        this.assertPosition(this.position), this.bytes[this.position] = byte, this.position++;
      },
      pushBytes(bytes) {
        this.assertPosition(this.position + bytes.length - 1), this.bytes.set(bytes, this.position), this.position += bytes.length;
      },
      pushUint8(value) {
        this.assertPosition(this.position), this.bytes[this.position] = value, this.position++;
      },
      pushUint16(value) {
        this.assertPosition(this.position + 1), this.dataView.setUint16(this.position, value), this.position += 2;
      },
      pushUint24(value) {
        this.assertPosition(this.position + 2), this.dataView.setUint16(this.position, value >> 8), this.dataView.setUint8(this.position + 2, value & 255), this.position += 3;
      },
      pushUint32(value) {
        this.assertPosition(this.position + 3), this.dataView.setUint32(this.position, value), this.position += 4;
      },
      readByte() {
        this.assertReadLimit(), this._touch();
        let value = this.inspectByte();
        return this.position++, value;
      },
      readBytes(length, size4) {
        this.assertReadLimit(), this._touch();
        let value = this.inspectBytes(length);
        return this.position += size4 ?? length, value;
      },
      readUint8() {
        this.assertReadLimit(), this._touch();
        let value = this.inspectUint8();
        return this.position += 1, value;
      },
      readUint16() {
        this.assertReadLimit(), this._touch();
        let value = this.inspectUint16();
        return this.position += 2, value;
      },
      readUint24() {
        this.assertReadLimit(), this._touch();
        let value = this.inspectUint24();
        return this.position += 3, value;
      },
      readUint32() {
        this.assertReadLimit(), this._touch();
        let value = this.inspectUint32();
        return this.position += 4, value;
      },
      get remaining() {
        return this.bytes.length - this.position;
      },
      setPosition(position) {
        let oldPosition = this.position;
        return this.assertPosition(position), this.position = position, () => this.position = oldPosition;
      },
      _touch() {
        if (this.recursiveReadLimit === Number.POSITIVE_INFINITY)
          return;
        let index2 = this.position >>> 3, reads = this.positionReads;
        if (!reads || index2 >= reads.length) {
          let next = new Uint8Array(Math.max(index2 + 1, (reads?.length ?? 8) * 2));
          reads && next.set(reads), reads = this.positionReads = next;
        }
        let mask = 1 << (this.position & 7);
        reads[index2] & mask ? this.recursiveReadCount++ : reads[index2] |= mask;
      }
    };
  }
});

// node_modules/viem/_esm/utils/encoding/fromBytes.js
function bytesToBool(bytes_, opts = {}) {
  let bytes = bytes_;
  if (typeof opts.size < "u" && (assertSize(bytes, { size: opts.size }), bytes = trim(bytes)), bytes.length > 1 || bytes[0] > 1)
    throw new InvalidBytesBooleanError(bytes);
  return !!bytes[0];
}
function bytesToNumber(bytes, opts = {}) {
  if (typeof opts.size < "u" && assertSize(bytes, { size: opts.size }), !opts.signed && bytes.length > 0) {
    let i = 0;
    for (; i < bytes.length && bytes[i] === 0; )
      i++;
    if (bytes.length - i <= 6) {
      let value = 0;
      for (; i < bytes.length; i++)
        value = value * 256 + bytes[i];
      return value;
    }
  }
  let hex = bytesToHex(bytes);
  return hexToNumber(hex, opts);
}
var init_fromBytes = __esm({
  "node_modules/viem/_esm/utils/encoding/fromBytes.js"() {
    init_encoding();
    init_trim();
    init_fromHex();
    init_toHex();
  }
});

// node_modules/viem/_esm/utils/abi/decodeAbiParameters.js
function decodeAbiParameters(params, data) {
  let bytes = typeof data == "string" ? hexToBytes(data) : data, cursor = createCursor(bytes);
  if (size(bytes) === 0 && params.length > 0)
    throw new AbiDecodingZeroDataError();
  if (size(data) && size(data) < 32)
    throw new AbiDecodingDataSizeTooSmallError({
      data: typeof data == "string" ? data : bytesToHex(data),
      params,
      size: size(data)
    });
  let budget = { limit: bytes.length * 32, used: 0 }, consumed = 0, values = [];
  for (let i = 0; i < params.length; ++i) {
    let param = compile2(params[i]);
    cursor.position = consumed, values.push(decodeParameter(cursor, param, budget, 0)), consumed += lastSize;
  }
  return values;
}
function compile2(param) {
  let compiled = {
    dynamic: !1,
    kind: "invalid",
    param,
    child: void 0,
    length: null,
    components: void 0,
    unnamed: !1,
    size: 0,
    signed: !1
  };
  if (typeof param != "object" || param === null)
    return compiled;
  let { type } = param;
  if (typeof type != "string")
    return compiled;
  let arrayComponents = getArrayComponents(type);
  if (arrayComponents) {
    let [length, innerType] = arrayComponents;
    return compiled.kind = "array", compiled.length = length, compiled.child = compile2({ ...param, type: innerType }), compiled.dynamic = length === null || compiled.child.dynamic, compiled;
  }
  if (type === "tuple") {
    compiled.kind = "tuple";
    let { components } = param;
    return !Array.isArray(components) || !components.every((component) => typeof component == "object") || (compiled.components = components.map(compile2), compiled.unnamed = components.length === 0 || components.some(({ name }) => !name), compiled.dynamic = compiled.components.some(({ dynamic }) => dynamic)), compiled;
  }
  if (type === "address")
    compiled.kind = "address";
  else if (type === "bool")
    compiled.kind = "bool";
  else if (type.startsWith("bytes")) {
    let [_, size4] = type.split("bytes");
    size4 ? (compiled.kind = "fixedBytes", compiled.size = Number.parseInt(size4, 10)) : (compiled.kind = "bytes", compiled.dynamic = type === "bytes");
  } else type.startsWith("uint") || type.startsWith("int") ? (compiled.kind = "number", compiled.signed = type.startsWith("int"), compiled.size = Number.parseInt(type.split("int")[1] || "256", 10)) : type === "string" && (compiled.kind = "string", compiled.dynamic = !0);
  return compiled;
}
function decodeParameter(cursor, param, budget, staticPosition) {
  switch (lastSize = 32, param.kind) {
    case "address":
      return decodeAddress(cursor);
    case "array":
      return decodeArray(cursor, param, budget, staticPosition);
    case "bool":
      return decodeBool(cursor);
    case "bytes":
      return decodeBytes(cursor, budget, staticPosition);
    case "fixedBytes":
      return bytesToHex(cursor.readBytes(param.size, 32));
    case "number":
      return decodeNumber(cursor, param);
    case "string":
      return decodeString(cursor, budget, staticPosition);
    case "tuple":
      return decodeTuple(cursor, param, budget, staticPosition);
  }
  let type = param.param.type;
  throw getArrayComponents(type), new InvalidAbiDecodingTypeError(type, {
    docsPath: "/docs/contract/decodeAbiParameters"
  });
}
function readNumber(cursor) {
  return wordToNumber(cursor.readBytes(32));
}
function wordToNumber(word2, signed2) {
  let high = 0;
  for (let i = 0; i < 25; i++)
    high |= word2[i];
  return high === 0 && word2[25] < 32 ? (word2[25] << 16 | word2[26] << 8 | word2[27]) * 4294967296 + ((word2[28] << 24 | word2[29] << 16 | word2[30] << 8 | word2[31]) >>> 0) : bytesToNumber(word2, { signed: signed2 });
}
function decodeAddress(cursor) {
  let value = cursor.readBytes(32);
  return checksumAddress(bytesToHex(value.subarray(12)));
}
function decodeArray(cursor, param, budget, staticPosition) {
  let child = param.child;
  if (param.length === null) {
    let offset = readNumber(cursor), start = staticPosition + offset, startOfData = start + 32;
    cursor.setPosition(start);
    let length = readNumber(cursor), consumed2 = 0, value2 = [];
    for (let i = 0; i < length; ++i)
      cursor.setPosition(startOfData + (child.dynamic ? i * 32 : consumed2)), value2.push(decodeParameter(cursor, child, budget, startOfData)), consumed2 += lastSize, lastSize === 0 && (cursor.assertReadLimit(), cursor._touch());
    return cursor.setPosition(staticPosition + 32), lastSize = 32, value2;
  }
  if (child.dynamic) {
    let offset = readNumber(cursor), start = staticPosition + offset, value2 = [];
    for (let i = 0; i < param.length; ++i)
      cursor.setPosition(start + i * 32), value2.push(decodeParameter(cursor, child, budget, start));
    return cursor.setPosition(staticPosition + 32), lastSize = 32, value2;
  }
  let consumed = 0, value = [];
  for (let i = 0; i < param.length; ++i)
    value.push(decodeParameter(cursor, child, budget, staticPosition + consumed)), consumed += lastSize, lastSize === 0 && (cursor.assertReadLimit(), cursor._touch());
  return lastSize = consumed, value;
}
function decodeBool(cursor) {
  let value = cursor.readBytes(32), high = 0;
  for (let i = 0; i < 31; i++)
    high |= value[i];
  return high === 0 && value[31] <= 1 ? value[31] === 1 : bytesToBool(value, { size: 32 });
}
function decodeBytes(cursor, budget, staticPosition) {
  let offset = readNumber(cursor);
  cursor.setPosition(staticPosition + offset);
  let length = readNumber(cursor);
  if (length === 0)
    return cursor.setPosition(staticPosition + 32), "0x";
  let data = cursor.readBytes(length);
  if (budget.used += length, budget.used > budget.limit)
    throw new AbiDecodingSizeLimitExceededError({ limit: budget.limit });
  return cursor.setPosition(staticPosition + 32), bytesToHex(data);
}
function decodeNumber(cursor, param) {
  let { signed: signed2, size: size4 } = param, position = cursor.position, value = cursor.readBytes(32);
  if (!(size4 > 48))
    return wordToNumber(value, signed2);
  let view = cursor.dataView, result = view.getBigUint64(position) << 192n | view.getBigUint64(position + 8) << 128n | view.getBigUint64(position + 16) << 64n | view.getBigUint64(position + 24);
  return signed2 && value[0] >= 128 ? result - (1n << 256n) : result;
}
function decodeTuple(cursor, param, budget, staticPosition) {
  let { components, unnamed } = param;
  if (!components)
    throw readComponents(param.param), new InvalidAbiDecodingTypeError(param.param.type, {
      docsPath: "/docs/contract/decodeAbiParameters"
    });
  let value = unnamed ? [] : {}, consumed = 0;
  if (param.dynamic) {
    let offset = readNumber(cursor), start = staticPosition + offset;
    for (let i = 0; i < components.length; ++i) {
      let component = components[i];
      cursor.setPosition(start + consumed);
      let data = decodeParameter(cursor, component, budget, start);
      consumed += lastSize, value[unnamed ? i : component.param.name] = data;
    }
    return cursor.setPosition(staticPosition + 32), lastSize = 32, value;
  }
  for (let i = 0; i < components.length; ++i) {
    let component = components[i], data = decodeParameter(cursor, component, budget, staticPosition);
    value[unnamed ? i : component.param.name] = data, consumed += lastSize;
  }
  return lastSize = consumed, value;
}
function readComponents(param) {
  return param.components.length === 0 || param.components.some(({ name }) => !name);
}
function decodeString(cursor, budget, staticPosition) {
  let offset = readNumber(cursor), start = staticPosition + offset;
  cursor.setPosition(start);
  let length = readNumber(cursor);
  if (length === 0)
    return cursor.setPosition(staticPosition + 32), "";
  let data = cursor.readBytes(length, 32);
  if (budget.used += length, budget.used > budget.limit)
    throw new AbiDecodingSizeLimitExceededError({ limit: budget.limit });
  let value = (decoder ??= new TextDecoder("utf-8", {
    ignoreBOM: !0
  })).decode(data);
  return cursor.setPosition(staticPosition + 32), value;
}
var lastSize, decoder, AbiDecodingSizeLimitExceededError, init_decodeAbiParameters = __esm({
  "node_modules/viem/_esm/utils/abi/decodeAbiParameters.js"() {
    init_abi();
    init_base();
    init_getAddress();
    init_cursor2();
    init_size();
    init_fromBytes();
    init_toBytes();
    init_toHex();
    init_encodeAbiParameters();
    lastSize = 0;
    AbiDecodingSizeLimitExceededError = class extends BaseError2 {
      constructor({ limit }) {
        super(`Decoded \`bytes\` and \`string\` values exceed the size limit of ${limit} bytes.`, { name: "AbiDecodingSizeLimitExceededError" });
      }
    };
  }
});

// node_modules/viem/_esm/utils/abi/decodeErrorResult.js
function decodeErrorResult(parameters) {
  let { abi: abi2, data, cause } = parameters, signature = slice(data, 0, 4);
  if (signature === "0x")
    throw new AbiDecodingZeroDataError({ cause });
  let abiItem = [...abi2 || [], solidityError, solidityPanic].find((x) => x.type === "error" && signature === toFunctionSelector(formatAbiItem2(x)));
  if (!abiItem)
    throw new AbiErrorSignatureNotFoundError(signature, {
      docsPath: "/docs/contract/decodeErrorResult",
      cause
    });
  return {
    abiItem,
    args: "inputs" in abiItem && abiItem.inputs && abiItem.inputs.length > 0 ? decodeAbiParameters(abiItem.inputs, slice(data, 4)) : void 0,
    errorName: abiItem.name
  };
}
var init_decodeErrorResult = __esm({
  "node_modules/viem/_esm/utils/abi/decodeErrorResult.js"() {
    init_solidity();
    init_abi();
    init_slice();
    init_toFunctionSelector();
    init_decodeAbiParameters();
    init_formatAbiItem2();
  }
});

// node_modules/viem/_esm/utils/stringify.js
var stringify, init_stringify = __esm({
  "node_modules/viem/_esm/utils/stringify.js"() {
    stringify = (value, replacer, space) => JSON.stringify(value, (key, value_) => {
      let value2 = typeof value_ == "bigint" ? value_.toString() : value_;
      return typeof replacer == "function" ? replacer(key, value2) : value2;
    }, space);
  }
});

// node_modules/viem/_esm/utils/abi/formatAbiItemWithArgs.js
function formatAbiItemWithArgs({ abiItem, args, includeFunctionName = !0, includeName = !1 }) {
  if ("name" in abiItem && "inputs" in abiItem && abiItem.inputs)
    return `${includeFunctionName ? abiItem.name : ""}(${abiItem.inputs.map((input, i) => `${includeName && input.name ? `${input.name}: ` : ""}${typeof args[i] == "object" ? stringify(args[i]) : args[i]}`).join(", ")})`;
}
var init_formatAbiItemWithArgs = __esm({
  "node_modules/viem/_esm/utils/abi/formatAbiItemWithArgs.js"() {
    init_stringify();
  }
});

// node_modules/viem/_esm/utils/unit/Value.js
function format(value, decimals = 0) {
  if (!Number.isInteger(decimals) || decimals < 0)
    throw new InvalidDecimalsError({ decimals });
  let display = value.toString(), negative = display.startsWith("-");
  negative && (display = display.slice(1)), display = display.padStart(decimals, "0");
  let split3 = display.length - decimals, integer = display.slice(0, split3), end = display.length;
  for (; end > split3 && display.charCodeAt(end - 1) === 48; )
    end--;
  let fraction = display.slice(split3, end);
  return `${negative ? "-" : ""}${integer || "0"}${fraction ? `.${fraction}` : ""}`;
}
function formatEther(wei, unit = "wei") {
  return format(wei, exponents.ether - exponents[unit]);
}
function formatGwei(wei, unit = "wei") {
  return format(wei, exponents.gwei - exponents[unit]);
}
var exponents, InvalidDecimalsError, init_Value = __esm({
  "node_modules/viem/_esm/utils/unit/Value.js"() {
    exponents = {
      wei: 0,
      gwei: 9,
      szabo: 12,
      finney: 15,
      ether: 18
    };
    InvalidDecimalsError = class extends Error {
      name = "Value.InvalidDecimalsError";
      constructor({ decimals }) {
        super(`\`decimals\` must be a non-negative integer. Got \`${decimals}\`.`);
      }
    };
  }
});

// node_modules/viem/_esm/utils/unit/formatEther.js
function formatEther2(wei, unit = "wei") {
  return formatEther(wei, unit);
}
var init_formatEther = __esm({
  "node_modules/viem/_esm/utils/unit/formatEther.js"() {
    init_Value();
  }
});

// node_modules/viem/_esm/utils/unit/formatGwei.js
function formatGwei2(wei, unit = "wei") {
  return formatGwei(wei, unit);
}
var init_formatGwei = __esm({
  "node_modules/viem/_esm/utils/unit/formatGwei.js"() {
    init_Value();
  }
});

// node_modules/viem/_esm/errors/stateOverride.js
function prettyStateMapping(stateMapping) {
  return stateMapping.reduce((pretty, { slot, value }) => `${pretty}        ${slot}: ${value}
`, "");
}
function prettyStateOverride(stateOverride) {
  return stateOverride.reduce((pretty, { address, ...state }) => {
    let val = `${pretty}    ${address}:
`;
    return state.nonce && (val += `      nonce: ${state.nonce}
`), state.balance && (val += `      balance: ${state.balance}
`), state.code && (val += `      code: ${state.code}
`), state.state && (val += `      state:
`, val += prettyStateMapping(state.state)), state.stateDiff && (val += `      stateDiff:
`, val += prettyStateMapping(state.stateDiff)), val;
  }, `  State Override:
`).slice(0, -1);
}
var AccountStateConflictError, StateAssignmentConflictError, init_stateOverride = __esm({
  "node_modules/viem/_esm/errors/stateOverride.js"() {
    init_base();
    AccountStateConflictError = class extends BaseError2 {
      constructor({ address }) {
        super(`State for account "${address}" is set multiple times.`, {
          name: "AccountStateConflictError"
        });
      }
    }, StateAssignmentConflictError = class extends BaseError2 {
      constructor() {
        super("state and stateDiff are set on the same account.", {
          name: "StateAssignmentConflictError"
        });
      }
    };
  }
});

// node_modules/viem/_esm/errors/transaction.js
function prettyPrint(args) {
  let entries = Object.entries(args).map(([key, value]) => value === void 0 || value === !1 ? null : [key, value]).filter(Boolean), maxLength = entries.reduce((acc, [key]) => Math.max(acc, key.length), 0);
  return entries.map(([key, value]) => `  ${`${key}:`.padEnd(maxLength + 1)}  ${value}`).join(`
`);
}
var FeePayerNonceMismatchError, InvalidYParityError, InvalidSerializableTransactionError, TransactionExecutionError, TransactionNotFoundError, TransactionReceiptNotFoundError, TransactionReceiptRevertedError, WaitForTransactionReceiptTimeoutError, init_transaction = __esm({
  "node_modules/viem/_esm/errors/transaction.js"() {
    init_formatEther();
    init_formatGwei();
    init_base();
    FeePayerNonceMismatchError = class extends BaseError2 {
      constructor({ filledNonce, requestedNonce }) {
        super("The filled transaction nonce does not match the requested nonce.", {
          metaMessages: [
            `Requested Nonce: ${requestedNonce}`,
            `Filled Nonce: ${filledNonce}`
          ],
          name: "FeePayerNonceMismatchError"
        });
      }
    }, InvalidYParityError = class extends BaseError2 {
      constructor({ yParity }) {
        super(`Invalid \`yParity\` value "${yParity}". Expected 0 or 1.`, {
          name: "InvalidYParityError"
        });
      }
    }, InvalidSerializableTransactionError = class extends BaseError2 {
      constructor({ transaction }) {
        super("Cannot infer a transaction type from provided transaction.", {
          metaMessages: [
            "Provided Transaction:",
            "{",
            prettyPrint(transaction),
            "}",
            "",
            "To infer the type, either provide:",
            "- a `type` to the Transaction, or",
            "- an EIP-1559 Transaction with `maxFeePerGas`, or",
            "- an EIP-2930 Transaction with `gasPrice` & `accessList`, or",
            "- an EIP-4844 Transaction with `blobs`, `blobVersionedHashes`, `sidecars`, or",
            "- an EIP-7702 Transaction with `authorizationList`, or",
            "- a Legacy Transaction with `gasPrice`"
          ],
          name: "InvalidSerializableTransactionError"
        });
      }
    }, TransactionExecutionError = class extends BaseError2 {
      cause;
      constructor(cause, { account, docsPath: docsPath8, chain, data, gas, gasPrice, maxFeePerGas, maxPriorityFeePerGas, nonce, to, value }) {
        let prettyArgs = prettyPrint({
          chain: chain && `${chain?.name} (id: ${chain?.id})`,
          from: account?.address,
          to,
          value: typeof value < "u" && `${formatEther2(value)} ${chain?.nativeCurrency?.symbol || "ETH"}`,
          data,
          gas,
          gasPrice: typeof gasPrice < "u" && `${formatGwei2(gasPrice)} gwei`,
          maxFeePerGas: typeof maxFeePerGas < "u" && `${formatGwei2(maxFeePerGas)} gwei`,
          maxPriorityFeePerGas: typeof maxPriorityFeePerGas < "u" && `${formatGwei2(maxPriorityFeePerGas)} gwei`,
          nonce
        });
        super(cause.shortMessage, {
          cause,
          docsPath: docsPath8,
          metaMessages: [
            ...cause.metaMessages ? [...cause.metaMessages, " "] : [],
            "Request Arguments:",
            prettyArgs
          ].filter(Boolean),
          name: "TransactionExecutionError"
        }), this.cause = cause;
      }
    }, TransactionNotFoundError = class extends BaseError2 {
      constructor({ blockHash, blockNumber, blockTag, hash: hash3, index: index2 }) {
        let identifier = "Transaction";
        blockTag && index2 !== void 0 && (identifier = `Transaction at block time "${blockTag}" at index "${index2}"`), blockHash && index2 !== void 0 && (identifier = `Transaction at block hash "${blockHash}" at index "${index2}"`), blockNumber && index2 !== void 0 && (identifier = `Transaction at block number "${blockNumber}" at index "${index2}"`), hash3 && (identifier = `Transaction with hash "${hash3}"`), super(`${identifier} could not be found.`, {
          name: "TransactionNotFoundError"
        });
      }
    }, TransactionReceiptNotFoundError = class extends BaseError2 {
      constructor({ hash: hash3 }) {
        super(`Transaction receipt with hash "${hash3}" could not be found. The Transaction may not be processed on a block yet.`, {
          name: "TransactionReceiptNotFoundError"
        });
      }
    }, TransactionReceiptRevertedError = class extends BaseError2 {
      receipt;
      constructor({ receipt }) {
        super(`Transaction with hash "${receipt.transactionHash}" reverted.`, {
          metaMessages: [
            'The receipt marked the transaction as "reverted". This could mean that the function on the contract you are trying to call threw an error.',
            " ",
            "You can attempt to extract the revert reason by:",
            "- calling the `simulateContract` or `simulateCalls` Action with the `abi` and `functionName` of the contract",
            "- using the `call` Action with raw `data`"
          ],
          name: "TransactionReceiptRevertedError"
        }), this.receipt = receipt;
      }
    }, WaitForTransactionReceiptTimeoutError = class extends BaseError2 {
      constructor({ hash: hash3 }) {
        super(`Timed out while waiting for transaction with hash "${hash3}" to be confirmed.`, { name: "WaitForTransactionReceiptTimeoutError" });
      }
    };
  }
});

// node_modules/viem/_esm/errors/utils.js
function getAbortError(signal) {
  if (signal?.reason)
    return signal.reason;
  if (typeof DOMException == "function")
    return new DOMException("This operation was aborted", "AbortError");
  let error = new Error("This operation was aborted");
  return error.name = "AbortError", error;
}
function isAbortError(error) {
  return typeof error == "object" && error !== null && "name" in error && error.name === "AbortError";
}
var getContractAddress, getUrl, init_utils3 = __esm({
  "node_modules/viem/_esm/errors/utils.js"() {
    getContractAddress = (address) => address;
    getUrl = (url) => {
      try {
        let parsed = new URL(url);
        return !parsed.username && !parsed.password ? url : (parsed.username = "", parsed.password = "", parsed.toString());
      } catch {
        return url;
      }
    };
  }
});

// node_modules/viem/_esm/errors/contract.js
var CallExecutionError, ContractFunctionExecutionError, ContractFunctionRevertedError, ContractFunctionZeroDataError, CounterfactualDeploymentFailedError, RawContractError, init_contract = __esm({
  "node_modules/viem/_esm/errors/contract.js"() {
    init_parseAccount();
    init_solidity();
    init_decodeErrorResult();
    init_formatAbiItem2();
    init_formatAbiItemWithArgs();
    init_getAbiItem();
    init_formatEther();
    init_formatGwei();
    init_abi();
    init_base();
    init_stateOverride();
    init_transaction();
    init_utils3();
    CallExecutionError = class extends BaseError2 {
      cause;
      constructor(cause, { account: account_, docsPath: docsPath8, chain, data, gas, gasPrice, maxFeePerGas, maxPriorityFeePerGas, nonce, to, value, stateOverride }) {
        let account = account_ ? parseAccount(account_) : void 0, prettyArgs = prettyPrint({
          from: account?.address,
          to,
          value: typeof value < "u" && `${formatEther2(value)} ${chain?.nativeCurrency?.symbol || "ETH"}`,
          data,
          gas,
          gasPrice: typeof gasPrice < "u" && `${formatGwei2(gasPrice)} gwei`,
          maxFeePerGas: typeof maxFeePerGas < "u" && `${formatGwei2(maxFeePerGas)} gwei`,
          maxPriorityFeePerGas: typeof maxPriorityFeePerGas < "u" && `${formatGwei2(maxPriorityFeePerGas)} gwei`,
          nonce
        });
        stateOverride && (prettyArgs += `
${prettyStateOverride(stateOverride)}`), super(cause.shortMessage, {
          cause,
          docsPath: docsPath8,
          metaMessages: [
            ...cause.metaMessages ? [...cause.metaMessages, " "] : [],
            "Raw Call Arguments:",
            prettyArgs
          ].filter(Boolean),
          name: "CallExecutionError"
        }), this.cause = cause;
      }
    }, ContractFunctionExecutionError = class extends BaseError2 {
      abi;
      args;
      cause;
      contractAddress;
      formattedArgs;
      functionName;
      sender;
      constructor(cause, { abi: abi2, args, contractAddress, docsPath: docsPath8, functionName, sender }) {
        let abiItem = getAbiItem({ abi: abi2, args, name: functionName }), formattedArgs = abiItem ? formatAbiItemWithArgs({
          abiItem,
          args,
          includeFunctionName: !1,
          includeName: !1
        }) : void 0, functionWithParams = abiItem ? formatAbiItem2(abiItem, { includeName: !0 }) : void 0, prettyArgs = prettyPrint({
          address: contractAddress && getContractAddress(contractAddress),
          function: functionWithParams,
          args: formattedArgs && formattedArgs !== "()" && `${[...Array(functionName?.length ?? 0).keys()].map(() => " ").join("")}${formattedArgs}`,
          sender
        });
        super(cause.shortMessage || `An unknown error occurred while executing the contract function "${functionName}".`, {
          cause,
          docsPath: docsPath8,
          metaMessages: [
            ...cause.metaMessages ? [...cause.metaMessages, " "] : [],
            prettyArgs && "Contract Call:",
            prettyArgs
          ].filter(Boolean),
          name: "ContractFunctionExecutionError"
        }), this.abi = abi2, this.args = args, this.cause = cause, this.contractAddress = contractAddress, this.functionName = functionName, this.sender = sender;
      }
    }, ContractFunctionRevertedError = class extends BaseError2 {
      data;
      raw;
      reason;
      signature;
      constructor({ abi: abi2, data, functionName, message, cause: error }) {
        let cause, decodedData, metaMessages, reason;
        if (data && data !== "0x")
          try {
            decodedData = decodeErrorResult({ abi: abi2, data, cause: error });
            let { abiItem, errorName, args: errorArgs } = decodedData;
            if (errorName === "Error")
              reason = errorArgs[0];
            else if (errorName === "Panic") {
              let [firstArg] = errorArgs;
              reason = panicReasons[firstArg];
            } else {
              let errorWithParams = abiItem ? formatAbiItem2(abiItem, { includeName: !0 }) : void 0, formattedArgs = abiItem && errorArgs ? formatAbiItemWithArgs({
                abiItem,
                args: errorArgs,
                includeFunctionName: !1,
                includeName: !1
              }) : void 0;
              metaMessages = [
                errorWithParams ? `Error: ${errorWithParams}` : "",
                formattedArgs && formattedArgs !== "()" ? `       ${[...Array(errorName?.length ?? 0).keys()].map(() => " ").join("")}${formattedArgs}` : ""
              ];
            }
          } catch (err) {
            cause = err;
          }
        else message && (reason = message);
        let signature;
        cause instanceof AbiErrorSignatureNotFoundError && (signature = cause.signature, metaMessages = [
          `Unable to decode signature "${signature}" as it was not found on the provided ABI.`,
          "Make sure you are using the correct ABI and that the error exists on it.",
          `You can look up the decoded signature here: https://4byte.sourcify.dev/?q=${signature}.`
        ]), super(reason && reason !== "execution reverted" || signature ? [
          `The contract function "${functionName}" reverted with the following ${signature ? "signature" : "reason"}:`,
          reason || signature
        ].join(`
`) : `The contract function "${functionName}" reverted.`, {
          cause: cause ?? error,
          metaMessages,
          name: "ContractFunctionRevertedError"
        }), this.data = decodedData, this.raw = data, this.reason = reason, this.signature = signature;
      }
    }, ContractFunctionZeroDataError = class extends BaseError2 {
      constructor({ functionName, cause }) {
        super(`The contract function "${functionName}" returned no data ("0x").`, {
          metaMessages: [
            "This could be due to any of the following:",
            `  - The contract does not have the function "${functionName}",`,
            "  - The parameters passed to the contract function may be invalid, or",
            "  - The address is not a contract."
          ],
          name: "ContractFunctionZeroDataError",
          cause
        });
      }
    }, CounterfactualDeploymentFailedError = class extends BaseError2 {
      constructor({ factory }) {
        super(`Deployment for counterfactual contract call failed${factory ? ` for factory "${factory}".` : ""}`, {
          metaMessages: [
            "Please ensure:",
            "- The `factory` is a valid contract deployment factory (ie. Create2 Factory, ERC-4337 Factory, etc).",
            "- The `factoryData` is a valid encoded function call for contract deployment function on the factory."
          ],
          name: "CounterfactualDeploymentFailedError"
        });
      }
    }, RawContractError = class extends BaseError2 {
      code = 3;
      data;
      constructor({ data, message }) {
        super(message || "", { name: "RawContractError" }), this.data = data;
      }
    };
  }
});

// node_modules/viem/_esm/errors/request.js
var HttpRequestError, ResponseBodyTooLargeError, RpcRequestError, TimeoutError, init_request = __esm({
  "node_modules/viem/_esm/errors/request.js"() {
    init_stringify();
    init_base();
    init_utils3();
    HttpRequestError = class extends BaseError2 {
      body;
      headers;
      status;
      url;
      constructor({ body, cause, details, headers, status, url }) {
        super("HTTP request failed.", {
          cause,
          details,
          metaMessages: [
            status && `Status: ${status}`,
            `URL: ${getUrl(url)}`,
            body && `Request body: ${stringify(body)}`
          ].filter(Boolean),
          name: "HttpRequestError"
        }), this.body = body, this.headers = headers, this.status = status, this.url = url;
      }
    }, ResponseBodyTooLargeError = class extends BaseError2 {
      maxSize;
      size;
      constructor({ maxSize, size: size4 }) {
        super("HTTP response body exceeded the size limit.", {
          metaMessages: [`Max: ${maxSize} bytes`, `Received: ${size4} bytes`],
          name: "ResponseBodyTooLargeError"
        }), this.maxSize = maxSize, this.size = size4;
      }
    }, RpcRequestError = class extends BaseError2 {
      code;
      data;
      /** Response headers, when the error came from a non-2xx HTTP response. */
      headers;
      /** Response status, when the error came from a non-2xx HTTP response. */
      status;
      url;
      constructor({ body, error, headers, status, url }) {
        super("RPC Request failed.", {
          cause: error,
          details: error.message,
          metaMessages: [
            status && `Status: ${status}`,
            `URL: ${getUrl(url)}`,
            `Request body: ${stringify(body)}`
          ].filter(Boolean),
          name: "RpcRequestError"
        }), this.code = error.code, this.data = error.data, this.headers = headers, this.status = status, this.url = url;
      }
    }, TimeoutError = class extends BaseError2 {
      url;
      constructor({ body, url }) {
        super("The request took too long to respond.", {
          details: "The request timed out.",
          metaMessages: [`URL: ${getUrl(url)}`, `Request body: ${stringify(body)}`],
          name: "TimeoutError"
        }), this.url = url;
      }
    };
  }
});

// node_modules/viem/_esm/errors/rpc.js
var unknownErrorCode, RpcError, ProviderRpcError, ParseRpcError, InvalidRequestRpcError, MethodNotFoundRpcError, InvalidParamsRpcError, InternalRpcError, InvalidInputRpcError, ResourceNotFoundRpcError, ResourceUnavailableRpcError, TransactionRejectedRpcError, MethodNotSupportedRpcError, LimitExceededRpcError, JsonRpcVersionUnsupportedError, UserRejectedRequestError, UnauthorizedProviderError, UnsupportedProviderMethodError, ProviderDisconnectedError, ChainDisconnectedError, SwitchChainError, UnsupportedNonOptionalCapabilityError, UnsupportedChainIdError, DuplicateIdError, UnknownBundleIdError, BundleTooLargeError, AtomicReadyWalletRejectedUpgradeError, AtomicityNotSupportedError, WalletConnectSessionSettlementError, UnknownRpcError, init_rpc = __esm({
  "node_modules/viem/_esm/errors/rpc.js"() {
    init_base();
    init_request();
    unknownErrorCode = -1, RpcError = class extends BaseError2 {
      code;
      constructor(cause, { code, docsPath: docsPath8, metaMessages, name, shortMessage }) {
        super(shortMessage, {
          cause,
          docsPath: docsPath8,
          metaMessages: metaMessages || cause?.metaMessages,
          name: name || "RpcError"
        }), this.name = name || cause.name, this.code = cause instanceof RpcRequestError ? cause.code : code ?? unknownErrorCode;
      }
    }, ProviderRpcError = class extends RpcError {
      data;
      constructor(cause, options) {
        super(cause, options), this.data = options.data;
      }
    }, ParseRpcError = class _ParseRpcError extends RpcError {
      static code = -32700;
      constructor(cause) {
        super(cause, {
          code: _ParseRpcError.code,
          name: "ParseRpcError",
          shortMessage: "Invalid JSON was received by the server. An error occurred on the server while parsing the JSON text."
        });
      }
    }, InvalidRequestRpcError = class _InvalidRequestRpcError extends RpcError {
      static code = -32600;
      constructor(cause) {
        super(cause, {
          code: _InvalidRequestRpcError.code,
          name: "InvalidRequestRpcError",
          shortMessage: "JSON is not a valid request object."
        });
      }
    }, MethodNotFoundRpcError = class _MethodNotFoundRpcError extends RpcError {
      static code = -32601;
      constructor(cause, { method } = {}) {
        super(cause, {
          code: _MethodNotFoundRpcError.code,
          name: "MethodNotFoundRpcError",
          shortMessage: `The method${method ? ` "${method}"` : ""} does not exist / is not available.`
        });
      }
    }, InvalidParamsRpcError = class _InvalidParamsRpcError extends RpcError {
      static code = -32602;
      constructor(cause) {
        super(cause, {
          code: _InvalidParamsRpcError.code,
          name: "InvalidParamsRpcError",
          shortMessage: [
            "Invalid parameters were provided to the RPC method.",
            "Double check you have provided the correct parameters."
          ].join(`
`)
        });
      }
    }, InternalRpcError = class _InternalRpcError extends RpcError {
      static code = -32603;
      constructor(cause) {
        super(cause, {
          code: _InternalRpcError.code,
          name: "InternalRpcError",
          shortMessage: "An internal error was received."
        });
      }
    }, InvalidInputRpcError = class _InvalidInputRpcError extends RpcError {
      static code = -32e3;
      constructor(cause) {
        super(cause, {
          code: _InvalidInputRpcError.code,
          name: "InvalidInputRpcError",
          shortMessage: [
            "Missing or invalid parameters.",
            "Double check you have provided the correct parameters."
          ].join(`
`)
        });
      }
    }, ResourceNotFoundRpcError = class _ResourceNotFoundRpcError extends RpcError {
      name = "ResourceNotFoundRpcError";
      static code = -32001;
      constructor(cause) {
        super(cause, {
          code: _ResourceNotFoundRpcError.code,
          name: "ResourceNotFoundRpcError",
          shortMessage: "Requested resource not found."
        });
      }
    }, ResourceUnavailableRpcError = class _ResourceUnavailableRpcError extends RpcError {
      static code = -32002;
      constructor(cause) {
        super(cause, {
          code: _ResourceUnavailableRpcError.code,
          name: "ResourceUnavailableRpcError",
          shortMessage: "Requested resource not available."
        });
      }
    }, TransactionRejectedRpcError = class _TransactionRejectedRpcError extends RpcError {
      static code = -32003;
      constructor(cause) {
        super(cause, {
          code: _TransactionRejectedRpcError.code,
          name: "TransactionRejectedRpcError",
          shortMessage: "Transaction creation failed."
        });
      }
    }, MethodNotSupportedRpcError = class _MethodNotSupportedRpcError extends RpcError {
      static code = -32004;
      constructor(cause, { method } = {}) {
        super(cause, {
          code: _MethodNotSupportedRpcError.code,
          name: "MethodNotSupportedRpcError",
          shortMessage: `Method${method ? ` "${method}"` : ""} is not supported.`
        });
      }
    }, LimitExceededRpcError = class _LimitExceededRpcError extends RpcError {
      static code = -32005;
      constructor(cause) {
        super(cause, {
          code: _LimitExceededRpcError.code,
          name: "LimitExceededRpcError",
          shortMessage: "Request exceeds defined limit."
        });
      }
    }, JsonRpcVersionUnsupportedError = class _JsonRpcVersionUnsupportedError extends RpcError {
      static code = -32006;
      constructor(cause) {
        super(cause, {
          code: _JsonRpcVersionUnsupportedError.code,
          name: "JsonRpcVersionUnsupportedError",
          shortMessage: "Version of JSON-RPC protocol is not supported."
        });
      }
    }, UserRejectedRequestError = class _UserRejectedRequestError extends ProviderRpcError {
      static code = 4001;
      constructor(cause) {
        super(cause, {
          code: _UserRejectedRequestError.code,
          name: "UserRejectedRequestError",
          shortMessage: "User rejected the request."
        });
      }
    }, UnauthorizedProviderError = class _UnauthorizedProviderError extends ProviderRpcError {
      static code = 4100;
      constructor(cause) {
        super(cause, {
          code: _UnauthorizedProviderError.code,
          name: "UnauthorizedProviderError",
          shortMessage: "The requested method and/or account has not been authorized by the user."
        });
      }
    }, UnsupportedProviderMethodError = class _UnsupportedProviderMethodError extends ProviderRpcError {
      static code = 4200;
      constructor(cause, { method } = {}) {
        super(cause, {
          code: _UnsupportedProviderMethodError.code,
          name: "UnsupportedProviderMethodError",
          shortMessage: `The Provider does not support the requested method${method ? ` " ${method}"` : ""}.`
        });
      }
    }, ProviderDisconnectedError = class _ProviderDisconnectedError extends ProviderRpcError {
      static code = 4900;
      constructor(cause) {
        super(cause, {
          code: _ProviderDisconnectedError.code,
          name: "ProviderDisconnectedError",
          shortMessage: "The Provider is disconnected from all chains."
        });
      }
    }, ChainDisconnectedError = class _ChainDisconnectedError extends ProviderRpcError {
      static code = 4901;
      constructor(cause) {
        super(cause, {
          code: _ChainDisconnectedError.code,
          name: "ChainDisconnectedError",
          shortMessage: "The Provider is not connected to the requested chain."
        });
      }
    }, SwitchChainError = class _SwitchChainError extends ProviderRpcError {
      static code = 4902;
      constructor(cause) {
        super(cause, {
          code: _SwitchChainError.code,
          name: "SwitchChainError",
          shortMessage: "An error occurred when attempting to switch chain."
        });
      }
    }, UnsupportedNonOptionalCapabilityError = class _UnsupportedNonOptionalCapabilityError extends ProviderRpcError {
      static code = 5700;
      constructor(cause) {
        super(cause, {
          code: _UnsupportedNonOptionalCapabilityError.code,
          name: "UnsupportedNonOptionalCapabilityError",
          shortMessage: "This Wallet does not support a capability that was not marked as optional."
        });
      }
    }, UnsupportedChainIdError = class _UnsupportedChainIdError extends ProviderRpcError {
      static code = 5710;
      constructor(cause) {
        super(cause, {
          code: _UnsupportedChainIdError.code,
          name: "UnsupportedChainIdError",
          shortMessage: "This Wallet does not support the requested chain ID."
        });
      }
    }, DuplicateIdError = class _DuplicateIdError extends ProviderRpcError {
      static code = 5720;
      constructor(cause) {
        super(cause, {
          code: _DuplicateIdError.code,
          name: "DuplicateIdError",
          shortMessage: "There is already a bundle submitted with this ID."
        });
      }
    }, UnknownBundleIdError = class _UnknownBundleIdError extends ProviderRpcError {
      static code = 5730;
      constructor(cause) {
        super(cause, {
          code: _UnknownBundleIdError.code,
          name: "UnknownBundleIdError",
          shortMessage: "This bundle id is unknown / has not been submitted"
        });
      }
    }, BundleTooLargeError = class _BundleTooLargeError extends ProviderRpcError {
      static code = 5740;
      constructor(cause) {
        super(cause, {
          code: _BundleTooLargeError.code,
          name: "BundleTooLargeError",
          shortMessage: "The call bundle is too large for the Wallet to process."
        });
      }
    }, AtomicReadyWalletRejectedUpgradeError = class _AtomicReadyWalletRejectedUpgradeError extends ProviderRpcError {
      static code = 5750;
      constructor(cause) {
        super(cause, {
          code: _AtomicReadyWalletRejectedUpgradeError.code,
          name: "AtomicReadyWalletRejectedUpgradeError",
          shortMessage: "The Wallet can support atomicity after an upgrade, but the user rejected the upgrade."
        });
      }
    }, AtomicityNotSupportedError = class _AtomicityNotSupportedError extends ProviderRpcError {
      static code = 5760;
      constructor(cause) {
        super(cause, {
          code: _AtomicityNotSupportedError.code,
          name: "AtomicityNotSupportedError",
          shortMessage: "The wallet does not support atomic execution but the request requires it."
        });
      }
    }, WalletConnectSessionSettlementError = class _WalletConnectSessionSettlementError extends ProviderRpcError {
      static code = 7e3;
      constructor(cause) {
        super(cause, {
          code: _WalletConnectSessionSettlementError.code,
          name: "WalletConnectSessionSettlementError",
          shortMessage: "WalletConnect session settlement failed."
        });
      }
    }, UnknownRpcError = class extends RpcError {
      constructor(cause) {
        super(cause, {
          name: "UnknownRpcError",
          shortMessage: "An unknown RPC error occurred."
        });
      }
    };
  }
});

// node_modules/viem/_esm/utils/errors/getContractError.js
function getContractError(err, { abi: abi2, address, args, docsPath: docsPath8, functionName, sender }) {
  let error = err instanceof RawContractError ? err : err instanceof BaseError2 ? err.walk((err2) => typeof err2 == "object" && err2 !== null && "data" in err2) || err.walk() : {}, { code, data, details, message, shortMessage } = error, cause = err instanceof AbiDecodingZeroDataError ? new ContractFunctionZeroDataError({ functionName, cause: err }) : [EXECUTION_REVERTED_ERROR_CODE, InternalRpcError.code].includes(code) && (data || details || message || shortMessage) || code === InvalidInputRpcError.code && details === "execution reverted" && data ? new ContractFunctionRevertedError({
    abi: abi2,
    data: typeof data == "object" ? data.data : data,
    functionName,
    message: error instanceof RpcRequestError ? details : shortMessage ?? message,
    cause: err
  }) : err;
  return new ContractFunctionExecutionError(cause, {
    abi: abi2,
    args,
    contractAddress: address,
    docsPath: docsPath8,
    functionName,
    sender
  });
}
var EXECUTION_REVERTED_ERROR_CODE, init_getContractError = __esm({
  "node_modules/viem/_esm/utils/errors/getContractError.js"() {
    init_abi();
    init_base();
    init_contract();
    init_request();
    init_rpc();
    EXECUTION_REVERTED_ERROR_CODE = 3;
  }
});

// node_modules/viem/_esm/accounts/utils/publicKeyToAddress.js
function publicKeyToAddress(publicKey) {
  if (publicKey.length !== 132 || !publicKey.startsWith("0x04"))
    throw new InvalidPublicKeyError({ publicKey });
  let address = keccak256(`0x${publicKey.substring(4)}`).substring(26);
  return checksumAddress(`0x${address}`);
}
var InvalidPublicKeyError, init_publicKeyToAddress = __esm({
  "node_modules/viem/_esm/accounts/utils/publicKeyToAddress.js"() {
    init_base();
    init_getAddress();
    init_keccak256();
    InvalidPublicKeyError = class extends BaseError2 {
      constructor({ publicKey }) {
        super(`Public key "${publicKey}" is invalid.`, {
          metaMessages: [
            "- Public key must be uncompressed: 65 bytes with a `0x04` prefix."
          ],
          name: "publicKeyToAddress.InvalidPublicKeyError"
        });
      }
    };
  }
});

// node_modules/@noble/hashes/esm/_md.js
function setBigUint64(view, byteOffset, value, isLE2) {
  if (typeof view.setBigUint64 == "function")
    return view.setBigUint64(byteOffset, value, isLE2);
  let _32n2 = BigInt(32), _u32_max = BigInt(4294967295), wh = Number(value >> _32n2 & _u32_max), wl = Number(value & _u32_max), h = isLE2 ? 4 : 0, l = isLE2 ? 0 : 4;
  view.setUint32(byteOffset + h, wh, isLE2), view.setUint32(byteOffset + l, wl, isLE2);
}
function Chi(a, b, c) {
  return a & b ^ ~a & c;
}
function Maj(a, b, c) {
  return a & b ^ a & c ^ b & c;
}
var HashMD, SHA256_IV, init_md = __esm({
  "node_modules/@noble/hashes/esm/_md.js"() {
    init_utils2();
    HashMD = class extends Hash {
      constructor(blockLen, outputLen, padOffset, isLE2) {
        super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = blockLen, this.outputLen = outputLen, this.padOffset = padOffset, this.isLE = isLE2, this.buffer = new Uint8Array(blockLen), this.view = createView(this.buffer);
      }
      update(data) {
        aexists(this), data = toBytes2(data), abytes(data);
        let { view, buffer: buffer2, blockLen } = this, len = data.length;
        for (let pos = 0; pos < len; ) {
          let take = Math.min(blockLen - this.pos, len - pos);
          if (take === blockLen) {
            let dataView = createView(data);
            for (; blockLen <= len - pos; pos += blockLen)
              this.process(dataView, pos);
            continue;
          }
          buffer2.set(data.subarray(pos, pos + take), this.pos), this.pos += take, pos += take, this.pos === blockLen && (this.process(view, 0), this.pos = 0);
        }
        return this.length += data.length, this.roundClean(), this;
      }
      digestInto(out) {
        aexists(this), aoutput(out, this), this.finished = !0;
        let { buffer: buffer2, view, blockLen, isLE: isLE2 } = this, { pos } = this;
        buffer2[pos++] = 128, clean(this.buffer.subarray(pos)), this.padOffset > blockLen - pos && (this.process(view, 0), pos = 0);
        for (let i = pos; i < blockLen; i++)
          buffer2[i] = 0;
        setBigUint64(view, blockLen - 8, BigInt(this.length * 8), isLE2), this.process(view, 0);
        let oview = createView(out), len = this.outputLen;
        if (len % 4)
          throw new Error("_sha2: outputLen should be aligned to 32bit");
        let outLen = len / 4, state = this.get();
        if (outLen > state.length)
          throw new Error("_sha2: outputLen bigger than state");
        for (let i = 0; i < outLen; i++)
          oview.setUint32(4 * i, state[i], isLE2);
      }
      digest() {
        let { buffer: buffer2, outputLen } = this;
        this.digestInto(buffer2);
        let res = buffer2.slice(0, outputLen);
        return this.destroy(), res;
      }
      _cloneInto(to) {
        to || (to = new this.constructor()), to.set(...this.get());
        let { blockLen, buffer: buffer2, length, finished, destroyed, pos } = this;
        return to.destroyed = destroyed, to.finished = finished, to.length = length, to.pos = pos, length % blockLen && to.buffer.set(buffer2), to;
      }
      clone() {
        return this._cloneInto();
      }
    }, SHA256_IV = /* @__PURE__ */ Uint32Array.from([
      1779033703,
      3144134277,
      1013904242,
      2773480762,
      1359893119,
      2600822924,
      528734635,
      1541459225
    ]);
  }
});

// node_modules/@noble/hashes/esm/sha2.js
var SHA256_K, SHA256_W, SHA256, sha256, init_sha2 = __esm({
  "node_modules/@noble/hashes/esm/sha2.js"() {
    init_md();
    init_utils2();
    SHA256_K = /* @__PURE__ */ Uint32Array.from([
      1116352408,
      1899447441,
      3049323471,
      3921009573,
      961987163,
      1508970993,
      2453635748,
      2870763221,
      3624381080,
      310598401,
      607225278,
      1426881987,
      1925078388,
      2162078206,
      2614888103,
      3248222580,
      3835390401,
      4022224774,
      264347078,
      604807628,
      770255983,
      1249150122,
      1555081692,
      1996064986,
      2554220882,
      2821834349,
      2952996808,
      3210313671,
      3336571891,
      3584528711,
      113926993,
      338241895,
      666307205,
      773529912,
      1294757372,
      1396182291,
      1695183700,
      1986661051,
      2177026350,
      2456956037,
      2730485921,
      2820302411,
      3259730800,
      3345764771,
      3516065817,
      3600352804,
      4094571909,
      275423344,
      430227734,
      506948616,
      659060556,
      883997877,
      958139571,
      1322822218,
      1537002063,
      1747873779,
      1955562222,
      2024104815,
      2227730452,
      2361852424,
      2428436474,
      2756734187,
      3204031479,
      3329325298
    ]), SHA256_W = /* @__PURE__ */ new Uint32Array(64), SHA256 = class extends HashMD {
      constructor(outputLen = 32) {
        super(64, outputLen, 8, !1), this.A = SHA256_IV[0] | 0, this.B = SHA256_IV[1] | 0, this.C = SHA256_IV[2] | 0, this.D = SHA256_IV[3] | 0, this.E = SHA256_IV[4] | 0, this.F = SHA256_IV[5] | 0, this.G = SHA256_IV[6] | 0, this.H = SHA256_IV[7] | 0;
      }
      get() {
        let { A, B, C, D, E, F, G, H } = this;
        return [A, B, C, D, E, F, G, H];
      }
      // prettier-ignore
      set(A, B, C, D, E, F, G, H) {
        this.A = A | 0, this.B = B | 0, this.C = C | 0, this.D = D | 0, this.E = E | 0, this.F = F | 0, this.G = G | 0, this.H = H | 0;
      }
      process(view, offset) {
        for (let i = 0; i < 16; i++, offset += 4)
          SHA256_W[i] = view.getUint32(offset, !1);
        for (let i = 16; i < 64; i++) {
          let W15 = SHA256_W[i - 15], W2 = SHA256_W[i - 2], s0 = rotr(W15, 7) ^ rotr(W15, 18) ^ W15 >>> 3, s1 = rotr(W2, 17) ^ rotr(W2, 19) ^ W2 >>> 10;
          SHA256_W[i] = s1 + SHA256_W[i - 7] + s0 + SHA256_W[i - 16] | 0;
        }
        let { A, B, C, D, E, F, G, H } = this;
        for (let i = 0; i < 64; i++) {
          let sigma1 = rotr(E, 6) ^ rotr(E, 11) ^ rotr(E, 25), T12 = H + sigma1 + Chi(E, F, G) + SHA256_K[i] + SHA256_W[i] | 0, T2 = (rotr(A, 2) ^ rotr(A, 13) ^ rotr(A, 22)) + Maj(A, B, C) | 0;
          H = G, G = F, F = E, E = D + T12 | 0, D = C, C = B, B = A, A = T12 + T2 | 0;
        }
        A = A + this.A | 0, B = B + this.B | 0, C = C + this.C | 0, D = D + this.D | 0, E = E + this.E | 0, F = F + this.F | 0, G = G + this.G | 0, H = H + this.H | 0, this.set(A, B, C, D, E, F, G, H);
      }
      roundClean() {
        clean(SHA256_W);
      }
      destroy() {
        this.set(0, 0, 0, 0, 0, 0, 0, 0), clean(this.buffer);
      }
    }, sha256 = /* @__PURE__ */ createHasher(() => new SHA256());
  }
});

// node_modules/@noble/hashes/esm/hmac.js
var HMAC, hmac, init_hmac = __esm({
  "node_modules/@noble/hashes/esm/hmac.js"() {
    init_utils2();
    HMAC = class extends Hash {
      constructor(hash3, _key) {
        super(), this.finished = !1, this.destroyed = !1, ahash(hash3);
        let key = toBytes2(_key);
        if (this.iHash = hash3.create(), typeof this.iHash.update != "function")
          throw new Error("Expected instance of class which extends utils.Hash");
        this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
        let blockLen = this.blockLen, pad4 = new Uint8Array(blockLen);
        pad4.set(key.length > blockLen ? hash3.create().update(key).digest() : key);
        for (let i = 0; i < pad4.length; i++)
          pad4[i] ^= 54;
        this.iHash.update(pad4), this.oHash = hash3.create();
        for (let i = 0; i < pad4.length; i++)
          pad4[i] ^= 106;
        this.oHash.update(pad4), clean(pad4);
      }
      update(buf) {
        return aexists(this), this.iHash.update(buf), this;
      }
      digestInto(out) {
        aexists(this), abytes(out, this.outputLen), this.finished = !0, this.iHash.digestInto(out), this.oHash.update(out), this.oHash.digestInto(out), this.destroy();
      }
      digest() {
        let out = new Uint8Array(this.oHash.outputLen);
        return this.digestInto(out), out;
      }
      _cloneInto(to) {
        to || (to = Object.create(Object.getPrototypeOf(this), {}));
        let { oHash, iHash, finished, destroyed, blockLen, outputLen } = this;
        return to = to, to.finished = finished, to.destroyed = destroyed, to.blockLen = blockLen, to.outputLen = outputLen, to.oHash = oHash._cloneInto(to.oHash), to.iHash = iHash._cloneInto(to.iHash), to;
      }
      clone() {
        return this._cloneInto();
      }
      destroy() {
        this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
      }
    }, hmac = (hash3, key, message) => new HMAC(hash3, key).update(message).digest();
    hmac.create = (hash3, key) => new HMAC(hash3, key);
  }
});

// node_modules/@noble/curves/esm/abstract/utils.js
function isBytes2(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
}
function abytes2(item) {
  if (!isBytes2(item))
    throw new Error("Uint8Array expected");
}
function abool(title, value) {
  if (typeof value != "boolean")
    throw new Error(title + " boolean expected, got " + value);
}
function numberToHexUnpadded(num2) {
  let hex = num2.toString(16);
  return hex.length & 1 ? "0" + hex : hex;
}
function hexToNumber2(hex) {
  if (typeof hex != "string")
    throw new Error("hex string expected, got " + typeof hex);
  return hex === "" ? _0n2 : BigInt("0x" + hex);
}
function bytesToHex2(bytes) {
  if (abytes2(bytes), hasHexBuiltin)
    return bytes.toHex();
  let hex = "";
  for (let i = 0; i < bytes.length; i++)
    hex += hexes2[bytes[i]];
  return hex;
}
function asciiToBase16(ch) {
  if (ch >= asciis._0 && ch <= asciis._9)
    return ch - asciis._0;
  if (ch >= asciis.A && ch <= asciis.F)
    return ch - (asciis.A - 10);
  if (ch >= asciis.a && ch <= asciis.f)
    return ch - (asciis.a - 10);
}
function hexToBytes2(hex) {
  if (typeof hex != "string")
    throw new Error("hex string expected, got " + typeof hex);
  if (hasHexBuiltin)
    return Uint8Array.fromHex(hex);
  let hl = hex.length, al = hl / 2;
  if (hl % 2)
    throw new Error("hex string expected, got unpadded hex of length " + hl);
  let array = new Uint8Array(al);
  for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
    let n1 = asciiToBase16(hex.charCodeAt(hi)), n2 = asciiToBase16(hex.charCodeAt(hi + 1));
    if (n1 === void 0 || n2 === void 0) {
      let char = hex[hi] + hex[hi + 1];
      throw new Error('hex string expected, got non-hex character "' + char + '" at index ' + hi);
    }
    array[ai] = n1 * 16 + n2;
  }
  return array;
}
function bytesToNumberBE(bytes) {
  return hexToNumber2(bytesToHex2(bytes));
}
function bytesToNumberLE(bytes) {
  return abytes2(bytes), hexToNumber2(bytesToHex2(Uint8Array.from(bytes).reverse()));
}
function numberToBytesBE(n, len) {
  return hexToBytes2(n.toString(16).padStart(len * 2, "0"));
}
function numberToBytesLE(n, len) {
  return numberToBytesBE(n, len).reverse();
}
function ensureBytes(title, hex, expectedLength) {
  let res;
  if (typeof hex == "string")
    try {
      res = hexToBytes2(hex);
    } catch (e) {
      throw new Error(title + " must be hex string or Uint8Array, cause: " + e);
    }
  else if (isBytes2(hex))
    res = Uint8Array.from(hex);
  else
    throw new Error(title + " must be hex string or Uint8Array");
  let len = res.length;
  if (typeof expectedLength == "number" && len !== expectedLength)
    throw new Error(title + " of length " + expectedLength + " expected, got " + len);
  return res;
}
function concatBytes3(...arrays) {
  let sum = 0;
  for (let i = 0; i < arrays.length; i++) {
    let a = arrays[i];
    abytes2(a), sum += a.length;
  }
  let res = new Uint8Array(sum);
  for (let i = 0, pad4 = 0; i < arrays.length; i++) {
    let a = arrays[i];
    res.set(a, pad4), pad4 += a.length;
  }
  return res;
}
function utf8ToBytes2(str) {
  if (typeof str != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(str));
}
function inRange(n, min, max) {
  return isPosBig(n) && isPosBig(min) && isPosBig(max) && min <= n && n < max;
}
function aInRange(title, n, min, max) {
  if (!inRange(n, min, max))
    throw new Error("expected valid " + title + ": " + min + " <= n < " + max + ", got " + n);
}
function bitLen(n) {
  let len;
  for (len = 0; n > _0n2; n >>= _1n2, len += 1)
    ;
  return len;
}
function createHmacDrbg(hashLen, qByteLen, hmacFn) {
  if (typeof hashLen != "number" || hashLen < 2)
    throw new Error("hashLen must be a number");
  if (typeof qByteLen != "number" || qByteLen < 2)
    throw new Error("qByteLen must be a number");
  if (typeof hmacFn != "function")
    throw new Error("hmacFn must be a function");
  let v = u8n(hashLen), k = u8n(hashLen), i = 0, reset = () => {
    v.fill(1), k.fill(0), i = 0;
  }, h = (...b) => hmacFn(k, v, ...b), reseed = (seed = u8n(0)) => {
    k = h(u8fr([0]), seed), v = h(), seed.length !== 0 && (k = h(u8fr([1]), seed), v = h());
  }, gen2 = () => {
    if (i++ >= 1e3)
      throw new Error("drbg: tried 1000 values");
    let len = 0, out = [];
    for (; len < qByteLen; ) {
      v = h();
      let sl = v.slice();
      out.push(sl), len += v.length;
    }
    return concatBytes3(...out);
  };
  return (seed, pred) => {
    reset(), reseed(seed);
    let res;
    for (; !(res = pred(gen2())); )
      reseed();
    return reset(), res;
  };
}
function validateObject(object, validators, optValidators = {}) {
  let checkField = (fieldName, type, isOptional) => {
    let checkVal = validatorFns[type];
    if (typeof checkVal != "function")
      throw new Error("invalid validator function");
    let val = object[fieldName];
    if (!(isOptional && val === void 0) && !checkVal(val, object))
      throw new Error("param " + String(fieldName) + " is invalid. Expected " + type + ", got " + val);
  };
  for (let [fieldName, type] of Object.entries(validators))
    checkField(fieldName, type, !1);
  for (let [fieldName, type] of Object.entries(optValidators))
    checkField(fieldName, type, !0);
  return object;
}
function memoized(fn) {
  let map = /* @__PURE__ */ new WeakMap();
  return (arg, ...args) => {
    let val = map.get(arg);
    if (val !== void 0)
      return val;
    let computed = fn(arg, ...args);
    return map.set(arg, computed), computed;
  };
}
var _0n2, _1n2, hasHexBuiltin, hexes2, asciis, isPosBig, bitMask, u8n, u8fr, validatorFns, init_utils4 = __esm({
  "node_modules/@noble/curves/esm/abstract/utils.js"() {
    _0n2 = /* @__PURE__ */ BigInt(0), _1n2 = /* @__PURE__ */ BigInt(1);
    hasHexBuiltin = // @ts-ignore
    typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", hexes2 = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, "0"));
    asciis = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
    isPosBig = (n) => typeof n == "bigint" && _0n2 <= n;
    bitMask = (n) => (_1n2 << BigInt(n)) - _1n2, u8n = (len) => new Uint8Array(len), u8fr = (arr) => Uint8Array.from(arr);
    validatorFns = {
      bigint: (val) => typeof val == "bigint",
      function: (val) => typeof val == "function",
      boolean: (val) => typeof val == "boolean",
      string: (val) => typeof val == "string",
      stringOrUint8Array: (val) => typeof val == "string" || isBytes2(val),
      isSafeInteger: (val) => Number.isSafeInteger(val),
      array: (val) => Array.isArray(val),
      field: (val, object) => object.Fp.isValid(val),
      hash: (val) => typeof val == "function" && Number.isSafeInteger(val.outputLen)
    };
  }
});

// node_modules/@noble/curves/esm/abstract/modular.js
function mod(a, b) {
  let result = a % b;
  return result >= _0n3 ? result : b + result;
}
function pow2(x, power, modulo) {
  let res = x;
  for (; power-- > _0n3; )
    res *= res, res %= modulo;
  return res;
}
function invert(number, modulo) {
  if (number === _0n3)
    throw new Error("invert: expected non-zero number");
  if (modulo <= _0n3)
    throw new Error("invert: expected positive modulus, got " + modulo);
  let a = mod(number, modulo), b = modulo, x = _0n3, y = _1n3, u = _1n3, v = _0n3;
  for (; a !== _0n3; ) {
    let q = b / a, r = b % a, m = x - u * q, n = y - v * q;
    b = a, a = r, x = u, y = v, u = m, v = n;
  }
  if (b !== _1n3)
    throw new Error("invert: does not exist");
  return mod(x, modulo);
}
function sqrt3mod4(Fp, n) {
  let p1div4 = (Fp.ORDER + _1n3) / _4n, root = Fp.pow(n, p1div4);
  if (!Fp.eql(Fp.sqr(root), n))
    throw new Error("Cannot find square root");
  return root;
}
function sqrt5mod8(Fp, n) {
  let p5div8 = (Fp.ORDER - _5n) / _8n, n2 = Fp.mul(n, _2n2), v = Fp.pow(n2, p5div8), nv = Fp.mul(n, v), i = Fp.mul(Fp.mul(nv, _2n2), v), root = Fp.mul(nv, Fp.sub(i, Fp.ONE));
  if (!Fp.eql(Fp.sqr(root), n))
    throw new Error("Cannot find square root");
  return root;
}
function tonelliShanks(P) {
  if (P < BigInt(3))
    throw new Error("sqrt is not defined for small field");
  let Q = P - _1n3, S = 0;
  for (; Q % _2n2 === _0n3; )
    Q /= _2n2, S++;
  let Z = _2n2, _Fp = Field(P);
  for (; FpLegendre(_Fp, Z) === 1; )
    if (Z++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  if (S === 1)
    return sqrt3mod4;
  let cc = _Fp.pow(Z, Q), Q1div2 = (Q + _1n3) / _2n2;
  return function(Fp, n) {
    if (Fp.is0(n))
      return n;
    if (FpLegendre(Fp, n) !== 1)
      throw new Error("Cannot find square root");
    let M = S, c = Fp.mul(Fp.ONE, cc), t = Fp.pow(n, Q), R = Fp.pow(n, Q1div2);
    for (; !Fp.eql(t, Fp.ONE); ) {
      if (Fp.is0(t))
        return Fp.ZERO;
      let i = 1, t_tmp = Fp.sqr(t);
      for (; !Fp.eql(t_tmp, Fp.ONE); )
        if (i++, t_tmp = Fp.sqr(t_tmp), i === M)
          throw new Error("Cannot find square root");
      let exponent = _1n3 << BigInt(M - i - 1), b = Fp.pow(c, exponent);
      M = i, c = Fp.sqr(b), t = Fp.mul(t, c), R = Fp.mul(R, b);
    }
    return R;
  };
}
function FpSqrt(P) {
  return P % _4n === _3n ? sqrt3mod4 : P % _8n === _5n ? sqrt5mod8 : tonelliShanks(P);
}
function validateField(field) {
  let initial = {
    ORDER: "bigint",
    MASK: "bigint",
    BYTES: "isSafeInteger",
    BITS: "isSafeInteger"
  }, opts = FIELD_FIELDS.reduce((map, val) => (map[val] = "function", map), initial);
  return validateObject(field, opts);
}
function FpPow(Fp, num2, power) {
  if (power < _0n3)
    throw new Error("invalid exponent, negatives unsupported");
  if (power === _0n3)
    return Fp.ONE;
  if (power === _1n3)
    return num2;
  let p = Fp.ONE, d = num2;
  for (; power > _0n3; )
    power & _1n3 && (p = Fp.mul(p, d)), d = Fp.sqr(d), power >>= _1n3;
  return p;
}
function FpInvertBatch(Fp, nums, passZero = !1) {
  let inverted = new Array(nums.length).fill(passZero ? Fp.ZERO : void 0), multipliedAcc = nums.reduce((acc, num2, i) => Fp.is0(num2) ? acc : (inverted[i] = acc, Fp.mul(acc, num2)), Fp.ONE), invertedAcc = Fp.inv(multipliedAcc);
  return nums.reduceRight((acc, num2, i) => Fp.is0(num2) ? acc : (inverted[i] = Fp.mul(acc, inverted[i]), Fp.mul(acc, num2)), invertedAcc), inverted;
}
function FpLegendre(Fp, n) {
  let p1mod2 = (Fp.ORDER - _1n3) / _2n2, powered = Fp.pow(n, p1mod2), yes = Fp.eql(powered, Fp.ONE), zero = Fp.eql(powered, Fp.ZERO), no = Fp.eql(powered, Fp.neg(Fp.ONE));
  if (!yes && !zero && !no)
    throw new Error("invalid Legendre symbol result");
  return yes ? 1 : zero ? 0 : -1;
}
function nLength(n, nBitLength) {
  nBitLength !== void 0 && anumber(nBitLength);
  let _nBitLength = nBitLength !== void 0 ? nBitLength : n.toString(2).length, nByteLength = Math.ceil(_nBitLength / 8);
  return { nBitLength: _nBitLength, nByteLength };
}
function Field(ORDER, bitLen2, isLE2 = !1, redef = {}) {
  if (ORDER <= _0n3)
    throw new Error("invalid field: expected ORDER > 0, got " + ORDER);
  let { nBitLength: BITS, nByteLength: BYTES } = nLength(ORDER, bitLen2);
  if (BYTES > 2048)
    throw new Error("invalid field: expected ORDER of <= 2048 bytes");
  let sqrtP, f = Object.freeze({
    ORDER,
    isLE: isLE2,
    BITS,
    BYTES,
    MASK: bitMask(BITS),
    ZERO: _0n3,
    ONE: _1n3,
    create: (num2) => mod(num2, ORDER),
    isValid: (num2) => {
      if (typeof num2 != "bigint")
        throw new Error("invalid field element: expected bigint, got " + typeof num2);
      return _0n3 <= num2 && num2 < ORDER;
    },
    is0: (num2) => num2 === _0n3,
    isOdd: (num2) => (num2 & _1n3) === _1n3,
    neg: (num2) => mod(-num2, ORDER),
    eql: (lhs, rhs) => lhs === rhs,
    sqr: (num2) => mod(num2 * num2, ORDER),
    add: (lhs, rhs) => mod(lhs + rhs, ORDER),
    sub: (lhs, rhs) => mod(lhs - rhs, ORDER),
    mul: (lhs, rhs) => mod(lhs * rhs, ORDER),
    pow: (num2, power) => FpPow(f, num2, power),
    div: (lhs, rhs) => mod(lhs * invert(rhs, ORDER), ORDER),
    // Same as above, but doesn't normalize
    sqrN: (num2) => num2 * num2,
    addN: (lhs, rhs) => lhs + rhs,
    subN: (lhs, rhs) => lhs - rhs,
    mulN: (lhs, rhs) => lhs * rhs,
    inv: (num2) => invert(num2, ORDER),
    sqrt: redef.sqrt || ((n) => (sqrtP || (sqrtP = FpSqrt(ORDER)), sqrtP(f, n))),
    toBytes: (num2) => isLE2 ? numberToBytesLE(num2, BYTES) : numberToBytesBE(num2, BYTES),
    fromBytes: (bytes) => {
      if (bytes.length !== BYTES)
        throw new Error("Field.fromBytes: expected " + BYTES + " bytes, got " + bytes.length);
      return isLE2 ? bytesToNumberLE(bytes) : bytesToNumberBE(bytes);
    },
    // TODO: we don't need it here, move out to separate fn
    invertBatch: (lst) => FpInvertBatch(f, lst),
    // We can't move this out because Fp6, Fp12 implement it
    // and it's unclear what to return in there.
    cmov: (a, b, c) => c ? b : a
  });
  return Object.freeze(f);
}
function getFieldBytesLength(fieldOrder) {
  if (typeof fieldOrder != "bigint")
    throw new Error("field order must be bigint");
  let bitLength = fieldOrder.toString(2).length;
  return Math.ceil(bitLength / 8);
}
function getMinHashLength(fieldOrder) {
  let length = getFieldBytesLength(fieldOrder);
  return length + Math.ceil(length / 2);
}
function mapHashToField(key, fieldOrder, isLE2 = !1) {
  let len = key.length, fieldLen = getFieldBytesLength(fieldOrder), minLen = getMinHashLength(fieldOrder);
  if (len < 16 || len < minLen || len > 1024)
    throw new Error("expected " + minLen + "-1024 bytes of input, got " + len);
  let num2 = isLE2 ? bytesToNumberLE(key) : bytesToNumberBE(key), reduced = mod(num2, fieldOrder - _1n3) + _1n3;
  return isLE2 ? numberToBytesLE(reduced, fieldLen) : numberToBytesBE(reduced, fieldLen);
}
var _0n3, _1n3, _2n2, _3n, _4n, _5n, _8n, FIELD_FIELDS, init_modular = __esm({
  "node_modules/@noble/curves/esm/abstract/modular.js"() {
    init_utils2();
    init_utils4();
    _0n3 = BigInt(0), _1n3 = BigInt(1), _2n2 = /* @__PURE__ */ BigInt(2), _3n = /* @__PURE__ */ BigInt(3), _4n = /* @__PURE__ */ BigInt(4), _5n = /* @__PURE__ */ BigInt(5), _8n = /* @__PURE__ */ BigInt(8);
    FIELD_FIELDS = [
      "create",
      "isValid",
      "is0",
      "neg",
      "inv",
      "sqrt",
      "sqr",
      "eql",
      "add",
      "sub",
      "mul",
      "pow",
      "div",
      "addN",
      "subN",
      "mulN",
      "sqrN"
    ];
  }
});

// node_modules/@noble/curves/esm/abstract/curve.js
function constTimeNegate(condition, item) {
  let neg = item.negate();
  return condition ? neg : item;
}
function validateW(W, bits) {
  if (!Number.isSafeInteger(W) || W <= 0 || W > bits)
    throw new Error("invalid window size, expected [1.." + bits + "], got W=" + W);
}
function calcWOpts(W, scalarBits) {
  validateW(W, scalarBits);
  let windows = Math.ceil(scalarBits / W) + 1, windowSize = 2 ** (W - 1), maxNumber = 2 ** W, mask = bitMask(W), shiftBy = BigInt(W);
  return { windows, windowSize, mask, maxNumber, shiftBy };
}
function calcOffsets(n, window, wOpts) {
  let { windowSize, mask, maxNumber, shiftBy } = wOpts, wbits = Number(n & mask), nextN = n >> shiftBy;
  wbits > windowSize && (wbits -= maxNumber, nextN += _1n4);
  let offsetStart = window * windowSize, offset = offsetStart + Math.abs(wbits) - 1, isZero = wbits === 0, isNeg = wbits < 0, isNegF = window % 2 !== 0;
  return { nextN, offset, isZero, isNeg, isNegF, offsetF: offsetStart };
}
function validateMSMPoints(points, c) {
  if (!Array.isArray(points))
    throw new Error("array expected");
  points.forEach((p, i) => {
    if (!(p instanceof c))
      throw new Error("invalid point at index " + i);
  });
}
function validateMSMScalars(scalars, field) {
  if (!Array.isArray(scalars))
    throw new Error("array of scalars expected");
  scalars.forEach((s, i) => {
    if (!field.isValid(s))
      throw new Error("invalid scalar at index " + i);
  });
}
function getW(P) {
  return pointWindowSizes.get(P) || 1;
}
function wNAF(c, bits) {
  return {
    constTimeNegate,
    hasPrecomputes(elm) {
      return getW(elm) !== 1;
    },
    // non-const time multiplication ladder
    unsafeLadder(elm, n, p = c.ZERO) {
      let d = elm;
      for (; n > _0n4; )
        n & _1n4 && (p = p.add(d)), d = d.double(), n >>= _1n4;
      return p;
    },
    /**
     * Creates a wNAF precomputation window. Used for caching.
     * Default window size is set by `utils.precompute()` and is equal to 8.
     * Number of precomputed points depends on the curve size:
     * 2^(𝑊−1) * (Math.ceil(𝑛 / 𝑊) + 1), where:
     * - 𝑊 is the window size
     * - 𝑛 is the bitlength of the curve order.
     * For a 256-bit curve and window size 8, the number of precomputed points is 128 * 33 = 4224.
     * @param elm Point instance
     * @param W window size
     * @returns precomputed point tables flattened to a single array
     */
    precomputeWindow(elm, W) {
      let { windows, windowSize } = calcWOpts(W, bits), points = [], p = elm, base = p;
      for (let window = 0; window < windows; window++) {
        base = p, points.push(base);
        for (let i = 1; i < windowSize; i++)
          base = base.add(p), points.push(base);
        p = base.double();
      }
      return points;
    },
    /**
     * Implements ec multiplication using precomputed tables and w-ary non-adjacent form.
     * @param W window size
     * @param precomputes precomputed tables
     * @param n scalar (we don't check here, but should be less than curve order)
     * @returns real and fake (for const-time) points
     */
    wNAF(W, precomputes, n) {
      let p = c.ZERO, f = c.BASE, wo = calcWOpts(W, bits);
      for (let window = 0; window < wo.windows; window++) {
        let { nextN, offset, isZero, isNeg, isNegF, offsetF } = calcOffsets(n, window, wo);
        n = nextN, isZero ? f = f.add(constTimeNegate(isNegF, precomputes[offsetF])) : p = p.add(constTimeNegate(isNeg, precomputes[offset]));
      }
      return { p, f };
    },
    /**
     * Implements ec unsafe (non const-time) multiplication using precomputed tables and w-ary non-adjacent form.
     * @param W window size
     * @param precomputes precomputed tables
     * @param n scalar (we don't check here, but should be less than curve order)
     * @param acc accumulator point to add result of multiplication
     * @returns point
     */
    wNAFUnsafe(W, precomputes, n, acc = c.ZERO) {
      let wo = calcWOpts(W, bits);
      for (let window = 0; window < wo.windows && n !== _0n4; window++) {
        let { nextN, offset, isZero, isNeg } = calcOffsets(n, window, wo);
        if (n = nextN, !isZero) {
          let item = precomputes[offset];
          acc = acc.add(isNeg ? item.negate() : item);
        }
      }
      return acc;
    },
    getPrecomputes(W, P, transform) {
      let comp = pointPrecomputes.get(P);
      return comp || (comp = this.precomputeWindow(P, W), W !== 1 && pointPrecomputes.set(P, transform(comp))), comp;
    },
    wNAFCached(P, n, transform) {
      let W = getW(P);
      return this.wNAF(W, this.getPrecomputes(W, P, transform), n);
    },
    wNAFCachedUnsafe(P, n, transform, prev) {
      let W = getW(P);
      return W === 1 ? this.unsafeLadder(P, n, prev) : this.wNAFUnsafe(W, this.getPrecomputes(W, P, transform), n, prev);
    },
    // We calculate precomputes for elliptic curve point multiplication
    // using windowed method. This specifies window size and
    // stores precomputed values. Usually only base point would be precomputed.
    setWindowSize(P, W) {
      validateW(W, bits), pointWindowSizes.set(P, W), pointPrecomputes.delete(P);
    }
  };
}
function pippenger(c, fieldN, points, scalars) {
  validateMSMPoints(points, c), validateMSMScalars(scalars, fieldN);
  let plength = points.length, slength = scalars.length;
  if (plength !== slength)
    throw new Error("arrays of points and scalars must have equal length");
  let zero = c.ZERO, wbits = bitLen(BigInt(plength)), windowSize = 1;
  wbits > 12 ? windowSize = wbits - 3 : wbits > 4 ? windowSize = wbits - 2 : wbits > 0 && (windowSize = 2);
  let MASK = bitMask(windowSize), buckets = new Array(Number(MASK) + 1).fill(zero), lastBits = Math.floor((fieldN.BITS - 1) / windowSize) * windowSize, sum = zero;
  for (let i = lastBits; i >= 0; i -= windowSize) {
    buckets.fill(zero);
    for (let j = 0; j < slength; j++) {
      let scalar = scalars[j], wbits2 = Number(scalar >> BigInt(i) & MASK);
      buckets[wbits2] = buckets[wbits2].add(points[j]);
    }
    let resI = zero;
    for (let j = buckets.length - 1, sumI = zero; j > 0; j--)
      sumI = sumI.add(buckets[j]), resI = resI.add(sumI);
    if (sum = sum.add(resI), i !== 0)
      for (let j = 0; j < windowSize; j++)
        sum = sum.double();
  }
  return sum;
}
function validateBasic(curve) {
  return validateField(curve.Fp), validateObject(curve, {
    n: "bigint",
    h: "bigint",
    Gx: "field",
    Gy: "field"
  }, {
    nBitLength: "isSafeInteger",
    nByteLength: "isSafeInteger"
  }), Object.freeze({
    ...nLength(curve.n, curve.nBitLength),
    ...curve,
    p: curve.Fp.ORDER
  });
}
var _0n4, _1n4, pointPrecomputes, pointWindowSizes, init_curve = __esm({
  "node_modules/@noble/curves/esm/abstract/curve.js"() {
    init_modular();
    init_utils4();
    _0n4 = BigInt(0), _1n4 = BigInt(1);
    pointPrecomputes = /* @__PURE__ */ new WeakMap(), pointWindowSizes = /* @__PURE__ */ new WeakMap();
  }
});

// node_modules/@noble/curves/esm/abstract/weierstrass.js
function validateSigVerOpts(opts) {
  opts.lowS !== void 0 && abool("lowS", opts.lowS), opts.prehash !== void 0 && abool("prehash", opts.prehash);
}
function validatePointOpts(curve) {
  let opts = validateBasic(curve);
  validateObject(opts, {
    a: "field",
    b: "field"
  }, {
    allowInfinityPoint: "boolean",
    allowedPrivateKeyLengths: "array",
    clearCofactor: "function",
    fromBytes: "function",
    isTorsionFree: "function",
    toBytes: "function",
    wrapPrivateKey: "boolean"
  });
  let { endo, Fp, a } = opts;
  if (endo) {
    if (!Fp.eql(a, Fp.ZERO))
      throw new Error("invalid endo: CURVE.a must be 0");
    if (typeof endo != "object" || typeof endo.beta != "bigint" || typeof endo.splitScalar != "function")
      throw new Error('invalid endo: expected "beta": bigint and "splitScalar": function');
  }
  return Object.freeze({ ...opts });
}
function numToSizedHex(num2, size4) {
  return bytesToHex2(numberToBytesBE(num2, size4));
}
function weierstrassPoints(opts) {
  let CURVE = validatePointOpts(opts), { Fp } = CURVE, Fn = Field(CURVE.n, CURVE.nBitLength), toBytes5 = CURVE.toBytes || ((_c, point, _isCompressed) => {
    let a = point.toAffine();
    return concatBytes3(Uint8Array.from([4]), Fp.toBytes(a.x), Fp.toBytes(a.y));
  }), fromBytes5 = CURVE.fromBytes || ((bytes) => {
    let tail = bytes.subarray(1), x = Fp.fromBytes(tail.subarray(0, Fp.BYTES)), y = Fp.fromBytes(tail.subarray(Fp.BYTES, 2 * Fp.BYTES));
    return { x, y };
  });
  function weierstrassEquation(x) {
    let { a, b } = CURVE, x2 = Fp.sqr(x), x3 = Fp.mul(x2, x);
    return Fp.add(Fp.add(x3, Fp.mul(x, a)), b);
  }
  function isValidXY(x, y) {
    let left = Fp.sqr(y), right = weierstrassEquation(x);
    return Fp.eql(left, right);
  }
  if (!isValidXY(CURVE.Gx, CURVE.Gy))
    throw new Error("bad curve params: generator point");
  let _4a3 = Fp.mul(Fp.pow(CURVE.a, _3n2), _4n2), _27b2 = Fp.mul(Fp.sqr(CURVE.b), BigInt(27));
  if (Fp.is0(Fp.add(_4a3, _27b2)))
    throw new Error("bad curve params: a or b");
  function isWithinCurveOrder(num2) {
    return inRange(num2, _1n5, CURVE.n);
  }
  function normPrivateKeyToScalar(key) {
    let { allowedPrivateKeyLengths: lengths, nByteLength, wrapPrivateKey, n: N } = CURVE;
    if (lengths && typeof key != "bigint") {
      if (isBytes2(key) && (key = bytesToHex2(key)), typeof key != "string" || !lengths.includes(key.length))
        throw new Error("invalid private key");
      key = key.padStart(nByteLength * 2, "0");
    }
    let num2;
    try {
      num2 = typeof key == "bigint" ? key : bytesToNumberBE(ensureBytes("private key", key, nByteLength));
    } catch {
      throw new Error("invalid private key, expected hex or " + nByteLength + " bytes, got " + typeof key);
    }
    return wrapPrivateKey && (num2 = mod(num2, N)), aInRange("private key", num2, _1n5, N), num2;
  }
  function aprjpoint(other) {
    if (!(other instanceof Point2))
      throw new Error("ProjectivePoint expected");
  }
  let toAffineMemo = memoized((p, iz) => {
    let { px: x, py: y, pz: z } = p;
    if (Fp.eql(z, Fp.ONE))
      return { x, y };
    let is0 = p.is0();
    iz == null && (iz = is0 ? Fp.ONE : Fp.inv(z));
    let ax = Fp.mul(x, iz), ay = Fp.mul(y, iz), zz = Fp.mul(z, iz);
    if (is0)
      return { x: Fp.ZERO, y: Fp.ZERO };
    if (!Fp.eql(zz, Fp.ONE))
      throw new Error("invZ was invalid");
    return { x: ax, y: ay };
  }), assertValidMemo = memoized((p) => {
    if (p.is0()) {
      if (CURVE.allowInfinityPoint && !Fp.is0(p.py))
        return;
      throw new Error("bad point: ZERO");
    }
    let { x, y } = p.toAffine();
    if (!Fp.isValid(x) || !Fp.isValid(y))
      throw new Error("bad point: x or y not FE");
    if (!isValidXY(x, y))
      throw new Error("bad point: equation left != right");
    if (!p.isTorsionFree())
      throw new Error("bad point: not in prime-order subgroup");
    return !0;
  });
  class Point2 {
    constructor(px, py, pz) {
      if (px == null || !Fp.isValid(px))
        throw new Error("x required");
      if (py == null || !Fp.isValid(py) || Fp.is0(py))
        throw new Error("y required");
      if (pz == null || !Fp.isValid(pz))
        throw new Error("z required");
      this.px = px, this.py = py, this.pz = pz, Object.freeze(this);
    }
    // Does not validate if the point is on-curve.
    // Use fromHex instead, or call assertValidity() later.
    static fromAffine(p) {
      let { x, y } = p || {};
      if (!p || !Fp.isValid(x) || !Fp.isValid(y))
        throw new Error("invalid affine point");
      if (p instanceof Point2)
        throw new Error("projective point not allowed");
      let is0 = (i) => Fp.eql(i, Fp.ZERO);
      return is0(x) && is0(y) ? Point2.ZERO : new Point2(x, y, Fp.ONE);
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    /**
     * Takes a bunch of Projective Points but executes only one
     * inversion on all of them. Inversion is very slow operation,
     * so this improves performance massively.
     * Optimization: converts a list of projective points to a list of identical points with Z=1.
     */
    static normalizeZ(points) {
      let toInv = FpInvertBatch(Fp, points.map((p) => p.pz));
      return points.map((p, i) => p.toAffine(toInv[i])).map(Point2.fromAffine);
    }
    /**
     * Converts hash string or Uint8Array to Point.
     * @param hex short/long ECDSA hex
     */
    static fromHex(hex) {
      let P = Point2.fromAffine(fromBytes5(ensureBytes("pointHex", hex)));
      return P.assertValidity(), P;
    }
    // Multiplies generator point by privateKey.
    static fromPrivateKey(privateKey) {
      return Point2.BASE.multiply(normPrivateKeyToScalar(privateKey));
    }
    // Multiscalar Multiplication
    static msm(points, scalars) {
      return pippenger(Point2, Fn, points, scalars);
    }
    // "Private method", don't use it directly
    _setWindowSize(windowSize) {
      wnaf.setWindowSize(this, windowSize);
    }
    // A point on curve is valid if it conforms to equation.
    assertValidity() {
      assertValidMemo(this);
    }
    hasEvenY() {
      let { y } = this.toAffine();
      if (Fp.isOdd)
        return !Fp.isOdd(y);
      throw new Error("Field doesn't support isOdd");
    }
    /**
     * Compare one point to another.
     */
    equals(other) {
      aprjpoint(other);
      let { px: X1, py: Y1, pz: Z1 } = this, { px: X2, py: Y2, pz: Z2 } = other, U1 = Fp.eql(Fp.mul(X1, Z2), Fp.mul(X2, Z1)), U2 = Fp.eql(Fp.mul(Y1, Z2), Fp.mul(Y2, Z1));
      return U1 && U2;
    }
    /**
     * Flips point to one corresponding to (x, -y) in Affine coordinates.
     */
    negate() {
      return new Point2(this.px, Fp.neg(this.py), this.pz);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      let { a, b } = CURVE, b3 = Fp.mul(b, _3n2), { px: X1, py: Y1, pz: Z1 } = this, X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO, t0 = Fp.mul(X1, X1), t1 = Fp.mul(Y1, Y1), t2 = Fp.mul(Z1, Z1), t3 = Fp.mul(X1, Y1);
      return t3 = Fp.add(t3, t3), Z3 = Fp.mul(X1, Z1), Z3 = Fp.add(Z3, Z3), X3 = Fp.mul(a, Z3), Y3 = Fp.mul(b3, t2), Y3 = Fp.add(X3, Y3), X3 = Fp.sub(t1, Y3), Y3 = Fp.add(t1, Y3), Y3 = Fp.mul(X3, Y3), X3 = Fp.mul(t3, X3), Z3 = Fp.mul(b3, Z3), t2 = Fp.mul(a, t2), t3 = Fp.sub(t0, t2), t3 = Fp.mul(a, t3), t3 = Fp.add(t3, Z3), Z3 = Fp.add(t0, t0), t0 = Fp.add(Z3, t0), t0 = Fp.add(t0, t2), t0 = Fp.mul(t0, t3), Y3 = Fp.add(Y3, t0), t2 = Fp.mul(Y1, Z1), t2 = Fp.add(t2, t2), t0 = Fp.mul(t2, t3), X3 = Fp.sub(X3, t0), Z3 = Fp.mul(t2, t1), Z3 = Fp.add(Z3, Z3), Z3 = Fp.add(Z3, Z3), new Point2(X3, Y3, Z3);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(other) {
      aprjpoint(other);
      let { px: X1, py: Y1, pz: Z1 } = this, { px: X2, py: Y2, pz: Z2 } = other, X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO, a = CURVE.a, b3 = Fp.mul(CURVE.b, _3n2), t0 = Fp.mul(X1, X2), t1 = Fp.mul(Y1, Y2), t2 = Fp.mul(Z1, Z2), t3 = Fp.add(X1, Y1), t4 = Fp.add(X2, Y2);
      t3 = Fp.mul(t3, t4), t4 = Fp.add(t0, t1), t3 = Fp.sub(t3, t4), t4 = Fp.add(X1, Z1);
      let t5 = Fp.add(X2, Z2);
      return t4 = Fp.mul(t4, t5), t5 = Fp.add(t0, t2), t4 = Fp.sub(t4, t5), t5 = Fp.add(Y1, Z1), X3 = Fp.add(Y2, Z2), t5 = Fp.mul(t5, X3), X3 = Fp.add(t1, t2), t5 = Fp.sub(t5, X3), Z3 = Fp.mul(a, t4), X3 = Fp.mul(b3, t2), Z3 = Fp.add(X3, Z3), X3 = Fp.sub(t1, Z3), Z3 = Fp.add(t1, Z3), Y3 = Fp.mul(X3, Z3), t1 = Fp.add(t0, t0), t1 = Fp.add(t1, t0), t2 = Fp.mul(a, t2), t4 = Fp.mul(b3, t4), t1 = Fp.add(t1, t2), t2 = Fp.sub(t0, t2), t2 = Fp.mul(a, t2), t4 = Fp.add(t4, t2), t0 = Fp.mul(t1, t4), Y3 = Fp.add(Y3, t0), t0 = Fp.mul(t5, t4), X3 = Fp.mul(t3, X3), X3 = Fp.sub(X3, t0), t0 = Fp.mul(t3, t1), Z3 = Fp.mul(t5, Z3), Z3 = Fp.add(Z3, t0), new Point2(X3, Y3, Z3);
    }
    subtract(other) {
      return this.add(other.negate());
    }
    is0() {
      return this.equals(Point2.ZERO);
    }
    wNAF(n) {
      return wnaf.wNAFCached(this, n, Point2.normalizeZ);
    }
    /**
     * Non-constant-time multiplication. Uses double-and-add algorithm.
     * It's faster, but should only be used when you don't care about
     * an exposed private key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(sc) {
      let { endo: endo2, n: N } = CURVE;
      aInRange("scalar", sc, _0n5, N);
      let I = Point2.ZERO;
      if (sc === _0n5)
        return I;
      if (this.is0() || sc === _1n5)
        return this;
      if (!endo2 || wnaf.hasPrecomputes(this))
        return wnaf.wNAFCachedUnsafe(this, sc, Point2.normalizeZ);
      let { k1neg, k1, k2neg, k2 } = endo2.splitScalar(sc), k1p = I, k2p = I, d = this;
      for (; k1 > _0n5 || k2 > _0n5; )
        k1 & _1n5 && (k1p = k1p.add(d)), k2 & _1n5 && (k2p = k2p.add(d)), d = d.double(), k1 >>= _1n5, k2 >>= _1n5;
      return k1neg && (k1p = k1p.negate()), k2neg && (k2p = k2p.negate()), k2p = new Point2(Fp.mul(k2p.px, endo2.beta), k2p.py, k2p.pz), k1p.add(k2p);
    }
    /**
     * Constant time multiplication.
     * Uses wNAF method. Windowed method may be 10% faster,
     * but takes 2x longer to generate and consumes 2x memory.
     * Uses precomputes when available.
     * Uses endomorphism for Koblitz curves.
     * @param scalar by which the point would be multiplied
     * @returns New point
     */
    multiply(scalar) {
      let { endo: endo2, n: N } = CURVE;
      aInRange("scalar", scalar, _1n5, N);
      let point, fake;
      if (endo2) {
        let { k1neg, k1, k2neg, k2 } = endo2.splitScalar(scalar), { p: k1p, f: f1p } = this.wNAF(k1), { p: k2p, f: f2p } = this.wNAF(k2);
        k1p = wnaf.constTimeNegate(k1neg, k1p), k2p = wnaf.constTimeNegate(k2neg, k2p), k2p = new Point2(Fp.mul(k2p.px, endo2.beta), k2p.py, k2p.pz), point = k1p.add(k2p), fake = f1p.add(f2p);
      } else {
        let { p, f } = this.wNAF(scalar);
        point = p, fake = f;
      }
      return Point2.normalizeZ([point, fake])[0];
    }
    /**
     * Efficiently calculate `aP + bQ`. Unsafe, can expose private key, if used incorrectly.
     * Not using Strauss-Shamir trick: precomputation tables are faster.
     * The trick could be useful if both P and Q are not G (not in our case).
     * @returns non-zero affine point
     */
    multiplyAndAddUnsafe(Q, a, b) {
      let G = Point2.BASE, mul = (P, a2) => a2 === _0n5 || a2 === _1n5 || !P.equals(G) ? P.multiplyUnsafe(a2) : P.multiply(a2), sum = mul(this, a).add(mul(Q, b));
      return sum.is0() ? void 0 : sum;
    }
    // Converts Projective point to affine (x, y) coordinates.
    // Can accept precomputed Z^-1 - for example, from invertBatch.
    // (x, y, z) ∋ (x=x/z, y=y/z)
    toAffine(iz) {
      return toAffineMemo(this, iz);
    }
    isTorsionFree() {
      let { h: cofactor, isTorsionFree } = CURVE;
      if (cofactor === _1n5)
        return !0;
      if (isTorsionFree)
        return isTorsionFree(Point2, this);
      throw new Error("isTorsionFree() has not been declared for the elliptic curve");
    }
    clearCofactor() {
      let { h: cofactor, clearCofactor } = CURVE;
      return cofactor === _1n5 ? this : clearCofactor ? clearCofactor(Point2, this) : this.multiplyUnsafe(CURVE.h);
    }
    toRawBytes(isCompressed = !0) {
      return abool("isCompressed", isCompressed), this.assertValidity(), toBytes5(Point2, this, isCompressed);
    }
    toHex(isCompressed = !0) {
      return abool("isCompressed", isCompressed), bytesToHex2(this.toRawBytes(isCompressed));
    }
  }
  Point2.BASE = new Point2(CURVE.Gx, CURVE.Gy, Fp.ONE), Point2.ZERO = new Point2(Fp.ZERO, Fp.ONE, Fp.ZERO);
  let { endo, nBitLength } = CURVE, wnaf = wNAF(Point2, endo ? Math.ceil(nBitLength / 2) : nBitLength);
  return {
    CURVE,
    ProjectivePoint: Point2,
    normPrivateKeyToScalar,
    weierstrassEquation,
    isWithinCurveOrder
  };
}
function validateOpts(curve) {
  let opts = validateBasic(curve);
  return validateObject(opts, {
    hash: "hash",
    hmac: "function",
    randomBytes: "function"
  }, {
    bits2int: "function",
    bits2int_modN: "function",
    lowS: "boolean"
  }), Object.freeze({ lowS: !0, ...opts });
}
function weierstrass(curveDef) {
  let CURVE = validateOpts(curveDef), { Fp, n: CURVE_ORDER, nByteLength, nBitLength } = CURVE, compressedLen = Fp.BYTES + 1, uncompressedLen = 2 * Fp.BYTES + 1;
  function modN2(a) {
    return mod(a, CURVE_ORDER);
  }
  function invN(a) {
    return invert(a, CURVE_ORDER);
  }
  let { ProjectivePoint: Point2, normPrivateKeyToScalar, weierstrassEquation, isWithinCurveOrder } = weierstrassPoints({
    ...CURVE,
    toBytes(_c, point, isCompressed) {
      let a = point.toAffine(), x = Fp.toBytes(a.x), cat = concatBytes3;
      return abool("isCompressed", isCompressed), isCompressed ? cat(Uint8Array.from([point.hasEvenY() ? 2 : 3]), x) : cat(Uint8Array.from([4]), x, Fp.toBytes(a.y));
    },
    fromBytes(bytes) {
      let len = bytes.length, head = bytes[0], tail = bytes.subarray(1);
      if (len === compressedLen && (head === 2 || head === 3)) {
        let x = bytesToNumberBE(tail);
        if (!inRange(x, _1n5, Fp.ORDER))
          throw new Error("Point is not on curve");
        let y2 = weierstrassEquation(x), y;
        try {
          y = Fp.sqrt(y2);
        } catch (sqrtError) {
          let suffix = sqrtError instanceof Error ? ": " + sqrtError.message : "";
          throw new Error("Point is not on curve" + suffix);
        }
        let isYOdd = (y & _1n5) === _1n5;
        return (head & 1) === 1 !== isYOdd && (y = Fp.neg(y)), { x, y };
      } else if (len === uncompressedLen && head === 4) {
        let x = Fp.fromBytes(tail.subarray(0, Fp.BYTES)), y = Fp.fromBytes(tail.subarray(Fp.BYTES, 2 * Fp.BYTES));
        return { x, y };
      } else {
        let cl = compressedLen, ul = uncompressedLen;
        throw new Error("invalid Point, expected length of " + cl + ", or uncompressed " + ul + ", got " + len);
      }
    }
  });
  function isBiggerThanHalfOrder(number) {
    let HALF = CURVE_ORDER >> _1n5;
    return number > HALF;
  }
  function normalizeS(s) {
    return isBiggerThanHalfOrder(s) ? modN2(-s) : s;
  }
  let slcNum = (b, from15, to) => bytesToNumberBE(b.slice(from15, to));
  class Signature {
    constructor(r, s, recovery) {
      aInRange("r", r, _1n5, CURVE_ORDER), aInRange("s", s, _1n5, CURVE_ORDER), this.r = r, this.s = s, recovery != null && (this.recovery = recovery), Object.freeze(this);
    }
    // pair (bytes of r, bytes of s)
    static fromCompact(hex) {
      let l = nByteLength;
      return hex = ensureBytes("compactSignature", hex, l * 2), new Signature(slcNum(hex, 0, l), slcNum(hex, l, 2 * l));
    }
    // DER encoded ECDSA signature
    // https://bitcoin.stackexchange.com/questions/57644/what-are-the-parts-of-a-bitcoin-transaction-input-script
    static fromDER(hex) {
      let { r, s } = DER.toSig(ensureBytes("DER", hex));
      return new Signature(r, s);
    }
    /**
     * @todo remove
     * @deprecated
     */
    assertValidity() {
    }
    addRecoveryBit(recovery) {
      return new Signature(this.r, this.s, recovery);
    }
    recoverPublicKey(msgHash) {
      let { r, s, recovery: rec } = this, h = bits2int_modN(ensureBytes("msgHash", msgHash));
      if (rec == null || ![0, 1, 2, 3].includes(rec))
        throw new Error("recovery id invalid");
      let radj = rec === 2 || rec === 3 ? r + CURVE.n : r;
      if (radj >= Fp.ORDER)
        throw new Error("recovery id 2 or 3 invalid");
      let prefix = (rec & 1) === 0 ? "02" : "03", R = Point2.fromHex(prefix + numToSizedHex(radj, Fp.BYTES)), ir = invN(radj), u1 = modN2(-h * ir), u2 = modN2(s * ir), Q = Point2.BASE.multiplyAndAddUnsafe(R, u1, u2);
      if (!Q)
        throw new Error("point at infinify");
      return Q.assertValidity(), Q;
    }
    // Signatures should be low-s, to prevent malleability.
    hasHighS() {
      return isBiggerThanHalfOrder(this.s);
    }
    normalizeS() {
      return this.hasHighS() ? new Signature(this.r, modN2(-this.s), this.recovery) : this;
    }
    // DER-encoded
    toDERRawBytes() {
      return hexToBytes2(this.toDERHex());
    }
    toDERHex() {
      return DER.hexFromSig(this);
    }
    // padded bytes of r, then padded bytes of s
    toCompactRawBytes() {
      return hexToBytes2(this.toCompactHex());
    }
    toCompactHex() {
      let l = nByteLength;
      return numToSizedHex(this.r, l) + numToSizedHex(this.s, l);
    }
  }
  let utils = {
    isValidPrivateKey(privateKey) {
      try {
        return normPrivateKeyToScalar(privateKey), !0;
      } catch {
        return !1;
      }
    },
    normPrivateKeyToScalar,
    /**
     * Produces cryptographically secure private key from random of size
     * (groupLen + ceil(groupLen / 2)) with modulo bias being negligible.
     */
    randomPrivateKey: () => {
      let length = getMinHashLength(CURVE.n);
      return mapHashToField(CURVE.randomBytes(length), CURVE.n);
    },
    /**
     * Creates precompute table for an arbitrary EC point. Makes point "cached".
     * Allows to massively speed-up `point.multiply(scalar)`.
     * @returns cached point
     * @example
     * const fast = utils.precompute(8, ProjectivePoint.fromHex(someonesPubKey));
     * fast.multiply(privKey); // much faster ECDH now
     */
    precompute(windowSize = 8, point = Point2.BASE) {
      return point._setWindowSize(windowSize), point.multiply(BigInt(3)), point;
    }
  };
  function getPublicKey(privateKey, isCompressed = !0) {
    return Point2.fromPrivateKey(privateKey).toRawBytes(isCompressed);
  }
  function isProbPub(item) {
    if (typeof item == "bigint")
      return !1;
    if (item instanceof Point2)
      return !0;
    let len = ensureBytes("key", item).length, fpl = Fp.BYTES, compLen = fpl + 1, uncompLen = 2 * fpl + 1;
    if (!(CURVE.allowedPrivateKeyLengths || nByteLength === compLen))
      return len === compLen || len === uncompLen;
  }
  function getSharedSecret(privateA, publicB, isCompressed = !0) {
    if (isProbPub(privateA) === !0)
      throw new Error("first arg must be private key");
    if (isProbPub(publicB) === !1)
      throw new Error("second arg must be public key");
    return Point2.fromHex(publicB).multiply(normPrivateKeyToScalar(privateA)).toRawBytes(isCompressed);
  }
  let bits2int = CURVE.bits2int || function(bytes) {
    if (bytes.length > 8192)
      throw new Error("input is too large");
    let num2 = bytesToNumberBE(bytes), delta = bytes.length * 8 - nBitLength;
    return delta > 0 ? num2 >> BigInt(delta) : num2;
  }, bits2int_modN = CURVE.bits2int_modN || function(bytes) {
    return modN2(bits2int(bytes));
  }, ORDER_MASK = bitMask(nBitLength);
  function int2octets(num2) {
    return aInRange("num < 2^" + nBitLength, num2, _0n5, ORDER_MASK), numberToBytesBE(num2, nByteLength);
  }
  function prepSig(msgHash, privateKey, opts = defaultSigOpts) {
    if (["recovered", "canonical"].some((k) => k in opts))
      throw new Error("sign() legacy options not supported");
    let { hash: hash3, randomBytes: randomBytes2 } = CURVE, { lowS, prehash, extraEntropy: ent } = opts;
    lowS == null && (lowS = !0), msgHash = ensureBytes("msgHash", msgHash), validateSigVerOpts(opts), prehash && (msgHash = ensureBytes("prehashed msgHash", hash3(msgHash)));
    let h1int = bits2int_modN(msgHash), d = normPrivateKeyToScalar(privateKey), seedArgs = [int2octets(d), int2octets(h1int)];
    if (ent != null && ent !== !1) {
      let e = ent === !0 ? randomBytes2(Fp.BYTES) : ent;
      seedArgs.push(ensureBytes("extraEntropy", e));
    }
    let seed = concatBytes3(...seedArgs), m = h1int;
    function k2sig(kBytes) {
      let k = bits2int(kBytes);
      if (!isWithinCurveOrder(k))
        return;
      let ik = invN(k), q = Point2.BASE.multiply(k).toAffine(), r = modN2(q.x);
      if (r === _0n5)
        return;
      let s = modN2(ik * modN2(m + r * d));
      if (s === _0n5)
        return;
      let recovery = (q.x === r ? 0 : 2) | Number(q.y & _1n5), normS = s;
      return lowS && isBiggerThanHalfOrder(s) && (normS = normalizeS(s), recovery ^= 1), new Signature(r, normS, recovery);
    }
    return { seed, k2sig };
  }
  let defaultSigOpts = { lowS: CURVE.lowS, prehash: !1 }, defaultVerOpts = { lowS: CURVE.lowS, prehash: !1 };
  function sign(msgHash, privKey, opts = defaultSigOpts) {
    let { seed, k2sig } = prepSig(msgHash, privKey, opts), C = CURVE;
    return createHmacDrbg(C.hash.outputLen, C.nByteLength, C.hmac)(seed, k2sig);
  }
  Point2.BASE._setWindowSize(8);
  function verify(signature, msgHash, publicKey, opts = defaultVerOpts) {
    let sg = signature;
    msgHash = ensureBytes("msgHash", msgHash), publicKey = ensureBytes("publicKey", publicKey);
    let { lowS, prehash, format: format2 } = opts;
    if (validateSigVerOpts(opts), "strict" in opts)
      throw new Error("options.strict was renamed to lowS");
    if (format2 !== void 0 && format2 !== "compact" && format2 !== "der")
      throw new Error("format must be compact or der");
    let isHex2 = typeof sg == "string" || isBytes2(sg), isObj = !isHex2 && !format2 && typeof sg == "object" && sg !== null && typeof sg.r == "bigint" && typeof sg.s == "bigint";
    if (!isHex2 && !isObj)
      throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");
    let _sig, P;
    try {
      if (isObj && (_sig = new Signature(sg.r, sg.s)), isHex2) {
        try {
          format2 !== "compact" && (_sig = Signature.fromDER(sg));
        } catch (derError) {
          if (!(derError instanceof DER.Err))
            throw derError;
        }
        !_sig && format2 !== "der" && (_sig = Signature.fromCompact(sg));
      }
      P = Point2.fromHex(publicKey);
    } catch {
      return !1;
    }
    if (!_sig || lowS && _sig.hasHighS())
      return !1;
    prehash && (msgHash = CURVE.hash(msgHash));
    let { r, s } = _sig, h = bits2int_modN(msgHash), is = invN(s), u1 = modN2(h * is), u2 = modN2(r * is), R = Point2.BASE.multiplyAndAddUnsafe(P, u1, u2)?.toAffine();
    return R ? modN2(R.x) === r : !1;
  }
  return {
    CURVE,
    getPublicKey,
    getSharedSecret,
    sign,
    verify,
    ProjectivePoint: Point2,
    Signature,
    utils
  };
}
function SWUFpSqrtRatio(Fp, Z) {
  let q = Fp.ORDER, l = _0n5;
  for (let o = q - _1n5; o % _2n3 === _0n5; o /= _2n3)
    l += _1n5;
  let c1 = l, _2n_pow_c1_1 = _2n3 << c1 - _1n5 - _1n5, _2n_pow_c1 = _2n_pow_c1_1 * _2n3, c2 = (q - _1n5) / _2n_pow_c1, c3 = (c2 - _1n5) / _2n3, c4 = _2n_pow_c1 - _1n5, c5 = _2n_pow_c1_1, c6 = Fp.pow(Z, c2), c7 = Fp.pow(Z, (c2 + _1n5) / _2n3), sqrtRatio = (u, v) => {
    let tv1 = c6, tv2 = Fp.pow(v, c4), tv3 = Fp.sqr(tv2);
    tv3 = Fp.mul(tv3, v);
    let tv5 = Fp.mul(u, tv3);
    tv5 = Fp.pow(tv5, c3), tv5 = Fp.mul(tv5, tv2), tv2 = Fp.mul(tv5, v), tv3 = Fp.mul(tv5, u);
    let tv4 = Fp.mul(tv3, tv2);
    tv5 = Fp.pow(tv4, c5);
    let isQR = Fp.eql(tv5, Fp.ONE);
    tv2 = Fp.mul(tv3, c7), tv5 = Fp.mul(tv4, tv1), tv3 = Fp.cmov(tv2, tv3, isQR), tv4 = Fp.cmov(tv5, tv4, isQR);
    for (let i = c1; i > _1n5; i--) {
      let tv52 = i - _2n3;
      tv52 = _2n3 << tv52 - _1n5;
      let tvv5 = Fp.pow(tv4, tv52), e1 = Fp.eql(tvv5, Fp.ONE);
      tv2 = Fp.mul(tv3, tv1), tv1 = Fp.mul(tv1, tv1), tvv5 = Fp.mul(tv4, tv1), tv3 = Fp.cmov(tv2, tv3, e1), tv4 = Fp.cmov(tvv5, tv4, e1);
    }
    return { isValid: isQR, value: tv3 };
  };
  if (Fp.ORDER % _4n2 === _3n2) {
    let c12 = (Fp.ORDER - _3n2) / _4n2, c22 = Fp.sqrt(Fp.neg(Z));
    sqrtRatio = (u, v) => {
      let tv1 = Fp.sqr(v), tv2 = Fp.mul(u, v);
      tv1 = Fp.mul(tv1, tv2);
      let y1 = Fp.pow(tv1, c12);
      y1 = Fp.mul(y1, tv2);
      let y2 = Fp.mul(y1, c22), tv3 = Fp.mul(Fp.sqr(y1), v), isQR = Fp.eql(tv3, u), y = Fp.cmov(y2, y1, isQR);
      return { isValid: isQR, value: y };
    };
  }
  return sqrtRatio;
}
function mapToCurveSimpleSWU(Fp, opts) {
  if (validateField(Fp), !Fp.isValid(opts.A) || !Fp.isValid(opts.B) || !Fp.isValid(opts.Z))
    throw new Error("mapToCurveSimpleSWU: invalid opts");
  let sqrtRatio = SWUFpSqrtRatio(Fp, opts.Z);
  if (!Fp.isOdd)
    throw new Error("Fp.isOdd is not implemented!");
  return (u) => {
    let tv1, tv2, tv3, tv4, tv5, tv6, x, y;
    tv1 = Fp.sqr(u), tv1 = Fp.mul(tv1, opts.Z), tv2 = Fp.sqr(tv1), tv2 = Fp.add(tv2, tv1), tv3 = Fp.add(tv2, Fp.ONE), tv3 = Fp.mul(tv3, opts.B), tv4 = Fp.cmov(opts.Z, Fp.neg(tv2), !Fp.eql(tv2, Fp.ZERO)), tv4 = Fp.mul(tv4, opts.A), tv2 = Fp.sqr(tv3), tv6 = Fp.sqr(tv4), tv5 = Fp.mul(tv6, opts.A), tv2 = Fp.add(tv2, tv5), tv2 = Fp.mul(tv2, tv3), tv6 = Fp.mul(tv6, tv4), tv5 = Fp.mul(tv6, opts.B), tv2 = Fp.add(tv2, tv5), x = Fp.mul(tv1, tv3);
    let { isValid, value } = sqrtRatio(tv2, tv6);
    y = Fp.mul(tv1, u), y = Fp.mul(y, value), x = Fp.cmov(x, tv3, isValid), y = Fp.cmov(y, value, isValid);
    let e1 = Fp.isOdd(u) === Fp.isOdd(y);
    y = Fp.cmov(Fp.neg(y), y, e1);
    let tv4_inv = FpInvertBatch(Fp, [tv4], !0)[0];
    return x = Fp.mul(x, tv4_inv), { x, y };
  };
}
var DERErr, DER, _0n5, _1n5, _2n3, _3n2, _4n2, init_weierstrass = __esm({
  "node_modules/@noble/curves/esm/abstract/weierstrass.js"() {
    init_curve();
    init_modular();
    init_utils4();
    DERErr = class extends Error {
      constructor(m = "") {
        super(m);
      }
    }, DER = {
      // asn.1 DER encoding utils
      Err: DERErr,
      // Basic building block is TLV (Tag-Length-Value)
      _tlv: {
        encode: (tag, data) => {
          let { Err: E } = DER;
          if (tag < 0 || tag > 256)
            throw new E("tlv.encode: wrong tag");
          if (data.length & 1)
            throw new E("tlv.encode: unpadded data");
          let dataLen = data.length / 2, len = numberToHexUnpadded(dataLen);
          if (len.length / 2 & 128)
            throw new E("tlv.encode: long form length too big");
          let lenLen = dataLen > 127 ? numberToHexUnpadded(len.length / 2 | 128) : "";
          return numberToHexUnpadded(tag) + lenLen + len + data;
        },
        // v - value, l - left bytes (unparsed)
        decode(tag, data) {
          let { Err: E } = DER, pos = 0;
          if (tag < 0 || tag > 256)
            throw new E("tlv.encode: wrong tag");
          if (data.length < 2 || data[pos++] !== tag)
            throw new E("tlv.decode: wrong tlv");
          let first = data[pos++], isLong = !!(first & 128), length = 0;
          if (!isLong)
            length = first;
          else {
            let lenLen = first & 127;
            if (!lenLen)
              throw new E("tlv.decode(long): indefinite length not supported");
            if (lenLen > 4)
              throw new E("tlv.decode(long): byte length is too big");
            let lengthBytes = data.subarray(pos, pos + lenLen);
            if (lengthBytes.length !== lenLen)
              throw new E("tlv.decode: length bytes not complete");
            if (lengthBytes[0] === 0)
              throw new E("tlv.decode(long): zero leftmost byte");
            for (let b of lengthBytes)
              length = length << 8 | b;
            if (pos += lenLen, length < 128)
              throw new E("tlv.decode(long): not minimal encoding");
          }
          let v = data.subarray(pos, pos + length);
          if (v.length !== length)
            throw new E("tlv.decode: wrong value length");
          return { v, l: data.subarray(pos + length) };
        }
      },
      // https://crypto.stackexchange.com/a/57734 Leftmost bit of first byte is 'negative' flag,
      // since we always use positive integers here. It must always be empty:
      // - add zero byte if exists
      // - if next byte doesn't have a flag, leading zero is not allowed (minimal encoding)
      _int: {
        encode(num2) {
          let { Err: E } = DER;
          if (num2 < _0n5)
            throw new E("integer: negative integers are not allowed");
          let hex = numberToHexUnpadded(num2);
          if (Number.parseInt(hex[0], 16) & 8 && (hex = "00" + hex), hex.length & 1)
            throw new E("unexpected DER parsing assertion: unpadded hex");
          return hex;
        },
        decode(data) {
          let { Err: E } = DER;
          if (data[0] & 128)
            throw new E("invalid signature integer: negative");
          if (data[0] === 0 && !(data[1] & 128))
            throw new E("invalid signature integer: unnecessary leading zero");
          return bytesToNumberBE(data);
        }
      },
      toSig(hex) {
        let { Err: E, _int: int, _tlv: tlv } = DER, data = ensureBytes("signature", hex), { v: seqBytes, l: seqLeftBytes } = tlv.decode(48, data);
        if (seqLeftBytes.length)
          throw new E("invalid signature: left bytes after parsing");
        let { v: rBytes, l: rLeftBytes } = tlv.decode(2, seqBytes), { v: sBytes, l: sLeftBytes } = tlv.decode(2, rLeftBytes);
        if (sLeftBytes.length)
          throw new E("invalid signature: left bytes after parsing");
        return { r: int.decode(rBytes), s: int.decode(sBytes) };
      },
      hexFromSig(sig) {
        let { _tlv: tlv, _int: int } = DER, rs = tlv.encode(2, int.encode(sig.r)), ss = tlv.encode(2, int.encode(sig.s)), seq = rs + ss;
        return tlv.encode(48, seq);
      }
    };
    _0n5 = BigInt(0), _1n5 = BigInt(1), _2n3 = BigInt(2), _3n2 = BigInt(3), _4n2 = BigInt(4);
  }
});

// node_modules/@noble/curves/esm/_shortw_utils.js
function getHash(hash3) {
  return {
    hash: hash3,
    hmac: (key, ...msgs) => hmac(hash3, key, concatBytes(...msgs)),
    randomBytes
  };
}
function createCurve(curveDef, defHash) {
  let create2 = (hash3) => weierstrass({ ...curveDef, ...getHash(hash3) });
  return { ...create2(defHash), create: create2 };
}
var init_shortw_utils = __esm({
  "node_modules/@noble/curves/esm/_shortw_utils.js"() {
    init_hmac();
    init_utils2();
    init_weierstrass();
  }
});

// node_modules/@noble/curves/esm/abstract/hash-to-curve.js
function i2osp(value, length) {
  if (anum(value), anum(length), value < 0 || value >= 1 << 8 * length)
    throw new Error("invalid I2OSP input: " + value);
  let res = Array.from({ length }).fill(0);
  for (let i = length - 1; i >= 0; i--)
    res[i] = value & 255, value >>>= 8;
  return new Uint8Array(res);
}
function strxor(a, b) {
  let arr = new Uint8Array(a.length);
  for (let i = 0; i < a.length; i++)
    arr[i] = a[i] ^ b[i];
  return arr;
}
function anum(item) {
  if (!Number.isSafeInteger(item))
    throw new Error("number expected");
}
function expand_message_xmd(msg, DST, lenInBytes, H) {
  abytes2(msg), abytes2(DST), anum(lenInBytes), DST.length > 255 && (DST = H(concatBytes3(utf8ToBytes2("H2C-OVERSIZE-DST-"), DST)));
  let { outputLen: b_in_bytes, blockLen: r_in_bytes } = H, ell = Math.ceil(lenInBytes / b_in_bytes);
  if (lenInBytes > 65535 || ell > 255)
    throw new Error("expand_message_xmd: invalid lenInBytes");
  let DST_prime = concatBytes3(DST, i2osp(DST.length, 1)), Z_pad = i2osp(0, r_in_bytes), l_i_b_str = i2osp(lenInBytes, 2), b = new Array(ell), b_0 = H(concatBytes3(Z_pad, msg, l_i_b_str, i2osp(0, 1), DST_prime));
  b[0] = H(concatBytes3(b_0, i2osp(1, 1), DST_prime));
  for (let i = 1; i <= ell; i++) {
    let args = [strxor(b_0, b[i - 1]), i2osp(i + 1, 1), DST_prime];
    b[i] = H(concatBytes3(...args));
  }
  return concatBytes3(...b).slice(0, lenInBytes);
}
function expand_message_xof(msg, DST, lenInBytes, k, H) {
  if (abytes2(msg), abytes2(DST), anum(lenInBytes), DST.length > 255) {
    let dkLen = Math.ceil(2 * k / 8);
    DST = H.create({ dkLen }).update(utf8ToBytes2("H2C-OVERSIZE-DST-")).update(DST).digest();
  }
  if (lenInBytes > 65535 || DST.length > 255)
    throw new Error("expand_message_xof: invalid lenInBytes");
  return H.create({ dkLen: lenInBytes }).update(msg).update(i2osp(lenInBytes, 2)).update(DST).update(i2osp(DST.length, 1)).digest();
}
function hash_to_field(msg, count, options) {
  validateObject(options, {
    DST: "stringOrUint8Array",
    p: "bigint",
    m: "isSafeInteger",
    k: "isSafeInteger",
    hash: "hash"
  });
  let { p, k, m, hash: hash3, expand, DST: _DST } = options;
  abytes2(msg), anum(count);
  let DST = typeof _DST == "string" ? utf8ToBytes2(_DST) : _DST, log2p = p.toString(2).length, L = Math.ceil((log2p + k) / 8), len_in_bytes = count * m * L, prb;
  if (expand === "xmd")
    prb = expand_message_xmd(msg, DST, len_in_bytes, hash3);
  else if (expand === "xof")
    prb = expand_message_xof(msg, DST, len_in_bytes, k, hash3);
  else if (expand === "_internal_pass")
    prb = msg;
  else
    throw new Error('expand must be "xmd" or "xof"');
  let u = new Array(count);
  for (let i = 0; i < count; i++) {
    let e = new Array(m);
    for (let j = 0; j < m; j++) {
      let elm_offset = L * (j + i * m), tv = prb.subarray(elm_offset, elm_offset + L);
      e[j] = mod(os2ip(tv), p);
    }
    u[i] = e;
  }
  return u;
}
function isogenyMap(field, map) {
  let coeff = map.map((i) => Array.from(i).reverse());
  return (x, y) => {
    let [xn, xd, yn, yd] = coeff.map((val) => val.reduce((acc, i) => field.add(field.mul(acc, x), i))), [xd_inv, yd_inv] = FpInvertBatch(field, [xd, yd], !0);
    return x = field.mul(xn, xd_inv), y = field.mul(y, field.mul(yn, yd_inv)), { x, y };
  };
}
function createHasher2(Point2, mapToCurve, defaults) {
  if (typeof mapToCurve != "function")
    throw new Error("mapToCurve() must be defined");
  function map(num2) {
    return Point2.fromAffine(mapToCurve(num2));
  }
  function clear(initial) {
    let P = initial.clearCofactor();
    return P.equals(Point2.ZERO) ? Point2.ZERO : (P.assertValidity(), P);
  }
  return {
    defaults,
    // Encodes byte string to elliptic curve.
    // hash_to_curve from https://www.rfc-editor.org/rfc/rfc9380#section-3
    hashToCurve(msg, options) {
      let u = hash_to_field(msg, 2, { ...defaults, DST: defaults.DST, ...options }), u0 = map(u[0]), u1 = map(u[1]);
      return clear(u0.add(u1));
    },
    // Encodes byte string to elliptic curve.
    // encode_to_curve from https://www.rfc-editor.org/rfc/rfc9380#section-3
    encodeToCurve(msg, options) {
      let u = hash_to_field(msg, 1, { ...defaults, DST: defaults.encodeDST, ...options });
      return clear(map(u[0]));
    },
    // Same as encodeToCurve, but without hash
    mapToCurve(scalars) {
      if (!Array.isArray(scalars))
        throw new Error("expected array of bigints");
      for (let i of scalars)
        if (typeof i != "bigint")
          throw new Error("expected array of bigints");
      return clear(map(scalars));
    }
  };
}
var os2ip, init_hash_to_curve = __esm({
  "node_modules/@noble/curves/esm/abstract/hash-to-curve.js"() {
    init_modular();
    init_utils4();
    os2ip = bytesToNumberBE;
  }
});

// node_modules/@noble/curves/esm/secp256k1.js
var secp256k1_exports = {};
__export(secp256k1_exports, {
  encodeToCurve: () => encodeToCurve,
  hashToCurve: () => hashToCurve,
  schnorr: () => schnorr,
  secp256k1: () => secp256k1,
  secp256k1_hasher: () => secp256k1_hasher
});
function sqrtMod(y) {
  let P = secp256k1P, _3n3 = BigInt(3), _6n = BigInt(6), _11n = BigInt(11), _22n = BigInt(22), _23n = BigInt(23), _44n = BigInt(44), _88n = BigInt(88), b2 = y * y * y % P, b3 = b2 * b2 * y % P, b6 = pow2(b3, _3n3, P) * b3 % P, b9 = pow2(b6, _3n3, P) * b3 % P, b11 = pow2(b9, _2n4, P) * b2 % P, b22 = pow2(b11, _11n, P) * b11 % P, b44 = pow2(b22, _22n, P) * b22 % P, b88 = pow2(b44, _44n, P) * b44 % P, b176 = pow2(b88, _88n, P) * b88 % P, b220 = pow2(b176, _44n, P) * b44 % P, b223 = pow2(b220, _3n3, P) * b3 % P, t1 = pow2(b223, _23n, P) * b22 % P, t2 = pow2(t1, _6n, P) * b2 % P, root = pow2(t2, _2n4, P);
  if (!Fpk1.eql(Fpk1.sqr(root), y))
    throw new Error("Cannot find square root");
  return root;
}
function taggedHash(tag, ...messages) {
  let tagP = TAGGED_HASH_PREFIXES[tag];
  if (tagP === void 0) {
    let tagH = sha256(Uint8Array.from(tag, (c) => c.charCodeAt(0)));
    tagP = concatBytes3(tagH, tagH), TAGGED_HASH_PREFIXES[tag] = tagP;
  }
  return sha256(concatBytes3(tagP, ...messages));
}
function schnorrGetExtPubKey(priv) {
  let d_ = secp256k1.utils.normPrivateKeyToScalar(priv), p = Point.fromPrivateKey(d_);
  return { scalar: p.hasEvenY() ? d_ : modN(-d_), bytes: pointToBytes(p) };
}
function lift_x(x) {
  aInRange("x", x, _1n6, secp256k1P);
  let xx = modP(x * x), c = modP(xx * x + BigInt(7)), y = sqrtMod(c);
  y % _2n4 !== _0n6 && (y = modP(-y));
  let p = new Point(x, y, _1n6);
  return p.assertValidity(), p;
}
function challenge(...args) {
  return modN(num(taggedHash("BIP0340/challenge", ...args)));
}
function schnorrGetPublicKey(privateKey) {
  return schnorrGetExtPubKey(privateKey).bytes;
}
function schnorrSign(message, privateKey, auxRand = randomBytes(32)) {
  let m = ensureBytes("message", message), { bytes: px, scalar: d } = schnorrGetExtPubKey(privateKey), a = ensureBytes("auxRand", auxRand, 32), t = numTo32b(d ^ num(taggedHash("BIP0340/aux", a))), rand = taggedHash("BIP0340/nonce", t, px, m), k_ = modN(num(rand));
  if (k_ === _0n6)
    throw new Error("sign failed: k is zero");
  let { bytes: rx, scalar: k } = schnorrGetExtPubKey(k_), e = challenge(rx, px, m), sig = new Uint8Array(64);
  if (sig.set(rx, 0), sig.set(numTo32b(modN(k + e * d)), 32), !schnorrVerify(sig, m, px))
    throw new Error("sign: Invalid signature produced");
  return sig;
}
function schnorrVerify(signature, message, publicKey) {
  let sig = ensureBytes("signature", signature, 64), m = ensureBytes("message", message), pub = ensureBytes("publicKey", publicKey, 32);
  try {
    let P = lift_x(num(pub)), r = num(sig.subarray(0, 32));
    if (!inRange(r, _1n6, secp256k1P))
      return !1;
    let s = num(sig.subarray(32, 64));
    if (!inRange(s, _1n6, secp256k1N))
      return !1;
    let e = challenge(numTo32b(r), pointToBytes(P), m), R = GmulAdd(P, s, modN(-e));
    return !(!R || !R.hasEvenY() || R.toAffine().x !== r);
  } catch {
    return !1;
  }
}
var secp256k1P, secp256k1N, _0n6, _1n6, _2n4, divNearest, Fpk1, secp256k1, TAGGED_HASH_PREFIXES, pointToBytes, numTo32b, modP, modN, Point, GmulAdd, num, schnorr, isoMap, mapSWU, secp256k1_hasher, hashToCurve, encodeToCurve, init_secp256k1 = __esm({
  "node_modules/@noble/curves/esm/secp256k1.js"() {
    init_sha2();
    init_utils2();
    init_shortw_utils();
    init_hash_to_curve();
    init_modular();
    init_utils4();
    init_weierstrass();
    secp256k1P = BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"), secp256k1N = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"), _0n6 = BigInt(0), _1n6 = BigInt(1), _2n4 = BigInt(2), divNearest = (a, b) => (a + b / _2n4) / b;
    Fpk1 = Field(secp256k1P, void 0, void 0, { sqrt: sqrtMod }), secp256k1 = createCurve({
      a: _0n6,
      b: BigInt(7),
      Fp: Fpk1,
      n: secp256k1N,
      Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
      Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
      h: BigInt(1),
      lowS: !0,
      // Allow only low-S signatures by default in sign() and verify()
      endo: {
        // Endomorphism, see above
        beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
        splitScalar: (k) => {
          let n = secp256k1N, a1 = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), b1 = -_1n6 * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), a2 = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), b2 = a1, POW_2_128 = BigInt("0x100000000000000000000000000000000"), c1 = divNearest(b2 * k, n), c2 = divNearest(-b1 * k, n), k1 = mod(k - c1 * a1 - c2 * a2, n), k2 = mod(-c1 * b1 - c2 * b2, n), k1neg = k1 > POW_2_128, k2neg = k2 > POW_2_128;
          if (k1neg && (k1 = n - k1), k2neg && (k2 = n - k2), k1 > POW_2_128 || k2 > POW_2_128)
            throw new Error("splitScalar: Endomorphism failed, k=" + k);
          return { k1neg, k1, k2neg, k2 };
        }
      }
    }, sha256), TAGGED_HASH_PREFIXES = {};
    pointToBytes = (point) => point.toRawBytes(!0).slice(1), numTo32b = (n) => numberToBytesBE(n, 32), modP = (x) => mod(x, secp256k1P), modN = (x) => mod(x, secp256k1N), Point = secp256k1.ProjectivePoint, GmulAdd = (Q, a, b) => Point.BASE.multiplyAndAddUnsafe(Q, a, b);
    num = bytesToNumberBE;
    schnorr = {
      getPublicKey: schnorrGetPublicKey,
      sign: schnorrSign,
      verify: schnorrVerify,
      utils: {
        randomPrivateKey: secp256k1.utils.randomPrivateKey,
        lift_x,
        pointToBytes,
        numberToBytesBE,
        bytesToNumberBE,
        taggedHash,
        mod
      }
    }, isoMap = isogenyMap(Fpk1, [
      // xNum
      [
        "0x8e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38daaaaa8c7",
        "0x7d3d4c80bc321d5b9f315cea7fd44c5d595d2fc0bf63b92dfff1044f17c6581",
        "0x534c328d23f234e6e2a413deca25caece4506144037c40314ecbd0b53d9dd262",
        "0x8e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38daaaaa88c"
      ],
      // xDen
      [
        "0xd35771193d94918a9ca34ccbb7b640dd86cd409542f8487d9fe6b745781eb49b",
        "0xedadc6f64383dc1df7c4b2d51b54225406d36b641f5e41bbc52a56612a8c6d14",
        "0x0000000000000000000000000000000000000000000000000000000000000001"
        // LAST 1
      ],
      // yNum
      [
        "0x4bda12f684bda12f684bda12f684bda12f684bda12f684bda12f684b8e38e23c",
        "0xc75e0c32d5cb7c0fa9d0a54b12a0a6d5647ab046d686da6fdffc90fc201d71a3",
        "0x29a6194691f91a73715209ef6512e576722830a201be2018a765e85a9ecee931",
        "0x2f684bda12f684bda12f684bda12f684bda12f684bda12f684bda12f38e38d84"
      ],
      // yDen
      [
        "0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffff93b",
        "0x7a06534bb8bdb49fd5e9e6632722c2989467c1bfc8e8d978dfb425d2685c2573",
        "0x6484aa716545ca2cf3a70c3fa8fe337e0a3d21162f0d6299a7bf8192bfd2a76f",
        "0x0000000000000000000000000000000000000000000000000000000000000001"
        // LAST 1
      ]
    ].map((i) => i.map((j) => BigInt(j)))), mapSWU = mapToCurveSimpleSWU(Fpk1, {
      A: BigInt("0x3f8731abdd661adca08a5558f0f5d272e953d363cb6f0e5d405447c01a444533"),
      B: BigInt("1771"),
      Z: Fpk1.create(BigInt("-11"))
    }), secp256k1_hasher = createHasher2(secp256k1.ProjectivePoint, (scalars) => {
      let { x, y } = mapSWU(Fpk1.create(scalars[0]));
      return isoMap(x, y);
    }, {
      DST: "secp256k1_XMD:SHA-256_SSWU_RO_",
      encodeDST: "secp256k1_XMD:SHA-256_SSWU_NU_",
      p: Fpk1.ORDER,
      m: 1,
      k: 128,
      expand: "xmd",
      hash: sha256
    }), hashToCurve = secp256k1_hasher.hashToCurve, encodeToCurve = secp256k1_hasher.encodeToCurve;
  }
});

// node_modules/viem/_esm/utils/signature/recoverPublicKey.js
async function recoverPublicKey({ hash: hash3, signature }) {
  let hashHex = isHex(hash3) ? hash3 : toHex(hash3), { secp256k1: secp256k12 } = await Promise.resolve().then(() => (init_secp256k1(), secp256k1_exports));
  return `0x${(() => {
    if (typeof signature == "object" && "r" in signature && "s" in signature) {
      let { r, s, v, yParity } = signature, recoveryBit2 = yParity === void 0 && v !== void 0 && v >= 35n ? v % 2n === 0n ? 1 : 0 : toRecoveryBit(Number(yParity ?? v));
      return new secp256k12.Signature(hexToBigInt(r), hexToBigInt(s)).addRecoveryBit(recoveryBit2);
    }
    let signatureHex = isHex(signature) ? signature : toHex(signature);
    if (size(signatureHex) !== 65)
      throw new Error("invalid signature length");
    let yParityOrV = hexToNumber(`0x${signatureHex.slice(130)}`), recoveryBit = toRecoveryBit(yParityOrV);
    return secp256k12.Signature.fromCompact(signatureHex.substring(2, 130)).addRecoveryBit(recoveryBit);
  })().recoverPublicKey(hashHex.substring(2)).toHex(!1)}`;
}
function toRecoveryBit(yParityOrV) {
  if (yParityOrV === 0 || yParityOrV === 1)
    return yParityOrV;
  if (yParityOrV === 27)
    return 0;
  if (yParityOrV === 28)
    return 1;
  throw new Error("Invalid yParityOrV value");
}
var init_recoverPublicKey = __esm({
  "node_modules/viem/_esm/utils/signature/recoverPublicKey.js"() {
    init_isHex();
    init_size();
    init_fromHex();
    init_toHex();
  }
});

// node_modules/viem/_esm/utils/signature/recoverAddress.js
async function recoverAddress({ hash: hash3, signature }) {
  return publicKeyToAddress(await recoverPublicKey({ hash: hash3, signature }));
}
var init_recoverAddress = __esm({
  "node_modules/viem/_esm/utils/signature/recoverAddress.js"() {
    init_publicKeyToAddress();
    init_recoverPublicKey();
  }
});

// node_modules/viem/_esm/utils/encoding/toRlp.js
function toRlp(bytes, to = "hex") {
  if (to === "hex")
    return ["0x", encodeHex(bytes)].join("");
  let encodable = getEncodable(bytes), cursor = createCursor(new Uint8Array(encodable.length));
  return encodable.encode(cursor), to === "hex" ? bytesToHex(cursor.bytes) : cursor.bytes;
}
function encodeHex(value) {
  if (Array.isArray(value)) {
    let body2 = "";
    for (let item of value)
      body2 += encodeHex(item);
    return encodeHexPrefix(body2.length / 2, 192) + body2;
  }
  let body = (() => {
    if (typeof value == "string" && hexRegex.test(value)) {
      let hex = value.slice(2).toLowerCase();
      return hex.length % 2 ? `0${hex}` : hex;
    }
    if (value instanceof Uint8Array)
      return bytesToHex(value).slice(2);
  })();
  if (body === void 0) {
    let encodable = getEncodableBytes(value), cursor = createCursor(new Uint8Array(encodable.length));
    return encodable.encode(cursor), bytesToHex(cursor.bytes).slice(2);
  }
  return body.length === 2 && body < "80" ? body : encodeHexPrefix(body.length / 2, 128) + body;
}
function encodeHexPrefix(length, offset) {
  if (length <= 55)
    return (offset + length).toString(16);
  let size4 = getSizeOfLength(length);
  return (offset + 55 + size4).toString(16) + length.toString(16).padStart(size4 * 2, "0");
}
function getEncodable(bytes) {
  return Array.isArray(bytes) ? getEncodableList(bytes.map((x) => getEncodable(x))) : getEncodableBytes(bytes);
}
function getEncodableList(list) {
  let bodyLength = list.reduce((acc, x) => acc + x.length, 0), sizeOfBodyLength = getSizeOfLength(bodyLength);
  return {
    length: bodyLength <= 55 ? 1 + bodyLength : 1 + sizeOfBodyLength + bodyLength,
    encode(cursor) {
      bodyLength <= 55 ? cursor.pushByte(192 + bodyLength) : (cursor.pushByte(247 + sizeOfBodyLength), sizeOfBodyLength === 1 ? cursor.pushUint8(bodyLength) : sizeOfBodyLength === 2 ? cursor.pushUint16(bodyLength) : sizeOfBodyLength === 3 ? cursor.pushUint24(bodyLength) : cursor.pushUint32(bodyLength));
      for (let { encode: encode5 } of list)
        encode5(cursor);
    }
  };
}
function getEncodableBytes(bytesOrHex) {
  let bytes = typeof bytesOrHex == "string" ? hexToBytes(bytesOrHex) : bytesOrHex, sizeOfBytesLength = getSizeOfLength(bytes.length);
  return {
    length: bytes.length === 1 && bytes[0] < 128 ? 1 : bytes.length <= 55 ? 1 + bytes.length : 1 + sizeOfBytesLength + bytes.length,
    encode(cursor) {
      bytes.length === 1 && bytes[0] < 128 ? cursor.pushBytes(bytes) : bytes.length <= 55 ? (cursor.pushByte(128 + bytes.length), cursor.pushBytes(bytes)) : (cursor.pushByte(183 + sizeOfBytesLength), sizeOfBytesLength === 1 ? cursor.pushUint8(bytes.length) : sizeOfBytesLength === 2 ? cursor.pushUint16(bytes.length) : sizeOfBytesLength === 3 ? cursor.pushUint24(bytes.length) : cursor.pushUint32(bytes.length), cursor.pushBytes(bytes));
    }
  };
}
function getSizeOfLength(length) {
  if (length < 2 ** 8)
    return 1;
  if (length < 2 ** 16)
    return 2;
  if (length < 2 ** 24)
    return 3;
  if (length < 2 ** 32)
    return 4;
  throw new BaseError2("Length is too large.");
}
var hexRegex, init_toRlp = __esm({
  "node_modules/viem/_esm/utils/encoding/toRlp.js"() {
    init_base();
    init_cursor2();
    init_toBytes();
    init_toHex();
    hexRegex = /^0x[0-9a-fA-F]*$/;
  }
});

// node_modules/viem/_esm/utils/authorization/hashAuthorization.js
function hashAuthorization(parameters) {
  let { chainId, nonce, to } = parameters, address = parameters.contractAddress ?? parameters.address, hash3 = keccak256(concatHex([
    "0x05",
    toRlp([
      chainId ? numberToHex(chainId) : "0x",
      address,
      nonce ? numberToHex(nonce) : "0x"
    ])
  ]));
  return to === "bytes" ? hexToBytes(hash3) : hash3;
}
var init_hashAuthorization = __esm({
  "node_modules/viem/_esm/utils/authorization/hashAuthorization.js"() {
    init_concat();
    init_toBytes();
    init_toHex();
    init_toRlp();
    init_keccak256();
  }
});

// node_modules/viem/_esm/utils/authorization/recoverAuthorizationAddress.js
async function recoverAuthorizationAddress(parameters) {
  let { authorization } = parameters, signature = parameters.signature ?? authorization;
  if (typeof signature == "object" && typeof signature.yParity == "number" && signature.yParity !== 0 && signature.yParity !== 1)
    throw new InvalidYParityError({ yParity: BigInt(signature.yParity) });
  return recoverAddress({
    hash: hashAuthorization(authorization),
    signature
  });
}
var init_recoverAuthorizationAddress = __esm({
  "node_modules/viem/_esm/utils/authorization/recoverAuthorizationAddress.js"() {
    init_transaction();
    init_recoverAddress();
    init_hashAuthorization();
  }
});

// node_modules/viem/_esm/errors/estimateGas.js
var EstimateGasExecutionError, init_estimateGas = __esm({
  "node_modules/viem/_esm/errors/estimateGas.js"() {
    init_formatEther();
    init_formatGwei();
    init_base();
    init_transaction();
    EstimateGasExecutionError = class extends BaseError2 {
      cause;
      constructor(cause, { account, docsPath: docsPath8, chain, data, gas, gasPrice, maxFeePerGas, maxPriorityFeePerGas, nonce, to, value }) {
        let prettyArgs = prettyPrint({
          from: account?.address,
          to,
          value: typeof value < "u" && `${formatEther2(value)} ${chain?.nativeCurrency?.symbol || "ETH"}`,
          data,
          gas,
          gasPrice: typeof gasPrice < "u" && `${formatGwei2(gasPrice)} gwei`,
          maxFeePerGas: typeof maxFeePerGas < "u" && `${formatGwei2(maxFeePerGas)} gwei`,
          maxPriorityFeePerGas: typeof maxPriorityFeePerGas < "u" && `${formatGwei2(maxPriorityFeePerGas)} gwei`,
          nonce
        });
        super(cause.shortMessage, {
          cause,
          docsPath: docsPath8,
          metaMessages: [
            ...cause.metaMessages ? [...cause.metaMessages, " "] : [],
            "Estimate Gas Arguments:",
            prettyArgs
          ].filter(Boolean),
          name: "EstimateGasExecutionError"
        }), this.cause = cause;
      }
    };
  }
});

// node_modules/viem/_esm/errors/node.js
var ExecutionRevertedError, FeeCapTooHighError, FeeCapTooLowError, NonceTooHighError, NonceTooLowError, NonceMaxValueError, InsufficientFundsError, IntrinsicGasTooHighError, IntrinsicGasTooLowError, TransactionTypeNotSupportedError, TipAboveFeeCapError, UnknownNodeError, init_node = __esm({
  "node_modules/viem/_esm/errors/node.js"() {
    init_formatGwei();
    init_base();
    ExecutionRevertedError = class extends BaseError2 {
      static code = 3;
      static nodeMessage = /execution reverted|gas required exceeds allowance/;
      constructor({ cause, message } = {}) {
        let reason = message?.replace("execution reverted: ", "")?.replace("execution reverted", "");
        super(`Execution reverted ${reason ? `with reason: ${reason}` : "for an unknown reason"}.`, {
          cause,
          name: "ExecutionRevertedError"
        });
      }
    }, FeeCapTooHighError = class extends BaseError2 {
      static nodeMessage = /max fee per gas higher than 2\^256-1|fee cap higher than 2\^256-1/;
      constructor({ cause, maxFeePerGas } = {}) {
        super(`The fee cap (\`maxFeePerGas\`${typeof maxFeePerGas == "bigint" ? ` = ${formatGwei2(maxFeePerGas)} gwei` : ""}) cannot be higher than the maximum allowed value (2^256-1).`, {
          cause,
          name: "FeeCapTooHighError"
        });
      }
    }, FeeCapTooLowError = class extends BaseError2 {
      static nodeMessage = /max fee per gas less than block base fee|fee cap less than block base fee|transaction is outdated/;
      constructor({ cause, maxFeePerGas } = {}) {
        super(`The fee cap (\`maxFeePerGas\`${typeof maxFeePerGas == "bigint" ? ` = ${formatGwei2(maxFeePerGas)} gwei` : ""}) cannot be lower than the block base fee.`, {
          cause,
          name: "FeeCapTooLowError"
        });
      }
    }, NonceTooHighError = class extends BaseError2 {
      static nodeMessage = /nonce too high/;
      constructor({ cause, nonce } = {}) {
        super(`Nonce provided for the transaction ${nonce ? `(${nonce}) ` : ""}is higher than the next one expected.`, { cause, name: "NonceTooHighError" });
      }
    }, NonceTooLowError = class extends BaseError2 {
      static nodeMessage = /nonce too low|transaction already imported|already known/;
      constructor({ cause, nonce } = {}) {
        super([
          `Nonce provided for the transaction ${nonce ? `(${nonce}) ` : ""}is lower than the current nonce of the account.`,
          "Try increasing the nonce or find the latest nonce with `getTransactionCount`."
        ].join(`
`), { cause, name: "NonceTooLowError" });
      }
    }, NonceMaxValueError = class extends BaseError2 {
      static nodeMessage = /nonce has max value/;
      constructor({ cause, nonce } = {}) {
        super(`Nonce provided for the transaction ${nonce ? `(${nonce}) ` : ""}exceeds the maximum allowed nonce.`, { cause, name: "NonceMaxValueError" });
      }
    }, InsufficientFundsError = class extends BaseError2 {
      static nodeMessage = /insufficient funds|exceeds transaction sender account balance|outoffunds/;
      constructor({ cause } = {}) {
        super([
          "The total cost (gas * gas fee + value) of executing this transaction exceeds the balance of the account."
        ].join(`
`), {
          cause,
          metaMessages: [
            "This error could arise when the account does not have enough funds to:",
            " - pay for the total gas fee,",
            " - pay for the value to send.",
            " ",
            "The cost of the transaction is calculated as `gas * gas fee + value`, where:",
            " - `gas` is the amount of gas needed for transaction to execute,",
            " - `gas fee` is the gas fee,",
            " - `value` is the amount of ether to send to the recipient."
          ],
          name: "InsufficientFundsError"
        });
      }
    }, IntrinsicGasTooHighError = class extends BaseError2 {
      static nodeMessage = /intrinsic gas too high|gas limit reached/;
      constructor({ cause, gas } = {}) {
        super(`The amount of gas ${gas ? `(${gas}) ` : ""}provided for the transaction exceeds the limit allowed for the block.`, {
          cause,
          name: "IntrinsicGasTooHighError"
        });
      }
    }, IntrinsicGasTooLowError = class extends BaseError2 {
      static nodeMessage = /intrinsic gas too low/;
      constructor({ cause, gas } = {}) {
        super(`The amount of gas ${gas ? `(${gas}) ` : ""}provided for the transaction is too low.`, {
          cause,
          name: "IntrinsicGasTooLowError"
        });
      }
    }, TransactionTypeNotSupportedError = class extends BaseError2 {
      static nodeMessage = /transaction type not valid/;
      constructor({ cause }) {
        super("The transaction type is not supported for this chain.", {
          cause,
          name: "TransactionTypeNotSupportedError"
        });
      }
    }, TipAboveFeeCapError = class extends BaseError2 {
      static nodeMessage = /max priority fee per gas higher than max fee per gas|tip higher than fee cap/;
      constructor({ cause, maxPriorityFeePerGas, maxFeePerGas } = {}) {
        super([
          `The provided tip (\`maxPriorityFeePerGas\`${typeof maxPriorityFeePerGas == "bigint" ? ` = ${formatGwei2(maxPriorityFeePerGas)} gwei` : ""}) cannot be higher than the fee cap (\`maxFeePerGas\`${typeof maxFeePerGas == "bigint" ? ` = ${formatGwei2(maxFeePerGas)} gwei` : ""}).`
        ].join(`
`), {
          cause,
          name: "TipAboveFeeCapError"
        });
      }
    }, UnknownNodeError = class extends BaseError2 {
      constructor({ cause }) {
        super(`An error occurred while executing: ${cause?.shortMessage}`, {
          cause,
          name: "UnknownNodeError"
        });
      }
    };
  }
});

// node_modules/viem/_esm/utils/errors/getNodeError.js
function getNodeError(err, args) {
  let message = (err.details || "").toLowerCase(), executionRevertedError = err instanceof BaseError2 ? err.walk((e) => e?.code === ExecutionRevertedError.code) : err;
  return executionRevertedError instanceof BaseError2 ? new ExecutionRevertedError({
    cause: err,
    message: executionRevertedError.details
  }) : ExecutionRevertedError.nodeMessage.test(message) ? new ExecutionRevertedError({
    cause: err,
    message: err.details
  }) : FeeCapTooHighError.nodeMessage.test(message) ? new FeeCapTooHighError({
    cause: err,
    maxFeePerGas: args?.maxFeePerGas
  }) : FeeCapTooLowError.nodeMessage.test(message) ? new FeeCapTooLowError({
    cause: err,
    maxFeePerGas: args?.maxFeePerGas
  }) : NonceTooHighError.nodeMessage.test(message) ? new NonceTooHighError({ cause: err, nonce: args?.nonce }) : NonceTooLowError.nodeMessage.test(message) ? new NonceTooLowError({ cause: err, nonce: args?.nonce }) : NonceMaxValueError.nodeMessage.test(message) ? new NonceMaxValueError({ cause: err, nonce: args?.nonce }) : InsufficientFundsError.nodeMessage.test(message) ? new InsufficientFundsError({ cause: err }) : IntrinsicGasTooHighError.nodeMessage.test(message) ? new IntrinsicGasTooHighError({ cause: err, gas: args?.gas }) : IntrinsicGasTooLowError.nodeMessage.test(message) ? new IntrinsicGasTooLowError({ cause: err, gas: args?.gas }) : TransactionTypeNotSupportedError.nodeMessage.test(message) ? new TransactionTypeNotSupportedError({ cause: err }) : TipAboveFeeCapError.nodeMessage.test(message) ? new TipAboveFeeCapError({
    cause: err,
    maxFeePerGas: args?.maxFeePerGas,
    maxPriorityFeePerGas: args?.maxPriorityFeePerGas
  }) : new UnknownNodeError({
    cause: err
  });
}
var init_getNodeError = __esm({
  "node_modules/viem/_esm/utils/errors/getNodeError.js"() {
    init_base();
    init_node();
  }
});

// node_modules/viem/_esm/utils/errors/getEstimateGasError.js
function getEstimateGasError(err, { docsPath: docsPath8, ...args }) {
  let cause = (() => {
    let cause2 = getNodeError(err, args);
    return cause2 instanceof UnknownNodeError ? err : cause2;
  })();
  return new EstimateGasExecutionError(cause, {
    docsPath: docsPath8,
    ...args
  });
}
var init_getEstimateGasError = __esm({
  "node_modules/viem/_esm/utils/errors/getEstimateGasError.js"() {
    init_estimateGas();
    init_node();
    init_getNodeError();
  }
});

// node_modules/viem/_esm/utils/formatters/extract.js
function extract(value_, { format: format2 }) {
  if (!format2)
    return {};
  let value = {};
  function extract_(formatted2) {
    let keys = Object.keys(formatted2);
    for (let key of keys)
      key in value_ && (value[key] = value_[key]), formatted2[key] && typeof formatted2[key] == "object" && !Array.isArray(formatted2[key]) && extract_(formatted2[key]);
  }
  let formatted = format2(value_ || {});
  return extract_(formatted), value;
}
var init_extract = __esm({
  "node_modules/viem/_esm/utils/formatters/extract.js"() {
  }
});

// node_modules/viem/_esm/utils/formatters/transactionRequest.js
function formatTransactionRequest(request, _) {
  let rpcRequest = {};
  return typeof request.authorizationList < "u" && (rpcRequest.authorizationList = formatAuthorizationList(request.authorizationList)), typeof request.accessList < "u" && (rpcRequest.accessList = request.accessList), typeof request.blobVersionedHashes < "u" && (rpcRequest.blobVersionedHashes = request.blobVersionedHashes), typeof request.blobs < "u" && (typeof request.blobs[0] != "string" ? rpcRequest.blobs = request.blobs.map((x) => bytesToHex(x)) : rpcRequest.blobs = request.blobs), typeof request.data < "u" && (rpcRequest.data = request.data), request.account && (rpcRequest.from = request.account.address), typeof request.from < "u" && (rpcRequest.from = request.from), typeof request.gas < "u" && (rpcRequest.gas = numberToHex(request.gas)), typeof request.gasPrice < "u" && (rpcRequest.gasPrice = numberToHex(request.gasPrice)), typeof request.maxFeePerBlobGas < "u" && (rpcRequest.maxFeePerBlobGas = numberToHex(request.maxFeePerBlobGas)), typeof request.maxFeePerGas < "u" && (rpcRequest.maxFeePerGas = numberToHex(request.maxFeePerGas)), typeof request.maxPriorityFeePerGas < "u" && (rpcRequest.maxPriorityFeePerGas = numberToHex(request.maxPriorityFeePerGas)), typeof request.nonce < "u" && (rpcRequest.nonce = numberToHex(request.nonce)), typeof request.to < "u" && (rpcRequest.to = request.to), typeof request.type < "u" && (rpcRequest.type = rpcTransactionType[request.type]), typeof request.value < "u" && (rpcRequest.value = numberToHex(request.value)), rpcRequest;
}
function formatAuthorizationList(authorizationList) {
  return authorizationList.map((authorization) => ({
    address: authorization.address,
    r: authorization.r ? numberToHex(BigInt(authorization.r)) : authorization.r,
    s: authorization.s ? numberToHex(BigInt(authorization.s)) : authorization.s,
    chainId: numberToHex(authorization.chainId),
    nonce: numberToHex(authorization.nonce),
    ...typeof authorization.yParity < "u" ? { yParity: numberToHex(authorization.yParity) } : {},
    ...typeof authorization.v < "u" && typeof authorization.yParity > "u" ? { v: numberToHex(authorization.v) } : {}
  }));
}
var rpcTransactionType, init_transactionRequest = __esm({
  "node_modules/viem/_esm/utils/formatters/transactionRequest.js"() {
    init_toHex();
    rpcTransactionType = {
      legacy: "0x0",
      eip2930: "0x1",
      eip1559: "0x2",
      eip4844: "0x3",
      eip7702: "0x4"
    };
  }
});

// node_modules/viem/_esm/utils/stateOverride.js
function serializeStateMapping(stateMapping) {
  if (!(!stateMapping || stateMapping.length === 0))
    return stateMapping.reduce((acc, { slot, value }) => {
      if (slot.length !== 66)
        throw new InvalidBytesLengthError({
          size: slot.length,
          targetSize: 66,
          type: "hex"
        });
      if (value.length !== 66)
        throw new InvalidBytesLengthError({
          size: value.length,
          targetSize: 66,
          type: "hex"
        });
      return acc[slot] = value, acc;
    }, {});
}
function serializeAccountStateOverride(parameters) {
  let { balance, nonce, state, stateDiff, code } = parameters, rpcAccountStateOverride = {};
  if (code !== void 0 && (rpcAccountStateOverride.code = code), balance !== void 0 && (rpcAccountStateOverride.balance = numberToHex(balance)), nonce !== void 0 && (rpcAccountStateOverride.nonce = numberToHex(nonce)), state !== void 0 && (rpcAccountStateOverride.state = serializeStateMapping(state)), stateDiff !== void 0) {
    if (rpcAccountStateOverride.state)
      throw new StateAssignmentConflictError();
    rpcAccountStateOverride.stateDiff = serializeStateMapping(stateDiff);
  }
  return rpcAccountStateOverride;
}
function serializeStateOverride(parameters) {
  if (!parameters)
    return;
  let rpcStateOverride = {}, addresses = /* @__PURE__ */ new Set();
  for (let { address, ...accountState } of parameters) {
    if (!isAddress(address, { strict: !1 }))
      throw new InvalidAddressError({ address });
    let key = address.toLowerCase();
    if (addresses.has(key))
      throw new AccountStateConflictError({ address });
    addresses.add(key), rpcStateOverride[address] = serializeAccountStateOverride(accountState);
  }
  return rpcStateOverride;
}
var init_stateOverride2 = __esm({
  "node_modules/viem/_esm/utils/stateOverride.js"() {
    init_address();
    init_data();
    init_stateOverride();
    init_isAddress();
    init_toHex();
  }
});

// node_modules/viem/_esm/constants/number.js
var maxInt8, maxInt16, maxInt24, maxInt32, maxInt40, maxInt48, maxInt56, maxInt64, maxInt72, maxInt80, maxInt88, maxInt96, maxInt104, maxInt112, maxInt120, maxInt128, maxInt136, maxInt144, maxInt152, maxInt160, maxInt168, maxInt176, maxInt184, maxInt192, maxInt200, maxInt208, maxInt216, maxInt224, maxInt232, maxInt240, maxInt248, maxInt256, minInt8, minInt16, minInt24, minInt32, minInt40, minInt48, minInt56, minInt64, minInt72, minInt80, minInt88, minInt96, minInt104, minInt112, minInt120, minInt128, minInt136, minInt144, minInt152, minInt160, minInt168, minInt176, minInt184, minInt192, minInt200, minInt208, minInt216, minInt224, minInt232, minInt240, minInt248, minInt256, maxUint8, maxUint16, maxUint24, maxUint32, maxUint40, maxUint48, maxUint56, maxUint64, maxUint72, maxUint80, maxUint88, maxUint96, maxUint104, maxUint112, maxUint120, maxUint128, maxUint136, maxUint144, maxUint152, maxUint160, maxUint168, maxUint176, maxUint184, maxUint192, maxUint200, maxUint208, maxUint216, maxUint224, maxUint232, maxUint240, maxUint248, maxUint256, init_number = __esm({
  "node_modules/viem/_esm/constants/number.js"() {
    maxInt8 = 2n ** (8n - 1n) - 1n, maxInt16 = 2n ** (16n - 1n) - 1n, maxInt24 = 2n ** (24n - 1n) - 1n, maxInt32 = 2n ** (32n - 1n) - 1n, maxInt40 = 2n ** (40n - 1n) - 1n, maxInt48 = 2n ** (48n - 1n) - 1n, maxInt56 = 2n ** (56n - 1n) - 1n, maxInt64 = 2n ** (64n - 1n) - 1n, maxInt72 = 2n ** (72n - 1n) - 1n, maxInt80 = 2n ** (80n - 1n) - 1n, maxInt88 = 2n ** (88n - 1n) - 1n, maxInt96 = 2n ** (96n - 1n) - 1n, maxInt104 = 2n ** (104n - 1n) - 1n, maxInt112 = 2n ** (112n - 1n) - 1n, maxInt120 = 2n ** (120n - 1n) - 1n, maxInt128 = 2n ** (128n - 1n) - 1n, maxInt136 = 2n ** (136n - 1n) - 1n, maxInt144 = 2n ** (144n - 1n) - 1n, maxInt152 = 2n ** (152n - 1n) - 1n, maxInt160 = 2n ** (160n - 1n) - 1n, maxInt168 = 2n ** (168n - 1n) - 1n, maxInt176 = 2n ** (176n - 1n) - 1n, maxInt184 = 2n ** (184n - 1n) - 1n, maxInt192 = 2n ** (192n - 1n) - 1n, maxInt200 = 2n ** (200n - 1n) - 1n, maxInt208 = 2n ** (208n - 1n) - 1n, maxInt216 = 2n ** (216n - 1n) - 1n, maxInt224 = 2n ** (224n - 1n) - 1n, maxInt232 = 2n ** (232n - 1n) - 1n, maxInt240 = 2n ** (240n - 1n) - 1n, maxInt248 = 2n ** (248n - 1n) - 1n, maxInt256 = 2n ** (256n - 1n) - 1n, minInt8 = -(2n ** (8n - 1n)), minInt16 = -(2n ** (16n - 1n)), minInt24 = -(2n ** (24n - 1n)), minInt32 = -(2n ** (32n - 1n)), minInt40 = -(2n ** (40n - 1n)), minInt48 = -(2n ** (48n - 1n)), minInt56 = -(2n ** (56n - 1n)), minInt64 = -(2n ** (64n - 1n)), minInt72 = -(2n ** (72n - 1n)), minInt80 = -(2n ** (80n - 1n)), minInt88 = -(2n ** (88n - 1n)), minInt96 = -(2n ** (96n - 1n)), minInt104 = -(2n ** (104n - 1n)), minInt112 = -(2n ** (112n - 1n)), minInt120 = -(2n ** (120n - 1n)), minInt128 = -(2n ** (128n - 1n)), minInt136 = -(2n ** (136n - 1n)), minInt144 = -(2n ** (144n - 1n)), minInt152 = -(2n ** (152n - 1n)), minInt160 = -(2n ** (160n - 1n)), minInt168 = -(2n ** (168n - 1n)), minInt176 = -(2n ** (176n - 1n)), minInt184 = -(2n ** (184n - 1n)), minInt192 = -(2n ** (192n - 1n)), minInt200 = -(2n ** (200n - 1n)), minInt208 = -(2n ** (208n - 1n)), minInt216 = -(2n ** (216n - 1n)), minInt224 = -(2n ** (224n - 1n)), minInt232 = -(2n ** (232n - 1n)), minInt240 = -(2n ** (240n - 1n)), minInt248 = -(2n ** (248n - 1n)), minInt256 = -(2n ** (256n - 1n)), maxUint8 = 2n ** 8n - 1n, maxUint16 = 2n ** 16n - 1n, maxUint24 = 2n ** 24n - 1n, maxUint32 = 2n ** 32n - 1n, maxUint40 = 2n ** 40n - 1n, maxUint48 = 2n ** 48n - 1n, maxUint56 = 2n ** 56n - 1n, maxUint64 = 2n ** 64n - 1n, maxUint72 = 2n ** 72n - 1n, maxUint80 = 2n ** 80n - 1n, maxUint88 = 2n ** 88n - 1n, maxUint96 = 2n ** 96n - 1n, maxUint104 = 2n ** 104n - 1n, maxUint112 = 2n ** 112n - 1n, maxUint120 = 2n ** 120n - 1n, maxUint128 = 2n ** 128n - 1n, maxUint136 = 2n ** 136n - 1n, maxUint144 = 2n ** 144n - 1n, maxUint152 = 2n ** 152n - 1n, maxUint160 = 2n ** 160n - 1n, maxUint168 = 2n ** 168n - 1n, maxUint176 = 2n ** 176n - 1n, maxUint184 = 2n ** 184n - 1n, maxUint192 = 2n ** 192n - 1n, maxUint200 = 2n ** 200n - 1n, maxUint208 = 2n ** 208n - 1n, maxUint216 = 2n ** 216n - 1n, maxUint224 = 2n ** 224n - 1n, maxUint232 = 2n ** 232n - 1n, maxUint240 = 2n ** 240n - 1n, maxUint248 = 2n ** 248n - 1n, maxUint256 = 2n ** 256n - 1n;
  }
});

// node_modules/viem/_esm/utils/transaction/assertRequest.js
function assertRequest(args) {
  let { account: account_, maxFeePerGas, maxPriorityFeePerGas, to } = args, account = account_ ? parseAccount(account_) : void 0;
  if (account && !isAddress(account.address))
    throw new InvalidAddressError({ address: account.address });
  if (to && !isAddress(to))
    throw new InvalidAddressError({ address: to });
  if (maxFeePerGas && maxFeePerGas > maxUint256)
    throw new FeeCapTooHighError({ maxFeePerGas });
  if (typeof maxPriorityFeePerGas == "bigint" && typeof maxFeePerGas == "bigint" && maxPriorityFeePerGas > maxFeePerGas)
    throw new TipAboveFeeCapError({ maxFeePerGas, maxPriorityFeePerGas });
}
var init_assertRequest = __esm({
  "node_modules/viem/_esm/utils/transaction/assertRequest.js"() {
    init_parseAccount();
    init_number();
    init_address();
    init_node();
    init_isAddress();
  }
});

// node_modules/viem/_esm/errors/fee.js
var BaseFeeScalarError, Eip1559FeesNotSupportedError, MaxFeePerGasTooLowError, init_fee = __esm({
  "node_modules/viem/_esm/errors/fee.js"() {
    init_formatGwei();
    init_base();
    BaseFeeScalarError = class extends BaseError2 {
      constructor() {
        super("`baseFeeMultiplier` must be greater than 1.", {
          name: "BaseFeeScalarError"
        });
      }
    }, Eip1559FeesNotSupportedError = class extends BaseError2 {
      constructor() {
        super("Chain does not support EIP-1559 fees.", {
          name: "Eip1559FeesNotSupportedError"
        });
      }
    }, MaxFeePerGasTooLowError = class extends BaseError2 {
      constructor({ maxPriorityFeePerGas }) {
        super(`\`maxFeePerGas\` cannot be less than the \`maxPriorityFeePerGas\` (${formatGwei2(maxPriorityFeePerGas)} gwei).`, { name: "MaxFeePerGasTooLowError" });
      }
    };
  }
});

// node_modules/viem/_esm/errors/block.js
var BlockNotFoundError, init_block = __esm({
  "node_modules/viem/_esm/errors/block.js"() {
    init_base();
    BlockNotFoundError = class extends BaseError2 {
      constructor({ blockHash, blockNumber }) {
        let identifier = "Block";
        blockHash && (identifier = `Block at hash "${blockHash}"`), blockNumber && (identifier = `Block at number "${blockNumber}"`), super(`${identifier} could not be found.`, { name: "BlockNotFoundError" });
      }
    };
  }
});

// node_modules/viem/_esm/utils/formatters/transaction.js
function formatTransaction(transaction, _) {
  let type = transaction.type ? transactionType[transaction.type] : void 0, transaction_ = {
    ...(() => {
      let value = transaction;
      if (type === "legacy") {
        let { accessList: _accessList, maxFeePerBlobGas: _maxFeePerBlobGas, maxFeePerGas: _maxFeePerGas, maxPriorityFeePerGas: _maxPriorityFeePerGas, yParity: _yParity, ...rest2 } = value;
        return rest2;
      }
      if (type === "eip2930") {
        let { maxFeePerBlobGas: _maxFeePerBlobGas, maxFeePerGas: _maxFeePerGas, maxPriorityFeePerGas: _maxPriorityFeePerGas, ...rest2 } = value;
        return rest2;
      }
      if (type === "eip1559") {
        let { maxFeePerBlobGas: _maxFeePerBlobGas, ...rest2 } = value;
        return rest2;
      }
      return transaction;
    })(),
    blockHash: transaction.blockHash ? transaction.blockHash : null,
    blockNumber: transaction.blockNumber ? BigInt(transaction.blockNumber) : null,
    ...transaction.blockTimestamp != null && {
      blockTimestamp: BigInt(transaction.blockTimestamp)
    },
    chainId: transaction.chainId ? hexToNumber(transaction.chainId) : void 0,
    gas: transaction.gas ? BigInt(transaction.gas) : void 0,
    gasPrice: transaction.gasPrice ? BigInt(transaction.gasPrice) : void 0,
    ...(() => {
      let maxFeePerBlobGas = transaction.maxFeePerBlobGas ? BigInt(transaction.maxFeePerBlobGas) : void 0, maxFeePerGas = transaction.maxFeePerGas ? BigInt(transaction.maxFeePerGas) : void 0, maxPriorityFeePerGas = transaction.maxPriorityFeePerGas ? BigInt(transaction.maxPriorityFeePerGas) : void 0;
      return type === "legacy" || type === "eip2930" ? {} : type === "eip1559" ? { maxFeePerGas, maxPriorityFeePerGas } : { maxFeePerBlobGas, maxFeePerGas, maxPriorityFeePerGas };
    })(),
    nonce: transaction.nonce ? hexToNumber(transaction.nonce) : void 0,
    to: transaction.to ? transaction.to : null,
    transactionIndex: transaction.transactionIndex ? Number(transaction.transactionIndex) : null,
    type,
    typeHex: transaction.type ? transaction.type : void 0,
    value: transaction.value ? BigInt(transaction.value) : void 0,
    v: transaction.v ? BigInt(transaction.v) : void 0
  };
  transaction.authorizationList && (transaction_.authorizationList = formatAuthorizationList2(transaction.authorizationList));
  let yParity = (() => {
    if (transaction.yParity)
      return Number(transaction.yParity);
    if (typeof transaction_.v == "bigint") {
      if (transaction_.v === 0n || transaction_.v === 27n)
        return 0;
      if (transaction_.v === 1n || transaction_.v === 28n)
        return 1;
      if (transaction_.v >= 35n)
        return transaction_.v % 2n === 0n ? 1 : 0;
    }
  })();
  return type !== "legacy" && (transaction_.yParity = yParity), transaction_;
}
function formatAuthorizationList2(authorizationList) {
  return authorizationList.map((authorization) => ({
    address: authorization.address,
    chainId: Number(authorization.chainId),
    nonce: Number(authorization.nonce),
    r: authorization.r,
    s: authorization.s,
    yParity: Number(authorization.yParity)
  }));
}
var transactionType, init_transaction2 = __esm({
  "node_modules/viem/_esm/utils/formatters/transaction.js"() {
    init_fromHex();
    transactionType = {
      "0x0": "legacy",
      "0x1": "eip2930",
      "0x2": "eip1559",
      "0x3": "eip4844",
      "0x4": "eip7702"
    };
  }
});

// node_modules/viem/_esm/utils/formatters/block.js
function formatBlock(block, _) {
  let transactions = (block.transactions ?? []).map((transaction) => typeof transaction == "string" ? transaction : formatTransaction(transaction));
  return {
    ...block,
    baseFeePerGas: block.baseFeePerGas ? BigInt(block.baseFeePerGas) : null,
    blobGasUsed: block.blobGasUsed ? BigInt(block.blobGasUsed) : void 0,
    difficulty: block.difficulty ? BigInt(block.difficulty) : void 0,
    excessBlobGas: block.excessBlobGas ? BigInt(block.excessBlobGas) : void 0,
    gasLimit: block.gasLimit ? BigInt(block.gasLimit) : void 0,
    gasUsed: block.gasUsed ? BigInt(block.gasUsed) : void 0,
    hash: block.hash ? block.hash : null,
    logsBloom: block.logsBloom ? block.logsBloom : null,
    nonce: block.nonce ? block.nonce : null,
    number: block.number ? BigInt(block.number) : null,
    size: block.size ? BigInt(block.size) : void 0,
    timestamp: block.timestamp ? BigInt(block.timestamp) : void 0,
    transactions,
    totalDifficulty: block.totalDifficulty ? BigInt(block.totalDifficulty) : null
  };
}
var init_block2 = __esm({
  "node_modules/viem/_esm/utils/formatters/block.js"() {
    init_transaction2();
  }
});

// node_modules/viem/_esm/actions/public/getBlock.js
async function getBlock(client, { blockHash, blockNumber, blockTag = client.experimental_blockTag ?? "latest", includeTransactions: includeTransactions_ } = {}) {
  let includeTransactions = includeTransactions_ ?? !1, blockNumberHex = blockNumber !== void 0 ? numberToHex(blockNumber) : void 0, block = null;
  if (blockHash ? block = await client.request({
    method: "eth_getBlockByHash",
    params: [blockHash, includeTransactions]
  }, { dedupe: !0 }) : block = await client.request({
    method: "eth_getBlockByNumber",
    params: [blockNumberHex || blockTag, includeTransactions]
  }, { dedupe: !!blockNumberHex }), !block)
    throw new BlockNotFoundError({ blockHash, blockNumber });
  return (client.chain?.formatters?.block?.format || formatBlock)(block, "getBlock");
}
var init_getBlock = __esm({
  "node_modules/viem/_esm/actions/public/getBlock.js"() {
    init_block();
    init_toHex();
    init_block2();
  }
});

// node_modules/viem/_esm/actions/public/getGasPrice.js
async function getGasPrice(client) {
  let gasPrice = await client.request({
    method: "eth_gasPrice"
  });
  return BigInt(gasPrice);
}
var init_getGasPrice = __esm({
  "node_modules/viem/_esm/actions/public/getGasPrice.js"() {
  }
});

// node_modules/viem/_esm/actions/public/estimateMaxPriorityFeePerGas.js
async function estimateMaxPriorityFeePerGas(client, args) {
  return internal_estimateMaxPriorityFeePerGas(client, args);
}
async function internal_estimateMaxPriorityFeePerGas(client, args) {
  let { block: block_, chain = client.chain, request } = args || {};
  try {
    let maxPriorityFeePerGas = chain?.fees?.maxPriorityFeePerGas ?? chain?.fees?.defaultPriorityFee;
    if (typeof maxPriorityFeePerGas == "function") {
      let block = await block_ || await getAction(client, getBlock, "getBlock")({}), maxPriorityFeePerGas_ = await maxPriorityFeePerGas({
        block,
        client,
        request
      });
      if (maxPriorityFeePerGas_ === null)
        throw new Error();
      return maxPriorityFeePerGas_;
    }
    if (typeof maxPriorityFeePerGas < "u")
      return maxPriorityFeePerGas;
    let maxPriorityFeePerGasHex = await client.request({
      method: "eth_maxPriorityFeePerGas"
    });
    return hexToBigInt(maxPriorityFeePerGasHex);
  } catch {
    let [block, gasPrice] = await Promise.all([
      block_ ? Promise.resolve(block_) : getAction(client, getBlock, "getBlock")({}),
      getAction(client, getGasPrice, "getGasPrice")({})
    ]);
    if (typeof block.baseFeePerGas != "bigint")
      throw new Eip1559FeesNotSupportedError();
    let maxPriorityFeePerGas = gasPrice - block.baseFeePerGas;
    return maxPriorityFeePerGas < 0n ? 0n : maxPriorityFeePerGas;
  }
}
var init_estimateMaxPriorityFeePerGas = __esm({
  "node_modules/viem/_esm/actions/public/estimateMaxPriorityFeePerGas.js"() {
    init_fee();
    init_fromHex();
    init_getAction();
    init_getBlock();
    init_getGasPrice();
  }
});

// node_modules/viem/_esm/actions/public/estimateFeesPerGas.js
async function estimateFeesPerGas(client, args) {
  return internal_estimateFeesPerGas(client, args);
}
async function internal_estimateFeesPerGas(client, args) {
  let { block: block_, chain = client.chain, request, type = "eip1559" } = args || {}, hasFeeHooks = Object.values(chain?.fees ?? {}).some((fee) => typeof fee == "function"), blockPromise = block_ || type === "legacy" && !hasFeeHooks ? void 0 : getAction(client, getBlock, "getBlock")({});
  blockPromise?.catch(() => {
  });
  let priorityFeePromise = blockPromise && type === "eip1559" && !hasFeeHooks && typeof request?.maxPriorityFeePerGas != "bigint" && eip1559NetworkCache.get(client.uid) !== !1 ? internal_estimateMaxPriorityFeePerGas(client, {
    block: blockPromise,
    chain,
    request
  }) : void 0;
  priorityFeePromise?.catch(() => {
  });
  let block = block_ ?? await blockPromise;
  blockPromise && eip1559NetworkCache.set(client.uid, typeof block?.baseFeePerGas == "bigint");
  let baseFeeMultiplier = await (async () => typeof chain?.fees?.baseFeeMultiplier == "function" ? chain.fees.baseFeeMultiplier({
    block,
    client,
    request
  }) : chain?.fees?.baseFeeMultiplier ?? 1.2)();
  if (baseFeeMultiplier < 1)
    throw new BaseFeeScalarError();
  let denominator = 10 ** (baseFeeMultiplier.toString().split(".")[1]?.length ?? 0), multiply = (base) => base * BigInt(Math.round(baseFeeMultiplier * denominator)) / BigInt(denominator);
  if (typeof chain?.fees?.estimateFeesPerGas == "function") {
    let fees = await chain.fees.estimateFeesPerGas({
      block,
      client,
      multiply,
      request,
      type
    });
    if (fees !== null)
      return fees;
  }
  if (type === "eip1559") {
    if (typeof block?.baseFeePerGas != "bigint")
      throw new Eip1559FeesNotSupportedError();
    let maxPriorityFeePerGas = typeof request?.maxPriorityFeePerGas == "bigint" ? request.maxPriorityFeePerGas : await (priorityFeePromise ?? internal_estimateMaxPriorityFeePerGas(client, {
      block,
      chain,
      request
    })), baseFeePerGas = multiply(block.baseFeePerGas);
    return {
      maxFeePerGas: request?.maxFeePerGas ?? baseFeePerGas + maxPriorityFeePerGas,
      maxPriorityFeePerGas
    };
  }
  return {
    gasPrice: request?.gasPrice ?? multiply(await getAction(client, getGasPrice, "getGasPrice")({}))
  };
}
var eip1559NetworkCache, init_estimateFeesPerGas = __esm({
  "node_modules/viem/_esm/actions/public/estimateFeesPerGas.js"() {
    init_fee();
    init_getAction();
    init_lru();
    init_estimateMaxPriorityFeePerGas();
    init_getBlock();
    init_getGasPrice();
    eip1559NetworkCache = /* @__PURE__ */ new LruMap(128);
  }
});

// node_modules/viem/_esm/utils/block/formatBlockParameter.js
function formatBlockParameter(parameters) {
  let { blockHash, blockNumber, blockTag, requireCanonical } = parameters;
  if (requireCanonical !== void 0 && !blockHash)
    throw new BaseError2("`requireCanonical` can only be provided when `blockHash` is set.");
  return blockHash ? requireCanonical ? { blockHash, requireCanonical } : { blockHash } : typeof blockNumber == "bigint" ? numberToHex(blockNumber) : blockTag ?? "latest";
}
var init_formatBlockParameter = __esm({
  "node_modules/viem/_esm/utils/block/formatBlockParameter.js"() {
    init_base();
    init_toHex();
  }
});

// node_modules/viem/_esm/actions/public/getTransactionCount.js
async function getTransactionCount(client, { address, blockHash, blockNumber, blockTag = "latest", requireCanonical }) {
  let block = formatBlockParameter({
    blockHash,
    blockNumber,
    blockTag,
    requireCanonical
  }), count = await client.request({
    method: "eth_getTransactionCount",
    params: [address, block]
  }, {
    dedupe: typeof blockNumber == "bigint" || blockHash !== void 0
  });
  return hexToNumber(count);
}
var init_getTransactionCount = __esm({
  "node_modules/viem/_esm/actions/public/getTransactionCount.js"() {
    init_formatBlockParameter();
    init_fromHex();
  }
});

// node_modules/viem/_esm/errors/chain.js
var ChainDoesNotSupportContract, ChainMismatchError, ClientChainNotConfiguredError, init_chain = __esm({
  "node_modules/viem/_esm/errors/chain.js"() {
    init_base();
    ChainDoesNotSupportContract = class extends BaseError2 {
      constructor({ blockNumber, chain, contract }) {
        super(`Chain "${chain.name}" does not support contract "${contract.name}".`, {
          metaMessages: [
            "This could be due to any of the following:",
            ...blockNumber !== void 0 && contract.blockCreated !== void 0 && contract.blockCreated > blockNumber ? [
              `- The contract "${contract.name}" was not deployed until block ${contract.blockCreated} (current block ${blockNumber}).`
            ] : [
              `- The chain does not have the contract "${contract.name}" configured.`
            ]
          ],
          name: "ChainDoesNotSupportContract"
        });
      }
    }, ChainMismatchError = class extends BaseError2 {
      constructor({ chain, currentChainId }) {
        super(`The current chain of the wallet (id: ${currentChainId}) does not match the target chain for the transaction (id: ${chain.id} \u2013 ${chain.name}).`, {
          metaMessages: [
            `Current Chain ID:  ${currentChainId}`,
            `Expected Chain ID: ${chain.id} \u2013 ${chain.name}`
          ],
          name: "ChainMismatchError"
        });
      }
    }, ClientChainNotConfiguredError = class extends BaseError2 {
      constructor() {
        super("No chain was provided to the Client.", {
          name: "ClientChainNotConfiguredError"
        });
      }
    };
  }
});

// node_modules/viem/_esm/utils/blob/blobsToCommitments.js
function blobsToCommitments(parameters) {
  let { kzg } = parameters, to = parameters.to ?? (typeof parameters.blobs[0] == "string" ? "hex" : "bytes"), blobs = typeof parameters.blobs[0] == "string" ? parameters.blobs.map((x) => hexToBytes(x)) : parameters.blobs, commitments = [];
  for (let blob of blobs)
    commitments.push(Uint8Array.from(kzg.blobToKzgCommitment(blob)));
  return to === "bytes" ? commitments : commitments.map((x) => bytesToHex(x));
}
var init_blobsToCommitments = __esm({
  "node_modules/viem/_esm/utils/blob/blobsToCommitments.js"() {
    init_toBytes();
    init_toHex();
  }
});

// node_modules/viem/_esm/utils/blob/blobsToProofs.js
function blobsToProofs(parameters) {
  let { kzg } = parameters, to = parameters.to ?? (typeof parameters.blobs[0] == "string" ? "hex" : "bytes"), blobs = typeof parameters.blobs[0] == "string" ? parameters.blobs.map((x) => hexToBytes(x)) : parameters.blobs, commitments = typeof parameters.commitments[0] == "string" ? parameters.commitments.map((x) => hexToBytes(x)) : parameters.commitments, proofs = [];
  for (let i = 0; i < blobs.length; i++) {
    let blob = blobs[i], commitment = commitments[i];
    proofs.push(Uint8Array.from(kzg.computeBlobKzgProof(blob, commitment)));
  }
  return to === "bytes" ? proofs : proofs.map((x) => bytesToHex(x));
}
var init_blobsToProofs = __esm({
  "node_modules/viem/_esm/utils/blob/blobsToProofs.js"() {
    init_toBytes();
    init_toHex();
  }
});

// node_modules/@noble/hashes/esm/sha256.js
var sha2562, init_sha256 = __esm({
  "node_modules/@noble/hashes/esm/sha256.js"() {
    init_sha2();
    sha2562 = sha256;
  }
});

// node_modules/viem/_esm/utils/hash/sha256.js
function sha2563(value, to_) {
  let to = to_ || "hex", bytes = sha2562(isHex(value, { strict: !1 }) ? toBytes(value) : value);
  return to === "bytes" ? bytes : toHex(bytes);
}
var init_sha2562 = __esm({
  "node_modules/viem/_esm/utils/hash/sha256.js"() {
    init_sha256();
    init_isHex();
    init_toBytes();
    init_toHex();
  }
});

// node_modules/viem/_esm/utils/blob/commitmentToVersionedHash.js
function commitmentToVersionedHash(parameters) {
  let { commitment, version: version4 = 1 } = parameters, to = parameters.to ?? (typeof commitment == "string" ? "hex" : "bytes"), versionedHash = sha2563(commitment, "bytes");
  return versionedHash.set([version4], 0), to === "bytes" ? versionedHash : bytesToHex(versionedHash);
}
var init_commitmentToVersionedHash = __esm({
  "node_modules/viem/_esm/utils/blob/commitmentToVersionedHash.js"() {
    init_toHex();
    init_sha2562();
  }
});

// node_modules/viem/_esm/utils/blob/commitmentsToVersionedHashes.js
function commitmentsToVersionedHashes(parameters) {
  let { commitments, version: version4 } = parameters, to = parameters.to ?? (typeof commitments[0] == "string" ? "hex" : "bytes"), hashes = [];
  for (let commitment of commitments)
    hashes.push(commitmentToVersionedHash({
      commitment,
      to,
      version: version4
    }));
  return hashes;
}
var init_commitmentsToVersionedHashes = __esm({
  "node_modules/viem/_esm/utils/blob/commitmentsToVersionedHashes.js"() {
    init_commitmentToVersionedHash();
  }
});

// node_modules/viem/_esm/errors/blob.js
var BlobSizeTooLargeError, EmptyBlobError, init_blob = __esm({
  "node_modules/viem/_esm/errors/blob.js"() {
    init_base();
    BlobSizeTooLargeError = class extends BaseError2 {
      constructor({ maxSize, size: size4 }) {
        super("Blob size is too large.", {
          metaMessages: [`Max: ${maxSize} bytes`, `Given: ${size4} bytes`],
          name: "BlobSizeTooLargeError"
        });
      }
    }, EmptyBlobError = class extends BaseError2 {
      constructor() {
        super("Blob data must not be empty.", { name: "EmptyBlobError" });
      }
    };
  }
});

// node_modules/viem/_esm/utils/blob/toBlobs.js
function toBlobs(parameters) {
  let to = parameters.to ?? (typeof parameters.data == "string" ? "hex" : "bytes"), data = typeof parameters.data == "string" ? hexToBytes(parameters.data) : parameters.data, size_ = size(data);
  if (!size_)
    throw new EmptyBlobError();
  if (size_ > 761855)
    throw new BlobSizeTooLargeError({
      maxSize: 761855,
      size: size_
    });
  let blobs = [], active = !0, position = 0;
  for (; active; ) {
    let blob = createCursor(new Uint8Array(131072)), size4 = 0;
    for (; size4 < 4096; ) {
      let bytes = data.slice(position, position + 31);
      if (blob.pushByte(0), blob.pushBytes(bytes), bytes.length < 31) {
        blob.pushByte(128), active = !1;
        break;
      }
      size4++, position += 31;
    }
    blobs.push(blob);
  }
  return to === "bytes" ? blobs.map((x) => x.bytes) : blobs.map((x) => bytesToHex(x.bytes));
}
var init_toBlobs = __esm({
  "node_modules/viem/_esm/utils/blob/toBlobs.js"() {
    init_blob();
    init_cursor2();
    init_size();
    init_toBytes();
    init_toHex();
  }
});

// node_modules/viem/_esm/utils/blob/toBlobSidecars.js
function toBlobSidecars(parameters) {
  let { data, kzg, to } = parameters, blobs = parameters.blobs ?? toBlobs({ data, to }), commitments = parameters.commitments ?? blobsToCommitments({ blobs, kzg, to }), proofs = parameters.proofs ?? blobsToProofs({ blobs, commitments, kzg, to }), sidecars = [];
  for (let i = 0; i < blobs.length; i++)
    sidecars.push({
      blob: blobs[i],
      commitment: commitments[i],
      proof: proofs[i]
    });
  return sidecars;
}
var init_toBlobSidecars = __esm({
  "node_modules/viem/_esm/utils/blob/toBlobSidecars.js"() {
    init_blobsToCommitments();
    init_blobsToProofs();
    init_toBlobs();
  }
});

// node_modules/viem/_esm/utils/transaction/getTransactionType.js
function getTransactionType(transaction) {
  if (transaction.type)
    return transaction.type;
  if (typeof transaction.authorizationList < "u")
    return "eip7702";
  if (typeof transaction.blobs < "u" || typeof transaction.blobVersionedHashes < "u" || typeof transaction.maxFeePerBlobGas < "u" || typeof transaction.sidecars < "u")
    return "eip4844";
  if (typeof transaction.maxFeePerGas < "u" || typeof transaction.maxPriorityFeePerGas < "u")
    return "eip1559";
  if (typeof transaction.gasPrice < "u")
    return typeof transaction.accessList < "u" ? "eip2930" : "legacy";
  throw new InvalidSerializableTransactionError({ transaction });
}
var init_getTransactionType = __esm({
  "node_modules/viem/_esm/utils/transaction/getTransactionType.js"() {
    init_transaction();
  }
});

// node_modules/viem/_esm/utils/errors/getTransactionError.js
function getTransactionError(err, { docsPath: docsPath8, ...args }) {
  let cause = (() => {
    let cause2 = getNodeError(err, args);
    return cause2 instanceof UnknownNodeError ? err : cause2;
  })();
  return new TransactionExecutionError(cause, {
    docsPath: docsPath8,
    ...args
  });
}
var init_getTransactionError = __esm({
  "node_modules/viem/_esm/utils/errors/getTransactionError.js"() {
    init_node();
    init_transaction();
    init_getNodeError();
  }
});

// node_modules/viem/_esm/actions/public/getChainId.js
async function getChainId(client) {
  let chainIdHex = await client.request({
    method: "eth_chainId"
  }, { dedupe: !0 });
  return hexToNumber(chainIdHex);
}
var init_getChainId = __esm({
  "node_modules/viem/_esm/actions/public/getChainId.js"() {
    init_fromHex();
  }
});

// node_modules/viem/_esm/actions/public/fillTransaction.js
async function fillTransaction(client, parameters) {
  let { account = client.account, accessList, authorizationList, chain = client.chain, blobVersionedHashes, blobs, data, gas, gasPrice, maxFeePerBlobGas, maxFeePerGas, maxPriorityFeePerGas, nonce: nonce_, nonceManager, to, type, value, ...rest } = parameters, nonce = await (async () => {
    if (!account || !nonceManager || typeof nonce_ < "u")
      return nonce_;
    let account_ = parseAccount(account), chainId = chain ? chain.id : await getAction(client, getChainId, "getChainId")({});
    return await nonceManager.consume({
      address: account_.address,
      chainId,
      client
    });
  })();
  assertRequest(parameters);
  let chainFormat = chain?.formatters?.transactionRequest?.format, request = (chainFormat || formatTransactionRequest)({
    // Pick out extra data that might exist on the chain's transaction request type.
    ...extract(rest, { format: chainFormat }),
    account: account ? parseAccount(account) : void 0,
    accessList,
    authorizationList,
    blobs,
    blobVersionedHashes,
    data,
    gas,
    gasPrice,
    maxFeePerBlobGas,
    maxFeePerGas,
    maxPriorityFeePerGas,
    nonce,
    to,
    type,
    value
  }, "fillTransaction");
  try {
    let response = await client.request({
      method: "eth_fillTransaction",
      params: [request]
    }), transaction = (chain?.formatters?.transaction?.format || formatTransaction)(response.tx);
    delete transaction.blockHash, delete transaction.blockNumber, delete transaction.r, delete transaction.s, delete transaction.transactionIndex, delete transaction.v, delete transaction.yParity, typeof transaction.maxFeePerGas < "u" && delete transaction.gasPrice, transaction.data = transaction.input;
    let hasFeePayerSignature = typeof transaction.feePayerSignature < "u" && transaction.feePayerSignature !== null;
    if (hasFeePayerSignature && typeof nonce < "u" && // Tempo formats nonces as bigints (TIP-1106 discriminators exceed 2^53).
    BigInt(transaction.nonce) !== BigInt(nonce))
      throw new FeePayerNonceMismatchError({
        filledNonce: transaction.nonce,
        requestedNonce: nonce
      });
    if (!hasFeePayerSignature) {
      transaction.gas && (transaction.gas = parameters.gas ?? transaction.gas), transaction.gasPrice && (transaction.gasPrice = parameters.gasPrice ?? transaction.gasPrice), transaction.maxFeePerBlobGas && (transaction.maxFeePerBlobGas = parameters.maxFeePerBlobGas ?? transaction.maxFeePerBlobGas), transaction.maxFeePerGas && (transaction.maxFeePerGas = parameters.maxFeePerGas ?? transaction.maxFeePerGas), transaction.maxPriorityFeePerGas && (transaction.maxPriorityFeePerGas = parameters.maxPriorityFeePerGas ?? transaction.maxPriorityFeePerGas), typeof transaction.nonce < "u" && typeof parameters.nonce < "u" && (transaction.nonce = typeof transaction.nonce == "bigint" ? BigInt(parameters.nonce) : parameters.nonce);
      let feeMultiplier = await (async () => {
        if (typeof chain?.fees?.baseFeeMultiplier == "function") {
          let block = await getAction(client, getBlock, "getBlock")({});
          return chain.fees.baseFeeMultiplier({
            block,
            client,
            request: parameters
          });
        }
        return chain?.fees?.baseFeeMultiplier ?? 1.2;
      })();
      if (feeMultiplier < 1)
        throw new BaseFeeScalarError();
      let denominator = 10 ** (feeMultiplier.toString().split(".")[1]?.length ?? 0), multiplyFee = (base) => base * BigInt(Math.round(feeMultiplier * denominator)) / BigInt(denominator);
      transaction.maxFeePerGas && !parameters.maxFeePerGas && (transaction.maxFeePerGas = multiplyFee(transaction.maxFeePerGas)), transaction.gasPrice && !parameters.gasPrice && (transaction.gasPrice = multiplyFee(transaction.gasPrice));
    }
    return {
      raw: response.raw,
      transaction: {
        from: request.from,
        ...transaction
      },
      ...response.capabilities ? { capabilities: response.capabilities } : {}
    };
  } catch (err) {
    throw getTransactionError(err, {
      ...parameters,
      chain: client.chain
    });
  }
}
var init_fillTransaction = __esm({
  "node_modules/viem/_esm/actions/public/fillTransaction.js"() {
    init_parseAccount();
    init_fee();
    init_transaction();
    init_getTransactionError();
    init_extract();
    init_transaction2();
    init_transactionRequest();
    init_getAction();
    init_assertRequest();
    init_getBlock();
    init_getChainId();
  }
});

// node_modules/viem/_esm/actions/wallet/prepareTransactionRequest.js
async function prepareTransactionRequest(client, args) {
  let request = { ...args };
  typeof request.account > "u" && (request.account = client.account), request.parameters ??= defaultParameters;
  let { account: account_, chain = client.chain, nonceManager, parameters } = request, prepareTransactionRequest2 = (() => {
    if (typeof chain?.prepareTransactionRequest == "function")
      return {
        fn: chain.prepareTransactionRequest,
        runAt: ["beforeFillTransaction"]
      };
    if (Array.isArray(chain?.prepareTransactionRequest))
      return {
        fn: chain.prepareTransactionRequest[0],
        runAt: chain.prepareTransactionRequest[1].runAt
      };
  })(), chainId;
  async function getChainId2() {
    return chainId || (typeof request.chainId < "u" ? request.chainId : chain ? chain.id : (chainId = await getAction(client, getChainId, "getChainId")({}), chainId));
  }
  let account = account_ && parseAccount(account_), nonce = request.nonce;
  if (prepareTransactionRequest2?.fn && prepareTransactionRequest2.runAt?.includes("beforeFillTransaction")) {
    request = await prepareTransactionRequest2.fn({ ...request, chain }, {
      client,
      phase: "beforeFillTransaction"
    }) ?? request, nonce ??= request.nonce;
    let sender = request.account ?? request.from;
    account = sender ? parseAccount(sender) : void 0;
  }
  let consumedNonce;
  if (parameters.includes("nonce") && typeof nonce > "u" && account && nonceManager) {
    let chainId2 = await getChainId2();
    consumedNonce = nonceManager.consume({
      address: account.address,
      chainId: chainId2,
      client
    }), consumedNonce.catch(() => {
    });
  }
  let attemptFill = (parameters.includes("blobVersionedHashes") || parameters.includes("sidecars")) && request.kzg && request.blobs ? !1 : parameters.length > 0 && "feePayer" in request && request.feePayer && !("feePayerSignature" in request && request.feePayerSignature) ? !0 : supportsFillTransaction.get(client.uid) === !1 || !["fees", "gas"].some((parameter) => parameters.includes(parameter)) ? !1 : !!(parameters.includes("chainId") && typeof request.chainId != "number" || parameters.includes("nonce") && typeof nonce != "number" && !consumedNonce || parameters.includes("fees") && typeof request.gasPrice != "bigint" && (typeof request.maxFeePerGas != "bigint" || typeof request.maxPriorityFeePerGas != "bigint") || parameters.includes("gas") && typeof request.gas != "bigint");
  consumedNonce && (attemptFill || prepareTransactionRequest2) && (nonce = await consumedNonce);
  let filledChainId, fill = (request2) => getAction(client, fillTransaction, "fillTransaction")({ ...request2, nonce }).then((result) => {
    let { chainId: chainId2, from: from15, gas: gas2, gasPrice, nonce: nonce2, maxFeePerBlobGas, maxFeePerGas, maxPriorityFeePerGas, type: type2, ...rest } = result.transaction, feeToken = "feeToken" in rest ? rest.feeToken : void 0, hasFilledFeePayerSignature = "feePayerSignature" in rest && rest.feePayerSignature !== null && typeof rest.feePayerSignature < "u", shouldUseFilledFeeToken = typeof feeToken < "u" && feeToken !== null && (!("feeToken" in request2) || hasFilledFeePayerSignature);
    supportsFillTransaction.set(client.uid, !0), filledChainId = chainId2;
    let { feeToken: _feeToken, ...unsponsored } = request2;
    return {
      ...hasFilledFeePayerSignature ? unsponsored : request2,
      ...from15 ? { from: from15 } : {},
      ...type2 && !request2.type ? { type: type2 } : {},
      ...typeof gas2 < "u" ? { gas: gas2 } : {},
      ...typeof gasPrice < "u" ? { gasPrice } : {},
      ...typeof nonce2 < "u" ? { nonce: nonce2 } : {},
      ...typeof maxFeePerBlobGas < "u" && request2.type !== "legacy" && request2.type !== "eip2930" ? { maxFeePerBlobGas } : {},
      ...typeof maxFeePerGas < "u" && request2.type !== "legacy" && request2.type !== "eip2930" ? { maxFeePerGas } : {},
      ...typeof maxPriorityFeePerGas < "u" && request2.type !== "legacy" && request2.type !== "eip2930" ? { maxPriorityFeePerGas } : {},
      ..."nonceKey" in rest && typeof rest.nonceKey < "u" ? { nonceKey: rest.nonceKey } : {},
      // Validity bounds are part of the fee-payer signing payload.
      ..."validBefore" in rest && rest.validBefore !== null && typeof rest.validBefore < "u" ? { validBefore: rest.validBefore } : {},
      ..."validAfter" in rest && rest.validAfter !== null && typeof rest.validAfter < "u" ? { validAfter: rest.validAfter } : {},
      ..."keyAuthorization" in rest && typeof rest.keyAuthorization < "u" && rest.keyAuthorization !== null && !("keyAuthorization" in request2) ? { keyAuthorization: rest.keyAuthorization } : {},
      ..."feePayerSignature" in rest && typeof rest.feePayerSignature < "u" && rest.feePayerSignature !== null ? { feePayerSignature: rest.feePayerSignature } : {},
      ...shouldUseFilledFeeToken ? { feeToken } : {},
      ...result.capabilities ? { _capabilities: result.capabilities } : {}
    };
  }), recover = (e, request2) => {
    let error = e;
    if (error.name !== "TransactionExecutionError")
      return request2;
    if (error.walk?.((error2) => error2 instanceof FeePayerNonceMismatchError) || error.walk?.((e2) => e2.name === "ExecutionRevertedError"))
      throw e;
    return error.walk?.((e2) => {
      let error2 = e2;
      return error2.name === "MethodNotFoundRpcError" || error2.name === "MethodNotSupportedRpcError" || error2.message?.includes("eth_fillTransaction is not available");
    }) && supportsFillTransaction.set(client.uid, !1), request2;
  }, fillResult = attemptFill ? await fill(request).catch(async (error) => {
    let retry = prepareTransactionRequest2?.fn && prepareTransactionRequest2.runAt?.includes("afterFillTransactionError") ? await prepareTransactionRequest2.fn({ ...request, chain }, { client, error, phase: "afterFillTransactionError" }) : void 0;
    return retry ? fill(retry).catch((error2) => recover(error2, retry)) : recover(error, request);
  }) : request;
  if (nonce ??= fillResult.nonce, request = {
    ...fillResult,
    ...account ? { from: account?.address } : {},
    ...typeof nonce < "u" ? { nonce } : {}
  }, typeof filledChainId < "u" && (request.chainId ??= chain?.id ?? filledChainId, request.chainId !== filledChainId))
    throw new ChainMismatchError({
      chain: chain?.id === request.chainId ? chain : { id: request.chainId, name: "Unknown" },
      currentChainId: filledChainId
    });
  let { blobs, gas, kzg, type } = request;
  prepareTransactionRequest2?.fn && prepareTransactionRequest2.runAt?.includes("beforeFillParameters") && (request = await prepareTransactionRequest2.fn({ ...request, chain }, {
    client,
    phase: "beforeFillParameters"
  }) ?? request);
  let block;
  function getBlock2() {
    return block ??= getAction(client, getBlock, "getBlock")({ blockTag: "latest" }), block;
  }
  let hasFeeHooks = Object.values(chain?.fees ?? {}).some((fee) => typeof fee == "function"), noncePromise = typeof nonce > "u" && consumedNonce ? consumedNonce : parameters.includes("nonce") && typeof nonce > "u" && account && !nonceManager ? getAction(client, getTransactionCount, "getTransactionCount")({
    address: account.address,
    blockTag: "pending"
  }) : void 0;
  noncePromise?.catch(() => {
  }), noncePromise && hasFeeHooks && (request.nonce = await noncePromise);
  try {
    if ((parameters.includes("blobVersionedHashes") || parameters.includes("sidecars")) && blobs && kzg) {
      let commitments = blobsToCommitments({ blobs, kzg });
      if (parameters.includes("blobVersionedHashes")) {
        let versionedHashes = commitmentsToVersionedHashes({
          commitments,
          to: "hex"
        });
        request.blobVersionedHashes = versionedHashes;
      }
      if (parameters.includes("sidecars")) {
        let proofs = blobsToProofs({ blobs, commitments, kzg }), sidecars = toBlobSidecars({
          blobs,
          commitments,
          proofs,
          to: "hex"
        });
        request.sidecars = sidecars;
      }
    }
    parameters.includes("chainId") && (request.chainId = await getChainId2());
    let priorityFeePromise;
    if ((parameters.includes("fees") || parameters.includes("type")) && typeof type > "u")
      try {
        request.type = getTransactionType(request);
      } catch {
        let isEip1559Network = eip1559NetworkCache.get(client.uid);
        typeof isEip1559Network > "u" && (parameters.includes("fees") && !hasFeeHooks && (priorityFeePromise = internal_estimateMaxPriorityFeePerGas(client, {
          block: getBlock2(),
          chain,
          request
        }), priorityFeePromise.catch(() => {
        })), isEip1559Network = typeof (await getBlock2())?.baseFeePerGas == "bigint", eip1559NetworkCache.set(client.uid, isEip1559Network)), request.type = isEip1559Network ? "eip1559" : "legacy";
      }
    if (parameters.includes("fees"))
      if (request.type !== "legacy" && request.type !== "eip2930") {
        if (typeof request.maxFeePerGas > "u" || typeof request.maxPriorityFeePerGas > "u") {
          let [block2, priorityFee] = await Promise.all([
            getBlock2(),
            hasFeeHooks || typeof request.maxPriorityFeePerGas == "bigint" ? void 0 : priorityFeePromise ?? internal_estimateMaxPriorityFeePerGas(client, {
              block: getBlock2(),
              chain,
              request
            })
          ]), { maxFeePerGas, maxPriorityFeePerGas } = await internal_estimateFeesPerGas(client, {
            block: block2,
            chain,
            request: typeof priorityFee == "bigint" ? { ...request, maxPriorityFeePerGas: priorityFee } : request
          });
          if (typeof request.maxPriorityFeePerGas > "u" && typeof request.maxFeePerGas == "bigint" && request.maxFeePerGas < maxPriorityFeePerGas)
            throw new MaxFeePerGasTooLowError({
              maxPriorityFeePerGas
            });
          request.maxPriorityFeePerGas = maxPriorityFeePerGas, request.maxFeePerGas = maxFeePerGas;
        }
      } else {
        if (typeof request.maxFeePerGas < "u" || typeof request.maxPriorityFeePerGas < "u")
          throw new Eip1559FeesNotSupportedError();
        if (typeof request.gasPrice > "u") {
          let { gasPrice: gasPrice_ } = await internal_estimateFeesPerGas(client, {
            // Only chain fee hooks read the block for legacy fees.
            block: hasFeeHooks ? await getBlock2() : void 0,
            chain,
            request,
            type: "legacy"
          });
          request.gasPrice = gasPrice_;
        }
      }
  } catch (error) {
    throw await noncePromise, error;
  }
  return noncePromise && (request.nonce = await noncePromise), parameters.includes("gas") && typeof gas > "u" && (request.gas = await getAction(client, estimateGas, "estimateGas")({
    ...request,
    account,
    prepare: account?.type === "local" ? [] : ["blobVersionedHashes"]
  })), prepareTransactionRequest2?.fn && prepareTransactionRequest2.runAt?.includes("afterFillParameters") && (request = await prepareTransactionRequest2.fn({ ...request, chain }, {
    client,
    phase: "afterFillParameters"
  }) ?? request), assertRequest(request), delete request.parameters, request;
}
var defaultParameters, supportsFillTransaction, init_prepareTransactionRequest = __esm({
  "node_modules/viem/_esm/actions/wallet/prepareTransactionRequest.js"() {
    init_parseAccount();
    init_estimateFeesPerGas();
    init_estimateGas2();
    init_estimateMaxPriorityFeePerGas();
    init_getBlock();
    init_getTransactionCount();
    init_chain();
    init_fee();
    init_transaction();
    init_blobsToCommitments();
    init_blobsToProofs();
    init_commitmentsToVersionedHashes();
    init_toBlobSidecars();
    init_getAction();
    init_lru();
    init_assertRequest();
    init_getTransactionType();
    init_fillTransaction();
    init_getChainId();
    defaultParameters = [
      "blobVersionedHashes",
      "chainId",
      "fees",
      "gas",
      "nonce",
      "type"
    ], supportsFillTransaction = /* @__PURE__ */ new LruMap(128);
  }
});

// node_modules/viem/_esm/actions/public/estimateGas.js
async function estimateGas(client, args) {
  let { account: account_ = client.account, prepare = !0 } = args, account = account_ ? parseAccount(account_) : void 0, hasContext = args.stateOverride !== void 0 || typeof args.blockNumber == "bigint" || args.blockTag !== void 0, parameters = (() => {
    if (Array.isArray(prepare))
      return prepare;
    if (account?.type !== "local" || hasContext)
      return ["blobVersionedHashes"];
  })();
  try {
    let to = await (async () => {
      if (args.to)
        return args.to;
      if (args.authorizationList && args.authorizationList.length > 0)
        return await recoverAuthorizationAddress({
          authorization: args.authorizationList[0]
        }).catch(() => {
          throw new BaseError2("`to` is required. Could not infer from `authorizationList`");
        });
    })(), { accessList, authorizationList, blobs, blobVersionedHashes, blockNumber, blockTag, data, gas, gasPrice, maxFeePerBlobGas, maxFeePerGas, maxPriorityFeePerGas, nonce, value, stateOverride, ...rest } = prepare ? await prepareTransactionRequest(client, {
      ...args,
      parameters,
      to
    }) : args;
    if (gas && args.gas !== gas && !hasContext)
      return gas;
    let block = (typeof blockNumber == "bigint" ? numberToHex(blockNumber) : void 0) || blockTag, rpcStateOverride = serializeStateOverride(stateOverride);
    assertRequest(args);
    let chainFormat = client.chain?.formatters?.transactionRequest?.format, request = (chainFormat || formatTransactionRequest)({
      // Pick out extra data that might exist on the chain's transaction request type.
      ...extract(rest, { format: chainFormat }),
      account,
      accessList,
      authorizationList,
      blobs,
      blobVersionedHashes,
      data,
      gasPrice,
      maxFeePerBlobGas,
      maxFeePerGas,
      maxPriorityFeePerGas,
      nonce,
      to,
      value
    }, "estimateGas");
    return BigInt(await client.request({
      method: "eth_estimateGas",
      params: rpcStateOverride ? [
        request,
        block ?? client.experimental_blockTag ?? "latest",
        rpcStateOverride
      ] : block ? [request, block] : [request]
    }));
  } catch (err) {
    throw getEstimateGasError(err, {
      ...args,
      account,
      chain: client.chain
    });
  }
}
var init_estimateGas2 = __esm({
  "node_modules/viem/_esm/actions/public/estimateGas.js"() {
    init_parseAccount();
    init_base();
    init_recoverAuthorizationAddress();
    init_toHex();
    init_getEstimateGasError();
    init_extract();
    init_transactionRequest();
    init_stateOverride2();
    init_assertRequest();
    init_prepareTransactionRequest();
  }
});

// node_modules/viem/_esm/actions/public/estimateContractGas.js
async function estimateContractGas(client, parameters) {
  let { abi: abi2, address, args, functionName, dataSuffix = typeof client.dataSuffix == "string" ? client.dataSuffix : client.dataSuffix?.value, ...request } = parameters, data = encodeFunctionData({
    abi: abi2,
    args,
    functionName
  });
  try {
    return await getAction(client, estimateGas, "estimateGas")({
      data: dataSuffix ? concat([
        data,
        dataSuffix.length % 2 ? `0x0${dataSuffix.slice(2)}` : dataSuffix
      ]) : data,
      to: address,
      ...request
    });
  } catch (error) {
    let account = request.account ? parseAccount(request.account) : void 0;
    throw getContractError(error, {
      abi: abi2,
      address,
      args,
      docsPath: "/docs/contract/estimateContractGas",
      functionName,
      sender: account?.address
    });
  }
}
var init_estimateContractGas = __esm({
  "node_modules/viem/_esm/actions/public/estimateContractGas.js"() {
    init_parseAccount();
    init_encodeFunctionData();
    init_concat();
    init_getContractError();
    init_getAction();
    init_estimateGas2();
  }
});

// node_modules/viem/_esm/utils/address/isAddressEqual.js
function isAddressEqual(a, b) {
  if (!isAddress(a, { strict: !1 }))
    throw new InvalidAddressError({ address: a });
  if (!isAddress(b, { strict: !1 }))
    throw new InvalidAddressError({ address: b });
  return a.toLowerCase() === b.toLowerCase();
}
var init_isAddressEqual = __esm({
  "node_modules/viem/_esm/utils/address/isAddressEqual.js"() {
    init_address();
    init_isAddress();
  }
});

// node_modules/viem/_esm/utils/formatters/log.js
function formatLog(log, { args, eventName } = {}) {
  let result = {
    ...log,
    blockHash: log.blockHash ? log.blockHash : null,
    blockNumber: log.blockNumber ? BigInt(log.blockNumber) : null,
    blockTimestamp: log.blockTimestamp ? BigInt(log.blockTimestamp) : log.blockTimestamp === null ? null : void 0,
    logIndex: log.logIndex ? Number(log.logIndex) : null,
    transactionHash: log.transactionHash ? log.transactionHash : null,
    transactionIndex: log.transactionIndex ? Number(log.transactionIndex) : null
  };
  return eventName && (result.args = args, result.eventName = eventName), result;
}
var init_log2 = __esm({
  "node_modules/viem/_esm/utils/formatters/log.js"() {
  }
});

// node_modules/viem/_esm/utils/abi/decodeEventLog.js
function decodeEventLog(parameters) {
  let { abi: abi2, data, eventName, strict: strict_, topics } = parameters, strict = strict_ ?? !0, events = abi2.filter((item) => item.type === "event" && "name" in item), signature = topics[0], bySelector = signature ? events.find((item) => !item.anonymous && signature === toEventSelector(formatAbiItem2(item))) : void 0, candidates = bySelector ? [bySelector] : anonymousCandidates(events, topics.length, eventName);
  if (candidates.length > 1)
    throw new AbiEventAmbiguityError(candidates.map((item) => item.name));
  let abiItem = candidates[0];
  if (!abiItem)
    throw signature ? new AbiEventSignatureNotFoundError(signature, { docsPath: docsPath3 }) : new AbiEventSignatureEmptyTopicsError({ docsPath: docsPath3 });
  return decodeMatchedEventLog({
    argTopics: abiItem.anonymous ? topics : topics.slice(1),
    data,
    plan: toEventPlan(abiItem),
    strict
  });
}
function toEventPlan(abiItem) {
  let { inputs } = abiItem, isUnnamed = inputs?.some((x) => !("name" in x && x.name));
  return {
    abiItem,
    indexedInputs: inputs.map((x, i) => [x, i]).filter(([x]) => "indexed" in x && x.indexed).map(([x, i]) => [x, i, topicKind(x)]),
    isUnnamed,
    nonIndexedInputs: inputs.filter((x) => !("indexed" in x && x.indexed)),
    selector: void 0
  };
}
function decodeEventLogWithPlan(plan, { data, eventName, strict, topics }) {
  let { abiItem } = plan, signature = topics[0], events = "name" in abiItem ? [abiItem] : [];
  if (events.length > 0 && signature && !abiItem.anonymous && (plan.selector ??= toEventSelector(formatAbiItem2(abiItem)), signature === plan.selector))
    return decodeMatchedEventLog({
      argTopics: topics.slice(1),
      data,
      plan,
      strict
    });
  if (anonymousCandidates(events, topics.length, eventName).length === 0)
    throw signature ? new AbiEventSignatureNotFoundError(signature, { docsPath: docsPath3 }) : new AbiEventSignatureEmptyTopicsError({ docsPath: docsPath3 });
  return decodeMatchedEventLog({ argTopics: topics, data, plan, strict });
}
function anonymousCandidates(events, topicCount, eventName) {
  return (eventName ? events.filter((item) => item.name === eventName) : events.every((item) => item.anonymous) ? events : []).filter((item) => item.anonymous && indexedCount(item) === topicCount);
}
function indexedCount(item) {
  return item.inputs?.filter((input) => input.indexed).length ?? 0;
}
function decodeMatchedEventLog({ argTopics, data, plan, strict }) {
  let { abiItem, indexedInputs, isUnnamed, nonIndexedInputs } = plan, { name, inputs } = abiItem, args = isUnnamed ? [] : {}, missingIndexedInputs = [];
  for (let i = 0; i < indexedInputs.length; i++) {
    let [param, argIndex, kind] = indexedInputs[i], topic = argTopics[i];
    if (!topic) {
      if (strict)
        throw new DecodeLogTopicsMismatch({
          abiItem,
          param
        });
      missingIndexedInputs.push([param, argIndex]);
      continue;
    }
    args[isUnnamed ? argIndex : param.name || argIndex] = decodeTopic(param, kind, topic);
  }
  let inputsToDecode = strict ? nonIndexedInputs : [...missingIndexedInputs.map(([param]) => param), ...nonIndexedInputs];
  if (inputsToDecode.length > 0) {
    if (data && data !== "0x")
      try {
        let decodedData = decodeAbiParameters(inputsToDecode, data);
        if (decodedData) {
          let dataIndex = 0;
          if (!strict)
            for (let [param, argIndex] of missingIndexedInputs)
              args[isUnnamed ? argIndex : param.name || argIndex] = decodedData[dataIndex++];
          if (isUnnamed)
            for (let i = 0; i < inputs.length; i++)
              args[i] === void 0 && dataIndex < decodedData.length && (args[i] = decodedData[dataIndex++]);
          else
            for (let i = 0; i < nonIndexedInputs.length; i++)
              args[nonIndexedInputs[i].name] = decodedData[dataIndex++];
        }
      } catch (err) {
        if (strict)
          throw err instanceof AbiDecodingDataSizeTooSmallError || err instanceof PositionOutOfBoundsError ? new DecodeLogDataMismatch({
            abiItem,
            data,
            params: inputsToDecode,
            size: size(data)
          }) : err;
      }
    else if (strict)
      throw new DecodeLogDataMismatch({
        abiItem,
        data: "0x",
        params: inputsToDecode,
        size: 0
      });
  }
  return {
    eventName: name,
    args: Object.values(args).length > 0 ? args : void 0
  };
}
function topicKind(param) {
  let { type } = param;
  if (typeof type != "string")
    return "decode";
  if (type === "string" || type === "bytes" || type === "tuple" || type.match(/^(.*)\[(\d+)?\]$/))
    return "hashed";
  if (type === "address")
    return "address";
  if (bytesRegex2.test(type))
    return "bytes";
  let integer = integerRegex2.exec(type);
  return integer?.[1] === "uint" && Number(integer[2] ?? 256) > 48 ? "uint" : "decode";
}
function decodeTopic(param, kind, value) {
  return kind !== "decode" && kind !== "hashed" && topicRegex.test(value) ? kind === "address" ? checksumAddress(`0x${value.slice(26).toLowerCase()}`) : kind === "uint" ? BigInt(value) : value.slice(0, 2 + Number(param.type.slice(5)) * 2).toLowerCase() : param.type === "string" || param.type === "bytes" || param.type === "tuple" || param.type.match(/^(.*)\[(\d+)?\]$/) ? value : (decodeAbiParameters([param], value) || [])[0];
}
var docsPath3, topicRegex, AbiEventAmbiguityError, init_decodeEventLog = __esm({
  "node_modules/viem/_esm/utils/abi/decodeEventLog.js"() {
    init_abi();
    init_base();
    init_cursor();
    init_getAddress();
    init_size();
    init_toEventSelector();
    init_regex2();
    init_decodeAbiParameters();
    init_formatAbiItem2();
    docsPath3 = "/docs/contract/decodeEventLog";
    topicRegex = /^0x[0-9a-fA-F]{64}$/;
    AbiEventAmbiguityError = class extends BaseError2 {
      constructor(eventNames) {
        let distinct = new Set(eventNames).size === eventNames.length;
        super("Ambiguous anonymous event log.", {
          docsPath: docsPath3,
          metaMessages: [
            `Matched ${eventNames.map((name) => `\`${name}\``).join(", ")}.`,
            "These events take the same number of indexed topics.",
            distinct ? "Pass `eventName` to choose one." : "Pass an `abi` that holds only the event to decode."
          ],
          name: "AbiEventAmbiguityError"
        });
      }
    };
  }
});

// node_modules/viem/_esm/utils/abi/parseEventLogs.js
function parseEventLogs(parameters) {
  let { abi: abi2, args, logs, strict = !0 } = parameters, eventName = (() => {
    if (parameters.eventName)
      return Array.isArray(parameters.eventName) ? parameters.eventName : [parameters.eventName];
  })(), plans = [], bySelector = /* @__PURE__ */ new Map();
  for (let abiItem of abi2) {
    if (abiItem.type !== "event")
      continue;
    let topic = toEventSelector(abiItem), plan = { ...toEventPlan(abiItem), topic };
    if (plans.push(plan), abiItem.anonymous)
      continue;
    let list = bySelector.get(plan.topic);
    list ? list.push(plan) : bySelector.set(plan.topic, [plan]);
  }
  let anonymousPlans = eventName ? plans.filter((item) => item.abiItem.anonymous && eventName.includes(item.abiItem.name)) : plans.every((item) => item.abiItem.anonymous) ? plans : [], result = [];
  for (let log of logs) {
    let formattedLog = typeof log.blockNumber == "string" ? formatLog(log) : log, { topics } = formattedLog, plansBySelector = bySelector.get(topics[0]), candidates = (() => {
      if (plansBySelector)
        return eventName ? plansBySelector.filter((item) => eventName.includes(item.abiItem.name)) : plansBySelector;
      let anonymous = anonymousPlans.filter((item) => item.indexedInputs.length === topics.length);
      return anonymous.length === 1 ? anonymous : [];
    })();
    if (candidates.length === 0)
      continue;
    let event, plan;
    for (let item of candidates)
      if (!(topics.length - (item.abiItem.anonymous ? 0 : 1) < item.indexedInputs.length || item.nonIndexedInputs.length > 0 && (!formattedLog.data || formattedLog.data === "0x")))
        try {
          event = decodeEventLogWithPlan(item, {
            data: formattedLog.data,
            // A log's own `eventName` narrows anonymous events, as before.
            eventName: formattedLog.eventName,
            strict: !0,
            topics
          }), plan = item;
          break;
        } catch {
        }
    if (!event && !strict) {
      let fallback2 = candidates[0];
      if (!fallback2 || fallback2.abiItem.anonymous)
        continue;
      plan = fallback2;
      try {
        event = decodeEventLogWithPlan(plan, {
          data: formattedLog.data,
          eventName: void 0,
          strict: !1,
          topics
        });
      } catch {
        event = { eventName: plan.abiItem.name, args: plan.isUnnamed ? [] : {} };
      }
    }
    !event || !plan || eventName && !eventName.includes(event.eventName) || includesArgs({
      anonymous: plan.abiItem.anonymous,
      args: event.args,
      inputs: plan.abiItem.inputs,
      matchArgs: args,
      topics
    }) && result.push({ ...event, ...formattedLog });
  }
  return result;
}
function includesArgs(parameters) {
  let { anonymous, args, inputs, matchArgs, topics } = parameters;
  if (!matchArgs)
    return !0;
  if (!args)
    return !1;
  let topicInputs = inputs.filter((input) => input.indexed).slice(0, anonymous ? topics.length : topics.length - 1);
  function isEqual2(input, value, arg) {
    try {
      if (input.type === "address")
        return isAddressEqual(value, arg);
      if (topicInputs.includes(input) && (input.type === "string" || input.type === "bytes")) {
        let bytes = input.type === "string" ? stringToBytes(value) : toBytes(value);
        return keccak256(bytes) === arg;
      }
      return typeof value == "string" && typeof arg == "string" && bytesRegex2.test(input.type) ? value.toLowerCase() === arg.toLowerCase() : integerRegex2.test(input.type) && (typeof value == "number" || typeof value == "bigint") && (typeof arg == "number" || typeof arg == "bigint") ? BigInt(value) === BigInt(arg) : value === arg;
    } catch {
      return !1;
    }
  }
  return Array.isArray(args) && Array.isArray(matchArgs) ? matchArgs.every((value, index2) => {
    if (value == null)
      return !0;
    let input = inputs[index2];
    return input ? (Array.isArray(value) ? value : [value]).some((value2) => isEqual2(input, value2, args[index2])) : !1;
  }) : typeof args == "object" && !Array.isArray(args) && typeof matchArgs == "object" && !Array.isArray(matchArgs) ? Object.entries(matchArgs).every(([key, value]) => {
    if (value == null)
      return !0;
    let input = inputs.find((input2) => input2.name === key);
    return input ? (Array.isArray(value) ? value : [value]).some((value2) => isEqual2(input, value2, args[key])) : !1;
  }) : !1;
}
var init_parseEventLogs = __esm({
  "node_modules/viem/_esm/utils/abi/parseEventLogs.js"() {
    init_isAddressEqual();
    init_toBytes();
    init_log2();
    init_keccak256();
    init_toEventSelector();
    init_regex2();
    init_decodeEventLog();
  }
});

// node_modules/viem/_esm/actions/public/internal/encodeEventFilterTopics.js
function encodeEventFilterTopics(parameters) {
  let { args, event } = parameters, events = parameters.events ?? (event ? [event] : void 0);
  if (!events)
    return [];
  let encoded = events.flatMap((event2) => encodeEventTopics({
    abi: [event2],
    eventName: event2.name,
    args
  }));
  return event ? encoded : [encoded];
}
var init_encodeEventFilterTopics = __esm({
  "node_modules/viem/_esm/actions/public/internal/encodeEventFilterTopics.js"() {
    init_encodeEventTopics();
  }
});

// node_modules/viem/_esm/actions/public/internal/isRangeError.js
function isRangeError(error) {
  if (!(error instanceof BaseError2))
    return !0;
  let cause = error.walk((err) => err instanceof HttpRequestError || err instanceof RpcRequestError);
  return cause ? cause instanceof RpcRequestError && cause.code === 429 || cause instanceof HttpRequestError && cause.status === void 0 ? !1 : cause.status !== 401 && cause.status !== 403 && cause.status !== 429 : !0;
}
var init_isRangeError = __esm({
  "node_modules/viem/_esm/actions/public/internal/isRangeError.js"() {
    init_base();
    init_request();
  }
});

// node_modules/viem/_esm/actions/public/iterateLogs.js
async function* iterateLogs(client, parameters) {
  let { address, args, blockRange = 1000n, event, events, fromBlock, strict, toBlock = "latest" } = parameters;
  if (blockRange < 1n)
    throw new BaseError2("`blockRange` must be at least 1n.");
  let endBlock = typeof toBlock == "bigint" ? toBlock : (await getAction(client, getBlock, "getBlock")({ blockTag: toBlock })).number, size4 = blockRange, from15 = fromBlock;
  for (; from15 <= endBlock; ) {
    let end = from15 + size4 - 1n, to = end < endBlock ? end : endBlock, logs = await getAction(client, getLogs, "getLogs")({
      address,
      args,
      event,
      events,
      fromBlock: from15,
      strict,
      toBlock: to
    }).catch((error) => {
      if (from15 === to || !isRangeError(error))
        throw error;
    });
    if (!logs) {
      size4 = (to - from15 + 1n) / 2n;
      continue;
    }
    yield {
      endBlock,
      fromBlock: from15,
      logs,
      toBlock: to
    }, from15 = to + 1n, size4 = size4 * 2n < blockRange ? size4 * 2n : blockRange;
  }
}
var init_iterateLogs = __esm({
  "node_modules/viem/_esm/actions/public/iterateLogs.js"() {
    init_base();
    init_getAction();
    init_getBlock();
    init_getLogs();
    init_isRangeError();
  }
});

// node_modules/viem/_esm/actions/public/getLogs.js
async function getLogs(client, { address, blockHash, fromBlock, toBlock, event, events: events_, args, blockRange, strict: strict_ } = {}) {
  if (blockRange !== void 0) {
    let logs2 = [];
    for await (let page of iterateLogs(client, {
      address,
      args,
      blockRange,
      event,
      events: events_,
      fromBlock,
      strict: strict_,
      toBlock
    }))
      for (let log of page.logs)
        logs2.push(log);
    return logs2;
  }
  let strict = strict_ ?? !1, events = events_ ?? (event ? [event] : void 0), topics = encodeEventFilterTopics({
    args: events_ ? void 0 : args,
    event,
    events: events_
  }), logs;
  blockHash ? logs = await client.request({
    method: "eth_getLogs",
    params: [{ address, topics, blockHash }]
  }) : logs = await client.request({
    method: "eth_getLogs",
    params: [
      {
        address,
        topics,
        fromBlock: typeof fromBlock == "bigint" ? numberToHex(fromBlock) : fromBlock,
        toBlock: typeof toBlock == "bigint" ? numberToHex(toBlock) : toBlock
      }
    ]
  });
  let formattedLogs = logs.map((log) => formatLog(log));
  return events ? parseEventLogs({
    abi: events,
    args,
    logs: formattedLogs,
    strict
  }) : formattedLogs;
}
var init_getLogs = __esm({
  "node_modules/viem/_esm/actions/public/getLogs.js"() {
    init_parseEventLogs();
    init_toHex();
    init_log2();
    init_encodeEventFilterTopics();
    init_iterateLogs();
  }
});

// node_modules/viem/_esm/actions/public/getContractEvents.js
async function getContractEvents(client, parameters) {
  let { abi: abi2, address, args, blockHash, eventName, fromBlock, toBlock, strict } = parameters, event = eventName ? getAbiItem({ abi: abi2, name: eventName }) : void 0, events = event ? void 0 : abi2.filter((x) => x.type === "event");
  return getAction(client, getLogs, "getLogs")({
    address,
    args,
    blockHash,
    event,
    events,
    fromBlock,
    toBlock,
    strict
  });
}
var init_getContractEvents = __esm({
  "node_modules/viem/_esm/actions/public/getContractEvents.js"() {
    init_getAbiItem();
    init_getAction();
    init_getLogs();
  }
});

// node_modules/viem/_esm/utils/abi/decodeFunctionResult.js
function decodeFunctionResult(parameters) {
  let { abi: abi2, args, functionName, data } = parameters, abiItem = abi2[0];
  if (functionName) {
    let item = getAbiItem({ abi: abi2, args, name: functionName });
    if (!item)
      throw new AbiFunctionNotFoundError(functionName, { docsPath: docsPath4 });
    abiItem = item;
  }
  if (abiItem.type !== "function")
    throw new AbiFunctionNotFoundError(void 0, { docsPath: docsPath4 });
  if (!abiItem.outputs)
    throw new AbiFunctionOutputsNotFoundError(abiItem.name, { docsPath: docsPath4 });
  let values = decodeAbiParameters(abiItem.outputs, data);
  if (values && values.length > 1)
    return values;
  if (values && values.length === 1)
    return values[0];
}
var docsPath4, init_decodeFunctionResult = __esm({
  "node_modules/viem/_esm/utils/abi/decodeFunctionResult.js"() {
    init_abi();
    init_decodeAbiParameters();
    init_getAbiItem();
    docsPath4 = "/docs/contract/decodeFunctionResult";
  }
});

// node_modules/ox/_esm/core/version.js
var version3, init_version3 = __esm({
  "node_modules/ox/_esm/core/version.js"() {
    version3 = "0.1.1";
  }
});

// node_modules/ox/_esm/core/internal/errors.js
function getVersion() {
  return version3;
}
var init_errors2 = __esm({
  "node_modules/ox/_esm/core/internal/errors.js"() {
    init_version3();
  }
});

// node_modules/ox/_esm/core/Errors.js
function walk2(err, fn) {
  return fn?.(err) ? err : err && typeof err == "object" && "cause" in err && err.cause ? walk2(err.cause, fn) : fn ? null : err;
}
var BaseError3, init_Errors = __esm({
  "node_modules/ox/_esm/core/Errors.js"() {
    init_errors2();
    BaseError3 = class _BaseError extends Error {
      static setStaticOptions(options) {
        _BaseError.prototype.docsOrigin = options.docsOrigin, _BaseError.prototype.showVersion = options.showVersion, _BaseError.prototype.version = options.version;
      }
      constructor(shortMessage, options = {}) {
        let details = (() => {
          if (options.cause instanceof _BaseError) {
            if (options.cause.details)
              return options.cause.details;
            if (options.cause.shortMessage)
              return options.cause.shortMessage;
          }
          return options.cause && "details" in options.cause && typeof options.cause.details == "string" ? options.cause.details : options.cause?.message ? options.cause.message : options.details;
        })(), docsPath8 = options.cause instanceof _BaseError && options.cause.docsPath || options.docsPath, docsBaseUrl = options.docsOrigin ?? _BaseError.prototype.docsOrigin, docs = `${docsBaseUrl}${docsPath8 ?? ""}`, showVersion = !!(options.version ?? _BaseError.prototype.showVersion), version4 = options.version ?? _BaseError.prototype.version, message = [
          shortMessage || "An error occurred.",
          ...options.metaMessages ? ["", ...options.metaMessages] : [],
          ...details || docsPath8 || showVersion ? [
            "",
            details ? `Details: ${details}` : void 0,
            docsPath8 ? `See: ${docs}` : void 0,
            showVersion ? `Version: ${version4}` : void 0
          ] : []
        ].filter((x) => typeof x == "string").join(`
`);
        super(message, options.cause ? { cause: options.cause } : void 0), Object.defineProperty(this, "details", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0
        }), Object.defineProperty(this, "docs", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0
        }), Object.defineProperty(this, "docsOrigin", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0
        }), Object.defineProperty(this, "docsPath", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0
        }), Object.defineProperty(this, "shortMessage", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0
        }), Object.defineProperty(this, "showVersion", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0
        }), Object.defineProperty(this, "version", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0
        }), Object.defineProperty(this, "cause", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "BaseError"
        }), this.cause = options.cause, this.details = details, this.docs = docs, this.docsOrigin = docsBaseUrl, this.docsPath = docsPath8, this.shortMessage = shortMessage, this.showVersion = showVersion, this.version = version4;
      }
      walk(fn) {
        return walk2(this, fn);
      }
    };
    Object.defineProperty(BaseError3, "defaultStaticOptions", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: {
        docsOrigin: "https://oxlib.sh",
        showVersion: !1,
        version: `ox@${getVersion()}`
      }
    });
    BaseError3.setStaticOptions(BaseError3.defaultStaticOptions);
  }
});

// node_modules/ox/_esm/core/internal/bytes.js
function assertSize2(bytes, size_) {
  if (size2(bytes) > size_)
    throw new SizeOverflowError2({
      givenSize: size2(bytes),
      maxSize: size_
    });
}
function assertStartOffset2(value, start) {
  if (typeof start == "number" && start > 0 && start > size2(value) - 1)
    throw new SliceOffsetOutOfBoundsError2({
      offset: start,
      position: "start",
      size: size2(value)
    });
}
function assertEndOffset2(value, start, end) {
  if (typeof start == "number" && typeof end == "number" && size2(value) !== end - start)
    throw new SliceOffsetOutOfBoundsError2({
      offset: end,
      position: "end",
      size: size2(value)
    });
}
function charCodeToBase162(char) {
  if (char >= charCodeMap2.zero && char <= charCodeMap2.nine)
    return char - charCodeMap2.zero;
  if (char >= charCodeMap2.A && char <= charCodeMap2.F)
    return char - (charCodeMap2.A - 10);
  if (char >= charCodeMap2.a && char <= charCodeMap2.f)
    return char - (charCodeMap2.a - 10);
}
function pad2(bytes, options = {}) {
  let { dir, size: size4 = 32 } = options;
  if (size4 === 0)
    return bytes;
  if (bytes.length > size4)
    throw new SizeExceedsPaddingSizeError2({
      size: bytes.length,
      targetSize: size4,
      type: "Bytes"
    });
  let paddedBytes = new Uint8Array(size4);
  for (let i = 0; i < size4; i++) {
    let padEnd = dir === "right";
    paddedBytes[padEnd ? i : size4 - i - 1] = bytes[padEnd ? i : bytes.length - i - 1];
  }
  return paddedBytes;
}
function trim2(value, options = {}) {
  let { dir = "left" } = options, data = value, sliceLength = 0;
  for (let i = 0; i < data.length - 1 && data[dir === "left" ? i : data.length - i - 1].toString() === "0"; i++)
    sliceLength++;
  return data = dir === "left" ? data.slice(sliceLength) : data.slice(0, data.length - sliceLength), data;
}
var charCodeMap2, init_bytes = __esm({
  "node_modules/ox/_esm/core/internal/bytes.js"() {
    init_Bytes();
    charCodeMap2 = {
      zero: 48,
      nine: 57,
      A: 65,
      F: 70,
      a: 97,
      f: 102
    };
  }
});

// node_modules/ox/_esm/core/internal/hex.js
function assertSize3(hex, size_) {
  if (size3(hex) > size_)
    throw new SizeOverflowError3({
      givenSize: size3(hex),
      maxSize: size_
    });
}
function assertStartOffset3(value, start) {
  if (typeof start == "number" && start > 0 && start > size3(value) - 1)
    throw new SliceOffsetOutOfBoundsError3({
      offset: start,
      position: "start",
      size: size3(value)
    });
}
function assertEndOffset3(value, start, end) {
  if (typeof start == "number" && typeof end == "number" && size3(value) !== end - start)
    throw new SliceOffsetOutOfBoundsError3({
      offset: end,
      position: "end",
      size: size3(value)
    });
}
function pad3(hex_, options = {}) {
  let { dir, size: size4 = 32 } = options;
  if (size4 === 0)
    return hex_;
  let hex = hex_.replace("0x", "");
  if (hex.length > size4 * 2)
    throw new SizeExceedsPaddingSizeError3({
      size: Math.ceil(hex.length / 2),
      targetSize: size4,
      type: "Hex"
    });
  return `0x${hex[dir === "right" ? "padEnd" : "padStart"](size4 * 2, "0")}`;
}
function trim3(value, options = {}) {
  let { dir = "left" } = options, data = value.replace("0x", ""), sliceLength = 0;
  for (let i = 0; i < data.length - 1 && data[dir === "left" ? i : data.length - i - 1].toString() === "0"; i++)
    sliceLength++;
  return data = dir === "left" ? data.slice(sliceLength) : data.slice(0, data.length - sliceLength), data === "0" ? "0x" : dir === "right" && data.length % 2 === 1 ? `0x${data}0` : `0x${data}`;
}
var init_hex = __esm({
  "node_modules/ox/_esm/core/internal/hex.js"() {
    init_Hex();
  }
});

// node_modules/ox/_esm/core/Json.js
function stringify2(value, replacer, space) {
  return JSON.stringify(value, (key, value2) => typeof replacer == "function" ? replacer(key, value2) : typeof value2 == "bigint" ? value2.toString() + bigIntSuffix : value2, space);
}
var bigIntSuffix, init_Json = __esm({
  "node_modules/ox/_esm/core/Json.js"() {
    bigIntSuffix = "#__bigint";
  }
});

// node_modules/ox/_esm/core/Bytes.js
function assert(value) {
  if (!(value instanceof Uint8Array)) {
    if (!value)
      throw new InvalidBytesTypeError(value);
    if (typeof value != "object")
      throw new InvalidBytesTypeError(value);
    if (!("BYTES_PER_ELEMENT" in value))
      throw new InvalidBytesTypeError(value);
    if (value.BYTES_PER_ELEMENT !== 1 || value.constructor.name !== "Uint8Array")
      throw new InvalidBytesTypeError(value);
  }
}
function from(value) {
  return value instanceof Uint8Array ? value : typeof value == "string" ? fromHex(value) : fromArray(value);
}
function fromArray(value) {
  return value instanceof Uint8Array ? value : new Uint8Array(value);
}
function fromHex(value, options = {}) {
  let { size: size4 } = options, hexString = value.slice(2);
  hexString.length % 2 && (hexString = `0${hexString}`), size4 && (assertSize3(value, size4), hexString = hexString.padEnd(size4 * 2, "0"));
  let length = hexString.length / 2, bytes = new Uint8Array(length);
  for (let index2 = 0, j = 0; index2 < length; index2++) {
    let nibbleLeft = charCodeToBase162(hexString.charCodeAt(j++)), nibbleRight = charCodeToBase162(hexString.charCodeAt(j++));
    if (nibbleLeft === void 0 || nibbleRight === void 0)
      throw new BaseError3(`Invalid byte sequence ("${hexString[j - 2]}${hexString[j - 1]}" in "${hexString}").`);
    bytes[index2] = nibbleLeft << 4 | nibbleRight;
  }
  return bytes;
}
function fromString(value, options = {}) {
  let { size: size4 } = options, bytes = encoder2.encode(value);
  return typeof size4 == "number" ? (assertSize2(bytes, size4), padRight(bytes, size4)) : bytes;
}
function padRight(value, size4) {
  return pad2(value, { dir: "right", size: size4 });
}
function size2(value) {
  return value.length;
}
function slice2(value, start, end, options = {}) {
  let { strict } = options;
  assertStartOffset2(value, start);
  let value_ = value.slice(start, end);
  return strict && assertEndOffset2(value_, start, end), value_;
}
function toBigInt2(bytes, options = {}) {
  let { size: size4 } = options;
  typeof size4 < "u" && assertSize2(bytes, size4);
  let hex = fromBytes(bytes, options);
  return toBigInt(hex, options);
}
function toBoolean(bytes, options = {}) {
  let { size: size4 } = options, bytes_ = bytes;
  if (typeof size4 < "u" && (assertSize2(bytes_, size4), bytes_ = trimLeft(bytes_)), bytes_.length > 1 || bytes_[0] > 1)
    throw new InvalidBytesBooleanError2(bytes_);
  return !!bytes_[0];
}
function toNumber2(bytes, options = {}) {
  let { size: size4 } = options;
  typeof size4 < "u" && assertSize2(bytes, size4);
  let hex = fromBytes(bytes, options);
  return toNumber(hex, options);
}
function toString(bytes, options = {}) {
  let { size: size4 } = options, bytes_ = bytes;
  return typeof size4 < "u" && (assertSize2(bytes_, size4), bytes_ = trimRight(bytes_)), decoder2.decode(bytes_);
}
function trimLeft(value) {
  return trim2(value, { dir: "left" });
}
function trimRight(value) {
  return trim2(value, { dir: "right" });
}
function validate(value) {
  try {
    return assert(value), !0;
  } catch {
    return !1;
  }
}
var decoder2, encoder2, InvalidBytesBooleanError2, InvalidBytesTypeError, SizeOverflowError2, SliceOffsetOutOfBoundsError2, SizeExceedsPaddingSizeError2, init_Bytes = __esm({
  "node_modules/ox/_esm/core/Bytes.js"() {
    init_Errors();
    init_Hex();
    init_bytes();
    init_hex();
    init_Json();
    decoder2 = /* @__PURE__ */ new TextDecoder(), encoder2 = /* @__PURE__ */ new TextEncoder();
    InvalidBytesBooleanError2 = class extends BaseError3 {
      constructor(bytes) {
        super(`Bytes value \`${bytes}\` is not a valid boolean.`, {
          metaMessages: [
            "The bytes array must contain a single byte of either a `0` or `1` value."
          ]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Bytes.InvalidBytesBooleanError"
        });
      }
    }, InvalidBytesTypeError = class extends BaseError3 {
      constructor(value) {
        super(`Value \`${typeof value == "object" ? stringify2(value) : value}\` of type \`${typeof value}\` is an invalid Bytes value.`, {
          metaMessages: ["Bytes values must be of type `Bytes`."]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Bytes.InvalidBytesTypeError"
        });
      }
    }, SizeOverflowError2 = class extends BaseError3 {
      constructor({ givenSize, maxSize }) {
        super(`Size cannot exceed \`${maxSize}\` bytes. Given size: \`${givenSize}\` bytes.`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Bytes.SizeOverflowError"
        });
      }
    }, SliceOffsetOutOfBoundsError2 = class extends BaseError3 {
      constructor({ offset, position, size: size4 }) {
        super(`Slice ${position === "start" ? "starting" : "ending"} at offset \`${offset}\` is out-of-bounds (size: \`${size4}\`).`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Bytes.SliceOffsetOutOfBoundsError"
        });
      }
    }, SizeExceedsPaddingSizeError2 = class extends BaseError3 {
      constructor({ size: size4, targetSize, type }) {
        super(`${type.charAt(0).toUpperCase()}${type.slice(1).toLowerCase()} size (\`${size4}\`) exceeds padding size (\`${targetSize}\`).`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Bytes.SizeExceedsPaddingSizeError"
        });
      }
    };
  }
});

// node_modules/ox/_esm/core/Hex.js
function assert2(value, options = {}) {
  let { even = !1, strict = !1 } = options;
  if (!value)
    throw new InvalidHexTypeError(value);
  if (typeof value != "string")
    throw new InvalidHexTypeError(value);
  if (strict && !hexRegex2.test(value))
    throw new InvalidHexValueError(value);
  if (!value.startsWith("0x"))
    throw new InvalidHexValueError(value);
  if (even && value.length % 2 !== 0)
    throw new InvalidLengthError(value);
}
function concat2(...values) {
  return `0x${values.reduce((acc, x) => acc + x.replace("0x", ""), "")}`;
}
function from2(value) {
  return value instanceof Uint8Array ? fromBytes(value) : Array.isArray(value) ? fromBytes(new Uint8Array(value)) : value;
}
function fromBoolean(value, options = {}) {
  let hex = `0x${Number(value)}`;
  return typeof options.size == "number" ? (assertSize3(hex, options.size), padLeft(hex, options.size)) : hex;
}
function fromBytes(value, options = {}) {
  let string = "";
  for (let i = 0; i < value.length; i++)
    string += hexes3[value[i]];
  let hex = `0x${string}`;
  return typeof options.size == "number" ? (assertSize3(hex, options.size), padRight2(hex, options.size)) : hex;
}
function fromNumber(value, options = {}) {
  let { signed: signed2, size: size4 } = options, value_ = BigInt(value), maxValue;
  size4 ? signed2 ? maxValue = (1n << BigInt(size4) * 8n - 1n) - 1n : maxValue = 2n ** (BigInt(size4) * 8n) - 1n : typeof value == "number" && (maxValue = BigInt(Number.MAX_SAFE_INTEGER));
  let minValue = size4 && typeof maxValue == "bigint" && signed2 ? -maxValue - 1n : 0;
  if (maxValue && value_ > maxValue || value_ < minValue) {
    let suffix = typeof value == "bigint" ? "n" : "";
    throw new IntegerOutOfRangeError2({
      max: maxValue ? `${maxValue}${suffix}` : void 0,
      min: `${minValue}${suffix}`,
      signed: signed2,
      size: size4,
      value: `${value}${suffix}`
    });
  }
  let hex = `0x${(signed2 && value_ < 0 ? BigInt.asUintN(size4 * 8, BigInt(value_)) : value_).toString(16)}`;
  return size4 ? padLeft(hex, size4) : hex;
}
function fromString2(value, options = {}) {
  return fromBytes(encoder3.encode(value), options);
}
function padLeft(value, size4) {
  return pad3(value, { dir: "left", size: size4 });
}
function padRight2(value, size4) {
  return pad3(value, { dir: "right", size: size4 });
}
function slice3(value, start, end, options = {}) {
  let { strict } = options;
  assertStartOffset3(value, start);
  let value_ = `0x${value.replace("0x", "").slice((start ?? 0) * 2, (end ?? value.length) * 2)}`;
  return strict && assertEndOffset3(value_, start, end), value_;
}
function size3(value) {
  return Math.ceil((value.length - 2) / 2);
}
function trimLeft2(value) {
  return trim3(value, { dir: "left" });
}
function toBigInt(hex, options = {}) {
  let { signed: signed2 } = options;
  options.size && assertSize3(hex, options.size);
  let value = BigInt(hex);
  if (!signed2)
    return value;
  let max_unsigned = (1n << BigInt(size3(hex)) * 8n) - 1n, max_signed = max_unsigned >> 1n;
  return value <= max_signed ? value : value - max_unsigned - 1n;
}
function toNumber(hex, options = {}) {
  let { signed: signed2, size: size4 } = options;
  return Number(!signed2 && !size4 ? hex : toBigInt(hex, options));
}
function validate2(value, options = {}) {
  let { even = !1, strict = !1 } = options;
  try {
    return assert2(value, { even, strict }), !0;
  } catch {
    return !1;
  }
}
var encoder3, hexes3, hexRegex2, IntegerOutOfRangeError2, InvalidHexTypeError, InvalidHexValueError, InvalidLengthError, SizeOverflowError3, SliceOffsetOutOfBoundsError3, SizeExceedsPaddingSizeError3, init_Hex = __esm({
  "node_modules/ox/_esm/core/Hex.js"() {
    init_Errors();
    init_hex();
    init_Json();
    encoder3 = /* @__PURE__ */ new TextEncoder(), hexes3 = /* @__PURE__ */ Array.from({ length: 256 }, (_v, i) => i.toString(16).padStart(2, "0")), hexRegex2 = /^0x[0-9a-fA-F]*$/;
    IntegerOutOfRangeError2 = class extends BaseError3 {
      constructor({ max, min, signed: signed2, size: size4, value }) {
        super(`Number \`${value}\` is not in safe${size4 ? ` ${size4 * 8}-bit` : ""}${signed2 ? " signed" : " unsigned"} integer range ${max ? `(\`${min}\` to \`${max}\`)` : `(above \`${min}\`)`}`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Hex.IntegerOutOfRangeError"
        });
      }
    }, InvalidHexTypeError = class extends BaseError3 {
      constructor(value) {
        super(`Value \`${typeof value == "object" ? stringify2(value) : value}\` of type \`${typeof value}\` is an invalid hex type.`, {
          metaMessages: ['Hex types must be represented as `"0x${string}"`.']
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Hex.InvalidHexTypeError"
        });
      }
    }, InvalidHexValueError = class extends BaseError3 {
      constructor(value) {
        super(`Value \`${value}\` is an invalid hex value.`, {
          metaMessages: [
            'Hex values must start with `"0x"` and contain only hexadecimal characters (0-9, a-f, A-F).'
          ]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Hex.InvalidHexValueError"
        });
      }
    }, InvalidLengthError = class extends BaseError3 {
      constructor(value) {
        super(`Hex value \`"${value}"\` is an odd length (${value.length - 2} nibbles).`, {
          metaMessages: ["It must be an even length."]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Hex.InvalidLengthError"
        });
      }
    }, SizeOverflowError3 = class extends BaseError3 {
      constructor({ givenSize, maxSize }) {
        super(`Size cannot exceed \`${maxSize}\` bytes. Given size: \`${givenSize}\` bytes.`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Hex.SizeOverflowError"
        });
      }
    }, SliceOffsetOutOfBoundsError3 = class extends BaseError3 {
      constructor({ offset, position, size: size4 }) {
        super(`Slice ${position === "start" ? "starting" : "ending"} at offset \`${offset}\` is out-of-bounds (size: \`${size4}\`).`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Hex.SliceOffsetOutOfBoundsError"
        });
      }
    }, SizeExceedsPaddingSizeError3 = class extends BaseError3 {
      constructor({ size: size4, targetSize, type }) {
        super(`${type.charAt(0).toUpperCase()}${type.slice(1).toLowerCase()} size (\`${size4}\`) exceeds padding size (\`${targetSize}\`).`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Hex.SizeExceedsPaddingSizeError"
        });
      }
    };
  }
});

// node_modules/ox/_esm/core/Withdrawal.js
function toRpc(withdrawal) {
  return {
    address: withdrawal.address,
    amount: fromNumber(withdrawal.amount),
    index: fromNumber(withdrawal.index),
    validatorIndex: fromNumber(withdrawal.validatorIndex)
  };
}
var init_Withdrawal = __esm({
  "node_modules/ox/_esm/core/Withdrawal.js"() {
    init_Hex();
  }
});

// node_modules/ox/_esm/core/BlockOverrides.js
function toRpc2(blockOverrides) {
  return {
    ...typeof blockOverrides.baseFeePerGas == "bigint" && {
      baseFeePerGas: fromNumber(blockOverrides.baseFeePerGas)
    },
    ...typeof blockOverrides.blobBaseFee == "bigint" && {
      blobBaseFee: fromNumber(blockOverrides.blobBaseFee)
    },
    ...typeof blockOverrides.feeRecipient == "string" && {
      feeRecipient: blockOverrides.feeRecipient
    },
    ...typeof blockOverrides.gasLimit == "bigint" && {
      gasLimit: fromNumber(blockOverrides.gasLimit)
    },
    ...typeof blockOverrides.number == "bigint" && {
      number: fromNumber(blockOverrides.number)
    },
    ...typeof blockOverrides.prevRandao == "bigint" && {
      prevRandao: fromNumber(blockOverrides.prevRandao)
    },
    ...typeof blockOverrides.time == "bigint" && {
      time: fromNumber(blockOverrides.time)
    },
    ...blockOverrides.withdrawals && {
      withdrawals: blockOverrides.withdrawals.map(toRpc)
    }
  };
}
var init_BlockOverrides = __esm({
  "node_modules/ox/_esm/core/BlockOverrides.js"() {
    init_Hex();
    init_Withdrawal();
  }
});

// node_modules/viem/_esm/constants/abis.js
var multicall3Abi, batchGatewayAbi, universalResolverErrors, universalResolverResolveAbi, universalResolverReverseAbi, textResolverAbi, addressResolverAbi, erc1271Abi, erc6492SignatureValidatorAbi, erc20Abi, init_abis = __esm({
  "node_modules/viem/_esm/constants/abis.js"() {
    multicall3Abi = [
      {
        inputs: [
          {
            components: [
              {
                name: "target",
                type: "address"
              },
              {
                name: "allowFailure",
                type: "bool"
              },
              {
                name: "callData",
                type: "bytes"
              }
            ],
            name: "calls",
            type: "tuple[]"
          }
        ],
        name: "aggregate3",
        outputs: [
          {
            components: [
              {
                name: "success",
                type: "bool"
              },
              {
                name: "returnData",
                type: "bytes"
              }
            ],
            name: "returnData",
            type: "tuple[]"
          }
        ],
        stateMutability: "view",
        type: "function"
      },
      {
        inputs: [
          {
            name: "addr",
            type: "address"
          }
        ],
        name: "getEthBalance",
        outputs: [
          {
            name: "balance",
            type: "uint256"
          }
        ],
        stateMutability: "view",
        type: "function"
      },
      {
        inputs: [],
        name: "getCurrentBlockTimestamp",
        outputs: [
          {
            internalType: "uint256",
            name: "timestamp",
            type: "uint256"
          }
        ],
        stateMutability: "view",
        type: "function"
      }
    ], batchGatewayAbi = [
      {
        name: "query",
        type: "function",
        stateMutability: "view",
        inputs: [
          {
            type: "tuple[]",
            name: "queries",
            components: [
              {
                type: "address",
                name: "sender"
              },
              {
                type: "string[]",
                name: "urls"
              },
              {
                type: "bytes",
                name: "data"
              }
            ]
          }
        ],
        outputs: [
          {
            type: "bool[]",
            name: "failures"
          },
          {
            type: "bytes[]",
            name: "responses"
          }
        ]
      },
      {
        name: "HttpError",
        type: "error",
        inputs: [
          {
            type: "uint16",
            name: "status"
          },
          {
            type: "string",
            name: "message"
          }
        ]
      }
    ], universalResolverErrors = [
      {
        inputs: [
          {
            name: "dns",
            type: "bytes"
          }
        ],
        name: "DNSDecodingFailed",
        type: "error"
      },
      {
        inputs: [
          {
            name: "ens",
            type: "string"
          }
        ],
        name: "DNSEncodingFailed",
        type: "error"
      },
      {
        inputs: [],
        name: "EmptyAddress",
        type: "error"
      },
      {
        inputs: [
          {
            name: "status",
            type: "uint16"
          },
          {
            name: "message",
            type: "string"
          }
        ],
        name: "HttpError",
        type: "error"
      },
      {
        inputs: [],
        name: "InvalidBatchGatewayResponse",
        type: "error"
      },
      {
        inputs: [
          {
            name: "errorData",
            type: "bytes"
          }
        ],
        name: "ResolverError",
        type: "error"
      },
      {
        inputs: [
          {
            name: "name",
            type: "bytes"
          },
          {
            name: "resolver",
            type: "address"
          }
        ],
        name: "ResolverNotContract",
        type: "error"
      },
      {
        inputs: [
          {
            name: "name",
            type: "bytes"
          }
        ],
        name: "ResolverNotFound",
        type: "error"
      },
      {
        inputs: [
          {
            name: "primary",
            type: "string"
          },
          {
            name: "primaryAddress",
            type: "bytes"
          }
        ],
        name: "ReverseAddressMismatch",
        type: "error"
      },
      {
        inputs: [
          {
            internalType: "bytes4",
            name: "selector",
            type: "bytes4"
          }
        ],
        name: "UnsupportedResolverProfile",
        type: "error"
      }
    ], universalResolverResolveAbi = [
      ...universalResolverErrors,
      {
        name: "resolveWithGateways",
        type: "function",
        stateMutability: "view",
        inputs: [
          { name: "name", type: "bytes" },
          { name: "data", type: "bytes" },
          { name: "gateways", type: "string[]" }
        ],
        outputs: [
          { name: "", type: "bytes" },
          { name: "address", type: "address" }
        ]
      }
    ], universalResolverReverseAbi = [
      ...universalResolverErrors,
      {
        name: "reverseWithGateways",
        type: "function",
        stateMutability: "view",
        inputs: [
          { type: "bytes", name: "reverseName" },
          { type: "uint256", name: "coinType" },
          { type: "string[]", name: "gateways" }
        ],
        outputs: [
          { type: "string", name: "resolvedName" },
          { type: "address", name: "resolver" },
          { type: "address", name: "reverseResolver" }
        ]
      }
    ], textResolverAbi = [
      {
        name: "text",
        type: "function",
        stateMutability: "view",
        inputs: [
          { name: "name", type: "bytes32" },
          { name: "key", type: "string" }
        ],
        outputs: [{ name: "", type: "string" }]
      }
    ], addressResolverAbi = [
      {
        name: "addr",
        type: "function",
        stateMutability: "view",
        inputs: [{ name: "name", type: "bytes32" }],
        outputs: [{ name: "", type: "address" }]
      },
      {
        name: "addr",
        type: "function",
        stateMutability: "view",
        inputs: [
          { name: "name", type: "bytes32" },
          { name: "coinType", type: "uint256" }
        ],
        outputs: [{ name: "", type: "bytes" }]
      }
    ], erc1271Abi = [
      {
        name: "isValidSignature",
        type: "function",
        stateMutability: "view",
        inputs: [
          { name: "hash", type: "bytes32" },
          { name: "signature", type: "bytes" }
        ],
        outputs: [{ name: "", type: "bytes4" }]
      }
    ], erc6492SignatureValidatorAbi = [
      {
        inputs: [
          {
            name: "_signer",
            type: "address"
          },
          {
            name: "_hash",
            type: "bytes32"
          },
          {
            name: "_signature",
            type: "bytes"
          }
        ],
        stateMutability: "nonpayable",
        type: "constructor"
      },
      {
        inputs: [
          {
            name: "_signer",
            type: "address"
          },
          {
            name: "_hash",
            type: "bytes32"
          },
          {
            name: "_signature",
            type: "bytes"
          }
        ],
        outputs: [
          {
            type: "bool"
          }
        ],
        stateMutability: "nonpayable",
        type: "function",
        name: "isValidSig"
      }
    ], erc20Abi = [
      {
        type: "event",
        name: "Approval",
        inputs: [
          {
            indexed: !0,
            name: "owner",
            type: "address"
          },
          {
            indexed: !0,
            name: "spender",
            type: "address"
          },
          {
            indexed: !1,
            name: "value",
            type: "uint256"
          }
        ]
      },
      {
        type: "event",
        name: "Transfer",
        inputs: [
          {
            indexed: !0,
            name: "from",
            type: "address"
          },
          {
            indexed: !0,
            name: "to",
            type: "address"
          },
          {
            indexed: !1,
            name: "value",
            type: "uint256"
          }
        ]
      },
      {
        type: "function",
        name: "allowance",
        stateMutability: "view",
        inputs: [
          {
            name: "owner",
            type: "address"
          },
          {
            name: "spender",
            type: "address"
          }
        ],
        outputs: [
          {
            type: "uint256"
          }
        ]
      },
      {
        type: "function",
        name: "approve",
        stateMutability: "nonpayable",
        inputs: [
          {
            name: "spender",
            type: "address"
          },
          {
            name: "amount",
            type: "uint256"
          }
        ],
        outputs: [
          {
            type: "bool"
          }
        ]
      },
      {
        type: "function",
        name: "balanceOf",
        stateMutability: "view",
        inputs: [
          {
            name: "account",
            type: "address"
          }
        ],
        outputs: [
          {
            type: "uint256"
          }
        ]
      },
      {
        type: "function",
        name: "decimals",
        stateMutability: "view",
        inputs: [],
        outputs: [
          {
            type: "uint8"
          }
        ]
      },
      {
        type: "function",
        name: "name",
        stateMutability: "view",
        inputs: [],
        outputs: [
          {
            type: "string"
          }
        ]
      },
      {
        type: "function",
        name: "symbol",
        stateMutability: "view",
        inputs: [],
        outputs: [
          {
            type: "string"
          }
        ]
      },
      {
        type: "function",
        name: "totalSupply",
        stateMutability: "view",
        inputs: [],
        outputs: [
          {
            type: "uint256"
          }
        ]
      },
      {
        type: "function",
        name: "transfer",
        stateMutability: "nonpayable",
        inputs: [
          {
            name: "recipient",
            type: "address"
          },
          {
            name: "amount",
            type: "uint256"
          }
        ],
        outputs: [
          {
            type: "bool"
          }
        ]
      },
      {
        type: "function",
        name: "transferFrom",
        stateMutability: "nonpayable",
        inputs: [
          {
            name: "sender",
            type: "address"
          },
          {
            name: "recipient",
            type: "address"
          },
          {
            name: "amount",
            type: "uint256"
          }
        ],
        outputs: [
          {
            type: "bool"
          }
        ]
      }
    ];
  }
});

// node_modules/viem/_esm/constants/contract.js
var aggregate3Signature, init_contract2 = __esm({
  "node_modules/viem/_esm/constants/contract.js"() {
    aggregate3Signature = "0x82ad56cb";
  }
});

// node_modules/viem/_esm/constants/contracts.js
var deploylessCallViaBytecodeBytecode, deploylessCallViaFactoryBytecode, erc6492SignatureValidatorByteCode, multicall3Bytecode, init_contracts = __esm({
  "node_modules/viem/_esm/constants/contracts.js"() {
    deploylessCallViaBytecodeBytecode = "0x608060405234801561001057600080fd5b5060405161018e38038061018e83398101604081905261002f91610124565b6000808351602085016000f59050803b61004857600080fd5b6000808351602085016000855af16040513d6000823e81610067573d81fd5b3d81f35b634e487b7160e01b600052604160045260246000fd5b600082601f83011261009257600080fd5b81516001600160401b038111156100ab576100ab61006b565b604051601f8201601f19908116603f011681016001600160401b03811182821017156100d9576100d961006b565b6040528181528382016020018510156100f157600080fd5b60005b82811015610110576020818601810151838301820152016100f4565b506000918101602001919091529392505050565b6000806040838503121561013757600080fd5b82516001600160401b0381111561014d57600080fd5b61015985828601610081565b602085015190935090506001600160401b0381111561017757600080fd5b61018385828601610081565b915050925092905056fe", deploylessCallViaFactoryBytecode = "0x608060405234801561001057600080fd5b506040516102c03803806102c083398101604081905261002f916101e6565b836001600160a01b03163b6000036100e457600080836001600160a01b03168360405161005c9190610270565b6000604051808303816000865af19150503d8060008114610099576040519150601f19603f3d011682016040523d82523d6000602084013e61009e565b606091505b50915091508115806100b857506001600160a01b0386163b155b156100e1578060405163101bb98d60e01b81526004016100d8919061028c565b60405180910390fd5b50505b6000808451602086016000885af16040513d6000823e81610103573d81fd5b3d81f35b80516001600160a01b038116811461011e57600080fd5b919050565b634e487b7160e01b600052604160045260246000fd5b60005b8381101561015457818101518382015260200161013c565b50506000910152565b600082601f83011261016e57600080fd5b81516001600160401b0381111561018757610187610123565b604051601f8201601f19908116603f011681016001600160401b03811182821017156101b5576101b5610123565b6040528181528382016020018510156101cd57600080fd5b6101de826020830160208701610139565b949350505050565b600080600080608085870312156101fc57600080fd5b61020585610107565b60208601519094506001600160401b0381111561022157600080fd5b61022d8782880161015d565b93505061023c60408601610107565b60608601519092506001600160401b0381111561025857600080fd5b6102648782880161015d565b91505092959194509250565b60008251610282818460208701610139565b9190910192915050565b60208152600082518060208401526102ab816040850160208701610139565b601f01601f1916919091016040019291505056fe", erc6492SignatureValidatorByteCode = "0x608060405234801561001057600080fd5b506040516106ad3803806106ad83398101604081905261002f91610537565b600061003c848484610048565b9050806000526001601ff35b60007f649264926492649264926492649264926492649264926492649264926492649261007483610425565b036101e7576000606080848060200190518101906100929190610590565b60405192955090935091506000906001600160a01b038516906100b69085906105f6565b6000604051808303816000865af19150503d80600081146100f3576040519150601f19603f3d011682016040523d82523d6000602084013e6100f8565b606091505b50509050876001600160a01b03163b60000361016057806101605760405162461bcd60e51b815260206004820152601e60248201527f5369676e617475726556616c696461746f723a206465706c6f796d656e74000060448201526064015b60405180910390fd5b604051630b135d3f60e11b808252906001600160a01b038a1690631626ba7e90610190908b908790600401610612565b602060405180830381865afa1580156101ad573d6000803e3d6000fd5b505050506040513d601f19601f820116820180604052508101906101d1919061064c565b6001600160e01b0319161494505050505061041e565b6001600160a01b0384163b1561027a57604051630b135d3f60e11b808252906001600160a01b03861690631626ba7e906102279087908790600401610612565b602060405180830381865afa158015610244573d6000803e3d6000fd5b505050506040513d601f19601f82011682018060405250810190610268919061064c565b6001600160e01b03191614905061041e565b81516041146102df5760405162461bcd60e51b815260206004820152603a602482015260008051602061068d83398151915260448201527f3a20696e76616c6964207369676e6174757265206c656e6774680000000000006064820152608401610157565b6102e761043e565b5060208201516040808401518451859392600091859190811061030c5761030c610676565b016020015160f81c9050601b811480159061032b57508060ff16601c14155b1561038c5760405162461bcd60e51b815260206004820152603b602482015260008051602061068d83398151915260448201527f3a20696e76616c6964207369676e617475726520762076616c756500000000006064820152608401610157565b604080516000808252602082018084528a905260ff841692820192909252606081018590526080810184905260019060a0016020604051602081039080840390855afa1580156103e0573d6000803e3d6000fd5b5050604051601f1901519150506001600160a01b038116158015906104165750886001600160a01b0316816001600160a01b0316145b955050505050505b9392505050565b600060208251101561043657600080fd5b508051015190565b60405180606001604052806003906020820280368337509192915050565b6001600160a01b038116811461047157600080fd5b50565b634e487b7160e01b600052604160045260246000fd5b60005b838110156104a557818101518382015260200161048d565b50506000910152565b600082601f8301126104bf57600080fd5b81516001600160401b038111156104d8576104d8610474565b604051601f8201601f19908116603f011681016001600160401b038111828210171561050657610506610474565b60405281815283820160200185101561051e57600080fd5b61052f82602083016020870161048a565b949350505050565b60008060006060848603121561054c57600080fd5b83516105578161045c565b6020850151604086015191945092506001600160401b0381111561057a57600080fd5b610586868287016104ae565b9150509250925092565b6000806000606084860312156105a557600080fd5b83516105b08161045c565b60208501519093506001600160401b038111156105cc57600080fd5b6105d8868287016104ae565b604086015190935090506001600160401b0381111561057a57600080fd5b6000825161060881846020870161048a565b9190910192915050565b828152604060208201526000825180604084015261063781606085016020870161048a565b601f01601f1916919091016060019392505050565b60006020828403121561065e57600080fd5b81516001600160e01b03198116811461041e57600080fd5b634e487b7160e01b600052603260045260246000fdfe5369676e617475726556616c696461746f72237265636f7665725369676e6572", multicall3Bytecode = "0x608060405234801561001057600080fd5b506115b9806100206000396000f3fe6080604052600436106100f35760003560e01c80634d2301cc1161008a578063a8b0574e11610059578063a8b0574e14610325578063bce38bd714610350578063c3077fa914610380578063ee82ac5e146103b2576100f3565b80634d2301cc1461026257806372425d9d1461029f57806382ad56cb146102ca57806386d516e8146102fa576100f3565b80633408e470116100c65780633408e470146101af578063399542e9146101da5780633e64a6961461020c57806342cbb15c14610237576100f3565b80630f28c97d146100f8578063174dea7114610123578063252dba421461015357806327e86d6e14610184575b600080fd5b34801561010457600080fd5b5061010d6103ef565b60405161011a9190610c0a565b60405180910390f35b61013d60048036038101906101389190610c94565b6103f7565b60405161014a9190610e94565b60405180910390f35b61016d60048036038101906101689190610f0c565b610615565b60405161017b92919061101b565b60405180910390f35b34801561019057600080fd5b506101996107ab565b6040516101a69190611064565b60405180910390f35b3480156101bb57600080fd5b506101c46107b7565b6040516101d19190610c0a565b60405180910390f35b6101f460048036038101906101ef91906110ab565b6107bf565b6040516102039392919061110b565b60405180910390f35b34801561021857600080fd5b506102216107e1565b60405161022e9190610c0a565b60405180910390f35b34801561024357600080fd5b5061024c6107e9565b6040516102599190610c0a565b60405180910390f35b34801561026e57600080fd5b50610289600480360381019061028491906111a7565b6107f1565b6040516102969190610c0a565b60405180910390f35b3480156102ab57600080fd5b506102b4610812565b6040516102c19190610c0a565b60405180910390f35b6102e460048036038101906102df919061122a565b61081a565b6040516102f19190610e94565b60405180910390f35b34801561030657600080fd5b5061030f6109e4565b60405161031c9190610c0a565b60405180910390f35b34801561033157600080fd5b5061033a6109ec565b6040516103479190611286565b60405180910390f35b61036a600480360381019061036591906110ab565b6109f4565b6040516103779190610e94565b60405180910390f35b61039a60048036038101906103959190610f0c565b610ba6565b6040516103a99392919061110b565b60405180910390f35b3480156103be57600080fd5b506103d960048036038101906103d491906112cd565b610bca565b6040516103e69190611064565b60405180910390f35b600042905090565b60606000808484905090508067ffffffffffffffff81111561041c5761041b6112fa565b5b60405190808252806020026020018201604052801561045557816020015b610442610bd5565b81526020019060019003908161043a5790505b5092503660005b828110156105c957600085828151811061047957610478611329565b5b6020026020010151905087878381811061049657610495611329565b5b90506020028101906104a89190611367565b925060008360400135905080860195508360000160208101906104cb91906111a7565b73ffffffffffffffffffffffffffffffffffffffff16818580606001906104f2919061138f565b604051610500929190611431565b60006040518083038185875af1925050503d806000811461053d576040519150601f19603f3d011682016040523d82523d6000602084013e610542565b606091505b5083600001846020018290528215151515815250505081516020850135176105bc577f08c379a000000000000000000000000000000000000000000000000000000000600052602060045260176024527f4d756c746963616c6c333a2063616c6c206661696c656400000000000000000060445260846000fd5b826001019250505061045c565b5082341461060c576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610603906114a7565b60405180910390fd5b50505092915050565b6000606043915060008484905090508067ffffffffffffffff81111561063e5761063d6112fa565b5b60405190808252806020026020018201604052801561067157816020015b606081526020019060019003908161065c5790505b5091503660005b828110156107a157600087878381811061069557610694611329565b5b90506020028101906106a791906114c7565b92508260000160208101906106bc91906111a7565b73ffffffffffffffffffffffffffffffffffffffff168380602001906106e2919061138f565b6040516106f0929190611431565b6000604051808303816000865af19150503d806000811461072d576040519150601f19603f3d011682016040523d82523d6000602084013e610732565b606091505b5086848151811061074657610745611329565b5b60200260200101819052819250505080610795576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161078c9061153b565b60405180910390fd5b81600101915050610678565b5050509250929050565b60006001430340905090565b600046905090565b6000806060439250434091506107d68686866109f4565b905093509350939050565b600048905090565b600043905090565b60008173ffffffffffffffffffffffffffffffffffffffff16319050919050565b600044905090565b606060008383905090508067ffffffffffffffff81111561083e5761083d6112fa565b5b60405190808252806020026020018201604052801561087757816020015b610864610bd5565b81526020019060019003908161085c5790505b5091503660005b828110156109db57600084828151811061089b5761089a611329565b5b602002602001015190508686838181106108b8576108b7611329565b5b90506020028101906108ca919061155b565b92508260000160208101906108df91906111a7565b73ffffffffffffffffffffffffffffffffffffffff16838060400190610905919061138f565b604051610913929190611431565b6000604051808303816000865af19150503d8060008114610950576040519150601f19603f3d011682016040523d82523d6000602084013e610955565b606091505b5082600001836020018290528215151515815250505080516020840135176109cf577f08c379a000000000000000000000000000000000000000000000000000000000600052602060045260176024527f4d756c746963616c6c333a2063616c6c206661696c656400000000000000000060445260646000fd5b8160010191505061087e565b50505092915050565b600045905090565b600041905090565b606060008383905090508067ffffffffffffffff811115610a1857610a176112fa565b5b604051908082528060200260200182016040528015610a5157816020015b610a3e610bd5565b815260200190600190039081610a365790505b5091503660005b82811015610b9c576000848281518110610a7557610a74611329565b5b60200260200101519050868683818110610a9257610a91611329565b5b9050602002810190610aa491906114c7565b9250826000016020810190610ab991906111a7565b73ffffffffffffffffffffffffffffffffffffffff16838060200190610adf919061138f565b604051610aed929190611431565b6000604051808303816000865af19150503d8060008114610b2a576040519150601f19603f3d011682016040523d82523d6000602084013e610b2f565b606091505b508260000183602001829052821515151581525050508715610b90578060000151610b8f576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610b869061153b565b60405180910390fd5b5b81600101915050610a58565b5050509392505050565b6000806060610bb7600186866107bf565b8093508194508295505050509250925092565b600081409050919050565b6040518060400160405280600015158152602001606081525090565b6000819050919050565b610c0481610bf1565b82525050565b6000602082019050610c1f6000830184610bfb565b92915050565b600080fd5b600080fd5b600080fd5b600080fd5b600080fd5b60008083601f840112610c5457610c53610c2f565b5b8235905067ffffffffffffffff811115610c7157610c70610c34565b5b602083019150836020820283011115610c8d57610c8c610c39565b5b9250929050565b60008060208385031215610cab57610caa610c25565b5b600083013567ffffffffffffffff811115610cc957610cc8610c2a565b5b610cd585828601610c3e565b92509250509250929050565b600081519050919050565b600082825260208201905092915050565b6000819050602082019050919050565b60008115159050919050565b610d2281610d0d565b82525050565b600081519050919050565b600082825260208201905092915050565b60005b83811015610d62578082015181840152602081019050610d47565b83811115610d71576000848401525b50505050565b6000601f19601f8301169050919050565b6000610d9382610d28565b610d9d8185610d33565b9350610dad818560208601610d44565b610db681610d77565b840191505092915050565b6000604083016000830151610dd96000860182610d19565b5060208301518482036020860152610df18282610d88565b9150508091505092915050565b6000610e0a8383610dc1565b905092915050565b6000602082019050919050565b6000610e2a82610ce1565b610e348185610cec565b935083602082028501610e4685610cfd565b8060005b85811015610e825784840389528151610e638582610dfe565b9450610e6e83610e12565b925060208a01995050600181019050610e4a565b50829750879550505050505092915050565b60006020820190508181036000830152610eae8184610e1f565b905092915050565b60008083601f840112610ecc57610ecb610c2f565b5b8235905067ffffffffffffffff811115610ee957610ee8610c34565b5b602083019150836020820283011115610f0557610f04610c39565b5b9250929050565b60008060208385031215610f2357610f22610c25565b5b600083013567ffffffffffffffff811115610f4157610f40610c2a565b5b610f4d85828601610eb6565b92509250509250929050565b600081519050919050565b600082825260208201905092915050565b6000819050602082019050919050565b6000610f918383610d88565b905092915050565b6000602082019050919050565b6000610fb182610f59565b610fbb8185610f64565b935083602082028501610fcd85610f75565b8060005b858110156110095784840389528151610fea8582610f85565b9450610ff583610f99565b925060208a01995050600181019050610fd1565b50829750879550505050505092915050565b60006040820190506110306000830185610bfb565b81810360208301526110428184610fa6565b90509392505050565b6000819050919050565b61105e8161104b565b82525050565b60006020820190506110796000830184611055565b92915050565b61108881610d0d565b811461109357600080fd5b50565b6000813590506110a58161107f565b92915050565b6000806000604084860312156110c4576110c3610c25565b5b60006110d286828701611096565b935050602084013567ffffffffffffffff8111156110f3576110f2610c2a565b5b6110ff86828701610eb6565b92509250509250925092565b60006060820190506111206000830186610bfb565b61112d6020830185611055565b818103604083015261113f8184610e1f565b9050949350505050565b600073ffffffffffffffffffffffffffffffffffffffff82169050919050565b600061117482611149565b9050919050565b61118481611169565b811461118f57600080fd5b50565b6000813590506111a18161117b565b92915050565b6000602082840312156111bd576111bc610c25565b5b60006111cb84828501611192565b91505092915050565b60008083601f8401126111ea576111e9610c2f565b5b8235905067ffffffffffffffff81111561120757611206610c34565b5b60208301915083602082028301111561122357611222610c39565b5b9250929050565b6000806020838503121561124157611240610c25565b5b600083013567ffffffffffffffff81111561125f5761125e610c2a565b5b61126b858286016111d4565b92509250509250929050565b61128081611169565b82525050565b600060208201905061129b6000830184611277565b92915050565b6112aa81610bf1565b81146112b557600080fd5b50565b6000813590506112c7816112a1565b92915050565b6000602082840312156112e3576112e2610c25565b5b60006112f1848285016112b8565b91505092915050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052604160045260246000fd5b7f4e487b7100000000000000000000000000000000000000000000000000000000600052603260045260246000fd5b600080fd5b600080fd5b600080fd5b60008235600160800383360303811261138357611382611358565b5b80830191505092915050565b600080833560016020038436030381126113ac576113ab611358565b5b80840192508235915067ffffffffffffffff8211156113ce576113cd61135d565b5b6020830192506001820236038313156113ea576113e9611362565b5b509250929050565b600081905092915050565b82818337600083830152505050565b600061141883856113f2565b93506114258385846113fd565b82840190509392505050565b600061143e82848661140c565b91508190509392505050565b600082825260208201905092915050565b7f4d756c746963616c6c333a2076616c7565206d69736d61746368000000000000600082015250565b6000611491601a8361144a565b915061149c8261145b565b602082019050919050565b600060208201905081810360008301526114c081611484565b9050919050565b6000823560016040038336030381126114e3576114e2611358565b5b80830191505092915050565b7f4d756c746963616c6c333a2063616c6c206661696c6564000000000000000000600082015250565b600061152560178361144a565b9150611530826114ef565b602082019050919050565b6000602082019050818103600083015261155481611518565b9050919050565b60008235600160600383360303811261157757611576611358565b5b8083019150509291505056fea264697066735822122020c1bc9aacf8e4a6507193432a895a8e77094f45a1395583f07b24e860ef06cd64736f6c634300080c0033";
  }
});

// node_modules/viem/_esm/utils/abi/encodeDeployData.js
function encodeDeployData(parameters) {
  let { abi: abi2, args, bytecode } = parameters;
  if (!args || args.length === 0)
    return bytecode;
  let description = abi2.find((x) => "type" in x && x.type === "constructor");
  if (!description)
    throw new AbiConstructorNotFoundError({ docsPath: docsPath5 });
  if (!("inputs" in description))
    throw new AbiConstructorParamsNotFoundError({ docsPath: docsPath5 });
  if (!description.inputs || description.inputs.length === 0)
    throw new AbiConstructorParamsNotFoundError({ docsPath: docsPath5 });
  let data = encodeAbiParameters(description.inputs, args);
  return concatHex([bytecode, data]);
}
var docsPath5, init_encodeDeployData = __esm({
  "node_modules/viem/_esm/utils/abi/encodeDeployData.js"() {
    init_abi();
    init_concat();
    init_encodeAbiParameters();
    docsPath5 = "/docs/contract/encodeDeployData";
  }
});

// node_modules/viem/_esm/utils/chain/getChainContractAddress.js
function getChainContractAddress({ blockNumber, chain, contract: name }) {
  let contract = chain?.contracts?.[name];
  if (!contract)
    throw new ChainDoesNotSupportContract({
      chain,
      contract: { name }
    });
  if (blockNumber !== void 0 && contract.blockCreated !== void 0 && contract.blockCreated > blockNumber)
    throw new ChainDoesNotSupportContract({
      blockNumber,
      chain,
      contract: {
        name,
        blockCreated: contract.blockCreated
      }
    });
  return contract.address;
}
var init_getChainContractAddress = __esm({
  "node_modules/viem/_esm/utils/chain/getChainContractAddress.js"() {
    init_chain();
  }
});

// node_modules/viem/_esm/utils/errors/getCallError.js
function getCallError(err, { docsPath: docsPath8, ...args }) {
  let cause = (() => {
    let cause2 = getNodeError(err, args);
    return cause2 instanceof UnknownNodeError ? err : cause2;
  })();
  return new CallExecutionError(cause, {
    docsPath: docsPath8,
    ...args
  });
}
var init_getCallError = __esm({
  "node_modules/viem/_esm/utils/errors/getCallError.js"() {
    init_contract();
    init_node();
    init_getNodeError();
  }
});

// node_modules/viem/_esm/utils/promise/withResolvers.js
function withResolvers() {
  let resolve = () => {
  }, reject = () => {
  };
  return { promise: new Promise((resolve_, reject_) => {
    resolve = resolve_, reject = reject_;
  }), resolve, reject };
}
var init_withResolvers = __esm({
  "node_modules/viem/_esm/utils/promise/withResolvers.js"() {
  }
});

// node_modules/viem/_esm/utils/promise/createBatchScheduler.js
function createBatchScheduler({ fn, getSize = () => 1, id, shouldSplitBatch, wait: wait2 = 0, sort }) {
  let exec = async () => {
    let scheduler = schedulerCache.get(id)?.items ?? [];
    flush();
    let args = scheduler.map(({ args: args2 }) => args2);
    args.length !== 0 && new Promise((resolve) => resolve(fn(args))).then((data) => {
      sort && Array.isArray(data) && data.sort(sort);
      for (let i = 0; i < scheduler.length; i++) {
        let { resolve } = scheduler[i];
        resolve?.([data[i], data]);
      }
    }).catch((err) => {
      for (let i = 0; i < scheduler.length; i++) {
        let { reject } = scheduler[i];
        reject?.(err);
      }
    });
  }, flush = () => {
    clearTimeout(timerCache.get(id)), timerCache.delete(id), schedulerCache.delete(id);
  };
  return {
    flush,
    async schedule(args) {
      let { promise, resolve, reject } = withResolvers(), size4 = getSize(args), queued = schedulerCache.get(id);
      queued && shouldSplitBatch?.(queued.size + size4) && exec();
      let scheduler = schedulerCache.get(id);
      return scheduler ? (scheduler.items.push({ args, resolve, reject }), scheduler.size += size4, promise) : (schedulerCache.set(id, { items: [{ args, resolve, reject }], size: size4 }), timerCache.set(id, setTimeout(exec, wait2)), promise);
    }
  };
}
var schedulerCache, timerCache, init_createBatchScheduler = __esm({
  "node_modules/viem/_esm/utils/promise/createBatchScheduler.js"() {
    init_withResolvers();
    schedulerCache = /* @__PURE__ */ new Map(), timerCache = /* @__PURE__ */ new Map();
  }
});

// node_modules/viem/_esm/errors/ccip.js
var OffchainLookupError, OffchainLookupResponseMalformedError, OffchainLookupSenderMismatchError, init_ccip = __esm({
  "node_modules/viem/_esm/errors/ccip.js"() {
    init_stringify();
    init_base();
    init_utils3();
    OffchainLookupError = class extends BaseError2 {
      constructor({ callbackSelector, cause, data, extraData, sender, urls }) {
        super(cause.shortMessage || "An error occurred while fetching for an offchain result.", {
          cause,
          metaMessages: [
            ...cause.metaMessages || [],
            cause.metaMessages?.length ? "" : [],
            "Offchain Gateway Call:",
            urls && [
              "  Gateway URL(s):",
              ...urls.map((url) => `    ${getUrl(url)}`)
            ],
            `  Sender: ${sender}`,
            `  Data: ${data}`,
            `  Callback selector: ${callbackSelector}`,
            `  Extra data: ${extraData}`
          ].flat(),
          name: "OffchainLookupError"
        });
      }
    }, OffchainLookupResponseMalformedError = class extends BaseError2 {
      constructor({ result, url }) {
        super("Offchain gateway response is malformed. Response data must be a hex value.", {
          metaMessages: [
            `Gateway URL: ${getUrl(url)}`,
            `Response: ${stringify(result)}`
          ],
          name: "OffchainLookupResponseMalformedError"
        });
      }
    }, OffchainLookupSenderMismatchError = class extends BaseError2 {
      constructor({ sender, to }) {
        super("Reverted sender address does not match target contract address (`to`).", {
          metaMessages: [
            `Contract address: ${to}`,
            `OffchainLookup sender address: ${sender}`
          ],
          name: "OffchainLookupSenderMismatchError"
        });
      }
    };
  }
});

// node_modules/viem/_esm/utils/abi/decodeFunctionData.js
function decodeFunctionData(parameters) {
  let { abi: abi2, data } = parameters, signature = slice(data, 0, 4), description = abi2.find((x) => x.type === "function" && signature === toFunctionSelector(formatAbiItem2(x)));
  if (!description)
    throw new AbiFunctionSignatureNotFoundError(signature, {
      docsPath: "/docs/contract/decodeFunctionData"
    });
  return {
    functionName: description.name,
    args: "inputs" in description && description.inputs && description.inputs.length > 0 ? decodeAbiParameters(description.inputs, slice(data, 4)) : void 0
  };
}
var init_decodeFunctionData = __esm({
  "node_modules/viem/_esm/utils/abi/decodeFunctionData.js"() {
    init_abi();
    init_slice();
    init_toFunctionSelector();
    init_decodeAbiParameters();
    init_formatAbiItem2();
  }
});

// node_modules/viem/_esm/utils/abi/encodeErrorResult.js
function encodeErrorResult(parameters) {
  let { abi: abi2, errorName, args } = parameters, abiItem = abi2[0];
  if (errorName) {
    let item = getAbiItem({ abi: abi2, args, name: errorName });
    if (!item)
      throw new AbiErrorNotFoundError(errorName, { docsPath: docsPath6 });
    abiItem = item;
  }
  if (abiItem.type !== "error")
    throw new AbiErrorNotFoundError(void 0, { docsPath: docsPath6 });
  let definition = formatAbiItem2(abiItem), signature = toFunctionSelector(definition), data = "0x";
  if (args && args.length > 0) {
    if (!abiItem.inputs)
      throw new AbiErrorInputsNotFoundError(abiItem.name, { docsPath: docsPath6 });
    data = encodeAbiParameters(abiItem.inputs, args);
  }
  return concatHex([signature, data]);
}
var docsPath6, init_encodeErrorResult = __esm({
  "node_modules/viem/_esm/utils/abi/encodeErrorResult.js"() {
    init_abi();
    init_concat();
    init_toFunctionSelector();
    init_encodeAbiParameters();
    init_formatAbiItem2();
    init_getAbiItem();
    docsPath6 = "/docs/contract/encodeErrorResult";
  }
});

// node_modules/viem/_esm/utils/abi/encodeFunctionResult.js
function encodeFunctionResult(parameters) {
  let { abi: abi2, functionName, result } = parameters, abiItem = abi2[0];
  if (functionName) {
    let item = getAbiItem({ abi: abi2, name: functionName });
    if (!item)
      throw new AbiFunctionNotFoundError(functionName, { docsPath: docsPath7 });
    abiItem = item;
  }
  if (abiItem.type !== "function")
    throw new AbiFunctionNotFoundError(void 0, { docsPath: docsPath7 });
  if (!abiItem.outputs)
    throw new AbiFunctionOutputsNotFoundError(abiItem.name, { docsPath: docsPath7 });
  let values = (() => {
    if (abiItem.outputs.length === 0)
      return [];
    if (abiItem.outputs.length === 1)
      return [result];
    if (Array.isArray(result))
      return result;
    throw new InvalidArrayError(result);
  })();
  return encodeAbiParameters(abiItem.outputs, values);
}
var docsPath7, init_encodeFunctionResult = __esm({
  "node_modules/viem/_esm/utils/abi/encodeFunctionResult.js"() {
    init_abi();
    init_encodeAbiParameters();
    init_getAbiItem();
    docsPath7 = "/docs/contract/encodeFunctionResult";
  }
});

// node_modules/viem/_esm/utils/ens/localBatchGatewayRequest.js
function createCcipReadBudget() {
  let active = 0, queue = [];
  return {
    bytes: ccipReadLimit.bytes,
    queries: ccipReadLimit.queries,
    async run(fn) {
      active >= ccipReadLimit.concurrency ? await new Promise((resolve) => queue.push(resolve)) : active++;
      try {
        return await fn();
      } finally {
        let next = queue.shift();
        next ? next() : active--;
      }
    }
  };
}
async function localBatchGatewayRequest(parameters) {
  let { data, ccipRequest: ccipRequest2, budget = createCcipReadBudget(), depth = 0 } = parameters, { args: [queries] } = decodeFunctionData({ abi: batchGatewayAbi, data }), failures = [], responses = [];
  return await Promise.all(queries.map(async (query, i) => {
    try {
      let nested = query.urls.includes(localBatchGatewayUrl);
      if (nested && depth + 1 >= ccipReadLimit.depth)
        throw new HttpRequestError({
          details: `CCIP Read exceeded the maximum batch depth (${ccipReadLimit.depth}).`,
          url: localBatchGatewayUrl
        });
      if (nested)
        responses[i] = await localBatchGatewayRequest({
          data: query.data,
          ccipRequest: ccipRequest2,
          budget,
          depth: depth + 1
        });
      else {
        if (budget.queries <= 0)
          throw new HttpRequestError({
            details: `CCIP Read exceeded the maximum number of queries (${ccipReadLimit.queries}).`,
            url: query.urls[0] ?? ""
          });
        let urls = query.urls.slice(0, budget.queries);
        budget.queries -= Math.max(1, urls.length);
        let response = await budget.run(async () => budget.bytes < 0 ? "0x" : ccipRequest2({ ...query, urls }));
        if (budget.bytes -= size(response), budget.bytes < 0)
          throw new HttpRequestError({
            details: `CCIP Read exceeded the maximum response size (${ccipReadLimit.bytes} bytes).`,
            url: localBatchGatewayUrl
          });
        responses[i] = response;
      }
      failures[i] = !1;
    } catch (err) {
      if (budget.bytes < 0)
        throw err;
      failures[i] = !0, responses[i] = encodeError(err);
    }
  })), encodeFunctionResult({
    abi: batchGatewayAbi,
    functionName: "query",
    result: [failures, responses]
  });
}
function encodeError(error) {
  return error.name === "HttpRequestError" && error.status ? encodeErrorResult({
    abi: batchGatewayAbi,
    errorName: "HttpError",
    args: [error.status, error.shortMessage]
  }) : encodeErrorResult({
    abi: [solidityError],
    errorName: "Error",
    args: ["shortMessage" in error ? error.shortMessage : error.message]
  });
}
var localBatchGatewayUrl, ccipReadLimit, init_localBatchGatewayRequest = __esm({
  "node_modules/viem/_esm/utils/ens/localBatchGatewayRequest.js"() {
    init_abis();
    init_solidity();
    init_request();
    init_decodeFunctionData();
    init_encodeErrorResult();
    init_encodeFunctionResult();
    init_size();
    localBatchGatewayUrl = "x-batch-gateway:true", ccipReadLimit = {
      bytes: 10485760,
      concurrency: 16,
      depth: 4,
      queries: 256
    };
  }
});

// node_modules/viem/_esm/utils/internal/http.js
function anySignal(signals) {
  let signals_ = signals.filter((signal) => !!signal);
  if (signals_.length < 2)
    return { signal: signals_[0] ?? null, cleanup: () => {
    } };
  let controller = new AbortController(), onAbort = () => {
    cleanup(), controller.abort(signals_.find((signal) => signal.aborted)?.reason);
  }, cleanup = () => {
    for (let signal of signals_)
      signal.removeEventListener("abort", onAbort);
  };
  for (let signal of signals_) {
    if (signal.aborted) {
      cleanup(), controller.abort(signal.reason);
      break;
    }
    signal.addEventListener("abort", onAbort);
  }
  return { signal: controller.signal, cleanup };
}
async function readResponseBody(response, { maxResponseBodySize }) {
  if (maxResponseBodySize === !1)
    return response.text();
  let contentLength = response.headers.get("Content-Length");
  if (contentLength) {
    let size5 = Number(contentLength);
    if (size5 > maxResponseBodySize)
      throw await response.body?.cancel(), new ResponseBodyTooLargeError({
        maxSize: maxResponseBodySize,
        size: size5
      });
  }
  if (!response.body) {
    let body2 = await response.text(), size5 = new TextEncoder().encode(body2).length;
    if (size5 > maxResponseBodySize)
      throw new ResponseBodyTooLargeError({
        maxSize: maxResponseBodySize,
        size: size5
      });
    return body2;
  }
  let reader = response.body.getReader(), decoder4 = new TextDecoder(), body = "", size4 = 0;
  try {
    for (; ; ) {
      let { done, value } = await reader.read();
      if (done)
        break;
      if (size4 += value.byteLength, size4 > maxResponseBodySize)
        throw await reader.cancel(), new ResponseBodyTooLargeError({
          maxSize: maxResponseBodySize,
          size: size4
        });
      body += decoder4.decode(value, { stream: !0 });
    }
    return body += decoder4.decode(), body;
  } finally {
    reader.releaseLock();
  }
}
var init_http = __esm({
  "node_modules/viem/_esm/utils/internal/http.js"() {
    init_request();
  }
});

// node_modules/viem/_esm/utils/promise/withTimeout.js
function withTimeout(fn, { errorInstance = new Error("timed out"), timeout, signal }) {
  return new Promise((resolve, reject) => {
    (async () => {
      let timeoutId, controller = new AbortController();
      try {
        timeout > 0 && (timeoutId = setTimeout(() => {
          signal ? controller.abort() : reject(errorInstance);
        }, timeout)), resolve(await fn({ signal: controller?.signal || null }));
      } catch (err) {
        if (controller?.signal.aborted && isAbortError(err)) {
          reject(errorInstance);
          return;
        }
        reject(err);
      } finally {
        clearTimeout(timeoutId);
      }
    })();
  });
}
var init_withTimeout = __esm({
  "node_modules/viem/_esm/utils/promise/withTimeout.js"() {
    init_utils3();
  }
});

// node_modules/viem/_esm/utils/ccip.js
var ccip_exports = {};
__export(ccip_exports, {
  ccipRequest: () => ccipRequest,
  offchainLookup: () => offchainLookup,
  offchainLookupAbiItem: () => offchainLookupAbiItem,
  offchainLookupSignature: () => offchainLookupSignature
});
async function offchainLookup(client, { blockHash, blockNumber, blockTag, budget = createCcipReadBudget(), data, depth = 0, requestOptions, requireCanonical, to }) {
  let { args } = decodeErrorResult({
    data,
    abi: [offchainLookupAbiItem]
  }), [sender, urls, callData, callbackSelector, extraData] = args, { ccipRead } = client, ccipRequest_ = ccipRead && typeof ccipRead?.request == "function" ? ccipRead.request : ccipRequest, timeout = getTransportTimeout(client.transport);
  try {
    if (depth >= ccipReadLimit.depth)
      throw new HttpRequestError({
        details: `CCIP Read exceeded the maximum callback depth (${ccipReadLimit.depth}).`,
        url: urls[0] ?? ""
      });
    if (!isAddressEqual(to, sender))
      throw new OffchainLookupSenderMismatchError({ sender, to });
    let result = await (async () => {
      if (urls.includes(localBatchGatewayUrl))
        return localBatchGatewayRequest({
          budget,
          ccipRequest: (parameters) => ccipRequest_({
            ...parameters,
            requestOptions,
            timeout: parameters.timeout ?? timeout
          }),
          data: callData
        });
      if (budget.queries <= 0)
        throw new HttpRequestError({
          details: `CCIP Read exceeded the maximum number of queries (${ccipReadLimit.queries}).`,
          url: urls[0] ?? ""
        });
      let urls_ = urls.slice(0, budget.queries);
      return budget.queries -= Math.max(1, urls_.length), budget.run(() => ccipRequest_({
        data: callData,
        requestOptions,
        sender,
        timeout,
        urls: urls_
      }));
    })(), callbackData = concat([
      callbackSelector,
      encodeAbiParameters([{ type: "bytes" }, { type: "bytes" }], [result, extraData])
    ]);
    try {
      let { data: data_ } = await call({ ...client, ccipRead: !1 }, {
        blockHash,
        blockNumber,
        blockTag,
        data: callbackData,
        requestOptions,
        requireCanonical,
        to
      });
      return data_;
    } catch (err) {
      let revertData = getRevertErrorData(err);
      if (revertData?.slice(0, 10) !== offchainLookupSignature)
        throw err;
      return await offchainLookup(client, {
        blockHash,
        blockNumber,
        blockTag,
        budget,
        data: revertData,
        depth: depth + 1,
        requestOptions,
        requireCanonical,
        to
      });
    }
  } catch (err) {
    throw requestOptions?.signal?.aborted ? getAbortError(requestOptions.signal) : isAbortError(err) ? err : new OffchainLookupError({
      callbackSelector,
      cause: err,
      data,
      extraData,
      sender,
      urls
    });
  }
}
async function ccipRequest({ data, requestOptions, sender, timeout = ccipTimeout, urls }) {
  let error = new Error("An unknown error occurred.");
  for (let url of urls) {
    if (requestOptions?.signal?.aborted)
      throw getAbortError(requestOptions.signal);
    let requestUrl = url.replace("{sender}", sender.toLowerCase()).replace("{data}", data), method = url.includes("{data}") ? "GET" : "POST", body = method === "POST" ? { data, sender } : void 0, headers = method === "POST" ? { "Content-Type": "application/json" } : {};
    try {
      assertCcipUrl(requestUrl);
      let { response, responseBody } = await withTimeout(async ({ signal: timeoutSignal }) => {
        let { signal, cleanup } = anySignal([
          requestOptions?.signal,
          timeout > 0 ? timeoutSignal : null
        ]);
        try {
          let response2 = await fetch(requestUrl, {
            body: JSON.stringify(body),
            headers,
            method,
            ...signal ? { signal } : {}
          }), responseBody2 = await readResponseBody(response2, {
            maxResponseBodySize: maxCcipResponseBytes
          });
          return { response: response2, responseBody: responseBody2 };
        } finally {
          cleanup();
        }
      }, {
        errorInstance: new TimeoutError({
          body: body ?? { data, sender },
          url
        }),
        signal: !0,
        timeout
      }), result, message;
      if (response.headers.get("Content-Type")?.startsWith("application/json")) {
        let json = JSON.parse(responseBody);
        result = json.data, typeof json.message == "string" && (message = json.message);
      } else
        result = responseBody;
      if (!response.ok) {
        error = new HttpRequestError({
          body,
          details: result?.error ? stringify(result.error) : message ?? response.statusText,
          headers: response.headers,
          status: response.status,
          url
        });
        continue;
      }
      if (!isHex(result)) {
        error = new OffchainLookupResponseMalformedError({
          result,
          url
        });
        continue;
      }
      return result;
    } catch (err) {
      if (requestOptions?.signal?.aborted)
        throw getAbortError(requestOptions.signal);
      if (isAbortError(err))
        throw err;
      if (err instanceof HttpRequestError || err instanceof TimeoutError || err instanceof ResponseBodyTooLargeError) {
        error = err;
        continue;
      }
      error = new HttpRequestError({
        body,
        cause: err,
        url
      });
    }
  }
  throw error;
}
function assertCcipUrl(url) {
  let parsed = (() => {
    try {
      return new URL(url);
    } catch {
      throw new HttpRequestError({
        details: "CCIP Read URL is invalid.",
        url
      });
    }
  })();
  if (!(parsed.protocol === "http:" || parsed.protocol === "https:"))
    throw new HttpRequestError({
      details: `CCIP Read URL scheme "${parsed.protocol.slice(0, -1)}" is not allowed.`,
      url
    });
}
function getTransportTimeout(transport) {
  let timeout = transport.timeout ?? transport.config?.timeout;
  if (timeout !== void 0)
    return timeout;
  let timeouts = (transport.transports ?? transport.value?.transports ?? []).map(getTransportTimeout).filter((timeout2) => timeout2 !== void 0);
  return timeouts.length ? Math.max(...timeouts) : void 0;
}
var ccipTimeout, maxCcipResponseBytes, offchainLookupSignature, offchainLookupAbiItem, init_ccip2 = __esm({
  "node_modules/viem/_esm/utils/ccip.js"() {
    init_call();
    init_ccip();
    init_request();
    init_utils3();
    init_decodeErrorResult();
    init_encodeAbiParameters();
    init_isAddressEqual();
    init_concat();
    init_isHex();
    init_localBatchGatewayRequest();
    init_http();
    init_withTimeout();
    init_stringify();
    ccipTimeout = 1e4, maxCcipResponseBytes = 10485760, offchainLookupSignature = "0x556f1830", offchainLookupAbiItem = {
      name: "OffchainLookup",
      type: "error",
      inputs: [
        {
          name: "sender",
          type: "address"
        },
        {
          name: "urls",
          type: "string[]"
        },
        {
          name: "callData",
          type: "bytes"
        },
        {
          name: "callbackFunction",
          type: "bytes4"
        },
        {
          name: "extraData",
          type: "bytes"
        }
      ]
    };
  }
});

// node_modules/viem/_esm/actions/public/call.js
async function call(client, args) {
  let { account: account_ = client.account, authorizationList, batch = !!client.batch?.multicall, blockHash, blockNumber, blockTag = client.experimental_blockTag ?? "latest", requireCanonical, accessList, blobs, blockOverrides, code, data: data_, factory, factoryData, gas, gasPrice, maxFeePerBlobGas, maxFeePerGas, maxPriorityFeePerGas, nonce, requestOptions, to, value, stateOverride, ...rest } = args, account = account_ ? parseAccount(account_) : void 0;
  if (code && (factory || factoryData))
    throw new BaseError2("Cannot provide both `code` & `factory`/`factoryData` as parameters.");
  if (code && to)
    throw new BaseError2("Cannot provide both `code` & `to` as parameters.");
  let deploylessCallViaBytecode = code && data_, deploylessCallViaFactory = factory && factoryData && to && data_, deploylessCall = deploylessCallViaBytecode || deploylessCallViaFactory, data = deploylessCallViaBytecode ? toDeploylessCallViaBytecodeData({
    code,
    data: data_
  }) : deploylessCallViaFactory ? toDeploylessCallViaFactoryData({
    data: data_,
    factory,
    factoryData,
    to
  }) : data_;
  try {
    assertRequest(args);
    let block = formatBlockParameter({
      blockHash,
      blockNumber,
      blockTag,
      requireCanonical
    }), rpcBlockOverrides = blockOverrides ? toRpc2(blockOverrides) : void 0, rpcStateOverride = serializeStateOverride(stateOverride), chainFormat = client.chain?.formatters?.transactionRequest?.format, request = (chainFormat || formatTransactionRequest)({
      // Pick out extra data that might exist on the chain's transaction request type.
      ...extract(rest, { format: chainFormat }),
      accessList,
      account,
      authorizationList,
      blobs,
      data,
      gas,
      gasPrice,
      maxFeePerBlobGas,
      maxFeePerGas,
      maxPriorityFeePerGas,
      nonce,
      to: deploylessCall ? void 0 : to,
      value
    }, "call");
    if (batch && shouldPerformMulticall({ request }) && !rpcBlockOverrides && blockHash === void 0)
      try {
        let { deployless = !1 } = typeof client.batch?.multicall == "object" ? client.batch.multicall : {}, multicallAddress = getMulticallAddress(client, {
          blockNumber,
          deployless
        });
        if (!multicallAddress || !hasStateOverrideForAddress(rpcStateOverride, multicallAddress))
          return await scheduleMulticall(client, {
            ...request,
            blockHash,
            blockNumber,
            blockTag,
            multicallAddress,
            requestOptions,
            requireCanonical,
            rpcStateOverride
          });
      } catch (err) {
        if (!(err instanceof ClientChainNotConfiguredError) && !(err instanceof ChainDoesNotSupportContract))
          throw err;
      }
    let params = (() => {
      let base = [
        request,
        block
      ];
      return rpcStateOverride && rpcBlockOverrides ? [...base, rpcStateOverride, rpcBlockOverrides] : rpcStateOverride ? [...base, rpcStateOverride] : rpcBlockOverrides ? [...base, {}, rpcBlockOverrides] : base;
    })(), response = await client.request({
      method: "eth_call",
      params
    }, requestOptions);
    return response === "0x" ? { data: void 0 } : { data: response };
  } catch (err) {
    if (requestOptions?.signal?.aborted)
      throw getAbortError(requestOptions.signal);
    if (isAbortError(err))
      throw err;
    let data2 = getRevertErrorData(err), { offchainLookup: offchainLookup2, offchainLookupSignature: offchainLookupSignature2 } = await Promise.resolve().then(() => (init_ccip2(), ccip_exports));
    if (client.ccipRead !== !1 && data2?.slice(0, 10) === offchainLookupSignature2 && to)
      return {
        data: await offchainLookup2(client, {
          blockHash,
          blockNumber,
          blockTag,
          data: data2,
          requestOptions,
          requireCanonical,
          to
        })
      };
    throw deploylessCall && data2?.slice(0, 10) === "0x101bb98d" ? new CounterfactualDeploymentFailedError({ factory }) : getCallError(err, {
      ...args,
      account,
      chain: client.chain
    });
  }
}
function shouldPerformMulticall({ request }) {
  let { data, to, ...request_ } = request;
  return !(!data || data.startsWith(aggregate3Signature) || !to || Object.values(request_).filter((x) => typeof x < "u").length > 0);
}
function getRequestOptionsId(requestOptions) {
  if (!requestOptions)
    return "default";
  let id = requestOptionsIds.get(requestOptions);
  if (id !== void 0)
    return id;
  let nextId = requestOptionsId++;
  return requestOptionsIds.set(requestOptions, nextId), nextId;
}
async function scheduleMulticall(client, args) {
  let { batchSize = 1024, deployless = !1, wait: wait2 = 0 } = typeof client.batch?.multicall == "object" ? client.batch.multicall : {}, { blockHash, blockNumber, blockTag = client.experimental_blockTag ?? "latest", requireCanonical, data, multicallAddress: multicallAddress_, requestOptions, rpcStateOverride, to } = args, multicallAddress = multicallAddress_ !== void 0 ? multicallAddress_ : getMulticallAddress(client, {
    blockNumber,
    deployless
  }), block = formatBlockParameter({
    blockHash,
    blockNumber,
    blockTag,
    requireCanonical
  }), blockId = typeof block == "string" ? block : JSON.stringify(block), stateOverrideKey = rpcStateOverride ? `.${JSON.stringify(rpcStateOverride)}` : "", { schedule } = createBatchScheduler({
    id: `${client.uid}.${blockId}.${getRequestOptionsId(requestOptions)}${stateOverrideKey}`,
    wait: wait2,
    getSize: ({ data: data2 }) => data2.length - 2,
    shouldSplitBatch: (size4) => size4 > batchSize * 2,
    fn: async (requests) => {
      let calls = requests.map((request) => ({
        allowFailure: !0,
        callData: request.data,
        target: request.to
      })), calldata = encodeFunctionData({
        abi: multicall3Abi,
        args: [calls],
        functionName: "aggregate3"
      }), multicallRequest = {
        ...multicallAddress === null ? {
          data: toDeploylessCallViaBytecodeData({
            code: multicall3Bytecode,
            data: calldata
          })
        } : { to: multicallAddress, data: calldata }
      }, data2 = await client.request({
        method: "eth_call",
        params: rpcStateOverride ? [multicallRequest, block, rpcStateOverride] : [multicallRequest, block]
      }, requestOptions), results = decodeFunctionResult({
        abi: multicall3Abi,
        args: [calls],
        functionName: "aggregate3",
        data: data2 || "0x"
      });
      if (results.length !== requests.length)
        throw new BaseError2(`Multicall returned ${results.length} results for ${requests.length} calls.`);
      return results;
    }
  }), [{ returnData, success }] = await schedule({ data, to });
  if (!success)
    throw new RawContractError({ data: returnData });
  return returnData === "0x" ? { data: void 0 } : { data: returnData };
}
function getMulticallAddress(client, parameters) {
  let { blockNumber, deployless } = parameters;
  if (deployless)
    return null;
  if (client.chain)
    return getChainContractAddress({
      blockNumber,
      chain: client.chain,
      contract: "multicall3"
    });
  throw new ClientChainNotConfiguredError();
}
function hasStateOverrideForAddress(rpcStateOverride, address) {
  return rpcStateOverride ? Object.keys(rpcStateOverride).some((stateOverrideAddress) => isAddressEqual(stateOverrideAddress, address)) : !1;
}
function toDeploylessCallViaBytecodeData(parameters) {
  let { code, data } = parameters;
  return encodeDeployData({
    abi: [
      {
        type: "constructor",
        stateMutability: "nonpayable",
        inputs: [{ type: "bytes" }, { type: "bytes" }]
      }
    ],
    bytecode: deploylessCallViaBytecodeBytecode,
    args: [code, data]
  });
}
function toDeploylessCallViaFactoryData(parameters) {
  let { data, factory, factoryData, to } = parameters;
  return encodeDeployData({
    abi: [
      {
        type: "constructor",
        stateMutability: "nonpayable",
        inputs: [
          { type: "address" },
          { type: "bytes" },
          { type: "address" },
          { type: "bytes" }
        ]
      }
    ],
    bytecode: deploylessCallViaFactoryBytecode,
    args: [to, data, factory, factoryData]
  });
}
function getRevertErrorData(err) {
  if (!(err instanceof BaseError2))
    return;
  let error = err.walk();
  return typeof error?.data == "object" ? error.data?.data : error.data;
}
var requestOptionsId, requestOptionsIds, init_call = __esm({
  "node_modules/viem/_esm/actions/public/call.js"() {
    init_BlockOverrides();
    init_parseAccount();
    init_abis();
    init_contract2();
    init_contracts();
    init_base();
    init_chain();
    init_contract();
    init_utils3();
    init_decodeFunctionResult();
    init_encodeDeployData();
    init_encodeFunctionData();
    init_isAddressEqual();
    init_formatBlockParameter();
    init_getChainContractAddress();
    init_getCallError();
    init_extract();
    init_transactionRequest();
    init_createBatchScheduler();
    init_stateOverride2();
    init_assertRequest();
    requestOptionsId = 0, requestOptionsIds = /* @__PURE__ */ new WeakMap();
  }
});

// node_modules/viem/_esm/actions/public/readContract.js
async function readContract(client, parameters) {
  let { abi: abi2, address, args, functionName, ...rest } = parameters, calldata = encodeFunctionData({
    abi: abi2,
    args,
    functionName
  });
  try {
    let { data } = await getAction(client, call, "call")({
      ...rest,
      data: calldata,
      to: address
    });
    return decodeFunctionResult({
      abi: abi2,
      args,
      functionName,
      data: data || "0x"
    });
  } catch (error) {
    throw getContractError(error, {
      abi: abi2,
      address,
      args,
      docsPath: "/docs/contract/readContract",
      functionName
    });
  }
}
var init_readContract = __esm({
  "node_modules/viem/_esm/actions/public/readContract.js"() {
    init_decodeFunctionResult();
    init_encodeFunctionData();
    init_getContractError();
    init_getAction();
    init_call();
  }
});

// node_modules/viem/_esm/actions/public/simulateContract.js
async function simulateContract(client, parameters) {
  let { abi: abi2, address, args, functionName, dataSuffix = typeof client.dataSuffix == "string" ? client.dataSuffix : client.dataSuffix?.value, ...callRequest } = parameters, account = callRequest.account === void 0 ? client.account : callRequest.account && parseAccount(callRequest.account), calldata = encodeFunctionData({ abi: abi2, args, functionName });
  try {
    let { data } = await getAction(client, call, "call")({
      batch: !1,
      data: dataSuffix ? concat([
        calldata,
        dataSuffix.length % 2 ? `0x0${dataSuffix.slice(2)}` : dataSuffix
      ]) : calldata,
      to: address,
      ...callRequest,
      // `call` omits the sender for `null` at runtime, but its parameter type excludes `null`.
      account
    }), result = decodeFunctionResult({
      abi: abi2,
      args,
      functionName,
      data: data || "0x"
    }), minimizedAbi = abi2.filter((abiItem) => "name" in abiItem && abiItem.name === parameters.functionName);
    return {
      result,
      request: {
        abi: minimizedAbi,
        address,
        args,
        dataSuffix,
        functionName,
        ...callRequest,
        account
      }
    };
  } catch (error) {
    throw getContractError(error, {
      abi: abi2,
      address,
      args,
      docsPath: "/docs/contract/simulateContract",
      functionName,
      sender: account?.address
    });
  }
}
var init_simulateContract = __esm({
  "node_modules/viem/_esm/actions/public/simulateContract.js"() {
    init_parseAccount();
    init_decodeFunctionResult();
    init_encodeFunctionData();
    init_concat();
    init_getContractError();
    init_getAction();
    init_call();
  }
});

// node_modules/viem/_esm/utils/observe.js
function observe(observerId, callbacks, fn) {
  let callbackId = ++callbackCount, getListeners = () => listenersCache.get(observerId) || [], unsubscribe = () => {
    let nextListeners = getListeners().filter((cb) => cb.id !== callbackId);
    if (nextListeners.length === 0) {
      listenersCache.delete(observerId), cleanupCache.delete(observerId);
      return;
    }
    listenersCache.set(observerId, nextListeners);
  }, unwatch = () => {
    let listeners2 = getListeners();
    if (!listeners2.some((cb) => cb.id === callbackId))
      return;
    let cleanup2 = cleanupCache.get(observerId);
    if (listeners2.length === 1 && cleanup2) {
      let p = cleanup2();
      p instanceof Promise && p.catch(() => {
      });
    }
    unsubscribe();
  }, listeners = getListeners();
  if (listenersCache.set(observerId, [
    ...listeners,
    { id: callbackId, fns: callbacks }
  ]), listeners && listeners.length > 0)
    return unwatch;
  let emit = {};
  for (let key in callbacks)
    emit[key] = ((...args) => {
      let listeners2 = getListeners();
      if (listeners2.length !== 0)
        for (let listener of listeners2)
          listener.fns[key]?.(...args);
    });
  let cleanup = fn(emit);
  return typeof cleanup == "function" && cleanupCache.set(observerId, cleanup), unwatch;
}
var listenersCache, cleanupCache, callbackCount, init_observe = __esm({
  "node_modules/viem/_esm/utils/observe.js"() {
    listenersCache = /* @__PURE__ */ new Map(), cleanupCache = /* @__PURE__ */ new Map(), callbackCount = 0;
  }
});

// node_modules/viem/_esm/utils/wait.js
async function wait(time, { signal } = {}) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(getAbortError(signal));
      return;
    }
    let cleanup = () => signal?.removeEventListener("abort", onAbort), timeout = setTimeout(() => {
      cleanup(), resolve();
    }, Math.min(time, 2 ** 31 - 1)), onAbort = () => {
      clearTimeout(timeout), cleanup(), reject(getAbortError(signal));
    };
    signal?.addEventListener("abort", onAbort, { once: !0 });
  });
}
var init_wait = __esm({
  "node_modules/viem/_esm/utils/wait.js"() {
    init_utils3();
  }
});

// node_modules/viem/_esm/utils/poll.js
function poll(fn, { emitOnBegin, initialWaitTime, interval }) {
  let active = !0, unwatch = () => active = !1;
  return (async () => {
    let data;
    emitOnBegin && (data = await fn({ unpoll: unwatch }));
    let initialWait = await initialWaitTime?.(data) ?? interval;
    await wait(initialWait);
    let poll2 = async () => {
      active && (await fn({ unpoll: unwatch }), await wait(interval), poll2());
    };
    poll2();
  })(), unwatch;
}
var init_poll = __esm({
  "node_modules/viem/_esm/utils/poll.js"() {
    init_wait();
  }
});

// node_modules/viem/_esm/utils/promise/withCache.js
function getCache(cacheKey2) {
  let buildCache = (cacheKey3, cache) => ({
    clear: () => cache.delete(cacheKey3),
    get: () => cache.get(cacheKey3),
    set: (data) => cache.set(cacheKey3, data)
  }), promise = buildCache(cacheKey2, promiseCache), response = buildCache(cacheKey2, responseCache);
  return {
    clear: () => {
      promise.clear(), response.clear();
    },
    promise,
    response
  };
}
async function withCache(fn, { cacheKey: cacheKey2, cacheTime = Number.POSITIVE_INFINITY }) {
  let cache = getCache(cacheKey2), response = cache.response.get();
  if (response && cacheTime > 0 && Date.now() - response.created.getTime() < cacheTime)
    return response.data;
  let promise = cache.promise.get();
  promise || (promise = fn(), cache.promise.set(promise));
  try {
    let data = await promise;
    return cache.response.set({ created: /* @__PURE__ */ new Date(), data }), data;
  } finally {
    cache.promise.clear();
  }
}
var promiseCache, responseCache, init_withCache = __esm({
  "node_modules/viem/_esm/utils/promise/withCache.js"() {
    init_lru();
    promiseCache = /* @__PURE__ */ new LruMap(8192), responseCache = /* @__PURE__ */ new LruMap(8192);
  }
});

// node_modules/viem/_esm/actions/public/getBlockNumber.js
async function getBlockNumber(client, { cacheTime = client.cacheTime } = {}) {
  let blockNumberHex = await withCache(() => client.request({
    method: "eth_blockNumber"
  }), { cacheKey: cacheKey(client.uid), cacheTime });
  return BigInt(blockNumberHex);
}
var cacheKey, init_getBlockNumber = __esm({
  "node_modules/viem/_esm/actions/public/getBlockNumber.js"() {
    init_withCache();
    cacheKey = (id) => `blockNumber.${id}`;
  }
});

// node_modules/viem/_esm/actions/public/getFilterChanges.js
async function getFilterChanges(_client, { filter }) {
  let strict = "strict" in filter && filter.strict, logs = await filter.request({
    method: "eth_getFilterChanges",
    params: [filter.id]
  });
  if (typeof logs[0] == "string")
    return logs;
  let formattedLogs = logs.map((log) => formatLog(log));
  return !("abi" in filter) || !filter.abi ? formattedLogs : parseEventLogs({
    abi: filter.abi,
    eventName: filter.eventName,
    logs: formattedLogs,
    strict
  });
}
var init_getFilterChanges = __esm({
  "node_modules/viem/_esm/actions/public/getFilterChanges.js"() {
    init_parseEventLogs();
    init_log2();
  }
});

// node_modules/viem/_esm/actions/public/internal/watchTransport.js
function getSubscriptionTransport(client) {
  if (client.transport.type === "fallback") {
    let transport = client.transport.transports.find((transport2) => transport2.config.type === "webSocket" || transport2.config.type === "ipc");
    return transport ? transport.value : client.transport;
  }
  return client.transport;
}
function shouldPoll(client) {
  return !(client.transport.type === "webSocket" || client.transport.type === "ipc" || client.transport.type === "fallback" && (client.transport.transports[0].config.type === "webSocket" || client.transport.transports[0].config.type === "ipc"));
}
var init_watchTransport = __esm({
  "node_modules/viem/_esm/actions/public/internal/watchTransport.js"() {
  }
});

// node_modules/viem/_esm/actions/public/uninstallFilter.js
async function uninstallFilter(_client, { filter }) {
  return filter.request({
    method: "eth_uninstallFilter",
    params: [filter.id]
  });
}
var init_uninstallFilter = __esm({
  "node_modules/viem/_esm/actions/public/uninstallFilter.js"() {
  }
});

// node_modules/viem/_esm/actions/public/watchContractEvent.js
function watchContractEvent(client, parameters) {
  let { abi: abi2, address, args, batch = !0, eventName, fromBlock, onError, onLogs, poll: poll_, pollingInterval = client.pollingInterval, strict: strict_ } = parameters;
  return (typeof poll_ < "u" ? poll_ : typeof fromBlock == "bigint" ? !0 : shouldPoll(client)) ? (() => {
    let strict = strict_ ?? !1, observerId = stringify([
      "watchContractEvent",
      address,
      args,
      batch,
      client.uid,
      eventName,
      pollingInterval,
      strict,
      fromBlock
    ]);
    return observe(observerId, { onLogs, onError }, (emit) => {
      let active = !0, previousBlockNumber = fromBlock === void 0 ? void 0 : fromBlock - 1n, filter, initialized = !1, emitLogs = (logs) => {
        if (logs.length !== 0)
          if (batch)
            emit.onLogs(logs);
          else
            for (let log of logs)
              emit.onLogs([log]);
      }, getLogsInRange = (from15, to) => getAction(client, getContractEvents, "getContractEvents")({
        abi: abi2,
        address,
        args,
        eventName,
        fromBlock: from15,
        toBlock: to,
        strict
      }), unwatch = poll(async () => {
        if (!initialized) {
          try {
            filter = await getAction(client, createContractEventFilter, "createContractEventFilter")({
              abi: abi2,
              address,
              args,
              eventName,
              strict,
              fromBlock
            });
          } catch {
          }
          if (initialized = !0, filter)
            return;
        }
        try {
          if (filter) {
            let logs = await getAction(client, getFilterChanges, "getFilterChanges")({ filter });
            emitLogs(logs);
            return;
          }
          let blockNumber = await getAction(client, getBlockNumber, "getBlockNumber")({});
          previousBlockNumber ??= blockNumber;
          let size4 = blockNumber - previousBlockNumber;
          for (; previousBlockNumber < blockNumber; ) {
            let from15 = previousBlockNumber + 1n, end = previousBlockNumber + size4, to = end < blockNumber ? end : blockNumber, logs = await getLogsInRange(from15, to).catch((error) => {
              if (from15 === to || !isRangeError(error))
                throw error;
            });
            if (!active)
              return;
            if (!logs) {
              size4 = (to - from15 + 1n) / 2n;
              continue;
            }
            previousBlockNumber = to, emitLogs(logs);
          }
        } catch (err) {
          filter && err instanceof InvalidInputRpcError && (initialized = !1), emit.onError?.(err);
        }
      }, {
        emitOnBegin: !0,
        interval: pollingInterval
      });
      return async () => {
        active = !1, filter && await getAction(client, uninstallFilter, "uninstallFilter")({ filter }), unwatch();
      };
    });
  })() : (() => {
    let strict = strict_ ?? !1, observerId = stringify([
      "watchContractEvent",
      address,
      args,
      batch,
      client.uid,
      eventName,
      pollingInterval,
      strict
    ]), active = !0, unsubscribe = () => active = !1;
    return observe(observerId, { onLogs, onError }, (emit) => ((async () => {
      try {
        let transport = getSubscriptionTransport(client), skipUnmatched = !!(eventName || strict_), topics = eventName ? encodeEventTopics({
          abi: abi2,
          eventName,
          args
        }) : [], { unsubscribe: unsubscribe_ } = await transport.subscribe({
          params: ["logs", { address, topics }],
          onData(data) {
            if (!active)
              return;
            let log = data.result;
            try {
              let decoded = decodeEventLog({
                abi: abi2,
                data: log.data,
                eventName,
                topics: log.topics,
                strict: strict_
              }), formatted = formatLog(log, {
                args: decoded.args,
                eventName: decoded.eventName
              });
              emit.onLogs([formatted]);
            } catch (err) {
              if (skipUnmatched && (err instanceof AbiEventAmbiguityError || err instanceof AbiEventSignatureEmptyTopicsError || err instanceof AbiEventSignatureNotFoundError))
                return;
              let eventName2, isUnnamed;
              if (err instanceof DecodeLogDataMismatch || err instanceof DecodeLogTopicsMismatch) {
                if (strict_)
                  return;
                eventName2 = err.abiItem.name, isUnnamed = err.abiItem.inputs?.some((x) => !("name" in x && x.name));
              }
              let formatted = formatLog(log, {
                args: isUnnamed ? [] : {},
                eventName: eventName2
              });
              emit.onLogs([formatted]);
            }
          },
          onError(error) {
            emit.onError?.(error);
          }
        });
        unsubscribe = unsubscribe_, active || unsubscribe();
      } catch (err) {
        onError?.(err);
      }
    })(), () => unsubscribe()));
  })();
}
var init_watchContractEvent = __esm({
  "node_modules/viem/_esm/actions/public/watchContractEvent.js"() {
    init_abi();
    init_rpc();
    init_decodeEventLog();
    init_encodeEventTopics();
    init_log2();
    init_getAction();
    init_observe();
    init_poll();
    init_stringify();
    init_createContractEventFilter();
    init_getBlockNumber();
    init_getContractEvents();
    init_getFilterChanges();
    init_isRangeError();
    init_watchTransport();
    init_uninstallFilter();
  }
});

// node_modules/viem/_esm/errors/account.js
var AccountNotFoundError, init_account = __esm({
  "node_modules/viem/_esm/errors/account.js"() {
    init_base();
    AccountNotFoundError = class extends BaseError2 {
      constructor({ docsPath: docsPath8 } = {}) {
        super([
          "Could not find an Account to execute with this Action.",
          "Please provide an Account with the `account` argument on the Action, or by supplying an `account` to the Client."
        ].join(`
`), {
          docsPath: docsPath8,
          docsSlug: "account",
          name: "AccountNotFoundError"
        });
      }
    };
  }
});

// node_modules/viem/_esm/actions/wallet/sendRawTransaction.js
async function sendRawTransaction(client, { serializedTransaction }) {
  return client.request({
    method: "eth_sendRawTransaction",
    params: [serializedTransaction]
  }, { retryCount: 0 });
}
var init_sendRawTransaction = __esm({
  "node_modules/viem/_esm/actions/wallet/sendRawTransaction.js"() {
  }
});

// node_modules/viem/_esm/utils/promise/withRetry.js
function withRetry(fn, { delay: delay_ = 100, retryCount = 2, shouldRetry: shouldRetry2 = () => !0, signal } = {}) {
  return new Promise((resolve, reject) => {
    let onAbort = () => reject(getAbortError(signal));
    signal?.addEventListener("abort", onAbort, { once: !0 });
    let attemptRetry = async ({ count = 0 } = {}) => {
      if (signal?.aborted) {
        reject(getAbortError(signal));
        return;
      }
      let retry = async ({ error }) => {
        let delay = typeof delay_ == "function" ? delay_({ count, error }) : delay_;
        if (delay)
          try {
            await wait(delay, { signal });
          } catch (err) {
            reject(err);
            return;
          }
        return attemptRetry({ count: count + 1 });
      };
      try {
        let data = await fn();
        resolve(data);
      } catch (err) {
        if (signal?.aborted) {
          reject(getAbortError(signal));
          return;
        }
        if (isAbortError(err)) {
          reject(err);
          return;
        }
        if (count < retryCount && await shouldRetry2({ count, error: err }))
          return retry({ error: err });
        reject(err);
      }
    };
    attemptRetry().catch(reject).finally(() => signal?.removeEventListener("abort", onAbort));
  });
}
var init_withRetry = __esm({
  "node_modules/viem/_esm/utils/promise/withRetry.js"() {
    init_utils3();
    init_wait();
  }
});

// node_modules/viem/_esm/utils/formatters/transactionReceipt.js
function formatTransactionReceipt(transactionReceipt, _) {
  let receipt = {
    ...transactionReceipt,
    blockNumber: transactionReceipt.blockNumber ? BigInt(transactionReceipt.blockNumber) : null,
    contractAddress: transactionReceipt.contractAddress ? transactionReceipt.contractAddress : null,
    cumulativeGasUsed: transactionReceipt.cumulativeGasUsed ? BigInt(transactionReceipt.cumulativeGasUsed) : null,
    effectiveGasPrice: transactionReceipt.effectiveGasPrice ? BigInt(transactionReceipt.effectiveGasPrice) : null,
    gasUsed: transactionReceipt.gasUsed ? BigInt(transactionReceipt.gasUsed) : null,
    logs: transactionReceipt.logs ? transactionReceipt.logs.map((log) => formatLog(log)) : null,
    to: transactionReceipt.to ? transactionReceipt.to : null,
    transactionIndex: transactionReceipt.transactionIndex ? hexToNumber(transactionReceipt.transactionIndex) : null,
    status: transactionReceipt.status ? receiptStatuses[transactionReceipt.status] : null,
    type: transactionReceipt.type ? transactionType[transactionReceipt.type] || transactionReceipt.type : null
  };
  return transactionReceipt.blobGasPrice && (receipt.blobGasPrice = BigInt(transactionReceipt.blobGasPrice)), transactionReceipt.blobGasUsed && (receipt.blobGasUsed = BigInt(transactionReceipt.blobGasUsed)), receipt;
}
var receiptStatuses, init_transactionReceipt = __esm({
  "node_modules/viem/_esm/utils/formatters/transactionReceipt.js"() {
    init_fromHex();
    init_log2();
    init_transaction2();
    receiptStatuses = {
      "0x0": "reverted",
      "0x1": "success"
    };
  }
});

// node_modules/viem/_esm/utils/uid.js
function uid(length = 11) {
  if (!buffer || index + length > 256 * 2) {
    buffer = "", index = 0;
    for (let i = 0; i < 256; i++)
      buffer += (256 + Math.random() * 256 | 0).toString(16).substring(1);
  }
  return buffer.substring(index, index++ + length);
}
var index, buffer, init_uid = __esm({
  "node_modules/viem/_esm/utils/uid.js"() {
    index = 256;
  }
});

// node_modules/ox/_esm/core/Base64.js
function fromBytes2(value, options = {}) {
  let { pad: pad4 = !0, url = !1 } = options, encoded = new Uint8Array(Math.ceil(value.length / 3) * 4);
  for (let i = 0, j = 0; j < value.length; i += 4, j += 3) {
    let y = (value[j] << 16) + (value[j + 1] << 8) + (value[j + 2] | 0);
    encoded[i] = integerToCharacter[y >> 18], encoded[i + 1] = integerToCharacter[y >> 12 & 63], encoded[i + 2] = integerToCharacter[y >> 6 & 63], encoded[i + 3] = integerToCharacter[y & 63];
  }
  let k = value.length % 3, end = Math.floor(value.length / 3) * 4 + (k && k + 1), base64 = decoder3.decode(new Uint8Array(encoded.buffer, 0, end));
  return pad4 && k === 1 && (base64 += "=="), pad4 && k === 2 && (base64 += "="), url && (base64 = base64.replaceAll("+", "-").replaceAll("/", "_")), base64;
}
function fromString3(value, options = {}) {
  return fromBytes2(fromString(value), options);
}
function toBytes3(value) {
  let base64 = value.replace(/=+$/, ""), size4 = base64.length, decoded = new Uint8Array(size4 + 3);
  encoder4.encodeInto(base64 + "===", decoded);
  for (let i = 0, j = 0; i < base64.length; i += 4, j += 3) {
    let x = (characterToInteger[decoded[i]] << 18) + (characterToInteger[decoded[i + 1]] << 12) + (characterToInteger[decoded[i + 2]] << 6) + characterToInteger[decoded[i + 3]];
    decoded[j] = x >> 16, decoded[j + 1] = x >> 8 & 255, decoded[j + 2] = x & 255;
  }
  let decodedSize = (size4 >> 2) * 3 + (size4 % 4 && size4 % 4 - 1);
  return new Uint8Array(decoded.buffer, 0, decodedSize);
}
function toString2(value) {
  return toString(toBytes3(value));
}
var encoder4, decoder3, integerToCharacter, characterToInteger, init_Base64 = __esm({
  "node_modules/ox/_esm/core/Base64.js"() {
    init_Bytes();
    encoder4 = /* @__PURE__ */ new TextEncoder(), decoder3 = /* @__PURE__ */ new TextDecoder(), integerToCharacter = /* @__PURE__ */ Object.fromEntries(Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/").map((a, i) => [i, a.charCodeAt(0)])), characterToInteger = {
      ...Object.fromEntries(Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/").map((a, i) => [a.charCodeAt(0), i])),
      61: 0,
      45: 62,
      95: 63
    };
  }
});

// node_modules/viem/_esm/utils/authorization/verifyAuthorization.js
async function verifyAuthorization({ address, authorization, signature }) {
  let recovered = await (async () => {
    try {
      return await recoverAuthorizationAddress({ authorization, signature });
    } catch (error) {
      if (error instanceof InvalidYParityError)
        return;
      throw error;
    }
  })();
  return recovered ? isAddressEqual(getAddress(address), recovered) : !1;
}
var init_verifyAuthorization = __esm({
  "node_modules/viem/_esm/utils/authorization/verifyAuthorization.js"() {
    init_transaction();
    init_getAddress();
    init_isAddressEqual();
    init_recoverAuthorizationAddress();
  }
});

// node_modules/viem/_esm/utils/promise/withDedupe.js
function withDedupe(fn, { enabled = !0, id }) {
  if (!enabled || !id)
    return fn();
  let cached = promiseCache2.get(id);
  if (cached)
    return cached;
  let promise = fn().finally(() => promiseCache2.delete(id));
  return promiseCache2.set(id, promise), promise;
}
var promiseCache2, init_withDedupe = __esm({
  "node_modules/viem/_esm/utils/promise/withDedupe.js"() {
    init_lru();
    promiseCache2 = /* @__PURE__ */ new LruMap(8192);
  }
});

// node_modules/viem/_esm/utils/buildRequest.js
function buildRequest(request, options = {}) {
  return async (args, overrideOptions = {}) => {
    let { dedupe = !1, methods, retryDelay = 150, retryCount = 3, signal, uid: uid2 } = {
      ...options,
      ...overrideOptions
    }, { method } = args;
    if (methods?.exclude?.includes(method))
      throw new MethodNotSupportedRpcError(new Error("method not supported"), {
        method
      });
    if (methods?.include && !methods.include.includes(method))
      throw new MethodNotSupportedRpcError(new Error("method not supported"), {
        method
      });
    if (signal?.aborted)
      throw getAbortError(signal);
    let requestId = dedupe ? hashString(`${uid2}.${stringify(args)}`) : void 0;
    return withDedupe(() => withRetry(async () => {
      try {
        return await request(args, signal ? { signal } : void 0);
      } catch (err_) {
        if (signal?.aborted)
          throw getAbortError(signal);
        if (isAbortError(err_))
          throw err_;
        let err = err_;
        switch (err.code) {
          // -32700
          case ParseRpcError.code:
            throw new ParseRpcError(err);
          // -32600
          case InvalidRequestRpcError.code:
            throw new InvalidRequestRpcError(err);
          // -32601
          case MethodNotFoundRpcError.code:
            throw new MethodNotFoundRpcError(err, { method: args.method });
          // -32602
          case InvalidParamsRpcError.code:
            throw new InvalidParamsRpcError(err);
          // -32603
          case InternalRpcError.code:
            throw new InternalRpcError(err);
          // -32000
          case InvalidInputRpcError.code:
            throw new InvalidInputRpcError(err);
          // -32001
          case ResourceNotFoundRpcError.code:
            throw new ResourceNotFoundRpcError(err);
          // -32002
          case ResourceUnavailableRpcError.code:
            throw new ResourceUnavailableRpcError(err);
          // -32003
          case TransactionRejectedRpcError.code:
            throw new TransactionRejectedRpcError(err);
          // -32004
          case MethodNotSupportedRpcError.code:
            throw new MethodNotSupportedRpcError(err, {
              method: args.method
            });
          // -32005
          case LimitExceededRpcError.code:
            throw new LimitExceededRpcError(err);
          // -32006
          case JsonRpcVersionUnsupportedError.code:
            throw new JsonRpcVersionUnsupportedError(err);
          // 4001
          case UserRejectedRequestError.code:
            throw new UserRejectedRequestError(err);
          // 4100
          case UnauthorizedProviderError.code:
            throw new UnauthorizedProviderError(err);
          // 4200
          case UnsupportedProviderMethodError.code:
            throw new UnsupportedProviderMethodError(err);
          // 4900
          case ProviderDisconnectedError.code:
            throw new ProviderDisconnectedError(err);
          // 4901
          case ChainDisconnectedError.code:
            throw new ChainDisconnectedError(err);
          // 4902
          case SwitchChainError.code:
            throw new SwitchChainError(err);
          // 5700
          case UnsupportedNonOptionalCapabilityError.code:
            throw new UnsupportedNonOptionalCapabilityError(err);
          // 5710
          case UnsupportedChainIdError.code:
            throw new UnsupportedChainIdError(err);
          // 5720
          case DuplicateIdError.code:
            throw new DuplicateIdError(err);
          // 5730
          case UnknownBundleIdError.code:
            throw new UnknownBundleIdError(err);
          // 5740
          case BundleTooLargeError.code:
            throw new BundleTooLargeError(err);
          // 5750
          case AtomicReadyWalletRejectedUpgradeError.code:
            throw new AtomicReadyWalletRejectedUpgradeError(err);
          // 5760
          case AtomicityNotSupportedError.code:
            throw new AtomicityNotSupportedError(err);
          // CAIP-25: User Rejected Error
          // https://docs.walletconnect.com/2.0/specs/clients/sign/error-codes#rejected-caip-25
          case 5e3:
            throw new UserRejectedRequestError(err);
          // WalletConnect: Session Settlement Failed
          // https://docs.walletconnect.com/2.0/specs/clients/sign/error-codes
          case WalletConnectSessionSettlementError.code:
            throw new WalletConnectSessionSettlementError(err);
          default:
            throw err_ instanceof BaseError2 ? err_ : new UnknownRpcError(err);
        }
      }
    }, {
      delay: ({ count, error }) => {
        let retryAfter = getHttpError(error)?.headers?.get("Retry-After");
        if (retryAfter) {
          let seconds = Number.parseInt(retryAfter, 10);
          if (!Number.isNaN(seconds))
            return seconds * 1e3;
          let delay = Date.parse(retryAfter) - Date.now();
          if (delay > 0)
            return delay;
        }
        return ~~(1 << count) * retryDelay;
      },
      retryCount,
      signal,
      shouldRetry: ({ error }) => shouldRetry(error)
    }), { enabled: dedupe, id: requestId });
  };
}
function shouldRetry(error) {
  if (isAbortError(error))
    return !1;
  let status = getHttpError(error)?.status;
  if ("code" in error && typeof error.code == "number") {
    if (error.code === -1 || error.code === LimitExceededRpcError.code || error.code === InternalRpcError.code || error.code === 429 || error.code === -32007)
      return !0;
    if (error.code === MethodNotFoundRpcError.code || error.code === MethodNotSupportedRpcError.code || !status)
      return !1;
  }
  return status ? status === 403 || status === 408 || status === 413 || status === 429 || status === 500 || status === 502 || status === 503 || status === 504 : !0;
}
function getHttpError(error) {
  if (error instanceof BaseError2)
    return error.walk((err) => err instanceof HttpRequestError || err instanceof RpcRequestError);
}
function hashString(str, seed = 0) {
  let h1 = 3735928559 ^ seed, h2 = 1103547991 ^ seed;
  for (let i = 0; i < str.length; i++) {
    let ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761), h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  return h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507), h1 ^= Math.imul(h2 ^ h2 >>> 16, 3266489909), h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507), h2 ^= Math.imul(h1 ^ h1 >>> 16, 3266489909), (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
var init_buildRequest = __esm({
  "node_modules/viem/_esm/utils/buildRequest.js"() {
    init_base();
    init_request();
    init_rpc();
    init_utils3();
    init_withDedupe();
    init_withRetry();
    init_stringify();
  }
});

// node_modules/viem/_esm/utils/chain/defineChain.js
function defineChain(chain) {
  let chainInstance = {
    formatters: void 0,
    fees: void 0,
    serializers: void 0,
    ...chain
  };
  function extend(base) {
    return (fnOrExtended) => {
      let properties = typeof fnOrExtended == "function" ? fnOrExtended(base) : fnOrExtended, combined = { ...base, ...properties };
      return Object.assign(combined, { extend: extend(combined) });
    };
  }
  return Object.assign(chainInstance, {
    extend: extend(chainInstance)
  });
}
var init_defineChain = __esm({
  "node_modules/viem/_esm/utils/chain/defineChain.js"() {
  }
});

// node_modules/viem/_esm/utils/rpc/id.js
function createIdStore() {
  return {
    current: 0,
    take() {
      return this.current++;
    },
    reset() {
      this.current = 0;
    }
  };
}
var idCache, init_id = __esm({
  "node_modules/viem/_esm/utils/rpc/id.js"() {
    idCache = /* @__PURE__ */ createIdStore();
  }
});

// node_modules/viem/_esm/utils/rpc/http.js
function getHttpRpcClient(url_, options = {}) {
  let { url, headers: headers_url } = parseUrl(url_);
  return {
    async request(params) {
      let { body, fetchFn = options.fetchFn ?? fetch, maxResponseBodySize = options.maxResponseBodySize ?? defaultMaxResponseBodySize, onRequest = options.onRequest, onResponse = options.onResponse, timeout = options.timeout ?? 1e4 } = params, fetchOptions = {
        ...options.fetchOptions ?? {},
        ...params.fetchOptions ?? {}
      }, { headers, method, signal: signal_ } = fetchOptions;
      try {
        let { response, responseBody } = await withTimeout(async ({ signal: timeoutSignal }) => {
          let { signal, cleanup } = anySignal([
            signal_,
            timeout > 0 ? timeoutSignal : null
          ]);
          try {
            let headers_ = {};
            for (let init3 of [
              headers_url,
              { "Content-Type": "application/json" },
              headers
            ])
              new Headers(init3).forEach((value, key) => {
                headers_[key] = value;
              });
            let init2 = {
              ...fetchOptions,
              body: Array.isArray(body) ? stringify(body.map((body2) => ({
                jsonrpc: "2.0",
                id: body2.id ?? idCache.take(),
                ...body2
              }))) : stringify({
                jsonrpc: "2.0",
                id: body.id ?? idCache.take(),
                ...body
              }),
              headers: headers_,
              method: method || "POST",
              signal
            }, args = (onRequest && await onRequest(new Request(url, init2), init2)) ?? {
              ...init2,
              url
            }, response2 = await fetchFn(args.url ?? url, args);
            onResponse && await onResponse(response2);
            let responseBody2 = await readResponseBody(response2, {
              maxResponseBodySize
            });
            return { response: response2, responseBody: responseBody2 };
          } finally {
            cleanup();
          }
        }, {
          errorInstance: timedOut,
          timeout,
          signal: !0
        }), data;
        if (response.headers.get("Content-Type")?.startsWith("application/json"))
          data = JSON.parse(responseBody);
        else {
          data = responseBody;
          try {
            data = JSON.parse(data || "{}");
          } catch (err) {
            if (response.ok)
              throw err;
            data = { error: data };
          }
        }
        let error = Array.isArray(body) && Array.isArray(data) && data.length === 1 ? data[0] : data;
        if (!response.ok)
          throw isRpcError(error) ? new RpcRequestError({
            body,
            error: error.error,
            headers: response.headers,
            status: response.status,
            url
          }) : new HttpRequestError({
            body,
            details: stringify(data.error) || response.statusText,
            headers: response.headers,
            status: response.status,
            url
          });
        if (!Array.isArray(body) || !body.length) {
          if (!isRpcResponse(data))
            throw new Error("Invalid JSON-RPC response: expected an object with a result or error.");
          return data;
        }
        if (Array.isArray(data) && data.length >= body.length)
          return data;
        if (!isRpcError(error))
          throw new Error(`Expected ${body.length} responses to batch request.`);
        return body.map(({ id }) => ({ ...error, id: id ?? error.id }));
      } catch (err) {
        throw signal_?.aborted ? getAbortError(signal_) : err === timedOut ? new TimeoutError({ body, url }) : isAbortError(err) || err instanceof HttpRequestError || err instanceof ResponseBodyTooLargeError || err instanceof RpcRequestError || err instanceof TimeoutError ? err : new HttpRequestError({
          body,
          cause: err,
          url
        });
      }
    }
  };
}
function isRpcError(data) {
  return typeof data?.error?.code == "number" && typeof data?.error?.message == "string";
}
function isRpcResponse(data) {
  return typeof data == "object" && data !== null && ("result" in data || "error" in data);
}
function parseUrl(url_) {
  try {
    let url = new URL(url_), result = (() => {
      if (url.username) {
        let credentials = `${decodeURIComponent(url.username)}:${decodeURIComponent(url.password)}`;
        return url.username = "", url.password = "", {
          url: url.toString(),
          headers: { Authorization: `Basic ${btoa(credentials)}` }
        };
      }
    })();
    return { url: url.toString(), ...result };
  } catch {
    return { url: url_ };
  }
}
var defaultMaxResponseBodySize, timedOut, init_http2 = __esm({
  "node_modules/viem/_esm/utils/rpc/http.js"() {
    init_request();
    init_utils3();
    init_http();
    init_withTimeout();
    init_stringify();
    init_id();
    defaultMaxResponseBodySize = 10485760, timedOut = /* @__PURE__ */ new Error("timed out");
  }
});

// node_modules/viem/_esm/constants/strings.js
var presignMessagePrefix, init_strings = __esm({
  "node_modules/viem/_esm/constants/strings.js"() {
    presignMessagePrefix = `Ethereum Signed Message:
`;
  }
});

// node_modules/viem/_esm/utils/signature/toPrefixedMessage.js
function toPrefixedMessage(message_) {
  let message = typeof message_ == "string" ? stringToHex(message_) : typeof message_.raw == "string" ? message_.raw.length % 2 ? `0x0${message_.raw.slice(2)}` : message_.raw : bytesToHex(message_.raw), prefix = stringToHex(`${presignMessagePrefix}${size(message)}`);
  return concat([prefix, message]);
}
var init_toPrefixedMessage = __esm({
  "node_modules/viem/_esm/utils/signature/toPrefixedMessage.js"() {
    init_strings();
    init_concat();
    init_size();
    init_toHex();
  }
});

// node_modules/viem/_esm/utils/signature/hashMessage.js
function hashMessage(message, to_) {
  return keccak256(toPrefixedMessage(message), to_);
}
var init_hashMessage = __esm({
  "node_modules/viem/_esm/utils/signature/hashMessage.js"() {
    init_keccak256();
    init_toPrefixedMessage();
  }
});

// node_modules/viem/_esm/errors/typedData.js
var InvalidDomainError, InvalidPrimaryTypeError, InvalidStructTypeError, InvalidTypedDataTypeError, init_typedData = __esm({
  "node_modules/viem/_esm/errors/typedData.js"() {
    init_stringify();
    init_base();
    InvalidDomainError = class extends BaseError2 {
      constructor({ domain }) {
        super(`Invalid domain "${stringify(domain)}".`, {
          metaMessages: ["Must be a valid EIP-712 domain."],
          name: "InvalidDomainError"
        });
      }
    }, InvalidPrimaryTypeError = class extends BaseError2 {
      constructor({ primaryType, types }) {
        super(`Invalid primary type \`${primaryType}\` must be one of \`${JSON.stringify(Object.keys(types))}\`.`, {
          docsPath: "/api/glossary/Errors#typeddatainvalidprimarytypeerror",
          metaMessages: ["Check that the primary type is a key in `types`."],
          name: "InvalidPrimaryTypeError"
        });
      }
    }, InvalidStructTypeError = class extends BaseError2 {
      constructor({ type }) {
        super(`Struct type "${type}" is invalid.`, {
          metaMessages: [
            'Struct type must contain only letters, digits, "_", "$" and ":", and must not be a Solidity type.'
          ],
          name: "InvalidStructTypeError"
        });
      }
    }, InvalidTypedDataTypeError = class extends BaseError2 {
      constructor({ type }) {
        let isAlias = /^u?int(\[[0-9]*\])*$/.test(type);
        super(`Type "${type}" is not a valid EIP-712 type.`, {
          metaMessages: isAlias ? [`Use "${type.replace(/^(u?int)/, "$&256")}" instead.`] : void 0,
          name: "InvalidTypedDataTypeError"
        });
      }
    };
  }
});

// node_modules/viem/_esm/utils/typedData.js
function validateTypedData(parameters) {
  let { domain, message, primaryType, types } = parameters, validateData = (struct, data) => {
    for (let param of struct) {
      let { name, type } = param, value = data[name], integerMatch = type.match(integerRegex2);
      if (integerMatch && (typeof value == "number" || typeof value == "bigint")) {
        let [_type, base, size_] = integerMatch;
        numberToHex(value, {
          signed: base === "int",
          size: Number.parseInt(size_, 10) / 8
        });
      }
      if (type === "address" && typeof value == "string" && !isAddress(value))
        throw new InvalidAddressError({ address: value });
      let bytesMatch = type.match(bytesRegex2);
      if (bytesMatch) {
        let [_type, size_] = bytesMatch;
        if (size_ && size(value) !== Number.parseInt(size_, 10))
          throw new BytesSizeMismatchError({
            expectedSize: Number.parseInt(size_, 10),
            givenSize: size(value)
          });
      }
      Object.hasOwn(types, type) && validateData(types[type], value), type.endsWith("]") && validateArray(type, value);
    }
  }, validateArray = (type, value) => {
    if (!Array.isArray(value))
      return;
    let inner = type.slice(0, type.lastIndexOf("[")), length = type.slice(type.lastIndexOf("[") + 1, -1);
    if (length && value.length !== Number.parseInt(length, 10))
      throw new AbiEncodingArrayLengthMismatchError({
        expectedLength: Number.parseInt(length, 10),
        givenLength: value.length,
        type
      });
    for (let item of value)
      inner.endsWith("]") ? validateArray(inner, item) : Object.hasOwn(types, inner) && item && validateData(types[inner], item);
  };
  for (let type of Object.keys(types))
    validateReference(type);
  for (let struct of Object.values(types))
    for (let field of struct ?? [])
      validateField2(field.type, types);
  if (types.EIP712Domain && domain) {
    if (typeof domain != "object")
      throw new InvalidDomainError({ domain });
    validateData(types.EIP712Domain, domain);
  }
  if (primaryType !== "EIP712Domain")
    if (types[primaryType])
      validateData(types[primaryType], message);
    else
      throw new InvalidPrimaryTypeError({ primaryType, types });
}
function getTypesForEIP712Domain({ domain }) {
  return [
    domain?.name != null && { name: "name", type: "string" },
    domain?.version != null && { name: "version", type: "string" },
    domain?.chainId != null && { name: "chainId", type: "uint256" },
    domain?.verifyingContract != null && {
      name: "verifyingContract",
      type: "address"
    },
    domain?.salt != null && { name: "salt", type: "bytes32" }
  ].filter(Boolean);
}
function validateField2(type, types) {
  let baseType = type.replace(/(\[[0-9]*\])+$/, "");
  if (baseType === "int" || baseType === "uint")
    throw new InvalidTypedDataTypeError({ type });
  if (!Object.hasOwn(types, baseType) && !isSolidityType2(baseType))
    throw new InvalidTypedDataTypeError({ type });
}
function isSolidityType2(type) {
  return type === "address" || type === "bool" || type === "string" || bytesRegex2.test(type) || integerRegex2.test(type);
}
function validateReference(type) {
  if (!/^[A-Za-z0-9_$:]+$/.test(type) || type === "address" || type === "bool" || type === "string" || /^(u?int|bytes)[0-9]*$/.test(type))
    throw new InvalidStructTypeError({ type });
}
var init_typedData2 = __esm({
  "node_modules/viem/_esm/utils/typedData.js"() {
    init_abi();
    init_address();
    init_typedData();
    init_isAddress();
    init_size();
    init_toHex();
    init_regex2();
  }
});

// node_modules/viem/_esm/utils/signature/hashTypedData.js
function hashTypedData(parameters) {
  let { domain = {}, message, primaryType } = parameters, types = {
    EIP712Domain: getTypesForEIP712Domain({ domain }),
    ...parameters.types
  };
  validateTypedData({
    domain,
    message,
    primaryType,
    types
  });
  let parts = ["0x1901"];
  return domain && parts.push(hashDomain({
    domain,
    types
  })), primaryType !== "EIP712Domain" && parts.push(hashStruct({
    data: message,
    primaryType,
    types
  })), keccak256(concat(parts));
}
function hashDomain({ domain, types }) {
  return hashStruct({
    data: domain,
    primaryType: "EIP712Domain",
    types
  });
}
function hashStruct({ data, primaryType, types }) {
  let encoded = encodeData({
    data,
    primaryType,
    typeHashes: /* @__PURE__ */ new Map(),
    types
  });
  return keccak256(encoded);
}
function encodeData({ data, primaryType, typeHashes, types }) {
  let encodedTypes = [{ type: "bytes32" }], encodedValues = [
    typeHashes.get(primaryType) ?? (() => {
      let hash3 = hashType({ primaryType, types });
      return typeHashes.set(primaryType, hash3), hash3;
    })()
  ];
  for (let field of types[primaryType]) {
    let [type, value] = encodeField({
      typeHashes,
      types,
      name: field.name,
      type: field.type,
      value: data[field.name]
    });
    encodedTypes.push(type), encodedValues.push(value);
  }
  return encodeAbiParameters(encodedTypes, encodedValues);
}
function hashType({ primaryType, types }) {
  let encodedHashType = toHex(encodeType({ primaryType, types }));
  return keccak256(encodedHashType);
}
function encodeType({ primaryType, types }) {
  let result = "", unsortedDeps = findTypeDependencies({ primaryType, types });
  unsortedDeps.delete(primaryType);
  let deps = [primaryType, ...Array.from(unsortedDeps).sort()];
  for (let type of deps)
    result += `${type}(${types[type].map(({ name, type: t }) => `${t} ${name}`).join(",")})`;
  return result;
}
function findTypeDependencies({ primaryType: primaryType_, types }, results = /* @__PURE__ */ new Set()) {
  let primaryType = primaryType_.replace(/(\[[0-9]*\])+$/, "");
  if (results.has(primaryType) || types[primaryType] === void 0)
    return results;
  results.add(primaryType);
  for (let field of types[primaryType])
    findTypeDependencies({ primaryType: field.type, types }, results);
  return results;
}
function encodeField({ typeHashes, types, name, type, value }) {
  if (types[type] !== void 0)
    return [
      { type: "bytes32" },
      keccak256(encodeData({ data: value, primaryType: type, typeHashes, types }))
    ];
  if (type === "bytes")
    return [{ type: "bytes32" }, keccak256(value)];
  if (type === "string")
    return [{ type: "bytes32" }, keccak256(toHex(value))];
  if (type.lastIndexOf("]") === type.length - 1) {
    let parsedType = type.slice(0, type.lastIndexOf("[")), typeValuePairs = value.map((item) => encodeField({
      name,
      type: parsedType,
      typeHashes,
      types,
      value: item
    }));
    return [
      { type: "bytes32" },
      keccak256(encodeAbiParameters(typeValuePairs.map(([t]) => t), typeValuePairs.map(([, v]) => v)))
    ];
  }
  return [{ type }, value];
}
var init_hashTypedData = __esm({
  "node_modules/viem/_esm/utils/signature/hashTypedData.js"() {
    init_encodeAbiParameters();
    init_concat();
    init_toHex();
    init_keccak256();
    init_typedData2();
  }
});

// node_modules/ox/_esm/core/internal/lru.js
var LruMap2, init_lru2 = __esm({
  "node_modules/ox/_esm/core/internal/lru.js"() {
    LruMap2 = class extends Map {
      constructor(size4) {
        super(), Object.defineProperty(this, "maxSize", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0
        }), this.maxSize = size4;
      }
      get(key) {
        let value = super.get(key);
        return super.has(key) && value !== void 0 && (this.delete(key), super.set(key, value)), value;
      }
      set(key, value) {
        if (super.set(key, value), this.maxSize && this.size > this.maxSize) {
          let firstKey = this.keys().next().value;
          firstKey && this.delete(firstKey);
        }
        return this;
      }
    };
  }
});

// node_modules/ox/_esm/core/internal/caches.js
var caches, init_caches = __esm({
  "node_modules/ox/_esm/core/internal/caches.js"() {
    init_lru2();
    caches = {
      checksum: /* @__PURE__ */ new LruMap2(8192),
      signatureHash: /* @__PURE__ */ new LruMap2(8192)
    };
  }
});

// node_modules/ox/_esm/core/Caches.js
var checksum, init_Caches = __esm({
  "node_modules/ox/_esm/core/Caches.js"() {
    init_caches();
    checksum = caches.checksum;
  }
});

// node_modules/ox/_esm/core/Hash.js
function keccak2562(value, options = {}) {
  let { as = typeof value == "string" ? "Hex" : "Bytes" } = options, bytes = keccak_256(from(value));
  return as === "Bytes" ? bytes : fromBytes(bytes);
}
var init_Hash = __esm({
  "node_modules/ox/_esm/core/Hash.js"() {
    init_sha3();
    init_Bytes();
    init_Hex();
  }
});

// node_modules/ox/_esm/core/PublicKey.js
function assert3(publicKey, options = {}) {
  let { compressed } = options, { prefix, x, y } = publicKey;
  if (compressed === !1 || typeof x == "bigint" && typeof y == "bigint") {
    if (prefix !== 4)
      throw new InvalidPrefixError({
        prefix,
        cause: new InvalidUncompressedPrefixError()
      });
    return;
  }
  if (compressed === !0 || typeof x == "bigint" && typeof y > "u") {
    if (prefix !== 3 && prefix !== 2)
      throw new InvalidPrefixError({
        prefix,
        cause: new InvalidCompressedPrefixError()
      });
    return;
  }
  throw new InvalidError({ publicKey });
}
function from3(value) {
  let publicKey = (() => {
    if (validate2(value))
      return fromHex2(value);
    if (validate(value))
      return fromBytes3(value);
    let { prefix, x, y } = value;
    return typeof x == "bigint" && typeof y == "bigint" ? { prefix: prefix ?? 4, x, y } : { prefix, x };
  })();
  return assert3(publicKey), publicKey;
}
function fromBytes3(publicKey) {
  return fromHex2(fromBytes(publicKey));
}
function fromHex2(publicKey) {
  if (publicKey.length !== 132 && publicKey.length !== 130 && publicKey.length !== 68)
    throw new InvalidSerializedSizeError({ publicKey });
  if (publicKey.length === 130) {
    let x2 = BigInt(slice3(publicKey, 0, 32)), y = BigInt(slice3(publicKey, 32, 64));
    return {
      prefix: 4,
      x: x2,
      y
    };
  }
  if (publicKey.length === 132) {
    let prefix2 = Number(slice3(publicKey, 0, 1)), x2 = BigInt(slice3(publicKey, 1, 33)), y = BigInt(slice3(publicKey, 33, 65));
    return {
      prefix: prefix2,
      x: x2,
      y
    };
  }
  let prefix = Number(slice3(publicKey, 0, 1)), x = BigInt(slice3(publicKey, 1, 33));
  return {
    prefix,
    x
  };
}
function toHex2(publicKey, options = {}) {
  assert3(publicKey);
  let { prefix, x, y } = publicKey, { includePrefix = !0 } = options;
  return concat2(
    includePrefix ? fromNumber(prefix, { size: 1 }) : "0x",
    fromNumber(x, { size: 32 }),
    // If the public key is not compressed, add the y coordinate.
    typeof y == "bigint" ? fromNumber(y, { size: 32 }) : "0x"
  );
}
var InvalidError, InvalidPrefixError, InvalidCompressedPrefixError, InvalidUncompressedPrefixError, InvalidSerializedSizeError, init_PublicKey = __esm({
  "node_modules/ox/_esm/core/PublicKey.js"() {
    init_Bytes();
    init_Errors();
    init_Hex();
    init_Json();
    InvalidError = class extends BaseError3 {
      constructor({ publicKey }) {
        super(`Value \`${stringify2(publicKey)}\` is not a valid public key.`, {
          metaMessages: [
            "Public key must contain:",
            "- an `x` and `prefix` value (compressed)",
            "- an `x`, `y`, and `prefix` value (uncompressed)"
          ]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "PublicKey.InvalidError"
        });
      }
    }, InvalidPrefixError = class extends BaseError3 {
      constructor({ prefix, cause }) {
        super(`Prefix "${prefix}" is invalid.`, {
          cause
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "PublicKey.InvalidPrefixError"
        });
      }
    }, InvalidCompressedPrefixError = class extends BaseError3 {
      constructor() {
        super("Prefix must be 2 or 3 for compressed public keys."), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "PublicKey.InvalidCompressedPrefixError"
        });
      }
    }, InvalidUncompressedPrefixError = class extends BaseError3 {
      constructor() {
        super("Prefix must be 4 for uncompressed public keys."), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "PublicKey.InvalidUncompressedPrefixError"
        });
      }
    }, InvalidSerializedSizeError = class extends BaseError3 {
      constructor({ publicKey }) {
        super(`Value \`${publicKey}\` is an invalid public key size.`, {
          metaMessages: [
            "Expected: 33 bytes (compressed + prefix), 64 bytes (uncompressed) or 65 bytes (uncompressed + prefix).",
            `Received ${size3(from2(publicKey))} bytes.`
          ]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "PublicKey.InvalidSerializedSizeError"
        });
      }
    };
  }
});

// node_modules/ox/_esm/core/Address.js
function assert4(value, options = {}) {
  let { strict = !0 } = options;
  if (!addressRegex2.test(value))
    throw new InvalidAddressError2({
      address: value,
      cause: new InvalidInputError()
    });
  if (strict) {
    if (value.toLowerCase() === value)
      return;
    if (checksum2(value) !== value)
      throw new InvalidAddressError2({
        address: value,
        cause: new InvalidChecksumError()
      });
  }
}
function checksum2(address) {
  if (checksum.has(address))
    return checksum.get(address);
  assert4(address, { strict: !1 });
  let hexAddress = address.substring(2).toLowerCase(), hash3 = keccak2562(fromString(hexAddress), { as: "Bytes" }), characters = hexAddress.split("");
  for (let i = 0; i < 40; i += 2)
    hash3[i >> 1] >> 4 >= 8 && characters[i] && (characters[i] = characters[i].toUpperCase()), (hash3[i >> 1] & 15) >= 8 && characters[i + 1] && (characters[i + 1] = characters[i + 1].toUpperCase());
  let result = `0x${characters.join("")}`;
  return checksum.set(address, result), result;
}
function from4(address, options = {}) {
  let { checksum: checksumVal = !1 } = options;
  return assert4(address), checksumVal ? checksum2(address) : address;
}
function fromPublicKey(publicKey, options = {}) {
  assert3(publicKey, { compressed: !1 });
  let address = keccak2562(`0x${toHex2(publicKey).slice(4)}`).substring(26);
  return from4(`0x${address}`, options);
}
function validate3(address, options = {}) {
  let { strict = !0 } = options ?? {};
  try {
    return assert4(address, { strict }), !0;
  } catch {
    return !1;
  }
}
var addressRegex2, InvalidAddressError2, InvalidInputError, InvalidChecksumError, init_Address = __esm({
  "node_modules/ox/_esm/core/Address.js"() {
    init_Bytes();
    init_Caches();
    init_Errors();
    init_Hash();
    init_PublicKey();
    addressRegex2 = /^0x[a-fA-F0-9]{40}$/;
    InvalidAddressError2 = class extends BaseError3 {
      constructor({ address, cause }) {
        super(`Address "${address}" is invalid.`, {
          cause
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Address.InvalidAddressError"
        });
      }
    }, InvalidInputError = class extends BaseError3 {
      constructor() {
        super("Address is not a 20 byte (40 hexadecimal character) value."), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Address.InvalidInputError"
        });
      }
    }, InvalidChecksumError = class extends BaseError3 {
      constructor() {
        super("Address does not match its checksum counterpart."), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Address.InvalidChecksumError"
        });
      }
    };
  }
});

// node_modules/ox/_esm/core/Solidity.js
var arrayRegex, bytesRegex3, integerRegex3, maxInt82, maxInt162, maxInt242, maxInt322, maxInt402, maxInt482, maxInt562, maxInt642, maxInt722, maxInt802, maxInt882, maxInt962, maxInt1042, maxInt1122, maxInt1202, maxInt1282, maxInt1362, maxInt1442, maxInt1522, maxInt1602, maxInt1682, maxInt1762, maxInt1842, maxInt1922, maxInt2002, maxInt2082, maxInt2162, maxInt2242, maxInt2322, maxInt2402, maxInt2482, maxInt2562, minInt82, minInt162, minInt242, minInt322, minInt402, minInt482, minInt562, minInt642, minInt722, minInt802, minInt882, minInt962, minInt1042, minInt1122, minInt1202, minInt1282, minInt1362, minInt1442, minInt1522, minInt1602, minInt1682, minInt1762, minInt1842, minInt1922, minInt2002, minInt2082, minInt2162, minInt2242, minInt2322, minInt2402, minInt2482, minInt2562, maxUint82, maxUint162, maxUint242, maxUint322, maxUint402, maxUint482, maxUint562, maxUint642, maxUint722, maxUint802, maxUint882, maxUint962, maxUint1042, maxUint1122, maxUint1202, maxUint1282, maxUint1362, maxUint1442, maxUint1522, maxUint1602, maxUint1682, maxUint1762, maxUint1842, maxUint1922, maxUint2002, maxUint2082, maxUint2162, maxUint2242, maxUint2322, maxUint2402, maxUint2482, maxUint2562, init_Solidity = __esm({
  "node_modules/ox/_esm/core/Solidity.js"() {
    arrayRegex = /^(.*)\[([0-9]*)\]$/, bytesRegex3 = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/, integerRegex3 = /^(u?int)(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/, maxInt82 = 2n ** (8n - 1n) - 1n, maxInt162 = 2n ** (16n - 1n) - 1n, maxInt242 = 2n ** (24n - 1n) - 1n, maxInt322 = 2n ** (32n - 1n) - 1n, maxInt402 = 2n ** (40n - 1n) - 1n, maxInt482 = 2n ** (48n - 1n) - 1n, maxInt562 = 2n ** (56n - 1n) - 1n, maxInt642 = 2n ** (64n - 1n) - 1n, maxInt722 = 2n ** (72n - 1n) - 1n, maxInt802 = 2n ** (80n - 1n) - 1n, maxInt882 = 2n ** (88n - 1n) - 1n, maxInt962 = 2n ** (96n - 1n) - 1n, maxInt1042 = 2n ** (104n - 1n) - 1n, maxInt1122 = 2n ** (112n - 1n) - 1n, maxInt1202 = 2n ** (120n - 1n) - 1n, maxInt1282 = 2n ** (128n - 1n) - 1n, maxInt1362 = 2n ** (136n - 1n) - 1n, maxInt1442 = 2n ** (144n - 1n) - 1n, maxInt1522 = 2n ** (152n - 1n) - 1n, maxInt1602 = 2n ** (160n - 1n) - 1n, maxInt1682 = 2n ** (168n - 1n) - 1n, maxInt1762 = 2n ** (176n - 1n) - 1n, maxInt1842 = 2n ** (184n - 1n) - 1n, maxInt1922 = 2n ** (192n - 1n) - 1n, maxInt2002 = 2n ** (200n - 1n) - 1n, maxInt2082 = 2n ** (208n - 1n) - 1n, maxInt2162 = 2n ** (216n - 1n) - 1n, maxInt2242 = 2n ** (224n - 1n) - 1n, maxInt2322 = 2n ** (232n - 1n) - 1n, maxInt2402 = 2n ** (240n - 1n) - 1n, maxInt2482 = 2n ** (248n - 1n) - 1n, maxInt2562 = 2n ** (256n - 1n) - 1n, minInt82 = -(2n ** (8n - 1n)), minInt162 = -(2n ** (16n - 1n)), minInt242 = -(2n ** (24n - 1n)), minInt322 = -(2n ** (32n - 1n)), minInt402 = -(2n ** (40n - 1n)), minInt482 = -(2n ** (48n - 1n)), minInt562 = -(2n ** (56n - 1n)), minInt642 = -(2n ** (64n - 1n)), minInt722 = -(2n ** (72n - 1n)), minInt802 = -(2n ** (80n - 1n)), minInt882 = -(2n ** (88n - 1n)), minInt962 = -(2n ** (96n - 1n)), minInt1042 = -(2n ** (104n - 1n)), minInt1122 = -(2n ** (112n - 1n)), minInt1202 = -(2n ** (120n - 1n)), minInt1282 = -(2n ** (128n - 1n)), minInt1362 = -(2n ** (136n - 1n)), minInt1442 = -(2n ** (144n - 1n)), minInt1522 = -(2n ** (152n - 1n)), minInt1602 = -(2n ** (160n - 1n)), minInt1682 = -(2n ** (168n - 1n)), minInt1762 = -(2n ** (176n - 1n)), minInt1842 = -(2n ** (184n - 1n)), minInt1922 = -(2n ** (192n - 1n)), minInt2002 = -(2n ** (200n - 1n)), minInt2082 = -(2n ** (208n - 1n)), minInt2162 = -(2n ** (216n - 1n)), minInt2242 = -(2n ** (224n - 1n)), minInt2322 = -(2n ** (232n - 1n)), minInt2402 = -(2n ** (240n - 1n)), minInt2482 = -(2n ** (248n - 1n)), minInt2562 = -(2n ** (256n - 1n)), maxUint82 = 2n ** 8n - 1n, maxUint162 = 2n ** 16n - 1n, maxUint242 = 2n ** 24n - 1n, maxUint322 = 2n ** 32n - 1n, maxUint402 = 2n ** 40n - 1n, maxUint482 = 2n ** 48n - 1n, maxUint562 = 2n ** 56n - 1n, maxUint642 = 2n ** 64n - 1n, maxUint722 = 2n ** 72n - 1n, maxUint802 = 2n ** 80n - 1n, maxUint882 = 2n ** 88n - 1n, maxUint962 = 2n ** 96n - 1n, maxUint1042 = 2n ** 104n - 1n, maxUint1122 = 2n ** 112n - 1n, maxUint1202 = 2n ** 120n - 1n, maxUint1282 = 2n ** 128n - 1n, maxUint1362 = 2n ** 136n - 1n, maxUint1442 = 2n ** 144n - 1n, maxUint1522 = 2n ** 152n - 1n, maxUint1602 = 2n ** 160n - 1n, maxUint1682 = 2n ** 168n - 1n, maxUint1762 = 2n ** 176n - 1n, maxUint1842 = 2n ** 184n - 1n, maxUint1922 = 2n ** 192n - 1n, maxUint2002 = 2n ** 200n - 1n, maxUint2082 = 2n ** 208n - 1n, maxUint2162 = 2n ** 216n - 1n, maxUint2242 = 2n ** 224n - 1n, maxUint2322 = 2n ** 232n - 1n, maxUint2402 = 2n ** 240n - 1n, maxUint2482 = 2n ** 248n - 1n, maxUint2562 = 2n ** 256n - 1n;
  }
});

// node_modules/ox/_esm/core/internal/abiParameters.js
function decodeParameter2(cursor, param, options) {
  let { checksumAddress: checksumAddress2, staticPosition } = options, arrayComponents = getArrayComponents2(param.type);
  if (arrayComponents) {
    let [length, type] = arrayComponents;
    return decodeArray2(cursor, { ...param, type }, { checksumAddress: checksumAddress2, length, staticPosition });
  }
  if (param.type === "tuple")
    return decodeTuple2(cursor, param, {
      checksumAddress: checksumAddress2,
      staticPosition
    });
  if (param.type === "address")
    return decodeAddress3(cursor, { checksum: checksumAddress2 });
  if (param.type === "bool")
    return decodeBool2(cursor);
  if (param.type.startsWith("bytes"))
    return decodeBytes2(cursor, param, { staticPosition });
  if (param.type.startsWith("uint") || param.type.startsWith("int"))
    return decodeNumber2(cursor, param);
  if (param.type === "string")
    return decodeString2(cursor, { staticPosition });
  throw new InvalidTypeError(param.type);
}
function decodeAddress3(cursor, options = {}) {
  let { checksum: checksum3 = !1 } = options, value = cursor.readBytes(32);
  for (let i = 0; i < 12; i++)
    if (value[i] !== 0)
      throw new InvalidAddressError2({
        address: fromBytes(value),
        cause: new InvalidInputError()
      });
  return [((address) => checksum3 ? checksum2(address) : address)(fromBytes(slice2(value, -20))), 32];
}
function decodeArray2(cursor, param, options) {
  let { checksumAddress: checksumAddress2, length, staticPosition } = options;
  if (length === null) {
    let offset = toNumber2(cursor.readBytes(sizeOfOffset)), start = staticPosition + offset, startOfData = start + sizeOfLength;
    cursor.setPosition(start);
    let length2 = toNumber2(cursor.readBytes(sizeOfLength)), dynamicChild = hasDynamicChild(param), consumed2 = 0, value2 = [];
    for (let i = 0; i < length2; ++i) {
      cursor.setPosition(startOfData + (dynamicChild ? i * 32 : consumed2));
      let [data, consumed_] = decodeParameter2(cursor, param, {
        checksumAddress: checksumAddress2,
        staticPosition: startOfData
      });
      consumed2 += consumed_, value2.push(data), consumed_ === 0 && (cursor.assertReadLimit(), cursor._touch());
    }
    return cursor.setPosition(staticPosition + 32), [value2, 32];
  }
  if (hasDynamicChild(param)) {
    let offset = toNumber2(cursor.readBytes(sizeOfOffset)), start = staticPosition + offset, value2 = [];
    for (let i = 0; i < length; ++i) {
      cursor.setPosition(start + i * 32);
      let [data] = decodeParameter2(cursor, param, {
        checksumAddress: checksumAddress2,
        staticPosition: start
      });
      value2.push(data);
    }
    return cursor.setPosition(staticPosition + 32), [value2, 32];
  }
  let consumed = 0, value = [];
  for (let i = 0; i < length; ++i) {
    let [data, consumed_] = decodeParameter2(cursor, param, {
      checksumAddress: checksumAddress2,
      staticPosition: staticPosition + consumed
    });
    consumed += consumed_, value.push(data), consumed_ === 0 && (cursor.assertReadLimit(), cursor._touch());
  }
  return [value, consumed];
}
function decodeBool2(cursor) {
  return [toBoolean(cursor.readBytes(32), { size: 32 }), 32];
}
function decodeBytes2(cursor, param, { staticPosition }) {
  let [_, size4] = param.type.split("bytes");
  if (!size4) {
    let offset = toNumber2(cursor.readBytes(32));
    cursor.setPosition(staticPosition + offset);
    let length = toNumber2(cursor.readBytes(32));
    if (length === 0)
      return cursor.setPosition(staticPosition + 32), ["0x", 32];
    let data = cursor.readBytes(length);
    return cursor.setPosition(staticPosition + 32), [fromBytes(data), 32];
  }
  let word2 = cursor.readBytes(32);
  return [fromBytes(word2.subarray(0, Number.parseInt(size4, 10))), 32];
}
function decodeNumber2(cursor, param) {
  let signed2 = param.type.startsWith("int"), size4 = Number.parseInt(param.type.split("int")[1] || "256", 10), value = toBigInt2(cursor.readBytes(32), { signed: signed2 });
  if (size4 < 256) {
    let max = (1n << BigInt(signed2 ? size4 - 1 : size4)) - 1n, min = signed2 ? -max - 1n : 0n;
    if (value > max || value < min)
      throw new IntegerOutOfRangeError2({
        max: max.toString(),
        min: min.toString(),
        signed: signed2,
        size: size4 / 8,
        value: value.toString()
      });
  }
  return [size4 > 48 ? value : Number(value), 32];
}
function decodeTuple2(cursor, param, options) {
  let { checksumAddress: checksumAddress2, staticPosition } = options, hasUnnamedChild = param.components.length === 0 || param.components.some(({ name }) => !name), value = hasUnnamedChild ? [] : {}, consumed = 0;
  if (hasDynamicChild(param)) {
    let offset = toNumber2(cursor.readBytes(sizeOfOffset)), start = staticPosition + offset;
    for (let i = 0; i < param.components.length; ++i) {
      let component = param.components[i];
      cursor.setPosition(start + consumed);
      let [data, consumed_] = decodeParameter2(cursor, component, {
        checksumAddress: checksumAddress2,
        staticPosition: start
      });
      consumed += consumed_, value[hasUnnamedChild ? i : component?.name] = data;
    }
    return cursor.setPosition(staticPosition + 32), [value, 32];
  }
  for (let i = 0; i < param.components.length; ++i) {
    let component = param.components[i], [data, consumed_] = decodeParameter2(cursor, component, {
      checksumAddress: checksumAddress2,
      staticPosition
    });
    value[hasUnnamedChild ? i : component?.name] = data, consumed += consumed_;
  }
  return [value, consumed];
}
function decodeString2(cursor, { staticPosition }) {
  let offset = toNumber2(cursor.readBytes(32)), start = staticPosition + offset;
  cursor.setPosition(start);
  let length = toNumber2(cursor.readBytes(32));
  if (length === 0)
    return cursor.setPosition(staticPosition + 32), ["", 32];
  let data = cursor.readBytes(length, 32), value = toString(trimLeft(data));
  return cursor.setPosition(staticPosition + 32), [value, 32];
}
function prepareParameters({ checksumAddress: checksumAddress2, parameters, values }) {
  let preparedParameters = [];
  for (let i = 0; i < parameters.length; i++)
    preparedParameters.push(prepareParameter({
      checksumAddress: checksumAddress2,
      parameter: parameters[i],
      value: values[i]
    }));
  return preparedParameters;
}
function prepareParameter({ checksumAddress: checksumAddress2 = !1, parameter: parameter_, value }) {
  let parameter = parameter_, arrayComponents = getArrayComponents2(parameter.type);
  if (arrayComponents) {
    let [length, type] = arrayComponents;
    return encodeArray(value, {
      checksumAddress: checksumAddress2,
      length,
      parameter: {
        ...parameter,
        type
      }
    });
  }
  if (parameter.type === "tuple")
    return encodeTuple(value, {
      checksumAddress: checksumAddress2,
      parameter
    });
  if (parameter.type === "address")
    return encodeAddress(value, {
      checksum: checksumAddress2
    });
  if (parameter.type === "bool")
    return encodeBoolean(value);
  if (parameter.type.startsWith("uint") || parameter.type.startsWith("int")) {
    let signed2 = parameter.type.startsWith("int"), [, , size4 = "256"] = integerRegex3.exec(parameter.type) ?? [];
    return encodeNumber(value, {
      signed: signed2,
      size: Number(size4)
    });
  }
  if (parameter.type.startsWith("bytes"))
    return encodeBytes2(value, { type: parameter.type });
  if (parameter.type === "string")
    return encodeString(value);
  throw new InvalidTypeError(parameter.type);
}
function encode2(preparedParameters) {
  let staticSize = 0;
  for (let i = 0; i < preparedParameters.length; i++) {
    let { dynamic, encoded } = preparedParameters[i];
    dynamic ? staticSize += 32 : staticSize += size3(encoded);
  }
  let staticParameters = [], dynamicParameters = [], dynamicSize = 0;
  for (let i = 0; i < preparedParameters.length; i++) {
    let { dynamic, encoded } = preparedParameters[i];
    dynamic ? (staticParameters.push(fromNumber(staticSize + dynamicSize, { size: 32 })), dynamicParameters.push(encoded), dynamicSize += size3(encoded)) : staticParameters.push(encoded);
  }
  return concat2(...staticParameters, ...dynamicParameters);
}
function encodeAddress(value, options) {
  let { checksum: checksum3 = !1 } = options;
  return assert4(value, { strict: checksum3 }), {
    dynamic: !1,
    encoded: padLeft(value.toLowerCase())
  };
}
function encodeArray(value, options) {
  let { checksumAddress: checksumAddress2, length, parameter } = options, dynamic = length === null;
  if (!Array.isArray(value))
    throw new InvalidArrayError2(value);
  if (!dynamic && value.length !== length)
    throw new ArrayLengthMismatchError({
      expectedLength: length,
      givenLength: value.length,
      type: `${parameter.type}[${length}]`
    });
  let dynamicChild = value.length === 0 && hasDynamicChild(parameter), preparedParameters = [];
  for (let i = 0; i < value.length; i++) {
    let preparedParam = prepareParameter({
      checksumAddress: checksumAddress2,
      parameter,
      value: value[i]
    });
    preparedParam.dynamic && (dynamicChild = !0), preparedParameters.push(preparedParam);
  }
  if (dynamic || dynamicChild) {
    let data = encode2(preparedParameters);
    if (dynamic) {
      let length2 = fromNumber(preparedParameters.length, { size: 32 });
      return {
        dynamic: !0,
        encoded: preparedParameters.length > 0 ? concat2(length2, data) : length2
      };
    }
    if (dynamicChild)
      return { dynamic: !0, encoded: data };
  }
  return {
    dynamic: !1,
    encoded: concat2(...preparedParameters.map(({ encoded }) => encoded))
  };
}
function encodeBytes2(value, { type }) {
  let [, parametersize] = type.split("bytes"), bytesSize = size3(value);
  if (!parametersize) {
    if (value.length % 2 !== 0)
      throw new InvalidLengthError(value);
    let value_ = value;
    return bytesSize % 32 !== 0 && (value_ = padRight2(value_, Math.ceil((value.length - 2) / 2 / 32) * 32)), {
      dynamic: !0,
      encoded: concat2(padLeft(fromNumber(bytesSize, { size: 32 })), value_)
    };
  }
  if (bytesSize !== Number.parseInt(parametersize, 10))
    throw new BytesSizeMismatchError2({
      expectedSize: Number.parseInt(parametersize, 10),
      value
    });
  if (value.length % 2 !== 0)
    throw new InvalidLengthError(value);
  return { dynamic: !1, encoded: padRight2(value) };
}
function encodeBoolean(value) {
  if (typeof value != "boolean")
    throw new BaseError3(`Invalid boolean value: "${value}" (type: ${typeof value}). Expected: \`true\` or \`false\`.`);
  return { dynamic: !1, encoded: padLeft(fromBoolean(value)) };
}
function encodeNumber(value, { signed: signed2, size: size4 }) {
  if (typeof size4 == "number") {
    let max = 2n ** (BigInt(size4) - (signed2 ? 1n : 0n)) - 1n, min = signed2 ? -max - 1n : 0n;
    if (value > max || value < min)
      throw new IntegerOutOfRangeError2({
        max: max.toString(),
        min: min.toString(),
        signed: signed2,
        size: size4 / 8,
        value: value.toString()
      });
  }
  return {
    dynamic: !1,
    encoded: fromNumber(value, {
      size: 32,
      signed: signed2
    })
  };
}
function encodeString(value) {
  let hexValue = fromString2(value), partsLength = Math.ceil(size3(hexValue) / 32), parts = [];
  for (let i = 0; i < partsLength; i++)
    parts.push(padRight2(slice3(hexValue, i * 32, (i + 1) * 32)));
  return {
    dynamic: !0,
    encoded: concat2(padRight2(fromNumber(size3(hexValue), { size: 32 })), ...parts)
  };
}
function encodeTuple(value, options) {
  let { checksumAddress: checksumAddress2, parameter } = options, dynamic = !1, preparedParameters = [];
  for (let i = 0; i < parameter.components.length; i++) {
    let param_ = parameter.components[i], index2 = Array.isArray(value) ? i : param_.name, preparedParam = prepareParameter({
      checksumAddress: checksumAddress2,
      parameter: param_,
      value: value[index2]
    });
    preparedParameters.push(preparedParam), preparedParam.dynamic && (dynamic = !0);
  }
  return {
    dynamic,
    encoded: dynamic ? encode2(preparedParameters) : concat2(...preparedParameters.map(({ encoded }) => encoded))
  };
}
function getArrayComponents2(type) {
  let matches = type.match(/^(.*)\[(\d+)?\]$/);
  return matches ? (
    // Return `null` if the array is dynamic.
    [matches[2] ? Number(matches[2]) : null, matches[1]]
  ) : void 0;
}
function hasDynamicChild(param) {
  let { type } = param;
  if (type === "string" || type === "bytes" || type.endsWith("[]"))
    return !0;
  if (type === "tuple")
    return param.components?.some(hasDynamicChild);
  let arrayComponents = getArrayComponents2(param.type);
  return !!(arrayComponents && hasDynamicChild({
    ...param,
    type: arrayComponents[1]
  }));
}
var sizeOfLength, sizeOfOffset, init_abiParameters = __esm({
  "node_modules/ox/_esm/core/internal/abiParameters.js"() {
    init_AbiParameters();
    init_Address();
    init_Bytes();
    init_Errors();
    init_Hex();
    init_Solidity();
    sizeOfLength = 32, sizeOfOffset = 32;
  }
});

// node_modules/ox/_esm/core/internal/cursor.js
function create(bytes, { recursiveReadLimit = 8192 } = {}) {
  let cursor = Object.create(staticCursor2);
  return cursor.bytes = bytes, cursor.dataView = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), cursor.positionReadCount = /* @__PURE__ */ new Map(), cursor.recursiveReadLimit = recursiveReadLimit, cursor.readSizeLimit = 32 * (bytes.length + recursiveReadLimit), cursor;
}
var staticCursor2, NegativeOffsetError2, PositionOutOfBoundsError2, ReadSizeLimitExceededError, RecursiveReadLimitExceededError2, init_cursor3 = __esm({
  "node_modules/ox/_esm/core/internal/cursor.js"() {
    init_Errors();
    staticCursor2 = {
      bytes: new Uint8Array(),
      dataView: new DataView(new ArrayBuffer(0)),
      position: 0,
      positionReadCount: /* @__PURE__ */ new Map(),
      readSize: 0,
      readSizeLimit: Number.POSITIVE_INFINITY,
      recursiveReadCount: 0,
      recursiveReadLimit: Number.POSITIVE_INFINITY,
      assertReadLimit() {
        if (this.recursiveReadCount >= this.recursiveReadLimit)
          throw new RecursiveReadLimitExceededError2({
            count: this.recursiveReadCount + 1,
            limit: this.recursiveReadLimit
          });
      },
      assertReadSize(length) {
        if (this.readSize += length, this.readSize > this.readSizeLimit)
          throw new ReadSizeLimitExceededError({
            limit: this.readSizeLimit,
            size: this.readSize
          });
      },
      assertPosition(position) {
        if (position < 0 || position > this.bytes.length - 1)
          throw new PositionOutOfBoundsError2({
            length: this.bytes.length,
            position
          });
      },
      decrementPosition(offset) {
        if (offset < 0)
          throw new NegativeOffsetError2({ offset });
        let position = this.position - offset;
        this.assertPosition(position), this.position = position;
      },
      getReadCount(position) {
        return this.positionReadCount.get(position || this.position) || 0;
      },
      incrementPosition(offset) {
        if (offset < 0)
          throw new NegativeOffsetError2({ offset });
        let position = this.position + offset;
        this.assertPosition(position), this.position = position;
      },
      inspectByte(position_) {
        let position = position_ ?? this.position;
        return this.assertPosition(position), this.bytes[position];
      },
      inspectBytes(length, position_) {
        let position = position_ ?? this.position;
        return this.assertPosition(position + length - 1), this.bytes.subarray(position, position + length);
      },
      inspectUint8(position_) {
        let position = position_ ?? this.position;
        return this.assertPosition(position), this.bytes[position];
      },
      inspectUint16(position_) {
        let position = position_ ?? this.position;
        return this.assertPosition(position + 1), this.dataView.getUint16(position);
      },
      inspectUint24(position_) {
        let position = position_ ?? this.position;
        return this.assertPosition(position + 2), (this.dataView.getUint16(position) << 8) + this.dataView.getUint8(position + 2);
      },
      inspectUint32(position_) {
        let position = position_ ?? this.position;
        return this.assertPosition(position + 3), this.dataView.getUint32(position);
      },
      pushByte(byte) {
        this.assertPosition(this.position), this.bytes[this.position] = byte, this.position++;
      },
      pushBytes(bytes) {
        this.assertPosition(this.position + bytes.length - 1), this.bytes.set(bytes, this.position), this.position += bytes.length;
      },
      pushUint8(value) {
        this.assertPosition(this.position), this.bytes[this.position] = value, this.position++;
      },
      pushUint16(value) {
        this.assertPosition(this.position + 1), this.dataView.setUint16(this.position, value), this.position += 2;
      },
      pushUint24(value) {
        this.assertPosition(this.position + 2), this.dataView.setUint16(this.position, value >> 8), this.dataView.setUint8(this.position + 2, value & 255), this.position += 3;
      },
      pushUint32(value) {
        this.assertPosition(this.position + 3), this.dataView.setUint32(this.position, value), this.position += 4;
      },
      readByte() {
        this.assertReadLimit(), this._touch();
        let value = this.inspectByte();
        return this.assertReadSize(1), this.position++, value;
      },
      readBytes(length, size4) {
        this.assertReadLimit(), this._touch();
        let value = this.inspectBytes(length);
        return this.assertReadSize(length), this.position += size4 ?? length, value;
      },
      readUint8() {
        this.assertReadLimit(), this._touch();
        let value = this.inspectUint8();
        return this.assertReadSize(1), this.position += 1, value;
      },
      readUint16() {
        this.assertReadLimit(), this._touch();
        let value = this.inspectUint16();
        return this.assertReadSize(2), this.position += 2, value;
      },
      readUint24() {
        this.assertReadLimit(), this._touch();
        let value = this.inspectUint24();
        return this.assertReadSize(3), this.position += 3, value;
      },
      readUint32() {
        this.assertReadLimit(), this._touch();
        let value = this.inspectUint32();
        return this.assertReadSize(4), this.position += 4, value;
      },
      get remaining() {
        return this.bytes.length - this.position;
      },
      setPosition(position) {
        let oldPosition = this.position;
        return this.assertPosition(position), this.position = position, () => this.position = oldPosition;
      },
      _touch() {
        if (this.recursiveReadLimit === Number.POSITIVE_INFINITY)
          return;
        let count = this.getReadCount();
        this.positionReadCount.set(this.position, count + 1), count > 0 && this.recursiveReadCount++;
      }
    };
    NegativeOffsetError2 = class extends BaseError3 {
      constructor({ offset }) {
        super(`Offset \`${offset}\` cannot be negative.`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Cursor.NegativeOffsetError"
        });
      }
    }, PositionOutOfBoundsError2 = class extends BaseError3 {
      constructor({ length, position }) {
        super(`Position \`${position}\` is out of bounds (\`0 < position < ${length}\`).`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Cursor.PositionOutOfBoundsError"
        });
      }
    }, ReadSizeLimitExceededError = class extends BaseError3 {
      constructor({ limit, size: size4 }) {
        super(`Read size limit of \`${limit}\` bytes exceeded (read size: \`${size4}\` bytes).`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Cursor.ReadSizeLimitExceededError"
        });
      }
    }, RecursiveReadLimitExceededError2 = class extends BaseError3 {
      constructor({ count, limit }) {
        super(`Recursive read limit of \`${limit}\` exceeded (recursive read count: \`${count}\`).`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Cursor.RecursiveReadLimitExceededError"
        });
      }
    };
  }
});

// node_modules/ox/_esm/core/AbiParameters.js
function decode(parameters, data, options = {}) {
  let { as = "Array", checksumAddress: checksumAddress2 = !1 } = options, bytes = typeof data == "string" ? fromHex(data) : data, cursor = create(bytes);
  if (size2(bytes) === 0 && parameters.length > 0)
    throw new ZeroDataError();
  if (size2(bytes) && size2(bytes) < 32)
    throw new DataSizeTooSmallError({
      data: typeof data == "string" ? data : fromBytes(data),
      parameters,
      size: size2(bytes)
    });
  let consumed = 0, values = as === "Array" ? [] : {};
  for (let i = 0; i < parameters.length; ++i) {
    let param = parameters[i];
    consumed < bytes.length && cursor.setPosition(consumed);
    let [data2, consumed_] = decodeParameter2(cursor, param, {
      checksumAddress: checksumAddress2,
      staticPosition: 0
    });
    consumed += consumed_, as === "Array" ? values.push(data2) : values[param.name ?? i] = data2;
  }
  return values;
}
function encode3(parameters, values, options) {
  let { checksumAddress: checksumAddress2 = !1 } = options ?? {};
  if (parameters.length !== values.length)
    throw new LengthMismatchError({
      expectedLength: parameters.length,
      givenLength: values.length
    });
  let preparedParameters = prepareParameters({
    checksumAddress: checksumAddress2,
    parameters,
    values
  }), data = encode2(preparedParameters);
  return data.length === 0 ? "0x" : data;
}
function encodePacked(types, values) {
  if (types.length !== values.length)
    throw new LengthMismatchError({
      expectedLength: types.length,
      givenLength: values.length
    });
  let data = [];
  for (let i = 0; i < types.length; i++) {
    let type = types[i], value = values[i];
    data.push(encodePacked.encode(type, value));
  }
  return concat2(...data);
}
function from5(parameters) {
  return Array.isArray(parameters) && typeof parameters[0] == "string" ? parseAbiParameters(parameters) : typeof parameters == "string" ? parseAbiParameters(parameters) : parameters;
}
var DataSizeTooSmallError, ZeroDataError, ArrayLengthMismatchError, BytesSizeMismatchError2, LengthMismatchError, InvalidArrayError2, InvalidTypeError, init_AbiParameters = __esm({
  "node_modules/ox/_esm/core/AbiParameters.js"() {
    init_exports();
    init_Address();
    init_Bytes();
    init_Errors();
    init_Hex();
    init_abiParameters();
    init_cursor3();
    init_Solidity();
    (function(encodePacked2) {
      function encode5(type, value, isArray = !1) {
        if (type === "address") {
          let address = value;
          return assert4(address), padLeft(address.toLowerCase(), isArray ? 32 : 0);
        }
        if (type === "string")
          return fromString2(value);
        if (type === "bytes")
          return value;
        if (type === "bool")
          return padLeft(fromBoolean(value), isArray ? 32 : 1);
        let intMatch = type.match(integerRegex3);
        if (intMatch) {
          let [_type, baseType, bits = "256"] = intMatch, size4 = Number.parseInt(bits, 10) / 8;
          return fromNumber(value, {
            size: isArray ? 32 : size4,
            signed: baseType === "int"
          });
        }
        let bytesMatch = type.match(bytesRegex3);
        if (bytesMatch) {
          let [_type, size4] = bytesMatch;
          if (Number.parseInt(size4, 10) !== (value.length - 2) / 2)
            throw new BytesSizeMismatchError2({
              expectedSize: Number.parseInt(size4, 10),
              value
            });
          return padRight2(value, isArray ? 32 : 0);
        }
        let arrayMatch = type.match(arrayRegex);
        if (arrayMatch && Array.isArray(value)) {
          let [_type, childType] = arrayMatch, data = [];
          for (let i = 0; i < value.length; i++)
            data.push(encode5(childType, value[i], !0));
          return data.length === 0 ? "0x" : concat2(...data);
        }
        throw new InvalidTypeError(type);
      }
      encodePacked2.encode = encode5;
    })(encodePacked || (encodePacked = {}));
    DataSizeTooSmallError = class extends BaseError3 {
      constructor({ data, parameters, size: size4 }) {
        super(`Data size of ${size4} bytes is too small for given parameters.`, {
          metaMessages: [
            `Params: (${formatAbiParameters(parameters)})`,
            `Data:   ${data} (${size4} bytes)`
          ]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "AbiParameters.DataSizeTooSmallError"
        });
      }
    }, ZeroDataError = class extends BaseError3 {
      constructor() {
        super('Cannot decode zero data ("0x") with ABI parameters.'), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "AbiParameters.ZeroDataError"
        });
      }
    }, ArrayLengthMismatchError = class extends BaseError3 {
      constructor({ expectedLength, givenLength, type }) {
        super(`Array length mismatch for type \`${type}\`. Expected: \`${expectedLength}\`. Given: \`${givenLength}\`.`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "AbiParameters.ArrayLengthMismatchError"
        });
      }
    }, BytesSizeMismatchError2 = class extends BaseError3 {
      constructor({ expectedSize, value }) {
        super(`Size of bytes "${value}" (bytes${size3(value)}) does not match expected size (bytes${expectedSize}).`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "AbiParameters.BytesSizeMismatchError"
        });
      }
    }, LengthMismatchError = class extends BaseError3 {
      constructor({ expectedLength, givenLength }) {
        super([
          "ABI encoding parameters/values length mismatch.",
          `Expected length (parameters): ${expectedLength}`,
          `Given length (values): ${givenLength}`
        ].join(`
`)), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "AbiParameters.LengthMismatchError"
        });
      }
    }, InvalidArrayError2 = class extends BaseError3 {
      constructor(value) {
        super(`Value \`${value}\` is not a valid array.`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "AbiParameters.InvalidArrayError"
        });
      }
    }, InvalidTypeError = class extends BaseError3 {
      constructor(type) {
        super(`Type \`${type}\` is not a valid ABI Type.`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "AbiParameters.InvalidTypeError"
        });
      }
    };
  }
});

// node_modules/ox/_esm/core/Rlp.js
function from6(value, options) {
  let { as } = options, encodable = getEncodable2(value), cursor = create(new Uint8Array(encodable.length));
  return encodable.encode(cursor), as === "Hex" ? fromBytes(cursor.bytes) : cursor.bytes;
}
function fromHex3(hex, options = {}) {
  let { as = "Hex" } = options;
  return from6(hex, { as });
}
function getEncodable2(bytes) {
  return Array.isArray(bytes) ? getEncodableList2(bytes.map((x) => getEncodable2(x))) : getEncodableBytes2(bytes);
}
function getEncodableList2(list) {
  let bodyLength = list.reduce((acc, x) => acc + x.length, 0), sizeOfBodyLength = getSizeOfLength2(bodyLength);
  return {
    length: bodyLength <= 55 ? 1 + bodyLength : 1 + sizeOfBodyLength + bodyLength,
    encode(cursor) {
      bodyLength <= 55 ? cursor.pushByte(192 + bodyLength) : (cursor.pushByte(247 + sizeOfBodyLength), sizeOfBodyLength === 1 ? cursor.pushUint8(bodyLength) : sizeOfBodyLength === 2 ? cursor.pushUint16(bodyLength) : sizeOfBodyLength === 3 ? cursor.pushUint24(bodyLength) : cursor.pushUint32(bodyLength));
      for (let { encode: encode5 } of list)
        encode5(cursor);
    }
  };
}
function getEncodableBytes2(bytesOrHex) {
  let bytes = typeof bytesOrHex == "string" ? fromHex(bytesOrHex) : bytesOrHex, sizeOfBytesLength = getSizeOfLength2(bytes.length);
  return {
    length: bytes.length === 1 && bytes[0] < 128 ? 1 : bytes.length <= 55 ? 1 + bytes.length : 1 + sizeOfBytesLength + bytes.length,
    encode(cursor) {
      bytes.length === 1 && bytes[0] < 128 ? cursor.pushBytes(bytes) : bytes.length <= 55 ? (cursor.pushByte(128 + bytes.length), cursor.pushBytes(bytes)) : (cursor.pushByte(183 + sizeOfBytesLength), sizeOfBytesLength === 1 ? cursor.pushUint8(bytes.length) : sizeOfBytesLength === 2 ? cursor.pushUint16(bytes.length) : sizeOfBytesLength === 3 ? cursor.pushUint24(bytes.length) : cursor.pushUint32(bytes.length), cursor.pushBytes(bytes));
    }
  };
}
function getSizeOfLength2(length) {
  if (length <= 255)
    return 1;
  if (length <= 65535)
    return 2;
  if (length <= 16777215)
    return 3;
  if (length <= 4294967295)
    return 4;
  throw new BaseError3("Length is too large.");
}
var init_Rlp = __esm({
  "node_modules/ox/_esm/core/Rlp.js"() {
    init_Bytes();
    init_Errors();
    init_Hex();
    init_cursor3();
  }
});

// node_modules/ox/_esm/core/Signature.js
function assert5(signature, options = {}) {
  let { recovered } = options;
  if (typeof signature.r > "u")
    throw new MissingPropertiesError({ signature });
  if (typeof signature.s > "u")
    throw new MissingPropertiesError({ signature });
  if (recovered && (signature.yParity === void 0 || signature.yParity === null))
    throw new MissingPropertiesError({ signature });
  if (signature.r < 0n || signature.r > maxUint2562)
    throw new InvalidRError({ value: signature.r });
  if (signature.s < 0n || signature.s > maxUint2562)
    throw new InvalidSError({ value: signature.s });
  if (signature.yParity !== void 0 && signature.yParity !== 0 && signature.yParity !== 1)
    throw new InvalidYParityError2({ value: signature.yParity });
}
function fromBytes4(signature) {
  return fromHex4(fromBytes(signature));
}
function fromHex4(signature) {
  if (signature.length !== 130 && signature.length !== 132)
    throw new InvalidSerializedSizeError2({ signature });
  let r = BigInt(slice3(signature, 0, 32)), s = BigInt(slice3(signature, 32, 64)), yParity = (() => {
    let yParity2 = +`0x${signature.slice(130)}`;
    if (!Number.isNaN(yParity2))
      try {
        return vToYParity(yParity2);
      } catch {
        throw new InvalidYParityError2({ value: yParity2 });
      }
  })();
  return typeof yParity > "u" ? {
    r,
    s
  } : {
    r,
    s,
    yParity
  };
}
function extract2(value) {
  if (!(typeof value.r > "u") && !(typeof value.s > "u"))
    return from7(value);
}
function from7(signature) {
  let signature_ = typeof signature == "string" ? fromHex4(signature) : signature instanceof Uint8Array ? fromBytes4(signature) : typeof signature.r == "string" ? fromRpc2(signature) : signature.v ? fromLegacy(signature) : {
    r: signature.r,
    s: signature.s,
    ...typeof signature.yParity < "u" ? { yParity: signature.yParity } : {}
  };
  return assert5(signature_), signature_;
}
function fromLegacy(signature) {
  return {
    r: signature.r,
    s: signature.s,
    yParity: vToYParity(signature.v)
  };
}
function fromRpc2(signature) {
  let yParity = (() => {
    let v = signature.v ? Number(signature.v) : void 0, yParity2 = signature.yParity ? Number(signature.yParity) : void 0;
    if (typeof v == "number" && typeof yParity2 != "number" && (yParity2 = vToYParity(v)), typeof yParity2 != "number")
      throw new InvalidYParityError2({ value: signature.yParity });
    return yParity2;
  })();
  return {
    r: BigInt(signature.r),
    s: BigInt(signature.s),
    yParity
  };
}
function vToYParity(v) {
  if (v === 0 || v === 27)
    return 0;
  if (v === 1 || v === 28)
    return 1;
  if (v >= 35)
    return v % 2 === 0 ? 1 : 0;
  throw new InvalidVError({ value: v });
}
var InvalidSerializedSizeError2, MissingPropertiesError, InvalidRError, InvalidSError, InvalidYParityError2, InvalidVError, init_Signature = __esm({
  "node_modules/ox/_esm/core/Signature.js"() {
    init_Errors();
    init_Hex();
    init_Json();
    init_Solidity();
    InvalidSerializedSizeError2 = class extends BaseError3 {
      constructor({ signature }) {
        super(`Value \`${signature}\` is an invalid signature size.`, {
          metaMessages: [
            "Expected: 64 bytes or 65 bytes.",
            `Received ${size3(from2(signature))} bytes.`
          ]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Signature.InvalidSerializedSizeError"
        });
      }
    }, MissingPropertiesError = class extends BaseError3 {
      constructor({ signature }) {
        super(`Signature \`${stringify2(signature)}\` is missing either an \`r\`, \`s\`, or \`yParity\` property.`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Signature.MissingPropertiesError"
        });
      }
    }, InvalidRError = class extends BaseError3 {
      constructor({ value }) {
        super(`Value \`${value}\` is an invalid r value. r must be a positive integer less than 2^256.`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Signature.InvalidRError"
        });
      }
    }, InvalidSError = class extends BaseError3 {
      constructor({ value }) {
        super(`Value \`${value}\` is an invalid s value. s must be a positive integer less than 2^256.`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Signature.InvalidSError"
        });
      }
    }, InvalidYParityError2 = class extends BaseError3 {
      constructor({ value }) {
        super(`Value \`${value}\` is an invalid y-parity value. Y-parity must be 0 or 1.`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Signature.InvalidYParityError"
        });
      }
    }, InvalidVError = class extends BaseError3 {
      constructor({ value }) {
        super(`Value \`${value}\` is an invalid v value. v must be 27, 28 or >=35.`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "Signature.InvalidVError"
        });
      }
    };
  }
});

// node_modules/ox/_esm/core/Authorization.js
function from8(authorization, options = {}) {
  return typeof authorization.chainId == "string" ? fromRpc3(authorization) : { ...authorization, ...options.signature };
}
function fromRpc3(authorization) {
  let { address, chainId, nonce } = authorization, signature = fromRpc2(authorization);
  return assert5({ r: signature.r, s: signature.s }), assertYParity(signature.yParity), {
    address,
    chainId: toChainId(chainId),
    nonce: BigInt(nonce),
    ...signature
  };
}
function getSignPayload(authorization) {
  return hash2(authorization, { presign: !0 });
}
function hash2(authorization, options = {}) {
  let { presign } = options;
  return keccak2562(concat2("0x05", fromHex3(toTuple(presign ? {
    address: authorization.address,
    chainId: authorization.chainId,
    nonce: authorization.nonce
  } : authorization))));
}
function toTuple(authorization) {
  let { address, chainId, nonce, r, s, yParity } = authorization, signature = extract2({ r, s });
  return signature && typeof yParity < "u" && assertYParity(yParity), [
    chainId ? fromNumber(chainId) : "0x",
    address,
    nonce ? fromNumber(nonce) : "0x",
    // EIP-7702 permits any `y_parity` below 2**8 in an authorization tuple, and a
    // tuple that fails recovery does not invalidate the transaction. Encode
    // `yParity` as is, so that serialization preserves the transaction hash.
    ...signature ? [
      yParity ? fromNumber(yParity, { size: 1 }) : "0x",
      signature.r === 0n ? "0x" : trimLeft2(fromNumber(signature.r)),
      signature.s === 0n ? "0x" : trimLeft2(fromNumber(signature.s))
    ] : []
  ];
}
function toChainId(chainId) {
  let value = Number(chainId);
  if (Number.isSafeInteger(value))
    return value;
  throw new IntegerOutOfRangeError2({
    max: `${Number.MAX_SAFE_INTEGER}`,
    min: "0",
    signed: !1,
    value: `${value}`
  });
}
function assertYParity(yParity) {
  if (!(Number.isInteger(yParity) && yParity >= 0 && yParity < 256))
    throw new IntegerOutOfRangeError2({
      max: "255",
      min: "0",
      signed: !1,
      size: 1,
      value: `${yParity}`
    });
}
var init_Authorization = __esm({
  "node_modules/ox/_esm/core/Authorization.js"() {
    init_Hash();
    init_Hex();
    init_Rlp();
    init_Signature();
  }
});

// node_modules/ox/_esm/core/Secp256k1.js
function recoverAddress2(options) {
  return fromPublicKey(recoverPublicKey2(options));
}
function recoverPublicKey2(options) {
  let { payload, signature } = options, { r, s, yParity } = signature, point = new secp256k1.Signature(BigInt(r), BigInt(s)).addRecoveryBit(yParity).recoverPublicKey(from2(payload).substring(2));
  return from3(point);
}
var fromSeedDomain, init_Secp256k1 = __esm({
  "node_modules/ox/_esm/core/Secp256k1.js"() {
    init_secp256k1();
    init_Address();
    init_Bytes();
    init_Hex();
    init_PublicKey();
    fromSeedDomain = fromString("ox.secp256k1.fromSeed.v1");
  }
});

// node_modules/ox/_esm/erc8010/SignatureErc8010.js
var SignatureErc8010_exports = {};
__export(SignatureErc8010_exports, {
  InvalidWrappedSignatureError: () => InvalidWrappedSignatureError,
  assert: () => assert6,
  from: () => from9,
  magicBytes: () => magicBytes,
  suffixParameters: () => suffixParameters,
  unwrap: () => unwrap,
  validate: () => validate4,
  wrap: () => wrap
});
function assert6(value) {
  if (typeof value == "string") {
    if (slice3(value, -32) !== magicBytes)
      throw new InvalidWrappedSignatureError(value);
  } else
    assert5(value.authorization);
}
function from9(value) {
  return typeof value == "string" ? unwrap(value) : value;
}
function unwrap(wrapped) {
  assert6(wrapped);
  let suffixLength = toNumber(slice3(wrapped, -64, -32)), suffix = slice3(wrapped, -suffixLength - 64, -64), signature = slice3(wrapped, 0, -suffixLength - 64), [auth, to, data] = decode(suffixParameters, suffix);
  return {
    authorization: from8({
      address: auth.delegation,
      chainId: Number(auth.chainId),
      nonce: auth.nonce,
      yParity: auth.yParity,
      r: auth.r,
      s: auth.s
    }),
    signature,
    ...data && data !== "0x" ? { data, to } : {}
  };
}
function wrap(value) {
  let { data, signature } = value;
  assert6(value);
  let self = recoverAddress2({
    payload: getSignPayload(value.authorization),
    signature: from7(value.authorization)
  }), suffix = encode3(suffixParameters, [
    {
      ...value.authorization,
      delegation: value.authorization.address,
      chainId: BigInt(value.authorization.chainId)
    },
    value.to ?? self,
    data ?? "0x"
  ]), suffixLength = fromNumber(size3(suffix), { size: 32 });
  return concat2(signature, suffix, suffixLength, magicBytes);
}
function validate4(value) {
  try {
    return assert6(value), !0;
  } catch {
    return !1;
  }
}
var magicBytes, suffixParameters, InvalidWrappedSignatureError, init_SignatureErc8010 = __esm({
  "node_modules/ox/_esm/erc8010/SignatureErc8010.js"() {
    init_AbiParameters();
    init_Authorization();
    init_Errors();
    init_Hex();
    init_Secp256k1();
    init_Signature();
    magicBytes = "0x8010801080108010801080108010801080108010801080108010801080108010", suffixParameters = from5("(uint256 chainId, address delegation, uint256 nonce, uint8 yParity, uint256 r, uint256 s), address to, bytes data");
    InvalidWrappedSignatureError = class extends BaseError3 {
      constructor(wrapped) {
        super(`Value \`${wrapped}\` is an invalid ERC-8010 wrapped signature.`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "SignatureErc8010.InvalidWrappedSignatureError"
        });
      }
    };
  }
});

// node_modules/ox/_esm/erc8010/index.js
var init_erc8010 = __esm({
  "node_modules/ox/_esm/erc8010/index.js"() {
    init_SignatureErc8010();
  }
});

// node_modules/viem/_esm/utils/unit/formatUnits.js
function formatUnits(value, decimals) {
  return format(value, decimals);
}
var init_formatUnits = __esm({
  "node_modules/viem/_esm/utils/unit/formatUnits.js"() {
    init_Value();
  }
});

// node_modules/viem/_esm/utils/index.js
var init_utils5 = __esm({
  "node_modules/viem/_esm/utils/index.js"() {
    init_encodeFunctionData();
    init_fromHex();
  }
});

// node_modules/viem/_esm/actions/public/getTransaction.js
async function getTransaction(client, { blockHash, blockNumber, blockTag: blockTag_, hash: hash3, index: index2, sender, nonce }) {
  let blockTag = blockTag_ || "latest", blockNumberHex = blockNumber !== void 0 ? numberToHex(blockNumber) : void 0, transaction = null;
  if (hash3 ? transaction = await client.request({
    method: "eth_getTransactionByHash",
    params: [hash3]
  }, { dedupe: !0 }) : blockHash ? transaction = await client.request({
    method: "eth_getTransactionByBlockHashAndIndex",
    params: [blockHash, numberToHex(index2)]
  }, { dedupe: !0 }) : (blockNumberHex || blockTag) && typeof index2 == "number" ? transaction = await client.request({
    method: "eth_getTransactionByBlockNumberAndIndex",
    params: [blockNumberHex || blockTag, numberToHex(index2)]
  }, { dedupe: !!blockNumberHex }) : sender && typeof nonce == "number" && (transaction = await client.request({
    method: "eth_getTransactionBySenderAndNonce",
    params: [sender, numberToHex(nonce)]
  }, { dedupe: !0 })), !transaction)
    throw new TransactionNotFoundError({
      blockHash,
      blockNumber,
      blockTag,
      hash: hash3,
      index: index2
    });
  return (client.chain?.formatters?.transaction?.format || formatTransaction)(transaction, "getTransaction");
}
var init_getTransaction = __esm({
  "node_modules/viem/_esm/actions/public/getTransaction.js"() {
    init_transaction();
    init_toHex();
    init_transaction2();
  }
});

// node_modules/viem/_esm/actions/public/getTransactionReceipt.js
async function getTransactionReceipt(client, { hash: hash3 }) {
  let receipt = await client.request({
    method: "eth_getTransactionReceipt",
    params: [hash3]
  }, { dedupe: !0 });
  if (!receipt)
    throw new TransactionReceiptNotFoundError({ hash: hash3 });
  return (client.chain?.formatters?.transactionReceipt?.format || formatTransactionReceipt)(receipt, "getTransactionReceipt");
}
var init_getTransactionReceipt = __esm({
  "node_modules/viem/_esm/actions/public/getTransactionReceipt.js"() {
    init_transaction();
    init_transactionReceipt();
  }
});

// node_modules/viem/_esm/actions/public/multicall.js
async function multicall(client, parameters) {
  let { account, authorizationList, allowFailure = !0, blockHash, blockNumber, blockOverrides, blockTag, requireCanonical, stateOverride } = parameters, contracts = parameters.contracts, batch = typeof client.batch?.multicall == "object" ? client.batch.multicall : {}, batchSize = parameters.batchSize ?? batch.batchSize ?? 1024, deployless = parameters.deployless ?? batch.deployless ?? !1, multicallAddress = (() => {
    if (parameters.multicallAddress)
      return parameters.multicallAddress;
    if (deployless)
      return null;
    if (client.chain)
      return getChainContractAddress({
        blockNumber,
        chain: client.chain,
        contract: "multicall3"
      });
    throw new Error("client chain not configured. multicallAddress is required.");
  })(), chunkedCalls = [[]], currentChunk = 0, currentChunkSize = 0;
  for (let i = 0; i < contracts.length; i++) {
    let { abi: abi2, address, args, functionName } = contracts[i];
    try {
      let callData = encodeFunctionData({ abi: abi2, args, functionName });
      currentChunkSize += (callData.length - 2) / 2, // Check if batching is enabled.
      batchSize > 0 && // Check if the current size of the batch exceeds the size limit.
      currentChunkSize > batchSize && // Check if the current chunk is not already empty.
      chunkedCalls[currentChunk].length > 0 && (currentChunk++, currentChunkSize = (callData.length - 2) / 2, chunkedCalls[currentChunk] = []), chunkedCalls[currentChunk].push({
        allowFailure: !0,
        callData,
        target: address
      });
    } catch (err) {
      let error = getContractError(err, {
        abi: abi2,
        address,
        args,
        docsPath: "/docs/contract/multicall",
        functionName,
        sender: account
      });
      if (!allowFailure)
        throw error;
      chunkedCalls[currentChunk].push({
        allowFailure: !0,
        callData: "0x",
        target: address
      });
    }
  }
  let batching = !!client.batch?.multicall, batches = batching ? chunkedCalls.flatMap((calls) => calls.map((call2) => [call2])) : chunkedCalls, aggregate3Results = await Promise.allSettled(batches.map((calls) => batching ? scheduleMulticall2(client, {
    account,
    authorizationList,
    batchSize,
    blockHash,
    blockNumber,
    blockOverrides,
    blockTag,
    call: calls[0],
    multicallAddress,
    requireCanonical,
    stateOverride
  }).then((result) => [result]) : getAction(client, readContract, "readContract")({
    ...multicallAddress === null ? { code: multicall3Bytecode } : { address: multicallAddress },
    abi: multicall3Abi,
    account,
    args: [calls],
    authorizationList,
    blockHash,
    blockNumber,
    blockOverrides,
    blockTag,
    functionName: "aggregate3",
    requireCanonical,
    stateOverride
  }))), results = [];
  for (let i = 0; i < aggregate3Results.length; i++) {
    let result = aggregate3Results[i];
    if (result.status === "rejected") {
      if (!allowFailure)
        throw result.reason;
      for (let j = 0; j < batches[i].length; j++)
        results.push({
          status: "failure",
          error: result.reason,
          result: void 0
        });
      continue;
    }
    let aggregate3Result = result.value;
    for (let j = 0; j < aggregate3Result.length; j++) {
      let { returnData, success } = aggregate3Result[j], { callData } = batches[i][j], { abi: abi2, address, functionName, args } = contracts[results.length];
      try {
        if (callData === "0x")
          throw new AbiDecodingZeroDataError();
        if (!success)
          throw new RawContractError({ data: returnData });
        let result2 = decodeFunctionResult({
          abi: abi2,
          args,
          data: returnData,
          functionName
        });
        results.push(allowFailure ? { result: result2, status: "success" } : result2);
      } catch (err) {
        let error = getContractError(err, {
          abi: abi2,
          address,
          args,
          docsPath: "/docs/contract/multicall",
          functionName
        });
        if (!allowFailure)
          throw error;
        results.push({ error, result: void 0, status: "failure" });
      }
    }
  }
  if (results.length !== contracts.length)
    throw new BaseError2("multicall results mismatch");
  return results;
}
async function scheduleMulticall2(client, parameters) {
  let { batchSize, call: call2, multicallAddress, ...rest } = parameters, { wait: wait2 = 0 } = typeof client.batch?.multicall == "object" ? client.batch.multicall : {}, { schedule } = createBatchScheduler({
    id: stringify(["multicall", client.uid, batchSize, multicallAddress, rest]),
    wait: wait2,
    getSize: ({ callData }) => (callData.length - 2) / 2,
    shouldSplitBatch: (size4) => batchSize !== 0 && size4 > batchSize,
    fn: (calls) => getAction(client, readContract, "readContract")({
      ...multicallAddress === null ? { code: multicall3Bytecode } : { address: multicallAddress },
      ...rest,
      abi: multicall3Abi,
      args: [calls],
      functionName: "aggregate3"
    })
  }), [result] = await schedule(call2);
  return result;
}
var init_multicall = __esm({
  "node_modules/viem/_esm/actions/public/multicall.js"() {
    init_abis();
    init_contracts();
    init_abi();
    init_base();
    init_contract();
    init_decodeFunctionResult();
    init_encodeFunctionData();
    init_getChainContractAddress();
    init_getContractError();
    init_getAction();
    init_createBatchScheduler();
    init_stringify();
    init_readContract();
  }
});

// node_modules/ox/_esm/core/internal/abiItem.js
function normalizeSignature2(signature) {
  let active = !0, current = "", level = 0, result = "", valid = !1;
  for (let i = 0; i < signature.length; i++) {
    let char = signature[i];
    if (["(", ")", ","].includes(char) && (active = !0), char === "(" && level++, char === ")" && level--, !!active) {
      if (level === 0) {
        if (char === " " && ["event", "function", "error", ""].includes(result))
          result = "";
        else if (result += char, char === ")") {
          valid = !0;
          break;
        }
        continue;
      }
      if (char === " ") {
        !current.endsWith(",") && !current.endsWith("(") && (current = "", active = !1);
        continue;
      }
      result += char, current += char;
    }
  }
  if (!valid)
    throw new BaseError3("Unable to normalize signature.");
  return result;
}
function isArgOfType2(arg, abiParameter) {
  let argType = typeof arg, abiParameterType = abiParameter.type;
  switch (abiParameterType) {
    case "address":
      return validate3(arg, { strict: !1 });
    case "bool":
      return argType === "boolean";
    case "function":
      return argType === "string";
    case "string":
      return argType === "string";
    default: {
      if (abiParameterType === "tuple" && "components" in abiParameter)
        return Object.values(abiParameter.components).every((component, index2) => argType === "object" && isArgOfType2(getComponentValue2(arg, component, index2), component));
      let integerMatch = integerTypeRegex.exec(abiParameterType);
      if (integerMatch) {
        if (typeof arg != "bigint" && typeof arg != "number" || typeof arg == "number" && !Number.isInteger(arg))
          return !1;
        let signed2 = abiParameterType.startsWith("int"), bits = Number.parseInt(integerMatch[1] ?? "256", 10), max = 2n ** (BigInt(bits) - (signed2 ? 1n : 0n)) - 1n, min = signed2 ? -max - 1n : 0n;
        return arg >= min && arg <= max;
      }
      if (fixedBytesTypeRegex.test(abiParameterType)) {
        if (typeof arg != "string" && !(arg instanceof Uint8Array))
          return !1;
        let bytes = abiParameterType.slice(5);
        return bytes ? arg instanceof Uint8Array ? arg.length === Number.parseInt(bytes, 10) : validate2(arg) ? size3(arg) === Number.parseInt(bytes, 10) : !1 : arg instanceof Uint8Array || validate2(arg);
      }
      let arrayComponents = getArrayComponents2(abiParameterType);
      if (arrayComponents) {
        let [length, type] = arrayComponents;
        return Array.isArray(arg) && (length === null || arg.length === length) && arg.every((x) => isArgOfType2(x, {
          ...abiParameter,
          type
        }));
      }
      return !1;
    }
  }
}
function getAmbiguousTypes2(sourceParameters, targetParameters, args) {
  for (let parameterIndex in sourceParameters) {
    let sourceParameter = sourceParameters[parameterIndex], targetParameter = targetParameters[parameterIndex];
    if (!targetParameter)
      continue;
    if (sourceParameter.type === "tuple" && targetParameter.type === "tuple" && "components" in sourceParameter && "components" in targetParameter) {
      let value2 = args[parameterIndex], types2 = getAmbiguousTypes2(sourceParameter.components, targetParameter.components, sourceParameter.components.map((component, index2) => getComponentValue2(value2, component, index2)));
      if (types2)
        return types2;
      continue;
    }
    let sourceArray = getArrayComponents2(sourceParameter.type), targetArray = getArrayComponents2(targetParameter.type);
    if (sourceArray && targetArray) {
      let types2 = getAmbiguousTypes2([
        {
          ...sourceParameter,
          type: sourceArray[1]
        }
      ], [
        {
          ...targetParameter,
          type: targetArray[1]
        }
      ], [args[parameterIndex]?.[0]]);
      if (types2)
        return types2;
      if (sourceArray[1] === targetArray[1] && sourceParameter.type !== targetParameter.type)
        return [sourceParameter.type, targetParameter.type];
      continue;
    }
    let types = [sourceParameter.type, targetParameter.type], value = args[parameterIndex];
    if (types.includes("address") && (types.includes("string") || types.includes("bytes")) ? value === void 0 || validate3(value, { strict: !1 }) : sourceParameter.type !== targetParameter.type)
      return types;
  }
}
function getComponentValue2(arg, component, index2) {
  return Array.isArray(arg) ? arg[index2] : arg?.[component.name];
}
var integerTypeRegex, fixedBytesTypeRegex, init_abiItem2 = __esm({
  "node_modules/ox/_esm/core/internal/abiItem.js"() {
    init_Address();
    init_Errors();
    init_Hex();
    init_abiParameters();
    integerTypeRegex = /^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/, fixedBytesTypeRegex = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/;
  }
});

// node_modules/ox/_esm/core/AbiItem.js
function from10(abiItem, options = {}) {
  let { prepare = !0 } = options, item = Array.isArray(abiItem) ? parseAbiItem(abiItem) : typeof abiItem == "string" ? parseAbiItem(abiItem) : abiItem;
  return {
    ...item,
    ...prepare ? { hash: getSignatureHash(item) } : {}
  };
}
function fromAbi(abi2, name, options) {
  let { args = [], prepare = !0 } = options ?? {}, isSelector = validate2(name, { strict: !1 }), abiItems = abi2.filter((abiItem2) => isSelector ? abiItem2.type === "function" || abiItem2.type === "error" ? getSelector(abiItem2) === slice3(name, 0, 4) : abiItem2.type === "event" ? getSignatureHash(abiItem2) === name : !1 : "name" in abiItem2 && abiItem2.name === name);
  if (abiItems.length === 0)
    throw new NotFoundError({ name });
  if (abiItems.length === 1)
    return {
      ...abiItems[0],
      ...prepare ? { hash: getSignatureHash(abiItems[0]) } : {}
    };
  let matchedAbiItem, zeroArgAbiItem;
  for (let abiItem2 of abiItems) {
    if (!("inputs" in abiItem2))
      continue;
    if (!args || args.length === 0) {
      !zeroArgAbiItem && (!abiItem2.inputs || abiItem2.inputs.length === 0) && (zeroArgAbiItem = abiItem2);
      continue;
    }
    if (!abiItem2.inputs || abiItem2.inputs.length === 0 || abiItem2.inputs.length !== args.length)
      continue;
    if (args.every((arg, index2) => {
      let abiParameter = "inputs" in abiItem2 && abiItem2.inputs[index2];
      return abiParameter ? isArgOfType2(arg, abiParameter) : !1;
    })) {
      if (matchedAbiItem && "inputs" in matchedAbiItem && matchedAbiItem.inputs) {
        let ambiguousTypes = getAmbiguousTypes2(abiItem2.inputs, matchedAbiItem.inputs, args);
        if (ambiguousTypes)
          throw new AmbiguityError({
            abiItem: abiItem2,
            type: ambiguousTypes[0]
          }, {
            abiItem: matchedAbiItem,
            type: ambiguousTypes[1]
          });
      }
      matchedAbiItem = abiItem2;
    }
  }
  let abiItem = (() => {
    if (matchedAbiItem)
      return matchedAbiItem;
    let chosen = zeroArgAbiItem ?? abiItems[0], overloads = abiItems.filter((item) => item !== chosen);
    return { ...chosen, overloads };
  })();
  if (!abiItem)
    throw new NotFoundError({ name });
  return {
    ...abiItem,
    ...prepare ? { hash: getSignatureHash(abiItem) } : {}
  };
}
function getSelector(...parameters) {
  let abiItem = (() => {
    if (Array.isArray(parameters[0])) {
      let [abi2, name] = parameters;
      return fromAbi(abi2, name);
    }
    return parameters[0];
  })();
  return slice3(getSignatureHash(abiItem), 0, 4);
}
function getSignature(...parameters) {
  let abiItem = (() => {
    if (Array.isArray(parameters[0])) {
      let [abi2, name] = parameters;
      return fromAbi(abi2, name);
    }
    return parameters[0];
  })(), signature = typeof abiItem == "string" ? abiItem : formatAbiItem(abiItem);
  return normalizeSignature2(signature);
}
function getSignatureHash(...parameters) {
  let abiItem = (() => {
    if (Array.isArray(parameters[0])) {
      let [abi2, name] = parameters;
      return fromAbi(abi2, name);
    }
    return parameters[0];
  })();
  if (typeof abiItem != "string" && "hash" in abiItem && abiItem.hash)
    return abiItem.hash;
  let signature = getSignature(abiItem), cached = caches.signatureHash.get(signature);
  if (cached)
    return cached;
  let hash3 = keccak2562(fromString2(signature));
  return caches.signatureHash.set(signature, hash3), hash3;
}
var AmbiguityError, NotFoundError, init_AbiItem = __esm({
  "node_modules/ox/_esm/core/AbiItem.js"() {
    init_exports();
    init_Errors();
    init_Hash();
    init_Hex();
    init_abiItem2();
    init_caches();
    AmbiguityError = class extends BaseError3 {
      constructor(x, y) {
        super("Found ambiguous types in overloaded ABI Items.", {
          metaMessages: [
            // TODO: abitype to add support for signature-formatted ABI items.
            `\`${x.type}\` in \`${normalizeSignature2(formatAbiItem(x.abiItem))}\`, and`,
            `\`${y.type}\` in \`${normalizeSignature2(formatAbiItem(y.abiItem))}\``,
            "",
            "These types encode differently and cannot be distinguished at runtime.",
            "Remove one of the ambiguous items in the ABI."
          ]
        }), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "AbiItem.AmbiguityError"
        });
      }
    }, NotFoundError = class extends BaseError3 {
      constructor({ name, data, type = "item" }) {
        let selector = name ? ` with name "${name}"` : data ? ` with data "${data}"` : "";
        super(`ABI ${type}${selector} not found.`), Object.defineProperty(this, "name", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: "AbiItem.NotFoundError"
        });
      }
    };
  }
});

// node_modules/ox/_esm/core/AbiEvent.js
function from12(abiEvent, options = {}) {
  return from10(abiEvent, options);
}
function getSelector2(abiItem) {
  return getSignatureHash(abiItem);
}
var init_AbiEvent = __esm({
  "node_modules/ox/_esm/core/AbiEvent.js"() {
    init_AbiItem();
  }
});

// node_modules/viem/_esm/constants/address.js
var ethAddress, zeroAddress, init_address2 = __esm({
  "node_modules/viem/_esm/constants/address.js"() {
    ethAddress = "0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee", zeroAddress = "0x0000000000000000000000000000000000000000";
  }
});

// node_modules/viem/_esm/actions/public/watchBlockNumber.js
function watchBlockNumber(client, { emitOnBegin = !1, emitMissed: emitMissed_, onBlockNumber, onError, poll: poll_, pollingInterval = client.pollingInterval }) {
  let enablePolling = typeof poll_ < "u" ? poll_ : shouldPoll(client), blockTime = client.chain?.blockTime, emitMissed = emitMissed_ ?? (blockTime !== void 0 && pollingInterval > blockTime / 2), prevBlockNumber;
  return enablePolling ? (() => {
    let observerId = stringify([
      "watchBlockNumber",
      client.uid,
      emitOnBegin,
      emitMissed,
      pollingInterval
    ]);
    return observe(observerId, { onBlockNumber, onError }, (emit) => poll(async () => {
      try {
        let blockNumber = await getAction(client, getBlockNumber, "getBlockNumber")({ cacheTime: 0 });
        if (prevBlockNumber !== void 0) {
          if (blockNumber === prevBlockNumber)
            return;
          if (blockNumber - prevBlockNumber > 1 && emitMissed)
            for (let i = prevBlockNumber + 1n; i < blockNumber; i++)
              emit.onBlockNumber(i, prevBlockNumber), prevBlockNumber = i;
        }
        (prevBlockNumber === void 0 || blockNumber > prevBlockNumber) && (emit.onBlockNumber(blockNumber, prevBlockNumber), prevBlockNumber = blockNumber);
      } catch (err) {
        emit.onError?.(err);
      }
    }, {
      emitOnBegin,
      interval: pollingInterval
    }));
  })() : (() => {
    let observerId = stringify([
      "watchBlockNumber",
      client.uid,
      emitOnBegin,
      emitMissed
    ]);
    return observe(observerId, { onBlockNumber, onError }, (emit) => {
      let active = !0, unsubscribe = () => active = !1;
      return (async () => {
        try {
          let transport = getSubscriptionTransport(client), { unsubscribe: unsubscribe_ } = await transport.subscribe({
            params: ["newHeads"],
            onData(data) {
              if (!active)
                return;
              let blockNumber = hexToBigInt(data.result?.number);
              emit.onBlockNumber(blockNumber, prevBlockNumber), prevBlockNumber = blockNumber;
            },
            onError(error) {
              emit.onError?.(error);
            }
          });
          unsubscribe = unsubscribe_, active || unsubscribe();
        } catch (err) {
          onError?.(err);
        }
      })(), () => unsubscribe();
    });
  })();
}
var init_watchBlockNumber = __esm({
  "node_modules/viem/_esm/actions/public/watchBlockNumber.js"() {
    init_fromHex();
    init_getAction();
    init_observe();
    init_poll();
    init_stringify();
    init_getBlockNumber();
    init_watchTransport();
  }
});

// node_modules/viem/_esm/actions/public/waitForTransactionReceipt.js
async function waitForTransactionReceipt(client, parameters) {
  let {
    checkReplacement = client.chain?.supportsTransactionReplacementDetection ?? !0,
    confirmations = 1,
    hash: hash3,
    onReplaced,
    retryCount = 6,
    retryDelay = ({ count }) => ~~(1 << count) * 200,
    // exponential backoff
    signal,
    timeout = 18e4
  } = parameters;
  if (signal?.aborted)
    throw getAbortError(signal);
  let replacement = client.chain?.transactionReplacement?.getKey ? void 0 : parameters.replacement, getReplacementKey = (transaction2) => client.chain?.transactionReplacement?.getKey?.(transaction2) ?? String(transaction2.nonce), pollingInterval = parameters.pollingInterval ? parameters.pollingInterval : client.chain?.experimental_preconfirmationTime ? client.chain.experimental_preconfirmationTime : client.pollingInterval, observerId = stringify([
    "waitForTransactionReceipt",
    client.uid,
    hash3,
    // Concurrent calls with different behavior-defining options must not
    // share an observer: the first call's polling closure decides timeout,
    // confirmations, polling interval and replacement checks for everyone.
    {
      checkReplacement,
      confirmations,
      pollingInterval,
      replacement,
      retryCount,
      // A cancellable wait polls on its own, so aborting it cannot stop
      // polling for another caller.
      signal: signal ? uid() : void 0,
      timeout
    }
  ]), transaction, receipt, replacementResponse, retrying = !1, latest, _unobserve, _unwatch, timedOut2 = !1, { promise, resolve, reject } = withResolvers(), timer = timeout ? setTimeout(() => {
    timedOut2 = !0, _unobserve?.(), listenersCache.get(observerId)?.length || (_unwatch?.(), latest = void 0), reject(new WaitForTransactionReceiptTimeoutError({ hash: hash3 }));
  }, timeout) : void 0, onAbort = () => {
    clearTimeout(timer), _unwatch?.(), _unobserve?.(), reject(getAbortError(signal));
  };
  return signal?.addEventListener("abort", onAbort, { once: !0 }), _unobserve = observe(observerId, { onReplaced, resolve, reject }, async (emit) => {
    if (receipt = await getAction(client, getTransactionReceipt, "getTransactionReceipt")({ hash: hash3 }).catch(() => {
    }), signal?.aborted)
      return;
    if (receipt && confirmations <= 1) {
      clearTimeout(timer), emit.resolve(receipt), _unobserve?.();
      return;
    }
    if (timedOut2 && !listenersCache.get(observerId)?.length)
      return;
    let handleBlock = async (blockNumber_) => {
      let done = (fn) => {
        latest = void 0, clearTimeout(timer), _unwatch?.(), fn(), _unobserve?.();
      }, blockNumber = blockNumber_;
      try {
        if (receipt) {
          if (confirmations > 1 && (!receipt.blockNumber || blockNumber - receipt.blockNumber + 1n < confirmations))
            return;
          let receipt_ = await getAction(client, getTransactionReceipt, "getTransactionReceipt")({ hash: receipt.transactionHash }).catch((error) => error instanceof TransactionReceiptNotFoundError ? null : void 0);
          if (receipt_ === void 0)
            return;
          if (!receipt_) {
            receipt = void 0, replacementResponse || (transaction = void 0), replacementResponse = void 0;
            return;
          }
          if (receipt = receipt_, confirmations > 1 && (!receipt_.blockNumber || blockNumber - receipt_.blockNumber + 1n < confirmations))
            return;
          let replacement2 = replacementResponse;
          replacement2 && (replacement2.transaction.blockHash !== receipt_.blockHash && (replacement2.transaction = await getAction(client, getTransaction, "getTransaction")({ hash: receipt_.transactionHash })), replacement2.transactionReceipt = receipt_), done(() => {
            replacement2 && emit.onReplaced?.(replacement2), emit.resolve(receipt_);
          });
          return;
        }
        if (checkReplacement && !transaction && (retrying = !0, await withRetry(async () => {
          transaction = await getAction(client, getTransaction, "getTransaction")({ hash: hash3 }), transaction.blockNumber && (blockNumber = transaction.blockNumber);
        }, {
          delay: retryDelay,
          retryCount,
          signal,
          // A dropped transaction does not reappear, so a known
          // sender and nonce are looked up without the retries.
          shouldRetry: ({ error }) => !(replacement && error instanceof TransactionNotFoundError)
        }), retrying = !1), receipt = await getAction(client, getTransactionReceipt, "getTransactionReceipt")({ hash: hash3 }), confirmations > 1 && (!receipt.blockNumber || blockNumber - receipt.blockNumber + 1n < confirmations))
          return;
        done(() => emit.resolve(receipt));
      } catch (err) {
        if (err instanceof TransactionNotFoundError || err instanceof TransactionReceiptNotFoundError) {
          retrying = !1;
          let replaced = transaction ?? (checkReplacement && replacement ? {
            ...replacement,
            hash: hash3.toLowerCase()
          } : void 0);
          if (!replaced || replaced.blockNumber)
            return;
          try {
            if (!transaction) {
              retrying = !0;
              let found = await getAction(client, getTransaction, "getTransaction")({
                nonce: replaced.nonce,
                sender: replaced.from
              }).catch((error) => {
                (error instanceof MethodNotFoundRpcError || error instanceof MethodNotSupportedRpcError) && (transaction = replaced);
              });
              if (retrying = !1, found?.hash.toLowerCase() === replaced.hash) {
                transaction = found;
                return;
              }
              if (found) {
                let replacementReceipt = await getAction(client, getTransactionReceipt, "getTransactionReceipt")({ hash: found.hash }).catch((error) => {
                  if (!(error instanceof TransactionReceiptNotFoundError))
                    throw error;
                });
                if (!replacementReceipt || (receipt = replacementReceipt, replacementResponse = {
                  reason: client.chain?.transactionReplacement?.getReason?.({
                    replaced,
                    replacement: found
                  }) ?? getReplacementReason(replaced, found),
                  replacedTransaction: replaced,
                  transaction: found,
                  transactionReceipt: receipt
                }, confirmations > 1 && (!receipt.blockNumber || blockNumber - receipt.blockNumber + 1n < confirmations)))
                  return;
                done(() => {
                  emit.onReplaced?.(replacementResponse), emit.resolve(receipt);
                });
                return;
              }
            }
            retrying = !0;
            let block = await withRetry(() => getAction(client, getBlock, "getBlock")({
              blockNumber,
              includeTransactions: !0
            }), {
              delay: retryDelay,
              retryCount,
              signal,
              shouldRetry: ({ error }) => error instanceof BlockNotFoundError
            });
            retrying = !1;
            let replacedKey = getReplacementKey(replaced), replacementTransaction = block.transactions.find((candidate) => isAddressEqual(candidate.from, replaced.from) && candidate.hash !== replaced.hash && getReplacementKey(candidate) === replacedKey);
            if (!replacementTransaction || (receipt = await getAction(client, getTransactionReceipt, "getTransactionReceipt")({
              hash: replacementTransaction.hash
            }), replacementResponse = {
              reason: client.chain?.transactionReplacement?.getReason?.({
                replaced,
                replacement: replacementTransaction
              }) ?? getReplacementReason(replaced, replacementTransaction),
              replacedTransaction: replaced,
              transaction: replacementTransaction,
              transactionReceipt: receipt
            }, confirmations > 1 && (!receipt.blockNumber || blockNumber - receipt.blockNumber + 1n < confirmations)))
              return;
            done(() => {
              emit.onReplaced?.(replacementResponse), emit.resolve(receipt);
            });
          } catch (err_) {
            done(() => emit.reject(err_));
          }
        } else
          done(() => emit.reject(err));
      }
    };
    _unwatch = getAction(client, watchBlockNumber, "watchBlockNumber")({
      emitMissed: !0,
      emitOnBegin: !0,
      poll: !0,
      pollingInterval,
      async onBlockNumber(blockNumber) {
        if (!listenersCache.get(observerId)?.length) {
          _unwatch?.();
          return;
        }
        for (latest = blockNumber; latest !== void 0 && !retrying; ) {
          let next = latest;
          latest = void 0, await handleBlock(next);
        }
      }
    }), unwatchers.set(observerId, _unwatch);
  }), promise.finally(() => {
    signal?.removeEventListener("abort", onAbort), clearTimeout(timer), _unobserve?.(), !listenersCache.get(observerId)?.length && (unwatchers.get(observerId)?.(), unwatchers.delete(observerId));
  });
}
function getReplacementReason(replaced, replacement) {
  return (replacement.to && replaced.to ? isAddressEqual(replacement.to, replaced.to) : replacement.to === replaced.to) && replacement.value === replaced.value && replacement.input === replaced.input ? "repriced" : replacement.from === replacement.to && replacement.value === 0n ? "cancelled" : "replaced";
}
var unwatchers, init_waitForTransactionReceipt = __esm({
  "node_modules/viem/_esm/actions/public/waitForTransactionReceipt.js"() {
    init_block();
    init_rpc();
    init_transaction();
    init_utils3();
    init_isAddressEqual();
    init_getAction();
    init_observe();
    init_withResolvers();
    init_withRetry();
    init_stringify();
    init_uid();
    init_getBlock();
    init_getTransaction();
    init_getTransactionReceipt();
    init_watchBlockNumber();
    unwatchers = /* @__PURE__ */ new Map();
  }
});

// node_modules/viem/_esm/actions/token/internal.js
function toAmount(amount, decimals) {
  return { amount, decimals, formatted: formatUnits(amount, decimals) };
}
function resolveToken(client, parameters) {
  let { decimals, token } = parameters, declared = findDeclaredToken(client, token);
  if (declared)
    return {
      address: declared.address,
      decimals: decimals ?? declared.decimals
    };
  if (isAddress(token, { strict: !1 }))
    return {
      address: token,
      decimals: decimals ?? inferDecimals(client, token)
    };
  throw new Error(`Token "${token}" is not a declared ERC-20 token on the client's \`tokens\` array (with an address for the client's chain), and is not a valid address.`);
}
function findDeclaredToken(client, token) {
  let tokens = client.tokens, chainId = client.chain?.id;
  if (!tokens || chainId === void 0)
    return;
  let bySymbol = findTokenBySymbol(tokens, token);
  if (bySymbol)
    return resolveTokenForChain(bySymbol, chainId);
  if (isAddress(token, { strict: !1 }))
    for (let token_ of tokens) {
      let resolved = resolveTokenForChain(token_, chainId);
      if (resolved && isAddressEqual(resolved.address, token))
        return resolved;
    }
}
function resolveTokenForChain(token, chainId) {
  if (token.addresses[chainId])
    return token(chainId);
}
function findTokenBySymbol(tokens, symbol) {
  let lowerSymbol = symbol.toLowerCase();
  for (let token of tokens)
    if (token.symbol?.toLowerCase() === lowerSymbol)
      return token;
}
function inferDecimals(client, address) {
  let tokens = client.tokens, chainId = client.chain?.id;
  if (tokens && chainId !== void 0)
    for (let token of tokens) {
      let resolved = resolveTokenForChain(token, chainId);
      if (resolved && isAddressEqual(resolved.address, address))
        return resolved.decimals;
    }
}
async function resolveTokenWithDecimals(client, parameters) {
  let { address, decimals } = resolveToken(client, parameters);
  return decimals !== void 0 ? { address, decimals } : {
    address,
    decimals: await readContract(client, {
      abi: erc20Abi,
      address,
      functionName: "decimals"
    })
  };
}
function defineCall(call2) {
  return {
    ...call2,
    data: encodeFunctionData(call2),
    to: call2.address
  };
}
var init_internal = __esm({
  "node_modules/viem/_esm/actions/token/internal.js"() {
    init_abis();
    init_isAddress();
    init_isAddressEqual();
    init_utils5();
    init_formatUnits();
    init_readContract();
  }
});

// node_modules/viem/_esm/actions/wallet/sendRawTransactionSync.js
async function sendRawTransactionSync(client, { serializedTransaction, throwOnReceiptRevert, timeout }) {
  let receipt = await client.request({
    method: "eth_sendRawTransactionSync",
    params: timeout ? [serializedTransaction, timeout] : [serializedTransaction]
  }, { retryCount: 0 }), formatted = (client.chain?.formatters?.transactionReceipt?.format || formatTransactionReceipt)(receipt);
  if (formatted.status === "reverted" && throwOnReceiptRevert)
    throw new TransactionReceiptRevertedError({ receipt: formatted });
  return formatted;
}
var init_sendRawTransactionSync = __esm({
  "node_modules/viem/_esm/actions/wallet/sendRawTransactionSync.js"() {
    init_transaction();
    init_transactionReceipt();
  }
});

// src/cli.ts
import { readFileSync } from "node:fs";

// node_modules/viem/_esm/index.js
init_exports();

// node_modules/viem/_esm/clients/createClient.js
init_parseAccount();
init_uid();
function createClient(parameters) {
  let { batch, chain, ccipRead, dataSuffix, key = "base", name = "Base Client", tokens, type = "base" } = parameters, experimental_blockTag = parameters.experimental_blockTag ?? (typeof chain?.experimental_preconfirmationTime == "number" ? "pending" : void 0), blockTime = chain?.blockTime ?? 12e3, defaultPollingInterval = Math.min(Math.max(Math.floor(blockTime / 2), 500), 4e3), pollingInterval = parameters.pollingInterval ?? defaultPollingInterval, cacheTime = parameters.cacheTime ?? Math.min(pollingInterval, Math.floor(blockTime / 2)), account = parameters.account ? parseAccount(parameters.account) : void 0, { config, request, value } = parameters.transport({
    account,
    chain,
    pollingInterval
  }), transport = { ...config, ...value }, client = {
    account,
    batch,
    cacheTime,
    ccipRead,
    chain,
    dataSuffix,
    key,
    name,
    pollingInterval,
    request,
    tokens,
    transport,
    type,
    uid: uid(),
    ...experimental_blockTag ? { experimental_blockTag } : {}
  };
  return decorate(client);
}
var scopes_builtin = /* @__PURE__ */ new WeakSet(), scopeId = 0;
function decorate(client) {
  function extend(base, extensions) {
    return (extendFn) => {
      let extended = extendFn(base);
      for (let key in client)
        key !== "scope" && delete extended[key];
      let combined = { ...base, ...extended };
      for (let key in extended) {
        let a = base[key], b = extended[key];
        isPlainObject(a) && isPlainObject(b) && (combined[key] = { ...a, ...b });
      }
      let next = [...extensions, extendFn], { scope: scope_combined } = combined;
      return Object.assign(combined, {
        extend: extend(combined, next),
        scope: typeof scope_combined == "function" && scopes_builtin.has(scope_combined) ? scope(next) : scope_combined
      });
    };
  }
  function scope(extensions) {
    let scopes = /* @__PURE__ */ new WeakMap(), fn = (options = {}) => {
      let cached = options.signal && scopes.get(options.signal);
      if (cached)
        return cached;
      let id = `scope.${scopeId++}`, controller = new AbortController(), { signal } = options;
      signal?.aborted ? controller.abort(signal.reason) : signal?.addEventListener("abort", () => controller.abort(signal.reason), {
        once: !0
      });
      let request = (args, options_request) => client.request(args, {
        ...options_request,
        signal: options_request?.signal ?? controller.signal,
        // The request `uid` keys in-flight request deduplication.
        uid: options_request?.uid ?? id
      }), scoped = extensions.reduce((base, extendFn) => base.extend(extendFn), decorate({ ...client, request, uid: id }));
      return signal && scopes.set(signal, scoped), scoped;
    };
    return scopes_builtin.add(fn), fn;
  }
  return Object.assign(client, {
    extend: extend(client, []),
    scope: scope([])
  });
}
function isPlainObject(value) {
  if (typeof value != "object" || value === null)
    return !1;
  let prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}
function bindActionDecorators(client, action) {
  let wrapped = (parameters = {}) => action(client, parameters);
  for (let key of [
    "call",
    "calls",
    "callWithPeriod",
    "estimateGas",
    "prepare",
    "prepareRecipient",
    "predict",
    "simulate"
  ])
    if (Object.hasOwn(action, key)) {
      let helper = action[key];
      wrapped[key] = (args = {}) => helper.length === 1 ? helper(args) : helper(client, args);
    }
  for (let key of ["extractEvent", "extractEvents"])
    Object.hasOwn(action, key) && (wrapped[key] = action[key]);
  return wrapped;
}

// node_modules/viem/_esm/actions/ens/getEnsAddress.js
init_abis();
init_decodeFunctionResult();
init_encodeFunctionData();
init_getAddress();
init_getChainContractAddress();
init_pad();
init_size();
init_trim();
init_toHex();

// node_modules/viem/_esm/utils/ens/errors.js
init_base();
init_contract();
function isNullUniversalResolverError(err) {
  if (!(err instanceof BaseError2))
    return !1;
  let cause = err.walk((e) => e instanceof ContractFunctionRevertedError);
  return cause instanceof ContractFunctionRevertedError ? cause.data?.errorName === "HttpError" || cause.data?.errorName === "ResolverError" || cause.data?.errorName === "ResolverNotContract" || cause.data?.errorName === "ResolverNotFound" || cause.data?.errorName === "ReverseAddressMismatch" || cause.data?.errorName === "UnsupportedResolverProfile" : !1;
}

// node_modules/viem/_esm/actions/ens/getEnsAddress.js
init_localBatchGatewayRequest();

// node_modules/viem/_esm/utils/ens/namehash.js
init_concat();
init_toBytes();
init_toHex();
init_keccak256();

// node_modules/viem/_esm/utils/ens/encodedLabelToLabelhash.js
init_isHex();
function encodedLabelToLabelhash(label) {
  if (label.length !== 66 || label.indexOf("[") !== 0 || label.indexOf("]") !== 65)
    return null;
  let hash3 = `0x${label.slice(1, 65)}`;
  return isHex(hash3) ? hash3 : null;
}

// node_modules/viem/_esm/utils/ens/namehash.js
function namehash(name) {
  let result = new Uint8Array(32).fill(0);
  if (!name)
    return bytesToHex(result);
  let labels = name.split(".");
  for (let i = labels.length - 1; i >= 0; i -= 1) {
    let hashFromEncodedLabel = encodedLabelToLabelhash(labels[i]), hashed = hashFromEncodedLabel ? toBytes(hashFromEncodedLabel) : keccak256(stringToBytes(labels[i]), "bytes");
    result = keccak256(concat([result, hashed]), "bytes");
  }
  return bytesToHex(result);
}

// node_modules/viem/_esm/utils/ens/packetToBytes.js
init_toBytes();

// node_modules/viem/_esm/utils/ens/encodeLabelhash.js
function encodeLabelhash(hash3) {
  return `[${hash3.slice(2)}]`;
}

// node_modules/viem/_esm/utils/ens/labelhash.js
init_toBytes();
init_toHex();
init_keccak256();
function labelhash(label) {
  let result = new Uint8Array(32).fill(0);
  return label ? encodedLabelToLabelhash(label) || keccak256(stringToBytes(label)) : bytesToHex(result);
}

// node_modules/viem/_esm/utils/ens/packetToBytes.js
function packetToBytes(packet) {
  let value = packet.replace(/^\.|\.$/gm, "");
  if (value.length === 0)
    return new Uint8Array(1);
  let bytes = new Uint8Array(stringToBytes(value).byteLength + 2), offset = 0, list = value.split(".");
  for (let i = 0; i < list.length; i++) {
    let encoded = stringToBytes(list[i]);
    encoded.byteLength > 255 && (encoded = stringToBytes(encodeLabelhash(labelhash(list[i])))), bytes[offset] = encoded.length, bytes.set(encoded, offset + 1), offset += encoded.length + 1;
  }
  return bytes.byteLength !== offset + 1 ? bytes.slice(0, offset + 1) : bytes;
}

// node_modules/viem/_esm/actions/ens/getEnsAddress.js
init_getAction();
init_readContract();
async function getEnsAddress(client, parameters) {
  let { blockNumber, blockTag, coinType, name, gatewayUrls, strict } = parameters, { chain } = client, universalResolverAddress = (() => {
    if (parameters.universalResolverAddress)
      return parameters.universalResolverAddress;
    if (!chain)
      throw new Error("client chain not configured. universalResolverAddress is required.");
    return getChainContractAddress({
      blockNumber,
      chain,
      contract: "ensUniversalResolver"
    });
  })(), tlds = chain?.ensTlds;
  if (tlds && !tlds.some((tld) => name.endsWith(tld)))
    return null;
  let args = coinType != null ? [namehash(name), BigInt(coinType)] : [namehash(name)];
  try {
    let functionData = encodeFunctionData({
      abi: addressResolverAbi,
      functionName: "addr",
      args
    }), readContractParameters = {
      address: universalResolverAddress,
      abi: universalResolverResolveAbi,
      functionName: "resolveWithGateways",
      args: [
        toHex(packetToBytes(name)),
        functionData,
        gatewayUrls ?? [localBatchGatewayUrl]
      ],
      blockNumber,
      blockTag
    }, res = await getAction(client, readContract, "readContract")(readContractParameters);
    if (res[0] === "0x")
      return null;
    let address = decodeAddress2({ coinType, data: res[0], args });
    return address === "0x" || trim(address) === "0x00" ? null : address;
  } catch (err) {
    if (strict)
      throw err;
    if (isNullUniversalResolverError(err))
      return null;
    throw err;
  }
}
function decodeAddress2({ coinType, data, args }) {
  try {
    return decodeFunctionResult({
      abi: addressResolverAbi,
      args,
      functionName: "addr",
      data
    });
  } catch (err) {
    if (coinType == null)
      throw err;
    let addressSize = 20, abiWordSize = 32, address = trim(data), addressLength = size(address), dataSize = size(data);
    if ((coinType === 60n || coinType >= 0x80000000n && coinType <= 0xffffffffn) && (dataSize === addressSize || dataSize === abiWordSize) && addressLength < addressSize)
      return getAddress(pad(address, { size: addressSize }));
    if (addressLength === addressSize)
      return getAddress(address);
    throw err;
  }
}

// node_modules/viem/_esm/utils/ens/avatar/parseAvatarRecord.js
init_Base64();

// node_modules/viem/_esm/utils/ens/avatar/utils.js
init_Base64();
init_readContract();

// node_modules/viem/_esm/errors/ens.js
init_base();
var EnsAvatarInvalidMetadataError = class extends BaseError2 {
  constructor({ data }) {
    super("Unable to extract image from metadata. The metadata may be malformed or invalid.", {
      metaMessages: [
        "- Metadata must be a JSON object with at least an `image`, `image_url` or `image_data` property.",
        "",
        `Provided data: ${JSON.stringify(data)}`
      ],
      name: "EnsAvatarInvalidMetadataError"
    });
  }
}, EnsAvatarInvalidNftUriError = class extends BaseError2 {
  constructor({ reason }) {
    super(`ENS NFT avatar URI is invalid. ${reason}`, {
      name: "EnsAvatarInvalidNftUriError"
    });
  }
}, EnsAvatarUriResolutionError = class extends BaseError2 {
  constructor({ uri }) {
    super(`Unable to resolve ENS avatar URI "${uri}". The URI may be malformed, invalid, or does not respond with a valid image.`, { name: "EnsAvatarUriResolutionError" });
  }
}, EnsAvatarUnsupportedNamespaceError = class extends BaseError2 {
  constructor({ namespace }) {
    super(`ENS NFT avatar namespace "${namespace}" is not supported. Must be "erc721" or "erc1155".`, { name: "EnsAvatarUnsupportedNamespaceError" });
  }
};

// node_modules/viem/_esm/utils/ens/avatar/utils.js
init_request();
init_toHex();
init_http();
init_withTimeout();
var networkRegex = /(?<protocol>https?:\/\/[^/]*|ipfs:\/|ipns:\/|ar:\/)?(?<root>\/)?(?<subpath>ipfs\/|ipns\/)?(?<target>[\w\-.]+)(?<subtarget>\/.*)?/, ipfsHashRegex = /^(Qm[1-9A-HJ-NP-Za-km-z]{44,}|b[A-Za-z2-7]{58,}|B[A-Z2-7]{58,}|z[1-9A-HJ-NP-Za-km-z]{48,}|F[0-9A-F]{50,})(\/(?<target>[\w\-.]+))?(?<subtarget>\/.*)?$/, base64Regex = /^data:([a-zA-Z\-/+]*);base64,([^"].*)/, dataURIRegex = /^data:([a-zA-Z\-/+]*)?(;[a-zA-Z0-9].*?)?(,)/, fetchTimeout = 1e4, maxMetadataBytes = 10485760;
async function isImageUri(uri, { timeout = fetchTimeout } = {}) {
  try {
    let res = await withTimeout(({ signal }) => fetch(uri, { method: "HEAD", ...signal ? { signal } : {} }), {
      errorInstance: new TimeoutError({ body: {}, url: uri }),
      signal: !0,
      timeout
    });
    return res.status === 200 ? res.headers.get("content-type")?.startsWith("image/") : !1;
  } catch (error) {
    return error instanceof TimeoutError || typeof error == "object" && typeof error.response < "u" || !Object.hasOwn(globalThis, "Image") ? !1 : new Promise((resolve) => {
      let img = new Image();
      img.onload = () => {
        resolve(!0);
      }, img.onerror = () => {
        resolve(!1);
      }, img.src = uri;
    });
  }
}
function getGateway(custom, defaultGateway) {
  return custom ? custom.endsWith("/") ? custom.slice(0, -1) : custom : defaultGateway;
}
function resolveAvatarUri({ uri, gatewayUrls }) {
  let isEncoded = base64Regex.test(uri);
  if (isEncoded)
    return { uri, isOnChain: !0, isEncoded };
  let ipfsGateway = getGateway(gatewayUrls?.ipfs, "https://ipfs.io"), arweaveGateway = getGateway(gatewayUrls?.arweave, "https://arweave.net"), networkRegexMatch = uri.match(networkRegex), { protocol, subpath, target, subtarget = "" } = networkRegexMatch?.groups || {}, isIPNS = protocol === "ipns:/" || subpath === "ipns/", isIPFS = protocol === "ipfs:/" || subpath === "ipfs/" || ipfsHashRegex.test(uri);
  if (uri.startsWith("http") && !isIPNS && !isIPFS) {
    let replacedUri = uri;
    return gatewayUrls?.arweave && (replacedUri = uri.replace(/https:\/\/arweave.net/g, arweaveGateway)), { uri: replacedUri, isOnChain: !1, isEncoded: !1 };
  }
  if ((isIPNS || isIPFS) && target)
    return {
      uri: `${ipfsGateway}/${isIPNS ? "ipns" : "ipfs"}/${target}${subtarget}`,
      isOnChain: !1,
      isEncoded: !1
    };
  if (protocol === "ar:/" && target)
    return {
      uri: `${arweaveGateway}/${target}${subtarget || ""}`,
      isOnChain: !1,
      isEncoded: !1
    };
  let parsedUri = uri.replace(dataURIRegex, "");
  if (parsedUri.startsWith("<svg") && (parsedUri = `data:image/svg+xml;base64,${fromString3(parsedUri)}`), parsedUri.startsWith("data:") || parsedUri.startsWith("{"))
    return {
      uri: parsedUri,
      isOnChain: !0,
      isEncoded: !1
    };
  throw new EnsAvatarUriResolutionError({ uri });
}
function getJsonImage(data) {
  if (typeof data != "object" || !("image" in data) && !("image_url" in data) && !("image_data" in data))
    throw new EnsAvatarInvalidMetadataError({ data });
  return data.image || data.image_url || data.image_data;
}
async function getMetadataAvatarUri({ gatewayUrls, timeout = fetchTimeout, uri }) {
  try {
    let body = await withTimeout(async ({ signal }) => {
      let response = await fetch(uri, signal ? { signal } : {});
      return readResponseBody(response, {
        maxResponseBodySize: maxMetadataBytes
      });
    }, {
      errorInstance: new TimeoutError({ body: {}, url: uri }),
      signal: !0,
      timeout
    });
    return await parseAvatarUri({
      gatewayUrls,
      uri: getJsonImage(JSON.parse(body))
    });
  } catch {
    throw new EnsAvatarUriResolutionError({ uri });
  }
}
async function parseAvatarUri({ gatewayUrls, uri }) {
  let { uri: resolvedURI, isOnChain } = resolveAvatarUri({ uri, gatewayUrls });
  if (isOnChain || await isImageUri(resolvedURI))
    return resolvedURI;
  throw new EnsAvatarUriResolutionError({ uri });
}
function parseNftUri(uri_) {
  let uri = uri_;
  uri.startsWith("did:nft:") && (uri = uri.replace("did:nft:", "").replace(/_/g, "/"));
  let [reference, asset_namespace, tokenID] = uri.split("/"), [eip_namespace, chainID] = reference.split(":"), [erc_namespace, contractAddress] = asset_namespace.split(":");
  if (!eip_namespace || eip_namespace.toLowerCase() !== "eip155")
    throw new EnsAvatarInvalidNftUriError({ reason: "Only EIP-155 supported" });
  if (!chainID)
    throw new EnsAvatarInvalidNftUriError({ reason: "Chain ID not found" });
  if (!contractAddress)
    throw new EnsAvatarInvalidNftUriError({
      reason: "Contract address not found"
    });
  if (!tokenID)
    throw new EnsAvatarInvalidNftUriError({ reason: "Token ID not found" });
  if (!erc_namespace)
    throw new EnsAvatarInvalidNftUriError({ reason: "ERC namespace not found" });
  return {
    chainID: Number.parseInt(chainID, 10),
    namespace: erc_namespace.toLowerCase(),
    contractAddress,
    tokenID
  };
}
async function getNftTokenUri(client, { nft }) {
  if (nft.namespace === "erc721")
    return readContract(client, {
      address: nft.contractAddress,
      abi: [
        {
          name: "tokenURI",
          type: "function",
          stateMutability: "view",
          inputs: [{ name: "tokenId", type: "uint256" }],
          outputs: [{ name: "", type: "string" }]
        }
      ],
      functionName: "tokenURI",
      args: [BigInt(nft.tokenID)]
    });
  if (nft.namespace === "erc1155")
    return readContract(client, {
      address: nft.contractAddress,
      abi: [
        {
          name: "uri",
          type: "function",
          stateMutability: "view",
          inputs: [{ name: "_id", type: "uint256" }],
          outputs: [{ name: "", type: "string" }]
        }
      ],
      functionName: "uri",
      args: [BigInt(nft.tokenID)]
    });
  throw new EnsAvatarUnsupportedNamespaceError({ namespace: nft.namespace });
}
function getNftMetadataUri({ nft, uri }) {
  let tokenId = nft.namespace === "erc1155" ? numberToHex(BigInt(nft.tokenID), { size: 32 }).slice(2) : nft.tokenID;
  return uri.replace(/(?:0x)?{id}/, tokenId);
}

// node_modules/viem/_esm/utils/ens/avatar/parseAvatarRecord.js
async function parseAvatarRecord(client, { gatewayUrls, record }) {
  return /eip155:/i.test(record) ? parseNftAvatarUri(client, { gatewayUrls, record }) : parseAvatarUri({ uri: record, gatewayUrls });
}
async function parseNftAvatarUri(client, { gatewayUrls, record }) {
  let nft = parseNftUri(record), nftUri = await getNftTokenUri(client, { nft }), { uri: resolvedNftUri, isOnChain, isEncoded } = resolveAvatarUri({ uri: nftUri, gatewayUrls });
  if (isOnChain && (resolvedNftUri.includes("data:application/json;base64,") || resolvedNftUri.startsWith("{"))) {
    let encodedJson = isEncoded ? (
      // if it is encoded, decode it
      toString2(resolvedNftUri.replace("data:application/json;base64,", "").replace(/\s/g, ""))
    ) : (
      // if it isn't encoded assume it is a JSON string, but it could be anything (it will error if it is)
      resolvedNftUri
    ), decoded = JSON.parse(encodedJson);
    return parseAvatarUri({ uri: getJsonImage(decoded), gatewayUrls });
  }
  return getMetadataAvatarUri({
    gatewayUrls,
    uri: getNftMetadataUri({ nft, uri: resolvedNftUri })
  });
}

// node_modules/viem/_esm/actions/ens/getEnsAvatar.js
init_getAction();

// node_modules/viem/_esm/actions/ens/getEnsText.js
init_abis();
init_decodeFunctionResult();
init_encodeFunctionData();
init_getChainContractAddress();
init_toHex();
init_localBatchGatewayRequest();
init_getAction();
init_readContract();
async function getEnsText(client, parameters) {
  let { blockNumber, blockTag, key, name, gatewayUrls, strict } = parameters, { chain } = client, universalResolverAddress = (() => {
    if (parameters.universalResolverAddress)
      return parameters.universalResolverAddress;
    if (!chain)
      throw new Error("client chain not configured. universalResolverAddress is required.");
    return getChainContractAddress({
      blockNumber,
      chain,
      contract: "ensUniversalResolver"
    });
  })(), tlds = chain?.ensTlds;
  if (tlds && !tlds.some((tld) => name.endsWith(tld)))
    return null;
  try {
    let readContractParameters = {
      address: universalResolverAddress,
      abi: universalResolverResolveAbi,
      args: [
        toHex(packetToBytes(name)),
        encodeFunctionData({
          abi: textResolverAbi,
          functionName: "text",
          args: [namehash(name), key]
        }),
        gatewayUrls ?? [localBatchGatewayUrl]
      ],
      functionName: "resolveWithGateways",
      blockNumber,
      blockTag
    }, res = await getAction(client, readContract, "readContract")(readContractParameters);
    if (res[0] === "0x")
      return null;
    let record = decodeFunctionResult({
      abi: textResolverAbi,
      functionName: "text",
      data: res[0]
    });
    return record === "" ? null : record;
  } catch (err) {
    if (strict)
      throw err;
    if (isNullUniversalResolverError(err))
      return null;
    throw err;
  }
}

// node_modules/viem/_esm/actions/ens/getEnsAvatar.js
async function getEnsAvatar(client, { blockNumber, blockTag, assetGatewayUrls, name, gatewayUrls, strict, universalResolverAddress }) {
  let record = await getAction(client, getEnsText, "getEnsText")({
    blockNumber,
    blockTag,
    key: "avatar",
    name,
    universalResolverAddress,
    gatewayUrls,
    strict
  });
  if (!record)
    return null;
  try {
    return await parseAvatarRecord(client, {
      record,
      gatewayUrls: assetGatewayUrls
    });
  } catch {
    return null;
  }
}

// node_modules/viem/_esm/actions/ens/getEnsName.js
init_abis();
init_getChainContractAddress();
init_localBatchGatewayRequest();
init_getAction();
init_readContract();
async function getEnsName(client, parameters) {
  let { address, blockNumber, blockTag, coinType = 60n, gatewayUrls, strict } = parameters, { chain } = client, universalResolverAddress = (() => {
    if (parameters.universalResolverAddress)
      return parameters.universalResolverAddress;
    if (!chain)
      throw new Error("client chain not configured. universalResolverAddress is required.");
    return getChainContractAddress({
      blockNumber,
      chain,
      contract: "ensUniversalResolver"
    });
  })();
  try {
    let readContractParameters = {
      address: universalResolverAddress,
      abi: universalResolverReverseAbi,
      args: [address, coinType, gatewayUrls ?? [localBatchGatewayUrl]],
      functionName: "reverseWithGateways",
      blockNumber,
      blockTag
    }, readContractAction = getAction(client, readContract, "readContract"), [name] = await readContractAction(readContractParameters);
    return name || null;
  } catch (err) {
    if (strict)
      throw err;
    if (isNullUniversalResolverError(err))
      return null;
    throw err;
  }
}

// node_modules/viem/_esm/actions/ens/getEnsResolver.js
init_getChainContractAddress();
init_toHex();
init_getAction();
init_readContract();
async function getEnsResolver(client, parameters) {
  let { blockNumber, blockTag, name } = parameters, { chain } = client, universalResolverAddress = (() => {
    if (parameters.universalResolverAddress)
      return parameters.universalResolverAddress;
    if (!chain)
      throw new Error("client chain not configured. universalResolverAddress is required.");
    return getChainContractAddress({
      blockNumber,
      chain,
      contract: "ensUniversalResolver"
    });
  })(), tlds = chain?.ensTlds;
  if (tlds && !tlds.some((tld) => name.endsWith(tld)))
    throw new Error(`${name} is not a valid ENS TLD (${tlds?.join(", ")}) for chain "${chain.name}" (id: ${chain.id}).`);
  let [resolverAddress] = await getAction(client, readContract, "readContract")({
    address: universalResolverAddress,
    abi: [
      {
        inputs: [{ type: "bytes" }],
        name: "findResolver",
        outputs: [
          { type: "address" },
          { type: "bytes32" },
          { type: "uint256" }
        ],
        stateMutability: "view",
        type: "function"
      }
    ],
    functionName: "findResolver",
    args: [toHex(packetToBytes(name))],
    blockNumber,
    blockTag
  });
  return resolverAddress;
}

// node_modules/viem/_esm/clients/decorators/public.js
init_call();

// node_modules/viem/_esm/actions/public/createAccessList.js
init_parseAccount();
init_base();
init_toHex();
init_getCallError();
init_extract();
init_transactionRequest();
init_assertRequest();
async function createAccessList(client, args) {
  let { account: account_ = client.account, blockNumber, blockTag = "latest", blobs, data, gas, gasPrice, maxFeePerBlobGas, maxFeePerGas, maxPriorityFeePerGas, to, value, ...rest } = args, account = account_ ? parseAccount(account_) : void 0;
  try {
    assertRequest(args);
    let block = (typeof blockNumber == "bigint" ? numberToHex(blockNumber) : void 0) || blockTag, chainFormat = client.chain?.formatters?.transactionRequest?.format, request = (chainFormat || formatTransactionRequest)({
      // Pick out extra data that might exist on the chain's transaction request type.
      ...extract(rest, { format: chainFormat }),
      account,
      blobs,
      data,
      gas,
      gasPrice,
      maxFeePerBlobGas,
      maxFeePerGas,
      maxPriorityFeePerGas,
      to,
      value
    }, "createAccessList"), response = await client.request({
      method: "eth_createAccessList",
      params: [request, block]
    });
    if (response.error)
      throw new BaseError2(response.error, { details: response.error });
    return {
      accessList: response.accessList,
      gasUsed: BigInt(response.gasUsed)
    };
  } catch (err) {
    throw getCallError(err, {
      ...args,
      account,
      chain: client.chain
    });
  }
}

// node_modules/viem/_esm/actions/public/createBlockFilter.js
init_createFilterRequestScope();
async function createBlockFilter(client) {
  let getRequest = createFilterRequestScope(client, {
    method: "eth_newBlockFilter"
  }), id = await client.request({
    method: "eth_newBlockFilter"
  });
  return { id, request: getRequest(id), type: "block" };
}

// node_modules/viem/_esm/clients/decorators/public.js
init_createContractEventFilter();

// node_modules/viem/_esm/actions/public/createEventFilter.js
init_toHex();
init_createFilterRequestScope();
init_encodeEventFilterTopics();
async function createEventFilter(client, { address, args, event, events: events_, fromBlock, strict, toBlock } = {}) {
  let events = events_ ?? (event ? [event] : void 0), getRequest = createFilterRequestScope(client, {
    method: "eth_newFilter"
  }), topics = encodeEventFilterTopics({ args, event, events: events_ }), id = await client.request({
    method: "eth_newFilter",
    params: [
      {
        address,
        fromBlock: typeof fromBlock == "bigint" ? numberToHex(fromBlock) : fromBlock,
        toBlock: typeof toBlock == "bigint" ? numberToHex(toBlock) : toBlock,
        ...topics.length ? { topics } : {}
      }
    ]
  });
  return {
    abi: events,
    args,
    eventName: event ? event.name : void 0,
    fromBlock,
    id,
    request: getRequest(id),
    strict: !!strict,
    toBlock,
    type: "event"
  };
}

// node_modules/viem/_esm/actions/public/createPendingTransactionFilter.js
init_createFilterRequestScope();
async function createPendingTransactionFilter(client) {
  let getRequest = createFilterRequestScope(client, {
    method: "eth_newPendingTransactionFilter"
  }), id = await client.request({
    method: "eth_newPendingTransactionFilter"
  });
  return { id, request: getRequest(id), type: "transaction" };
}

// node_modules/viem/_esm/clients/decorators/public.js
init_estimateContractGas();
init_estimateFeesPerGas();
init_estimateGas2();
init_estimateMaxPriorityFeePerGas();
init_fillTransaction();

// node_modules/viem/_esm/actions/public/getBalance.js
init_abis();
init_decodeFunctionResult();
init_encodeFunctionData();
init_formatBlockParameter();
init_getAction();
init_call();
async function getBalance(client, { address, blockHash, blockNumber, blockTag = client.experimental_blockTag ?? "latest", requireCanonical }) {
  let block = formatBlockParameter({
    blockHash,
    blockNumber,
    blockTag,
    requireCanonical
  });
  if (client.batch?.multicall && client.chain?.contracts?.multicall3) {
    let multicall3Address = client.chain.contracts.multicall3.address, calldata = encodeFunctionData({
      abi: multicall3Abi,
      functionName: "getEthBalance",
      args: [address]
    }), { data } = await getAction(client, call, "call")({
      to: multicall3Address,
      data: calldata,
      blockHash,
      blockNumber,
      blockTag,
      requireCanonical
    });
    return decodeFunctionResult({
      abi: multicall3Abi,
      functionName: "getEthBalance",
      args: [address],
      data: data || "0x"
    });
  }
  let balance = await client.request({
    method: "eth_getBalance",
    params: [address, block]
  });
  return BigInt(balance);
}

// node_modules/viem/_esm/actions/public/getBlobBaseFee.js
async function getBlobBaseFee(client) {
  let baseFee = await client.request({
    method: "eth_blobBaseFee"
  });
  return BigInt(baseFee);
}

// node_modules/viem/_esm/clients/decorators/public.js
init_getBlock();
init_getBlockNumber();

// node_modules/viem/_esm/actions/public/getBlockReceipts.js
init_block();
init_toHex();
init_transactionReceipt();
async function getBlockReceipts(client, { blockHash, blockNumber, blockTag = client.experimental_blockTag ?? "latest" } = {}) {
  let blockNumberHex = blockNumber !== void 0 ? numberToHex(blockNumber) : void 0, receipts = await client.request({
    method: "eth_getBlockReceipts",
    params: [blockHash || blockNumberHex || blockTag]
  }, { dedupe: !!(blockHash || blockNumberHex) });
  if (!receipts)
    throw new BlockNotFoundError({ blockHash, blockNumber });
  let format2 = client.chain?.formatters?.transactionReceipt?.format || formatTransactionReceipt;
  return receipts.map((receipt) => format2(receipt, "getBlockReceipts"));
}

// node_modules/viem/_esm/actions/public/getBlockTransactionCount.js
init_fromHex();
init_toHex();
async function getBlockTransactionCount(client, { blockHash, blockNumber, blockTag = "latest" } = {}) {
  let blockNumberHex = blockNumber !== void 0 ? numberToHex(blockNumber) : void 0, count;
  return blockHash ? count = await client.request({
    method: "eth_getBlockTransactionCountByHash",
    params: [blockHash]
  }, { dedupe: !0 }) : count = await client.request({
    method: "eth_getBlockTransactionCountByNumber",
    params: [blockNumberHex || blockTag]
  }, { dedupe: !!blockNumberHex }), hexToNumber(count);
}

// node_modules/viem/_esm/clients/decorators/public.js
init_getChainId();

// node_modules/viem/_esm/actions/public/getCode.js
init_formatBlockParameter();
async function getCode(client, { address, blockHash, blockNumber, blockTag = "latest", requireCanonical }) {
  let block = formatBlockParameter({
    blockHash,
    blockNumber,
    blockTag,
    requireCanonical
  }), hex = await client.request({
    method: "eth_getCode",
    params: [address, block]
  }, {
    dedupe: typeof blockNumber == "bigint" || blockHash !== void 0
  });
  if (hex !== "0x")
    return hex;
}

// node_modules/viem/_esm/clients/decorators/public.js
init_getContractEvents();

// node_modules/viem/_esm/actions/public/getDelegation.js
init_getAddress();
init_size();
init_slice();
init_getAction();
async function getDelegation(client, { address, blockNumber, blockTag = "latest" }) {
  let code = await getAction(client, getCode, "getCode")({
    address,
    ...blockNumber !== void 0 ? { blockNumber } : { blockTag }
  });
  if (code && size(code) === 23 && code.startsWith("0xef0100"))
    return getAddress(slice(code, 3, 23));
}

// node_modules/viem/_esm/errors/eip712.js
init_base();
var Eip712DomainNotFoundError = class extends BaseError2 {
  constructor({ address }) {
    super(`No EIP-712 domain found on contract "${address}".`, {
      metaMessages: [
        "Ensure that:",
        `- The contract is deployed at the address "${address}".`,
        "- `eip712Domain()` function exists on the contract.",
        "- `eip712Domain()` function matches signature to ERC-5267 specification."
      ],
      name: "Eip712DomainNotFoundError"
    });
  }
};

// node_modules/viem/_esm/actions/public/getEip712Domain.js
init_getAction();
init_readContract();
async function getEip712Domain(client, parameters) {
  let { address, factory, factoryData } = parameters;
  try {
    let [fields, name, version4, chainId, verifyingContract, salt, extensions] = await getAction(client, readContract, "readContract")({
      abi,
      address,
      functionName: "eip712Domain",
      factory,
      factoryData
    });
    return {
      domain: {
        name,
        version: version4,
        chainId: Number(chainId),
        verifyingContract,
        salt
      },
      extensions,
      fields
    };
  } catch (e) {
    let error = e;
    throw error.name === "ContractFunctionExecutionError" && error.cause.name === "ContractFunctionZeroDataError" ? new Eip712DomainNotFoundError({ address }) : error;
  }
}
var abi = [
  {
    inputs: [],
    name: "eip712Domain",
    outputs: [
      { name: "fields", type: "bytes1" },
      { name: "name", type: "string" },
      { name: "version", type: "string" },
      { name: "chainId", type: "uint256" },
      { name: "verifyingContract", type: "address" },
      { name: "salt", type: "bytes32" },
      { name: "extensions", type: "uint256[]" }
    ],
    stateMutability: "view",
    type: "function"
  }
];

// node_modules/viem/_esm/actions/public/getFeeHistory.js
init_toHex();

// node_modules/viem/_esm/utils/formatters/feeHistory.js
function formatFeeHistory(feeHistory) {
  let { baseFeePerBlobGas, blobGasUsedRatio } = feeHistory;
  return {
    ...baseFeePerBlobGas && {
      baseFeePerBlobGas: baseFeePerBlobGas.map((value) => BigInt(value))
    },
    baseFeePerGas: feeHistory.baseFeePerGas.map((value) => BigInt(value)),
    ...blobGasUsedRatio && { blobGasUsedRatio },
    gasUsedRatio: feeHistory.gasUsedRatio,
    oldestBlock: BigInt(feeHistory.oldestBlock),
    reward: feeHistory.reward?.map((reward) => reward.map((value) => BigInt(value)))
  };
}

// node_modules/viem/_esm/actions/public/getFeeHistory.js
async function getFeeHistory(client, { blockCount, blockNumber, blockTag = "latest", rewardPercentiles }) {
  let blockNumberHex = typeof blockNumber == "bigint" ? numberToHex(blockNumber) : void 0, feeHistory = await client.request({
    method: "eth_feeHistory",
    params: [
      numberToHex(blockCount),
      blockNumberHex || blockTag,
      rewardPercentiles
    ]
  }, { dedupe: !!blockNumberHex });
  return formatFeeHistory(feeHistory);
}

// node_modules/viem/_esm/clients/decorators/public.js
init_getFilterChanges();

// node_modules/viem/_esm/actions/public/getFilterLogs.js
init_parseEventLogs();
init_log2();
async function getFilterLogs(_client, { filter }) {
  let strict = filter.strict ?? !1, formattedLogs = (await filter.request({
    method: "eth_getFilterLogs",
    params: [filter.id]
  })).map((log) => formatLog(log));
  return filter.abi ? parseEventLogs({
    abi: filter.abi,
    eventName: filter.eventName,
    logs: formattedLogs,
    strict
  }) : formattedLogs;
}

// node_modules/viem/_esm/clients/decorators/public.js
init_getGasPrice();
init_getLogs();

// node_modules/viem/_esm/actions/public/getProof.js
init_formatBlockParameter();

// node_modules/viem/_esm/utils/formatters/proof.js
init_utils5();
function formatStorageProof(storageProof) {
  return storageProof.map((proof) => ({
    ...proof,
    value: BigInt(proof.value)
  }));
}
function formatProof(proof) {
  return {
    ...proof,
    balance: proof.balance ? BigInt(proof.balance) : void 0,
    nonce: proof.nonce ? hexToNumber(proof.nonce) : void 0,
    storageProof: proof.storageProof ? formatStorageProof(proof.storageProof) : void 0
  };
}

// node_modules/viem/_esm/actions/public/getProof.js
async function getProof(client, { address, blockHash, blockNumber, blockTag = "latest", requireCanonical, storageKeys }) {
  let block = formatBlockParameter({
    blockHash,
    blockNumber,
    blockTag,
    requireCanonical
  }), proof = await client.request({
    method: "eth_getProof",
    params: [address, storageKeys, block]
  });
  return formatProof(proof);
}

// node_modules/viem/_esm/actions/public/getRawTransaction.js
init_transaction();
async function getRawTransaction(client, { hash: hash3 }) {
  let rawTransaction = await client.request({
    method: "eth_getRawTransactionByHash",
    params: [hash3]
  }, { dedupe: !0 });
  if (!rawTransaction)
    throw new TransactionNotFoundError({ hash: hash3 });
  return rawTransaction;
}

// node_modules/viem/_esm/actions/public/getStorageAt.js
init_formatBlockParameter();
async function getStorageAt(client, { address, blockHash, blockNumber, blockTag = "latest", requireCanonical, slot }) {
  let block = formatBlockParameter({
    blockHash,
    blockNumber,
    blockTag,
    requireCanonical
  });
  return await client.request({
    method: "eth_getStorageAt",
    params: [address, slot, block]
  });
}

// node_modules/viem/_esm/actions/public/getStorageValues.js
init_formatBlockParameter();
async function getStorageValues(client, { blockHash, blockNumber, blockTag = "latest", requireCanonical, requests }) {
  let block = formatBlockParameter({
    blockHash,
    blockNumber,
    blockTag,
    requireCanonical
  });
  return client.request({
    method: "eth_getStorageValues",
    params: [requests, block]
  });
}

// node_modules/viem/_esm/clients/decorators/public.js
init_getTransaction();

// node_modules/viem/_esm/actions/public/getTransactionConfirmations.js
init_getAction();
init_getBlockNumber();
init_getTransaction();
async function getTransactionConfirmations(client, { hash: hash3, transactionReceipt }) {
  let [blockNumber, transaction] = await Promise.all([
    getAction(client, getBlockNumber, "getBlockNumber")({}),
    hash3 ? getAction(client, getTransaction, "getTransaction")({ hash: hash3 }) : void 0
  ]), transactionBlockNumber = transactionReceipt?.blockNumber || transaction?.blockNumber;
  if (!transactionBlockNumber)
    return 0n;
  let headBlockNumber = blockNumber < transactionBlockNumber ? await getAction(client, getBlockNumber, "getBlockNumber")({ cacheTime: 0 }) : blockNumber;
  return headBlockNumber < transactionBlockNumber ? 1n : headBlockNumber - transactionBlockNumber + 1n;
}

// node_modules/viem/_esm/clients/decorators/public.js
init_getTransactionCount();
init_getTransactionReceipt();
init_iterateLogs();
init_multicall();
init_readContract();

// node_modules/viem/_esm/actions/public/simulateBlocks.js
init_BlockOverrides();
init_parseAccount();
init_abi();
init_contract();
init_node();
init_decodeFunctionResult();
init_encodeFunctionData();
init_concat();
init_toHex();
init_getContractError();
init_getNodeError();
init_block2();
init_log2();
init_transactionRequest();
init_stateOverride2();
init_assertRequest();
async function simulateBlocks(client, parameters) {
  let { blockNumber, blockTag = client.experimental_blockTag ?? "latest", blocks, returnFullTransactions, traceTransfers, validation } = parameters;
  try {
    let blockStateCalls = [];
    for (let block2 of blocks) {
      let blockOverrides = block2.blockOverrides ? toRpc2(block2.blockOverrides) : void 0, calls = block2.calls.map((call_) => {
        let call2 = call_, account = call2.account ? parseAccount(call2.account) : void 0, data = call2.abi ? encodeFunctionData(call2) : call2.data, request = {
          ...call2,
          account,
          data: call2.dataSuffix ? concat([
            data || "0x",
            call2.dataSuffix.length % 2 ? `0x0${call2.dataSuffix.slice(2)}` : call2.dataSuffix
          ]) : data,
          from: call2.from ?? account?.address
        };
        return assertRequest(request), formatTransactionRequest(request);
      }), stateOverrides = block2.stateOverrides ? serializeStateOverride(block2.stateOverrides) : void 0;
      blockStateCalls.push({
        blockOverrides,
        calls,
        stateOverrides
      });
    }
    let block = (typeof blockNumber == "bigint" ? numberToHex(blockNumber) : void 0) || blockTag;
    return (await client.request({
      method: "eth_simulateV1",
      params: [
        { blockStateCalls, returnFullTransactions, traceTransfers, validation },
        block
      ]
    })).map((block2, i) => ({
      ...formatBlock(block2),
      calls: block2.calls.map((call2, j) => {
        let { abi: abi2, args, functionName, to } = blocks[i].calls[j], data = call2.error?.data ?? call2.returnData, gasUsed = BigInt(call2.gasUsed), maxUsedGas = call2.maxUsedGas === void 0 ? void 0 : BigInt(call2.maxUsedGas), logs = call2.logs?.map((log) => formatLog(log)), status = call2.status === "0x1" ? "success" : "failure", result2 = abi2 && status === "success" && data !== "0x" ? decodeFunctionResult({
          abi: abi2,
          args,
          data,
          functionName
        }) : null, error = (() => {
          if (status === "success")
            return;
          let error2;
          if (data === "0x" ? error2 = new AbiDecodingZeroDataError() : data && (error2 = new RawContractError({ data })), !!error2)
            return getContractError(error2, {
              abi: abi2 ?? [],
              address: to ?? "0x",
              args,
              functionName: functionName ?? "<unknown>"
            });
        })();
        return {
          data,
          gasUsed,
          logs,
          // only present when reported by the node, so existing consumers
          // (and snapshots) are unaffected on nodes that omit it.
          ...maxUsedGas === void 0 ? {} : { maxUsedGas },
          status,
          ...status === "success" ? {
            result: result2
          } : {
            error
          }
        };
      })
    }));
  } catch (e) {
    let cause = e, error = getNodeError(cause, {});
    throw error instanceof UnknownNodeError ? cause : error;
  }
}

// node_modules/ox/_esm/core/AbiConstructor.js
init_AbiItem();
init_AbiParameters();
init_Hex();
function encode4(...parameters) {
  let [abiConstructor, options] = (() => {
    if (Array.isArray(parameters[0])) {
      let [abi2, options2] = parameters;
      return [fromAbi2(abi2), options2];
    }
    return parameters;
  })(), { bytecode, args } = options;
  return concat2(bytecode, abiConstructor.inputs?.length && args?.length ? encode3(abiConstructor.inputs, args) : "0x");
}
function from11(abiConstructor) {
  return from10(abiConstructor);
}
function fromAbi2(abi2) {
  let item = abi2.find((item2) => item2.type === "constructor");
  if (!item)
    throw new NotFoundError({ name: "constructor" });
  return item;
}

// node_modules/viem/_esm/actions/public/simulateCalls.js
init_AbiEvent();

// node_modules/ox/_esm/core/AbiFunction.js
init_AbiItem();
init_AbiParameters();
init_Hex();
function decodeResult(...parameters) {
  let [abiFunction, data, options = {}] = (() => {
    if (Array.isArray(parameters[0])) {
      let [abi2, name, data2, options2] = parameters;
      return [fromAbi3(abi2, name), data2, options2];
    }
    return parameters;
  })(), values = decode(abiFunction.outputs, data, options);
  if (!(values && Object.keys(values).length === 0))
    return values && Object.keys(values).length === 1 ? Array.isArray(values) ? values[0] : Object.values(values)[0] : values;
}
function encodeData2(...parameters) {
  let [abiFunction, args = []] = (() => {
    if (Array.isArray(parameters[0])) {
      let [abi2, name, args3] = parameters;
      return [fromAbi3(abi2, name, { args: args3 }), args3];
    }
    let [abiFunction2, args2] = parameters;
    return [abiFunction2, args2];
  })(), { overloads } = abiFunction, item = overloads ? fromAbi3([abiFunction, ...overloads], abiFunction.name, {
    args
  }) : abiFunction, selector = getSelector3(item), data = args.length > 0 ? encode3(item.inputs, args) : void 0;
  return data ? concat2(selector, data) : selector;
}
function from13(abiFunction, options = {}) {
  return from10(abiFunction, options);
}
function fromAbi3(abi2, name, options) {
  let item = fromAbi(abi2, name, options);
  if (item.type !== "function")
    throw new NotFoundError({ name, type: "function" });
  return item;
}
function getSelector3(abiItem) {
  return getSelector(abiItem);
}

// node_modules/viem/_esm/actions/public/simulateCalls.js
init_parseAccount();
init_address2();
init_contracts();
init_base();
init_contract();
init_node();
init_pad();
init_fromHex();
init_call();
init_getBlock();
init_getBlockNumber();
var getBalanceCode = "0x6080604052348015600e575f80fd5b5061016d8061001c5f395ff3fe608060405234801561000f575f80fd5b5060043610610029575f3560e01c8063f8b2cb4f1461002d575b5f80fd5b610047600480360381019061004291906100db565b61005d565b604051610054919061011e565b60405180910390f35b5f8173ffffffffffffffffffffffffffffffffffffffff16319050919050565b5f80fd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f6100aa82610081565b9050919050565b6100ba816100a0565b81146100c4575f80fd5b50565b5f813590506100d5816100b1565b92915050565b5f602082840312156100f0576100ef61007d565b5b5f6100fd848285016100c7565b91505092915050565b5f819050919050565b61011881610106565b82525050565b5f6020820190506101315f83018461010f565b9291505056fea26469706673582212203b9fe929fe995c7cf9887f0bdba8a36dd78e8b73f149b17d2d9ad7cd09d2dc6264736f6c634300081a0033", staticCallCode = "0x608060405234801561000f575f5ffd5b5060043610610029575f3560e01c8063fd00430c1461002d575b5f5ffd5b6100476004803603810190610042919061012b565b610049565b005b80825f375f5f825f865afa610060573d5f5f3e3d5ffd5b3d5f5f3e3d5ff35b5f5ffd5b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f61009982610070565b9050919050565b6100a98161008f565b81146100b3575f5ffd5b50565b5f813590506100c4816100a0565b92915050565b5f5ffd5b5f5ffd5b5f5ffd5b5f5f83601f8401126100eb576100ea6100ca565b5b8235905067ffffffffffffffff811115610108576101076100ce565b5b602083019150836001820283011115610124576101236100d2565b5b9250929050565b5f5f5f6040848603121561014257610141610068565b5b5f61014f868287016100b6565b935050602084013567ffffffffffffffff8111156101705761016f61006c565b5b61017c868287016100d6565b9250925050925092509256fea2646970667358221220635ed99185cacf3f2acba6921f23687c969cec2bbaf5f9ad599f507e6e105e6964736f6c63430008230033", assetProbeGas = 1000000n, staticCallAddressBase = 0x00000000000000000000000000000000deadbeefn, transferEventSelector = getSelector2(from12("event Transfer(address indexed from, address indexed to, uint256 value)")), balanceOfFunction = from13("function balanceOf(address) returns (uint256)"), decimalsFunction = from13("function decimals() returns (uint256)"), tokenUriFunction = from13("function tokenURI(uint256) returns (string)"), symbolFunction = from13("function symbol() returns (string)"), staticCallFunction = from13("function query(address target, bytes data)");
async function simulateCalls(client, parameters) {
  let { blockNumber, blockTag, calls, stateOverrides, traceAssetChanges, traceTransfers, validation } = parameters, account = parameters.account ? parseAccount(parameters.account) : void 0;
  if (traceAssetChanges && !account)
    throw new BaseError2("`account` is required when `traceAssetChanges` is true");
  let getBalanceData = account ? encode4(from11("constructor(bytes, bytes)"), {
    bytecode: deploylessCallViaBytecodeBytecode,
    args: [
      getBalanceCode,
      encodeData2(from13("function getBalance(address)"), [account.address])
    ]
  }) : void 0, blockTag_ = blockTag ?? client.experimental_blockTag ?? "latest", baseBlockNumber = blockNumber;
  if (traceAssetChanges && typeof baseBlockNumber != "bigint" && blockTag_ !== "earliest" && blockTag_ !== "pending")
    if (blockTag_ === "latest")
      baseBlockNumber = await getBlockNumber(client, { cacheTime: 0 });
    else {
      let block2 = await getBlock(client, { blockTag: blockTag_ });
      if (typeof block2.number != "bigint")
        throw new BaseError2(`Block tag \`${blockTag_}\` did not resolve to a number.`);
      baseBlockNumber = block2.number;
    }
  let block_ = typeof baseBlockNumber == "bigint" ? { blockNumber: baseBlockNumber } : { blockTag: blockTag_ }, discovery = traceAssetChanges ? await simulateBlocks(client, {
    ...block_,
    blocks: [
      {
        calls: calls.map((call2) => ({
          ...call2,
          from: account.address
        })),
        stateOverrides
      }
    ],
    traceTransfers,
    validation
  }) : void 0, assetAddresses = discovery ? [
    .../* @__PURE__ */ new Set([
      ...tokensFromLogs(discovery[0].calls.flatMap((call2) => call2.logs ?? []), account.address),
      // Included even for calls without data: contracts that mint on receiving
      // native value (WETH) emit `Deposit`, not a `Transfer` the logs would catch.
      // Candidates without code fall out at `isBalance`.
      ...parameters.calls.map((call2) => call2.to?.toLowerCase())
    ])
  ].filter((address) => !!address && address !== ethAddress && address !== zeroAddress) : [], staticCallAddress = getStaticCallAddress([
    ...account ? [account.address] : [],
    ...assetAddresses,
    ...stateOverrides?.map(({ address }) => address) ?? []
  ]), staticCallStateOverrides = [
    { address: staticCallAddress, code: staticCallCode }
  ], [balanceCallsPre, blocks] = await Promise.all([
    traceAssetChanges ? Promise.all([
      readBalance(client, {
        account: account.address,
        ...block_,
        data: getBalanceData,
        stateOverride: stateOverrides
      }),
      ...assetAddresses.map((address) => readBalance(client, {
        account: account.address,
        address,
        ...block_,
        data: encodeData2(balanceOfFunction, [
          account.address
        ]),
        staticCallAddress,
        stateOverride: stateOverrides
      }))
    ]) : [],
    simulateBlocks(client, {
      ...block_,
      blocks: [
        {
          calls: [...calls, { to: zeroAddress }].map((call2) => ({
            ...call2,
            from: account?.address
          })),
          stateOverrides
        },
        ...traceAssetChanges ? [
          // ETH post balances
          {
            calls: [{ data: getBalanceData }]
          },
          // Asset post balances
          {
            calls: assetAddresses.map((address) => ({
              to: staticCallAddress,
              gas: assetProbeGas,
              data: encodeStaticCall(address, encodeData2(balanceOfFunction, [
                account.address
              ]))
            })),
            stateOverrides: staticCallStateOverrides
          },
          // Decimals
          {
            calls: assetAddresses.map((address) => ({
              to: staticCallAddress,
              gas: assetProbeGas,
              data: encodeStaticCall(address, encodeData2(decimalsFunction))
            })),
            stateOverrides: staticCallStateOverrides
          },
          // Token URI
          {
            calls: assetAddresses.map((address) => ({
              to: staticCallAddress,
              gas: assetProbeGas,
              data: encodeStaticCall(address, encodeData2(tokenUriFunction, [0n]))
            })),
            stateOverrides: staticCallStateOverrides
          },
          // Symbols
          {
            calls: assetAddresses.map((address) => ({
              to: staticCallAddress,
              gas: assetProbeGas,
              data: encodeStaticCall(address, encodeData2(symbolFunction))
            })),
            stateOverrides: staticCallStateOverrides
          }
        ] : []
      ],
      traceTransfers,
      validation
    })
  ]), block_results = blocks[0], [block_ethPost, block_assetsPost, block_decimals, block_tokenURI, block_symbols] = traceAssetChanges ? blocks.slice(1) : [], { calls: block_calls, ...block } = block_results, results = block_calls.slice(0, -1), balancesPre = balanceCallsPre.map((call2) => isBalance(call2) ? hexToBigInt(call2.data) : null), ethPost = block_ethPost?.calls ?? [], assetsPost = block_assetsPost?.calls ?? [], balancesPost = [...ethPost, ...assetsPost].map((call2) => isBalance(call2) ? hexToBigInt(call2.data) : null), decimals = (block_decimals?.calls ?? []).map((call2) => decodeAssetResult(call2, decimalsFunction)), symbols = (block_symbols?.calls ?? []).map((call2) => decodeAssetResult(call2, symbolFunction)), tokenURI = (block_tokenURI?.calls ?? []).map((call2) => decodeAssetResult(call2, tokenUriFunction)), changes = [];
  for (let [i, balancePost] of balancesPost.entries()) {
    let balancePre_ = balancesPre[i], preCall = balanceCallsPre[i], balancePre = typeof balancePre_ == "bigint" ? balancePre_ : i > 0 && preCall?.status === "success" && preCall.data === "0x" ? 0n : null;
    if (typeof balancePost != "bigint" || typeof balancePre != "bigint")
      continue;
    let decimals_ = decimals[i - 1], symbol_ = symbols[i - 1], tokenURI_ = tokenURI[i - 1], token = i === 0 ? {
      address: ethAddress,
      decimals: 18,
      symbol: "ETH"
    } : {
      address: assetAddresses[i - 1],
      decimals: tokenURI_ || decimals_ ? Number(decimals_ ?? 1) : void 0,
      symbol: symbol_ ?? void 0
    };
    changes.push({
      token,
      value: {
        pre: balancePre,
        post: balancePost,
        diff: balancePost - balancePre
      }
    });
  }
  return {
    assetChanges: changes,
    block,
    results
  };
}
function encodeStaticCall(address, data) {
  return encodeData2(staticCallFunction, [address, data]);
}
function tokensFromLogs(logs, account) {
  let account_ = pad(account.toLowerCase(), { size: 32 });
  return logs.filter((log) => log.topics[0]?.toLowerCase() !== transferEventSelector || log.address.toLowerCase() === ethAddress ? !1 : log.topics[1]?.toLowerCase() === account_ || log.topics[2]?.toLowerCase() === account_).map((log) => log.address.toLowerCase());
}
function isBalance(call2) {
  return call2.status === "success" && /^0x[\da-f]{64}$/i.test(call2.data);
}
function decodeAssetResult(call2, abiFunction) {
  if (call2.status === "failure" || call2.data === "0x")
    return null;
  try {
    return decodeResult(abiFunction, call2.data);
  } catch {
    return null;
  }
}
async function readBalance(client, parameters) {
  let { account, address, blockNumber, blockTag, data, staticCallAddress, stateOverride } = parameters;
  try {
    return { data: (await call({ ...client, ccipRead: !1 }, {
      account: address ? zeroAddress : account,
      data: address ? encodeStaticCall(address, data) : data,
      stateOverride: address && staticCallAddress ? [
        ...stateOverride ?? [],
        { address: staticCallAddress, code: staticCallCode }
      ] : stateOverride,
      ...address ? { gas: assetProbeGas, to: staticCallAddress } : {},
      ...typeof blockNumber == "bigint" ? { blockNumber } : { blockTag }
    })).data ?? "0x", status: "success" };
  } catch (error) {
    if (!(error instanceof CallExecutionError) || !(error.cause instanceof ExecutionRevertedError))
      throw error;
    return { data: "0x", status: "failure" };
  }
}
function getStaticCallAddress(addresses) {
  let occupied = new Set(addresses.map((address) => address.toLowerCase())), value = staticCallAddressBase;
  for (; occupied.has(`0x${value.toString(16).padStart(40, "0")}`); )
    value++;
  return `0x${value.toString(16).padStart(40, "0")}`;
}

// node_modules/viem/_esm/clients/decorators/public.js
init_simulateContract();
init_uninstallFilter();

// node_modules/ox/_esm/erc6492/SignatureErc6492.js
var SignatureErc6492_exports = {};
__export(SignatureErc6492_exports, {
  InvalidWrappedSignatureError: () => InvalidWrappedSignatureError2,
  assert: () => assert7,
  from: () => from14,
  magicBytes: () => magicBytes2,
  universalSignatureValidatorAbi: () => universalSignatureValidatorAbi,
  universalSignatureValidatorBytecode: () => universalSignatureValidatorBytecode,
  unwrap: () => unwrap2,
  validate: () => validate5,
  wrap: () => wrap2
});
init_AbiParameters();
init_Errors();
init_Hex();
var magicBytes2 = "0x6492649264926492649264926492649264926492649264926492649264926492", universalSignatureValidatorBytecode = "0x608060405234801561001057600080fd5b5060405161069438038061069483398101604081905261002f9161051e565b600061003c848484610048565b9050806000526001601ff35b60007f64926492649264926492649264926492649264926492649264926492649264926100748361040c565b036101e7576000606080848060200190518101906100929190610577565b60405192955090935091506000906001600160a01b038516906100b69085906105dd565b6000604051808303816000865af19150503d80600081146100f3576040519150601f19603f3d011682016040523d82523d6000602084013e6100f8565b606091505b50509050876001600160a01b03163b60000361016057806101605760405162461bcd60e51b815260206004820152601e60248201527f5369676e617475726556616c696461746f723a206465706c6f796d656e74000060448201526064015b60405180910390fd5b604051630b135d3f60e11b808252906001600160a01b038a1690631626ba7e90610190908b9087906004016105f9565b602060405180830381865afa1580156101ad573d6000803e3d6000fd5b505050506040513d601f19601f820116820180604052508101906101d19190610633565b6001600160e01b03191614945050505050610405565b6001600160a01b0384163b1561027a57604051630b135d3f60e11b808252906001600160a01b03861690631626ba7e9061022790879087906004016105f9565b602060405180830381865afa158015610244573d6000803e3d6000fd5b505050506040513d601f19601f820116820180604052508101906102689190610633565b6001600160e01b031916149050610405565b81516041146102df5760405162461bcd60e51b815260206004820152603a602482015260008051602061067483398151915260448201527f3a20696e76616c6964207369676e6174757265206c656e6774680000000000006064820152608401610157565b6102e7610425565b5060208201516040808401518451859392600091859190811061030c5761030c61065d565b016020015160f81c9050601b811480159061032b57508060ff16601c14155b1561038c5760405162461bcd60e51b815260206004820152603b602482015260008051602061067483398151915260448201527f3a20696e76616c6964207369676e617475726520762076616c756500000000006064820152608401610157565b60408051600081526020810180835289905260ff83169181019190915260608101849052608081018390526001600160a01b0389169060019060a0016020604051602081039080840390855afa1580156103ea573d6000803e3d6000fd5b505050602060405103516001600160a01b0316149450505050505b9392505050565b600060208251101561041d57600080fd5b508051015190565b60405180606001604052806003906020820280368337509192915050565b6001600160a01b038116811461045857600080fd5b50565b634e487b7160e01b600052604160045260246000fd5b60005b8381101561048c578181015183820152602001610474565b50506000910152565b600082601f8301126104a657600080fd5b81516001600160401b038111156104bf576104bf61045b565b604051601f8201601f19908116603f011681016001600160401b03811182821017156104ed576104ed61045b565b60405281815283820160200185101561050557600080fd5b610516826020830160208701610471565b949350505050565b60008060006060848603121561053357600080fd5b835161053e81610443565b6020850151604086015191945092506001600160401b0381111561056157600080fd5b61056d86828701610495565b9150509250925092565b60008060006060848603121561058c57600080fd5b835161059781610443565b60208501519093506001600160401b038111156105b357600080fd5b6105bf86828701610495565b604086015190935090506001600160401b0381111561056157600080fd5b600082516105ef818460208701610471565b9190910192915050565b828152604060208201526000825180604084015261061e816060850160208701610471565b601f01601f1916919091016060019392505050565b60006020828403121561064557600080fd5b81516001600160e01b03198116811461040557600080fd5b634e487b7160e01b600052603260045260246000fdfe5369676e617475726556616c696461746f72237265636f7665725369676e6572", universalSignatureValidatorAbi = [
  {
    inputs: [
      {
        name: "_signer",
        type: "address"
      },
      {
        name: "_hash",
        type: "bytes32"
      },
      {
        name: "_signature",
        type: "bytes"
      }
    ],
    stateMutability: "nonpayable",
    type: "constructor"
  },
  {
    inputs: [
      {
        name: "_signer",
        type: "address"
      },
      {
        name: "_hash",
        type: "bytes32"
      },
      {
        name: "_signature",
        type: "bytes"
      }
    ],
    outputs: [
      {
        type: "bool"
      }
    ],
    stateMutability: "nonpayable",
    type: "function",
    name: "isValidSig"
  }
];
function assert7(wrapped) {
  if (slice3(wrapped, -32) !== magicBytes2)
    throw new InvalidWrappedSignatureError2(wrapped);
}
function from14(wrapped) {
  return typeof wrapped == "string" ? unwrap2(wrapped) : wrapped;
}
function unwrap2(wrapped) {
  assert7(wrapped);
  let [to, data, signature] = decode(from5("address, bytes, bytes"), wrapped);
  return { data, signature, to };
}
function wrap2(value) {
  let { data, signature, to } = value;
  return concat2(encode3(from5("address, bytes, bytes"), [
    to,
    data,
    signature
  ]), magicBytes2);
}
function validate5(wrapped) {
  try {
    return assert7(wrapped), !0;
  } catch {
    return !1;
  }
}
var InvalidWrappedSignatureError2 = class extends BaseError3 {
  constructor(wrapped) {
    super(`Value \`${wrapped}\` is an invalid ERC-6492 wrapped signature.`), Object.defineProperty(this, "name", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: "SignatureErc6492.InvalidWrappedSignatureError"
    });
  }
};

// node_modules/viem/_esm/actions/public/verifyHash.js
init_erc8010();
init_abis();
init_address2();
init_contracts();
init_contract();
init_decodeFunctionResult();
init_encodeDeployData();
init_encodeFunctionData();
init_getAddress();
init_isAddressEqual();
init_verifyAuthorization();
init_concat();
init_isHex();
init_fromHex();
init_toHex();
init_recoverAddress();

// node_modules/viem/_esm/utils/signature/serializeSignature.js
init_secp256k1();
init_fromHex();
init_toBytes();
function serializeSignature({ r, s, to = "hex", v, yParity }) {
  let yParity_ = (() => {
    if (yParity === 0 || yParity === 1)
      return yParity;
    if (v && (v === 27n || v === 28n || v >= 35n))
      return v % 2n === 0n ? 1 : 0;
    throw new Error("Invalid `v` or `yParity` value");
  })(), signature = `0x${new secp256k1.Signature(hexToBigInt(r), hexToBigInt(s)).toCompactHex()}${yParity_ === 0 ? "1b" : "1c"}`;
  return to === "hex" ? signature : hexToBytes(signature);
}

// node_modules/viem/_esm/actions/public/verifyHash.js
init_call();
async function verifyHash(client, parameters) {
  let { address, chain = client.chain, hash: hash3, erc6492VerifierAddress: verifierAddress = parameters.universalSignatureVerifierAddress ?? (() => {
    let { blockNumber } = parameters, verifier = chain?.contracts?.erc6492Verifier;
    if (!(blockNumber !== void 0 && verifier?.blockCreated && verifier.blockCreated > blockNumber))
      return verifier?.address;
  })(), multicallAddress = parameters.multicallAddress ?? chain?.contracts?.multicall3?.address, mode = "auto" } = parameters;
  if (address === zeroAddress)
    return !1;
  if (chain?.verifyHash)
    return await chain.verifyHash(client, parameters);
  let signature = (() => {
    let signature2 = parameters.signature;
    return isHex(signature2) ? signature2 : typeof signature2 == "object" && "r" in signature2 && "s" in signature2 ? serializeSignature(signature2) : bytesToHex(signature2);
  })();
  try {
    if (mode === "eoa")
      try {
        if (isAddressEqual(getAddress(address), await recoverAddress({ hash: hash3, signature })))
          return !0;
      } catch {
      }
    return SignatureErc8010_exports.validate(signature) ? await verifyErc8010(client, {
      ...parameters,
      multicallAddress,
      signature
    }) : await verifyErc6492(client, {
      ...parameters,
      verifierAddress,
      signature
    });
  } catch (error) {
    if (mode !== "eoa")
      try {
        if (isAddressEqual(getAddress(address), await recoverAddress({ hash: hash3, signature })))
          return !0;
      } catch {
      }
    if (error instanceof VerificationError)
      return !1;
    throw error;
  }
}
async function verifyErc8010(client, parameters) {
  let { address, blockHash, blockNumber, blockTag, hash: hash3, multicallAddress, requireCanonical } = parameters, { authorization: authorization_ox, data: initData, signature, to } = SignatureErc8010_exports.unwrap(parameters.signature);
  if (await getCode(client, {
    address,
    blockHash,
    blockNumber,
    blockTag,
    requireCanonical
  }) === concatHex(["0xef0100", authorization_ox.address]))
    return await verifyErc1271(client, {
      ...parameters,
      signature
    });
  let authorization = {
    address: authorization_ox.address,
    chainId: Number(authorization_ox.chainId),
    nonce: Number(authorization_ox.nonce),
    r: numberToHex(authorization_ox.r, { size: 32 }),
    s: numberToHex(authorization_ox.s, { size: 32 }),
    yParity: authorization_ox.yParity
  };
  if (!await verifyAuthorization({
    address,
    authorization
  }))
    throw new VerificationError();
  let { data: aggregate3Data } = await call({ ...client, ccipRead: !1 }, {
    ...multicallAddress ? { to: multicallAddress } : { code: multicall3Bytecode },
    authorizationList: [authorization],
    blockHash,
    blockNumber,
    blockTag: blockTag ?? "pending",
    data: encodeFunctionData({
      abi: multicall3Abi,
      functionName: "aggregate3",
      args: [
        [
          ...initData ? [
            {
              allowFailure: !0,
              target: to ?? address,
              callData: initData
            }
          ] : [],
          {
            allowFailure: !0,
            target: address,
            callData: encodeFunctionData({
              abi: erc1271Abi,
              functionName: "isValidSignature",
              args: [hash3, signature]
            })
          }
        ]
      ]
    }),
    requireCanonical
  }), results = decodeFunctionResult({
    abi: multicall3Abi,
    functionName: "aggregate3",
    data: aggregate3Data ?? "0x"
  }), result = results[results.length - 1];
  if (result?.success && result.returnData.startsWith("0x1626ba7e"))
    return !0;
  throw new VerificationError();
}
async function verifyErc6492(client, parameters) {
  let { address, factory, factoryData, hash: hash3, signature, verifierAddress, ...rest } = parameters, wrappedSignature = await (async () => !factory && !factoryData || SignatureErc6492_exports.validate(signature) ? signature : SignatureErc6492_exports.wrap({
    data: factoryData,
    signature,
    to: factory
  }))(), args = verifierAddress ? {
    batch: !1,
    to: verifierAddress,
    data: encodeFunctionData({
      abi: erc6492SignatureValidatorAbi,
      functionName: "isValidSig",
      args: [address, hash3, wrappedSignature]
    }),
    ...rest
  } : {
    data: encodeDeployData({
      abi: erc6492SignatureValidatorAbi,
      args: [address, hash3, wrappedSignature],
      bytecode: erc6492SignatureValidatorByteCode
    }),
    ...rest
  }, { data } = await call({ ...client, ccipRead: !1 }, args).catch((error) => {
    throw error instanceof CallExecutionError ? new VerificationError() : error;
  });
  if (hexToBool(data ?? "0x0"))
    return !0;
  throw new VerificationError();
}
async function verifyErc1271(client, parameters) {
  let { address, blockHash, blockNumber, blockTag, hash: hash3, requireCanonical, signature } = parameters, { data } = await call({ ...client, ccipRead: !1 }, {
    batch: !1,
    blockHash,
    blockNumber,
    blockTag,
    data: encodeFunctionData({
      abi: erc1271Abi,
      functionName: "isValidSignature",
      args: [hash3, signature]
    }),
    requireCanonical,
    to: address
  }).catch((error) => {
    throw error instanceof CallExecutionError ? new VerificationError() : error;
  });
  if ((() => {
    try {
      return decodeFunctionResult({
        abi: erc1271Abi,
        functionName: "isValidSignature",
        data: data ?? "0x"
      });
    } catch {
      throw new VerificationError();
    }
  })().startsWith("0x1626ba7e"))
    return !0;
  throw new VerificationError();
}
var VerificationError = class extends Error {
};

// node_modules/viem/_esm/actions/public/verifyMessage.js
init_getAction();
init_hashMessage();
async function verifyMessage(client, { address, message, factory, factoryData, signature, ...callRequest }) {
  let hash3 = hashMessage(message);
  return getAction(client, verifyHash, "verifyHash")({
    address,
    factory,
    factoryData,
    hash: hash3,
    signature,
    ...callRequest
  });
}

// node_modules/viem/_esm/actions/public/verifyTypedData.js
init_getAction();
init_hashTypedData();
async function verifyTypedData(client, parameters) {
  let { address, factory, factoryData, signature, message, primaryType, types, domain, ...callRequest } = parameters, hash3 = hashTypedData({ message, primaryType, types, domain });
  return getAction(client, verifyHash, "verifyHash")({
    address,
    factory,
    factoryData,
    hash: hash3,
    signature,
    ...callRequest
  });
}

// node_modules/viem/_esm/clients/decorators/public.js
init_waitForTransactionReceipt();

// node_modules/viem/_esm/actions/public/watchBlockHeaders.js
init_block2();
init_observe();
init_stringify();
init_watchTransport();
var blockFields = [
  "size",
  "totalDifficulty",
  "transactions",
  "uncles",
  "withdrawals"
];
function watchBlockHeaders(client, { onBlockHeader, onError }) {
  let prevBlockHeader, observerId = stringify(["watchBlockHeaders", client.uid]);
  return observe(observerId, { onBlockHeader, onError }, (emit) => {
    let active = !0, subscribed = !1, unsubscribe = () => active = !1;
    return (async () => {
      try {
        let transport = getSubscriptionTransport(client), { unsubscribe: unsubscribe_ } = await transport.subscribe({
          params: ["newHeads"],
          onData(data) {
            if (!active)
              return;
            let blockHeader = (client.chain?.formatters?.block?.format || formatBlock)(data.result, "watchBlockHeaders");
            for (let field of blockFields)
              delete blockHeader[field];
            emit.onBlockHeader(blockHeader, prevBlockHeader), prevBlockHeader = blockHeader;
          },
          onError(error) {
            subscribed && emit.onError?.(error);
          }
        });
        subscribed = !0, unsubscribe = unsubscribe_, active || unsubscribe();
      } catch (err) {
        emit.onError?.(err);
      }
    })(), () => unsubscribe();
  });
}

// node_modules/viem/_esm/clients/decorators/public.js
init_watchBlockNumber();

// node_modules/viem/_esm/actions/public/watchBlocks.js
init_getAction();
init_observe();
init_poll();
init_stringify();
init_getBlock();
init_watchTransport();
function watchBlocks(client, { blockTag = client.experimental_blockTag ?? "latest", emitMissed: emitMissed_, emitOnBegin = !1, onBlock, onError, includeTransactions: includeTransactions_, poll: poll_, pollingInterval = client.pollingInterval }) {
  let enablePolling = typeof poll_ < "u" ? poll_ : shouldPoll(client), includeTransactions = includeTransactions_ ?? !1, blockTime = client.chain?.blockTime, emitMissed = emitMissed_ ?? ((blockTag === "latest" || blockTag === "pending") && blockTime !== void 0 && pollingInterval > blockTime / 2), maxMissed = emitMissed_ === void 0 ? 100 : Number.POSITIVE_INFINITY, prevBlock;
  return enablePolling ? (() => {
    let observerId = stringify([
      "watchBlocks",
      client.uid,
      blockTag,
      emitMissed,
      emitOnBegin,
      includeTransactions,
      maxMissed,
      pollingInterval
    ]);
    return observe(observerId, { onBlock, onError }, (emit) => poll(async () => {
      try {
        let block = await getAction(client, getBlock, "getBlock")({
          blockTag,
          includeTransactions
        });
        if (block.number !== null && prevBlock?.number != null) {
          if (block.number === prevBlock.number)
            return;
          let missed = Number(block.number - prevBlock.number) - 1;
          if (missed > 0 && missed <= maxMissed && emitMissed) {
            let start = prevBlock.number + 1n;
            for (let i = 0; i < missed; i += 10) {
              let blocks = await Promise.all(Array.from({ length: Math.min(10, missed - i) }, (_, j) => getAction(client, getBlock, "getBlock")({
                blockNumber: start + BigInt(i + j),
                includeTransactions
              })));
              for (let block2 of blocks)
                emit.onBlock(block2, prevBlock), prevBlock = block2;
            }
          }
        }
        // If no previous block exists, emit.
        (prevBlock?.number == null || // If the block tag is "pending" with no block number, emit.
        blockTag === "pending" && block?.number == null || // If the next block number is greater than the previous block number, emit.
        // We don't want to emit blocks in the past.
        block.number !== null && block.number > prevBlock.number) && (emit.onBlock(block, prevBlock), prevBlock = block);
      } catch (err) {
        emit.onError?.(err);
      }
    }, {
      emitOnBegin,
      interval: pollingInterval
    }));
  })() : (() => {
    let active = !0, emitFetched = !0, unsubscribe = () => active = !1;
    return (async () => {
      try {
        emitOnBegin && getAction(client, getBlock, "getBlock")({
          blockTag,
          includeTransactions
        }).then((block) => {
          active && emitFetched && (onBlock(block, void 0), emitFetched = !1);
        }).catch(onError);
        let transport = getSubscriptionTransport(client), { unsubscribe: unsubscribe_ } = await transport.subscribe({
          params: ["newHeads"],
          async onData(data) {
            if (!active)
              return;
            let block = await getAction(client, getBlock, "getBlock")({
              blockNumber: data.result?.number,
              includeTransactions
            }).catch(() => {
            });
            active && (onBlock(block, prevBlock), emitFetched = !1, prevBlock = block);
          },
          onError(error) {
            onError?.(error);
          }
        });
        unsubscribe = unsubscribe_, active || unsubscribe();
      } catch (err) {
        onError?.(err);
      }
    })(), () => unsubscribe();
  })();
}

// node_modules/viem/_esm/clients/decorators/public.js
init_watchContractEvent();

// node_modules/viem/_esm/actions/public/watchEvent.js
init_abi();
init_rpc();
init_decodeEventLog();
init_log2();
init_getAction();
init_observe();
init_poll();
init_stringify();
init_getBlockNumber();
init_getFilterChanges();
init_getLogs();
init_encodeEventFilterTopics();
init_isRangeError();
init_watchTransport();
init_uninstallFilter();
function watchEvent(client, { address, args, batch = !0, event, events, fromBlock, onError, onLogs, poll: poll_, pollingInterval = client.pollingInterval, strict: strict_ }) {
  let enablePolling = typeof poll_ < "u" ? poll_ : typeof fromBlock == "bigint" ? !0 : shouldPoll(client), strict = strict_ ?? !1;
  return enablePolling ? (() => {
    let observerId = stringify([
      "watchEvent",
      address,
      args,
      batch,
      client.uid,
      event,
      events,
      pollingInterval,
      strict,
      fromBlock
    ]);
    return observe(observerId, { onLogs, onError }, (emit) => {
      let active = !0, previousBlockNumber = fromBlock === void 0 ? void 0 : fromBlock - 1n, filter, initialized = !1, emitLogs = (logs) => {
        if (logs.length !== 0)
          if (batch)
            emit.onLogs(logs);
          else
            for (let log of logs)
              emit.onLogs([log]);
      }, getLogsInRange = (from15, to) => getAction(client, getLogs, "getLogs")({
        address,
        args,
        event,
        events,
        fromBlock: from15,
        strict,
        toBlock: to
      }), unwatch = poll(async () => {
        if (!initialized) {
          try {
            filter = await getAction(client, createEventFilter, "createEventFilter")({
              address,
              args,
              event,
              events,
              strict,
              fromBlock
            });
          } catch {
          }
          if (initialized = !0, filter)
            return;
        }
        try {
          if (filter) {
            let logs = await getAction(client, getFilterChanges, "getFilterChanges")({ filter });
            emitLogs(logs);
            return;
          }
          let blockNumber = await getAction(client, getBlockNumber, "getBlockNumber")({});
          previousBlockNumber ??= blockNumber;
          let size4 = blockNumber - previousBlockNumber;
          for (; previousBlockNumber < blockNumber; ) {
            let from15 = previousBlockNumber + 1n, end = previousBlockNumber + size4, to = end < blockNumber ? end : blockNumber, logs = await getLogsInRange(from15, to).catch((error) => {
              if (from15 === to || !isRangeError(error))
                throw error;
            });
            if (!active)
              return;
            if (!logs) {
              size4 = (to - from15 + 1n) / 2n;
              continue;
            }
            previousBlockNumber = to, emitLogs(logs);
          }
        } catch (err) {
          filter && err instanceof InvalidInputRpcError && (initialized = !1), emit.onError?.(err);
        }
      }, {
        emitOnBegin: !0,
        interval: pollingInterval
      });
      return async () => {
        active = !1, filter && await getAction(client, uninstallFilter, "uninstallFilter")({ filter }), unwatch();
      };
    });
  })() : (() => {
    let active = !0, unsubscribe = () => active = !1;
    return (async () => {
      try {
        let transport = getSubscriptionTransport(client), events_ = events ?? (event ? [event] : void 0), topics = encodeEventFilterTopics({ args, event, events }), { unsubscribe: unsubscribe_ } = await transport.subscribe({
          params: ["logs", { address, topics }],
          onData(data) {
            if (!active)
              return;
            let log = data.result;
            try {
              let { eventName, args: args2 } = decodeEventLog({
                abi: events_ ?? [],
                data: log.data,
                topics: log.topics,
                strict
              }), formatted = formatLog(log, { args: args2, eventName });
              onLogs([formatted]);
            } catch (err) {
              if ((events_ || strict_) && (err instanceof AbiEventAmbiguityError || err instanceof AbiEventSignatureEmptyTopicsError || err instanceof AbiEventSignatureNotFoundError))
                return;
              let eventName, isUnnamed;
              if (err instanceof DecodeLogDataMismatch || err instanceof DecodeLogTopicsMismatch) {
                if (strict_)
                  return;
                eventName = err.abiItem.name, isUnnamed = err.abiItem.inputs?.some((x) => !("name" in x && x.name));
              }
              let formatted = formatLog(log, {
                args: isUnnamed ? [] : {},
                eventName
              });
              onLogs([formatted]);
            }
          },
          onError(error) {
            onError?.(error);
          }
        });
        unsubscribe = unsubscribe_, active || unsubscribe();
      } catch (err) {
        onError?.(err);
      }
    })(), () => unsubscribe();
  })();
}

// node_modules/viem/_esm/actions/public/watchPendingTransactions.js
init_getAction();
init_observe();
init_poll();
init_stringify();
init_getFilterChanges();
init_uninstallFilter();
function watchPendingTransactions(client, { batch = !0, onError, onTransactions, poll: poll_, pollingInterval = client.pollingInterval }) {
  return (typeof poll_ < "u" ? poll_ : client.transport.type !== "webSocket" && client.transport.type !== "ipc") ? (() => {
    let observerId = stringify([
      "watchPendingTransactions",
      client.uid,
      batch,
      pollingInterval
    ]);
    return observe(observerId, { onTransactions, onError }, (emit) => {
      let filter, unwatch = poll(async () => {
        try {
          if (!filter)
            try {
              filter = await getAction(client, createPendingTransactionFilter, "createPendingTransactionFilter")({});
              return;
            } catch (err) {
              throw unwatch(), err;
            }
          let hashes = await getAction(client, getFilterChanges, "getFilterChanges")({ filter });
          if (hashes.length === 0)
            return;
          if (batch)
            emit.onTransactions(hashes);
          else
            for (let hash3 of hashes)
              emit.onTransactions([hash3]);
        } catch (err) {
          emit.onError?.(err);
        }
      }, {
        emitOnBegin: !0,
        interval: pollingInterval
      });
      return async () => {
        filter && await getAction(client, uninstallFilter, "uninstallFilter")({ filter }), unwatch();
      };
    });
  })() : (() => {
    let active = !0, unsubscribe = () => active = !1;
    return (async () => {
      try {
        let { unsubscribe: unsubscribe_ } = await client.transport.subscribe({
          params: ["newPendingTransactions"],
          onData(data) {
            if (!active)
              return;
            let transaction = data.result;
            onTransactions([transaction]);
          },
          onError(error) {
            onError?.(error);
          }
        });
        unsubscribe = unsubscribe_, active || unsubscribe();
      } catch (err) {
        onError?.(err);
      }
    })(), () => unsubscribe();
  })();
}

// node_modules/viem/_esm/actions/siwe/verifySiweMessage.js
init_hashMessage();

// node_modules/viem/_esm/utils/siwe/parseSiweMessage.js
var siweDateTimeRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;
function isValidSiweDateTime(value) {
  return siweDateTimeRegex.test(value) ? !Number.isNaN(new Date(value).getTime()) : !1;
}
function parseSiweDateTime(value) {
  return isValidSiweDateTime(value) ? new Date(value) : new Date(Number.NaN);
}
function parseSiweMessage(message) {
  let prefixMatch = message.match(prefixRegex), suffixMatch = message.match(suffixRegex);
  if (prefixMatch && suffixMatch) {
    let section = message.slice(message.indexOf(`

`) + 2, suffixMatch.index).replace(/\n\n?$/, "");
    if (/[\r\n\u2028\u2029]/.test(section))
      return {};
  }
  let { scheme, statement, ...prefix } = prefixMatch?.groups ?? {}, { chainId, expirationTime, issuedAt, notBefore, requestId, resources: resources_, ...suffix } = suffixMatch?.groups ?? {}, resources = resources_?.split(`
- `).slice(1);
  return {
    ...prefix,
    ...suffix,
    ...chainId ? { chainId: Number(chainId) } : {},
    ...expirationTime ? { expirationTime: parseSiweDateTime(expirationTime) } : {},
    ...issuedAt ? { issuedAt: parseSiweDateTime(issuedAt) } : {},
    ...notBefore ? { notBefore: parseSiweDateTime(notBefore) } : {},
    ...requestId ? { requestId } : {},
    ...resources ? { resources } : {},
    ...scheme ? { scheme } : {},
    ...statement ? { statement } : {}
  };
}
var prefixRegex = /^(?:(?<scheme>[a-zA-Z][a-zA-Z0-9+\-.]*):\/\/)?(?<domain>[a-zA-Z0-9+-.]*(?::[0-9]{1,5})?) (?:wants you to sign in with your Ethereum account:\n)(?<address>0x[a-fA-F0-9]{40})\n\n(?:(?<statement>.*)\n\n)?/, suffixRegex = /^(?:URI: (?<uri>.+))\n(?:Version: (?<version>.+))\n(?:Chain ID: (?<chainId>\d+))\n(?:Nonce: (?<nonce>[a-zA-Z0-9]+))\n(?:Issued At: (?<issuedAt>.+))(?:\nExpiration Time: (?<expirationTime>.+))?(?:\nNot Before: (?<notBefore>.+))?(?:\nRequest ID: (?<requestId>.*))?(?:\nResources:(?<resources>(?:\n- .+)*))?/m;

// node_modules/viem/_esm/utils/siwe/validateSiweMessage.js
init_isAddress();
init_isAddressEqual();
function validateSiweMessage(parameters) {
  let { address, domain, message, nonce, scheme, time = /* @__PURE__ */ new Date() } = parameters;
  if (domain && message.domain !== domain || nonce && message.nonce !== nonce || scheme && (message.scheme ?? "https") !== scheme || message.nonce !== void 0 && !nonceRegex.test(message.nonce) || message.version !== void 0 && message.version !== "1" || Number.isNaN(time.getTime()) || message.expirationTime && (Number.isNaN(message.expirationTime.getTime()) || time >= message.expirationTime) || message.notBefore && (Number.isNaN(message.notBefore.getTime()) || time < message.notBefore))
    return !1;
  try {
    if (!message.address || !isAddress(message.address, { strict: !1 }) || address && !isAddressEqual(message.address, address))
      return !1;
  } catch {
    return !1;
  }
  return !0;
}
var nonceRegex = /^[a-zA-Z0-9]{8,}$/;

// node_modules/viem/_esm/actions/siwe/verifySiweMessage.js
async function verifySiweMessage(client, parameters) {
  let { address, domain, message, nonce, scheme, signature, time = /* @__PURE__ */ new Date(), ...callRequest } = parameters, parsed = parseSiweMessage(message);
  if (!parsed.address || !validateSiweMessage({
    address,
    domain,
    message: parsed,
    nonce,
    scheme,
    time
  }))
    return !1;
  let hash3 = hashMessage(message);
  return verifyHash(client, {
    address: parsed.address,
    hash: hash3,
    signature,
    ...callRequest
  });
}

// node_modules/viem/_esm/actions/token/getAllowance.js
init_abis();
init_readContract();
init_internal();
async function getAllowance(client, parameters) {
  let { account, decimals, spender, token, ...rest } = parameters, [amount, { decimals: resolved }] = await Promise.all([
    readContract(client, {
      ...rest,
      ...getAllowance.call(client, { account, spender, token })
    }),
    resolveTokenWithDecimals(client, {
      decimals,
      token
    })
  ]);
  return toAmount(amount, resolved);
}
(function(getAllowance2) {
  function call2(client, args) {
    return defineCall({
      address: resolveToken(client, args).address,
      abi: erc20Abi,
      functionName: "allowance",
      args: [args.account, args.spender]
    });
  }
  Object.defineProperty(getAllowance2, "call", { configurable: !0, enumerable: !0, value: call2, writable: !0 });
})(getAllowance || (getAllowance = {}));

// node_modules/viem/_esm/actions/token/getBalance.js
init_parseAccount();
init_abis();
init_account();
init_readContract();
init_internal();
async function getBalance2(client, parameters) {
  let { account: account_ = client.account, decimals, token, ...rest } = parameters;
  if (!account_)
    throw new AccountNotFoundError();
  let account = parseAccount(account_).address, [amount, { decimals: resolved }] = await Promise.all([
    readContract(client, {
      ...rest,
      ...getBalance2.call(client, { account, token })
    }),
    resolveTokenWithDecimals(client, {
      decimals,
      token
    })
  ]);
  return toAmount(amount, resolved);
}
(function(getBalance3) {
  function call2(client, args) {
    let account_ = args.account ?? client.account;
    if (!account_)
      throw new AccountNotFoundError();
    let account = parseAccount(account_).address;
    return defineCall({
      address: resolveToken(client, args).address,
      abi: erc20Abi,
      functionName: "balanceOf",
      args: [account]
    });
  }
  Object.defineProperty(getBalance3, "call", { configurable: !0, enumerable: !0, value: call2, writable: !0 });
})(getBalance2 || (getBalance2 = {}));

// node_modules/viem/_esm/actions/token/getMetadata.js
init_abis();
init_readContract();
init_internal();
async function getMetadata(client, parameters) {
  let { token, ...rest } = parameters, { address } = resolveToken(client, { token }), declared = findDeclaredToken(client, token), [decimals_, name, symbol] = await Promise.all([
    declared?.decimals ?? readContract(client, {
      ...rest,
      abi: erc20Abi,
      address,
      functionName: "decimals"
    }),
    declared?.name ?? readContract(client, {
      ...rest,
      abi: erc20Abi,
      address,
      functionName: "name"
    }),
    declared?.symbol ?? readContract(client, {
      ...rest,
      abi: erc20Abi,
      address,
      functionName: "symbol"
    })
  ]);
  return {
    decimals: decimals_,
    name,
    symbol
  };
}

// node_modules/viem/_esm/actions/token/getTotalSupply.js
init_abis();
init_readContract();
init_internal();
async function getTotalSupply(client, parameters) {
  let { decimals, token, ...rest } = parameters, [amount, { decimals: resolved }] = await Promise.all([
    readContract(client, {
      ...rest,
      ...getTotalSupply.call(client, { token })
    }),
    resolveTokenWithDecimals(client, {
      decimals,
      token
    })
  ]);
  return toAmount(amount, resolved);
}
(function(getTotalSupply2) {
  function call2(client, args) {
    return defineCall({
      address: resolveToken(client, args).address,
      abi: erc20Abi,
      args: [],
      functionName: "totalSupply"
    });
  }
  Object.defineProperty(getTotalSupply2, "call", { configurable: !0, enumerable: !0, value: call2, writable: !0 });
})(getTotalSupply || (getTotalSupply = {}));

// node_modules/viem/_esm/clients/decorators/public.js
init_prepareTransactionRequest();
init_sendRawTransaction();
init_sendRawTransactionSync();
function publicActions(client) {
  return {
    call: (args) => call(client, args),
    createAccessList: (args) => createAccessList(client, args),
    createBlockFilter: () => createBlockFilter(client),
    createContractEventFilter: (args) => createContractEventFilter(client, args),
    createEventFilter: (args) => createEventFilter(client, args),
    createPendingTransactionFilter: () => createPendingTransactionFilter(client),
    estimateContractGas: (args) => estimateContractGas(client, args),
    estimateGas: (args) => estimateGas(client, args),
    getBalance: (args) => getBalance(client, args),
    getBlobBaseFee: () => getBlobBaseFee(client),
    getBlock: (args) => getBlock(client, args),
    getBlockNumber: (args) => getBlockNumber(client, args),
    getBlockReceipts: (args) => getBlockReceipts(client, args),
    getBlockTransactionCount: (args) => getBlockTransactionCount(client, args),
    getBytecode: (args) => getCode(client, args),
    getChainId: () => getChainId(client),
    getCode: (args) => getCode(client, args),
    getContractEvents: (args) => getContractEvents(client, args),
    getDelegation: (args) => getDelegation(client, args),
    getEip712Domain: (args) => getEip712Domain(client, args),
    getEnsAddress: (args) => getEnsAddress(client, args),
    getEnsAvatar: (args) => getEnsAvatar(client, args),
    getEnsName: (args) => getEnsName(client, args),
    getEnsResolver: (args) => getEnsResolver(client, args),
    getEnsText: (args) => getEnsText(client, args),
    getFeeHistory: (args) => getFeeHistory(client, args),
    estimateFeesPerGas: (args) => estimateFeesPerGas(client, args),
    getFilterChanges: (args) => getFilterChanges(client, args),
    getFilterLogs: (args) => getFilterLogs(client, args),
    getGasPrice: () => getGasPrice(client),
    getLogs: (args) => getLogs(client, args),
    getProof: (args) => getProof(client, args),
    estimateMaxPriorityFeePerGas: (args) => estimateMaxPriorityFeePerGas(client, args),
    fillTransaction: (args) => fillTransaction(client, args),
    getRawTransaction: (args) => getRawTransaction(client, args),
    getStorageAt: (args) => getStorageAt(client, args),
    getStorageValues: (args) => getStorageValues(client, args),
    getTransaction: (args) => getTransaction(client, args),
    getTransactionConfirmations: (args) => getTransactionConfirmations(client, args),
    getTransactionCount: (args) => getTransactionCount(client, args),
    getTransactionReceipt: (args) => getTransactionReceipt(client, args),
    iterateLogs: (args) => iterateLogs(client, args),
    multicall: (args) => multicall(client, args),
    prepareTransactionRequest: (args) => prepareTransactionRequest(client, args),
    readContract: (args) => readContract(client, args),
    sendRawTransaction: (args) => sendRawTransaction(client, args),
    sendRawTransactionSync: (args) => sendRawTransactionSync(client, args),
    simulate: (args) => simulateBlocks(client, args),
    simulateBlocks: (args) => simulateBlocks(client, args),
    simulateCalls: (args) => simulateCalls(client, args),
    simulateContract: (args) => simulateContract(client, args),
    verifyHash: (args) => verifyHash(client, args),
    verifyMessage: (args) => verifyMessage(client, args),
    verifySiweMessage: (args) => verifySiweMessage(client, args),
    verifyTypedData: (args) => verifyTypedData(client, args),
    uninstallFilter: (args) => uninstallFilter(client, args),
    waitForTransactionReceipt: (args) => waitForTransactionReceipt(client, args),
    watchBlockHeaders: (args) => watchBlockHeaders(client, args),
    watchBlocks: (args) => watchBlocks(client, args),
    watchBlockNumber: (args) => watchBlockNumber(client, args),
    watchContractEvent: (args) => watchContractEvent(client, args),
    watchEvent: (args) => watchEvent(client, args),
    watchPendingTransactions: (args) => watchPendingTransactions(client, args),
    token: bindPublicToken(client)
  };
}
function bindPublicToken(client) {
  return {
    getAllowance: bindActionDecorators(client, getAllowance),
    getBalance: bindActionDecorators(client, getBalance2),
    getMetadata: bindActionDecorators(client, getMetadata),
    getTotalSupply: bindActionDecorators(client, getTotalSupply)
  };
}

// node_modules/viem/_esm/clients/createPublicClient.js
function createPublicClient(parameters) {
  let { key = "public", name = "Public Client" } = parameters;
  return createClient({
    ...parameters,
    key,
    name,
    type: "publicClient"
  }).extend(publicActions);
}

// node_modules/viem/_esm/clients/transports/createTransport.js
init_buildRequest();
init_uid();
function createTransport({ key, methods, name, request, retryCount = 3, retryDelay = 150, timeout, type }, value) {
  let uid2 = uid();
  return {
    config: {
      key,
      methods,
      name,
      request,
      retryCount,
      retryDelay,
      timeout,
      type
    },
    request: buildRequest(request, { methods, retryCount, retryDelay, uid: uid2 }),
    value
  };
}

// node_modules/viem/_esm/clients/transports/fallback.js
init_base();
init_node();
init_rpc();
init_wait();
function fallback(transports_, config = {}) {
  let { key = "fallback", name = "Fallback", rank = !1, shouldThrow: shouldThrow_ = shouldThrow, retryCount, retryDelay } = config;
  return (({ chain, pollingInterval = 4e3, timeout, ...rest }) => {
    let transports = transports_, onResponse = () => {
    }, transport = createTransport({
      key,
      name,
      async request({ method, params }, options) {
        let includes, fetch2 = async (i = 0) => {
          let transport2 = transports[i]({
            ...rest,
            chain,
            retryCount: 0,
            timeout
          });
          try {
            let response = await transport2.request({
              method,
              params
            }, options);
            return onResponse({
              method,
              params,
              response,
              transport: transport2,
              status: "success"
            }), response;
          } catch (err) {
            if (onResponse({
              error: err,
              method,
              params,
              transport: transport2,
              status: "error"
            }), shouldThrow_(err) || method === "eth_sendRawTransactionSync" && err instanceof BaseError2 && err.walk((e) => e?.code === 4) || i === transports.length - 1 || (includes ??= transports.slice(i + 1).some((transport3) => {
              let { include, exclude } = transport3({ chain }).config.methods || {};
              return include ? include.includes(method) : exclude ? !exclude.includes(method) : !0;
            }), !includes))
              throw err;
            return fetch2(i + 1);
          }
        };
        return fetch2();
      },
      retryCount,
      retryDelay,
      type: "fallback"
    }, {
      onResponse: (fn) => onResponse = fn,
      transports: transports.map((fn) => fn({ chain, retryCount: 0 }))
    });
    if (rank) {
      let rankOptions = typeof rank == "object" ? rank : {};
      rankTransports({
        chain,
        interval: rankOptions.interval ?? pollingInterval,
        onTransports: (transports_2) => transports = transports_2,
        ping: rankOptions.ping,
        sampleCount: rankOptions.sampleCount,
        timeout: rankOptions.timeout,
        transports,
        weights: rankOptions.weights
      });
    }
    return transport;
  });
}
function shouldThrow(error) {
  return !!("code" in error && typeof error.code == "number" && (error.code === TransactionRejectedRpcError.code || error.code === UserRejectedRequestError.code || error.code === WalletConnectSessionSettlementError.code || ExecutionRevertedError.nodeMessage.test(error.message) || error.code === 5e3));
}
function rankTransports({ chain, interval = 4e3, onTransports, ping, sampleCount = 10, timeout = 1e3, transports, weights = {} }) {
  let { stability: stabilityWeight = 0.7, latency: latencyWeight = 0.3 } = weights, samples = [], rankTransports_ = async () => {
    let sample = await Promise.all(transports.map(async (transport) => {
      let transport_ = transport({ chain, retryCount: 0, timeout }), start = Date.now(), end, success;
      try {
        await (ping ? ping({ transport: transport_ }) : transport_.request({ method: "net_listening" })), success = 1;
      } catch {
        success = 0;
      } finally {
        end = Date.now();
      }
      return { latency: end - start, success };
    }));
    samples.push(sample), samples.length > sampleCount && samples.shift();
    let maxLatency = Math.max(...samples.map((sample2) => Math.max(...sample2.map(({ latency }) => latency)))), scores = transports.map((_, i) => {
      let latencies = samples.map((sample2) => sample2[i].latency), meanLatency = latencies.reduce((acc, latency) => acc + latency, 0) / latencies.length, latencyScore = maxLatency === 0 ? 1 : 1 - meanLatency / maxLatency, successes = samples.map((sample2) => sample2[i].success), stabilityScore = successes.reduce((acc, success) => acc + success, 0) / successes.length;
      return stabilityScore === 0 ? [0, i] : [
        latencyWeight * latencyScore + stabilityWeight * stabilityScore,
        i
      ];
    }).sort((a, b) => b[0] - a[0]);
    onTransports(scores.map(([, i]) => transports[i])), await wait(interval), rankTransports_();
  };
  rankTransports_();
}

// node_modules/viem/_esm/clients/transports/http.js
init_request();

// node_modules/viem/_esm/errors/transport.js
init_base();
var UrlRequiredError = class extends BaseError2 {
  constructor() {
    super("No URL was provided to the Transport. Please provide a valid RPC URL to the Transport.", {
      docsPath: "/docs/clients/intro",
      name: "UrlRequiredError"
    });
  }
};

// node_modules/viem/_esm/clients/transports/http.js
init_createBatchScheduler();
init_http2();
init_id();
init_uid();
var signalId = 0, signalIds = /* @__PURE__ */ new WeakMap();
function getSignalId(signal) {
  if (!signal)
    return "default";
  let id = signalIds.get(signal);
  if (id !== void 0)
    return id;
  let nextId = signalId++;
  return signalIds.set(signal, nextId), nextId;
}
function http(url, config = {}) {
  let { batch, fetchFn, fetchOptions, key = "http", maxResponseBodySize, methods, name = "HTTP JSON-RPC", onFetchRequest, onFetchResponse, retryDelay, raw } = config, batchId = uid();
  return ({ chain, retryCount: retryCount_, timeout: timeout_ }) => {
    let { batchSize = 1e3, wait: wait2 = 0 } = typeof batch == "object" ? batch : {}, retryCount = config.retryCount ?? retryCount_, timeout = timeout_ ?? config.timeout ?? 1e4, url_ = url || chain?.rpcUrls.default.http[0];
    if (!url_)
      throw new UrlRequiredError();
    let rpcClient = getHttpRpcClient(url_, {
      fetchFn,
      fetchOptions,
      maxResponseBodySize,
      onRequest: onFetchRequest,
      onResponse: onFetchResponse,
      timeout
    });
    return createTransport({
      key,
      methods,
      name,
      async request({ method, params }, options) {
        let body = { method, params }, fetchOptions2 = options?.signal ? { signal: options.signal } : void 0, { schedule } = createBatchScheduler({
          id: `${batchId}.${url_}.${getSignalId(options?.signal)}`,
          wait: wait2,
          shouldSplitBatch: (size4) => size4 > batchSize,
          // Give every request its id before the batch goes out. A reply
          // that carries the id of a request goes only to that request.
          // Replies that carry no requested id, such as `id: null` when the
          // server could not read a request, fill the requests left without
          // a reply in order. A request still without a reply gets an error.
          fn: async (requests) => {
            let body2 = requests.map((request) => ({
              ...request,
              id: idCache.take()
            })), replies = await rpcClient.request({ body: body2, fetchOptions: fetchOptions2 }), byId = new Map(body2.map(({ id }) => [String(id), void 0])), unattributed = [];
            for (let reply of replies) {
              let id = String(reply.id);
              byId.has(id) ? byId.set(id, reply) : unattributed.push(reply);
            }
            return body2.map(({ id }) => byId.get(String(id)) ?? unattributed.shift() ?? {
              jsonrpc: "2.0",
              id,
              error: {
                code: -32603,
                message: "Missing response for request."
              }
            });
          }
        }), fn = async (body2) => batch ? schedule(body2) : [
          await rpcClient.request({
            body: body2,
            fetchOptions: fetchOptions2
          })
        ], [{ error, result }] = await fn(body).catch((err) => {
          if (raw && err instanceof RpcRequestError)
            return [{ error: err.cause, result: void 0 }];
          throw err;
        });
        if (raw)
          return { error, result };
        if (error)
          throw new RpcRequestError({
            body,
            error,
            url: url_
          });
        return result;
      },
      retryCount,
      retryDelay,
      timeout,
      type: "http"
    }, {
      fetchOptions,
      url: url_
    });
  };
}

// node_modules/viem/_esm/index.js
init_address2();
init_isAddress();

// src/alerts.ts
import { createHmac } from "node:crypto";

// node_modules/viem/_esm/chains/definitions/mainnet.js
init_defineChain();
var mainnet = /* @__PURE__ */ defineChain({
  id: 1,
  name: "Ethereum",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  blockTime: 12e3,
  rpcUrls: {
    default: {
      http: ["https://ethereum.reth.rs/rpc"]
    }
  },
  blockExplorers: {
    default: {
      name: "Etherscan",
      url: "https://etherscan.io",
      apiUrl: "https://api.etherscan.io/api"
    }
  },
  contracts: {
    ensUniversalResolver: {
      address: "0xeeeeeeee14d718c2b47d9923deab1335e144eeee",
      blockCreated: 23085558
    },
    multicall3: {
      address: "0xca11bde05977b3631167028862be2a173976ca11",
      blockCreated: 14353601
    }
  }
});

// node_modules/@adraffy/ens-normalize/dist/index.mjs
var COMPRESSED$1 = "AEkVMQnvDV0B0wKWAQYBQgDpATQAoQDcAIUApwBsAOMAcACTAEUAigBRAHkAPgA/ACwANwAoAGIAHgAvACsAJQAXAC8AHAAhACIALwAVACsAEQAiAAsAGwARABgAFwA7ACoAKwAsADQAFgAtABIAHAAhAA4AHQAdABUAFgAZAA0ADgAXABAAGQAUABIEtAYQASIUOjfDBdMAsQCuPwFnAKUBA10jAK5/Ly8vLwE/pwUJ6/0HPwbkMQVXBVgAPSs5APa2EQbIwQuUCkEDyJ4zAsUKLwKOoQKG2D+Ob4kCxcsCg/IBH98JAPKtAUECLY0KP48A4wDiChUAF9S5yAwLPZ0EG3cA/QI5GL0P6wkGKekFBIFnDRsHLQCrAGmR76WcfwBbBpMjBukAGwA7DJMAWxVbqft7uycM2yDPCLspA7EUOwD3LWujAKF9GAAXBCXXFgEdALkZzQT6CSBMNwmXCYgeG1ZZTOODQgATAAwAFQAOa1QAIQAOAEfuFdg98zlYypXmLgoQHV9NWD3sABMADAAVAA5rIFxAlwDD6wAbADkMxQAbFVup+3EB224cHQVbBeIC0J8CxLAKTBykZRRzGm1M9QC7DWcC4QALLTSJF8mRAoF7ARMbAL0NZwLhAAstAUhQJZFMCgMt+wUyCddpF60B10MASSsSdwIxFiEC6ye5N2sAOeEB9SUAxw7LtQEbY4EAsQUABQCK00kFG8MfBxcAqCfRAaErLQObAGcBChk+7Td0BBgXAKoBxwIhANMrEnM681CwBZA6dyc1SAX6JwVZBVivuAVpO11CEjpYQZd7k2ZfofgLEwPFByXxdyMEo0sCU1MCdRurJwGPo6U1WwNFFwSDYQkA0QarPy8jBykCOV0AawFhH3EAgx0ZAJUBSbcAJ2kXAa/FAzctIUNTAW9ZBmUCZQDxSRcDKQEFAElBAKsAXQBzACu1Bgfz7xmNfwAJIQApALMbRwHRAdsHCzGXeIHoAAoAEQA0AD0AODN3edPAEF8QXAFNCUxsOhULAqwPpgvlERUM0SrL09gANKkH6wNTB+sDUwNTB+sH6wNTB+sDUwNTA1MDUxwK8BrTwBBfD0gEbQWOBYsE1giDJkkRgQcoCNJUDXQeHEcDRQD8IyVJHDuTMwslQkwMTQMH/DZCbKd9OANHMatU9ZCiA8syTzlsAR5xEqAAKg9zHDW1Tn56R3GgCktPrrV/SWJOZwK+Oqg/+AohCZNvu3dOBj0QFyehEPMMLwGxATcN6UvUBO0GNwTFH3kZFQ/JlZgIoS3ZDOkm3y6dgFYj8Sp/BelL8DzZC0lRZA9VC2EJ3zpfgUoDHQEJIocK2Q01CGkQ7wrFZw3hEUEHNQPRSZYAoQb9Cw0dMRWxJgxiqAsFOXMG9xryC4smqxMlevgFzxodBkkBJRr7AMsu44WsWi1cGE9bBf8LISPDFKRQHA0hQLN4RBoXBxElpQKNQ2xKg1EyHo8h8jw5DWIuD1F4B/E8ARlLC308mkanRQoRzj6JPUQiRUwoBDF7LCsnhwnLD4EMtXxuAVUJHQmtDG0TLRETN8EINQcVKZcgJxEIHUaRYJYE85sD7xPNAwcFOwk9Bw8DsRwpEyoVJQUJgSDTAu820S6vAotWfAETBccPIR/bEExH3A7lCJcCYQN/JecAKRUdABMilwg/XwBbj9RTAS7HCMNqaCNwA2MU410RbweNDlMHoxwvFbsc3XDEXgeGBCifqwlXAXEJlQFbBN8IBTVXjJwgPWdPi1QYlyBdQTtd+AItDGEVm0S5h3QChw9nEhcBMQFvBzUM/QJzEekRZxCRCOeGADWxM/Q6IQRLIX8gDQojA0tsygsjJvUM9GUBnxJeAwg0OXfqZ6dgsiAX+QcVMsFBXCHtC45PyQyYGr0YPlQqGeAHuwPvGu8n5kFTBfsDnw86STPqBLkLZQiHCTsARQ6fEwfTGGYKbYzMAS2HAbOVA1ONfwJriwYzBwcAYweDBXXhABkCowifAAEAywNTADUCqQeZABUAgT0BOQMjKwEd4QKLA48ILccBkSsB7yUEF78MEQDzM25GAsOtAoBmZp4F2VQCigJFMQFJIQQBSkNNA6tt3QDXAEcGD9tDARGnRscW3z8B22snAMMA9wABMQcBPQHJAe9pALMBWwstCZ6vsQFJ5SUAfwARZwHTAoUA2QAxAHvtAU8ASQVV9QXPAktFAQ0tFCdTXQG3AxsBLwEJAHUGx4mhxQMbBGkHzwIQFxXdAu8qB7EDItsTyULBAr3aUQAyEgo0CrUKtB9f81wvAi1uPUwACh+kPsM/SgVNO087VDtPO1Q7TztUO087VDtPO1QDk7veu94KaF9BYecMog3QRMQ6RRPXYE1gLhPELbMUvRXKJVIZORq4JwEl4FUFDwAtz2YsCCg0cRe4ADspZIM9Y4IeLApHHONTjVT0LRcArUueM6sNqBsRRDwFQ3XpYiYWCgoeAmR9AmI+V0mrVzccAqHzAmiUAmYFAp+AOBcHAmY3AmYiBGoEewN/DwN+jjkCOXMTOX46Hx8CbBkCMjI4BgJtwwJtquuGL2NBJwFjANoA3QBGAQeUDIkA+ge+AAmxAncrAnaeOwJ5Rz8CeLYZWNdFqkbTAnw7AnrEAn0FAnzsBVUFHEf8SHlfIAAnEUlUSlcRE0rIAtD9AtDISyMDiEsDh+JEwZEuAvKdXP8DA6pLykwpIctNSE2rAos7AorUvRcDGT9jAbMCjjMCjlg8k30CjtUCjlh0UbBTMQZS0FSBApP3ApMIAOUAGFUaVatVzAIsFymRgjLdeGJFNzUCl5sC765YHaQAVSEClosClniYAKVZqFoFfUkANwKWsQKWSlxAXM0CmccCmWBcxl0DFQKclzm+OpkCnBICn5cCnrSGABkLLSYLAp3tAp6OALE5YTBh6wKezwKgagGlAp6bGwKeSqFjxGQjIScCJ6sCJnoCoPcCoEgCotkCocACpisCpcoCp/sAeQKn7mh4aK3/RWoYas0CrN8CrKoCrWMCrP4CVxkCVdgCsd3TAx9KbJMCsrkJArLkE2zcbV9tRFsDJckCtlg3O26MAylBArhaArlDEQK5JnNwMnDdAr0VArvWcJIDMg0CvoRx/gMzbQK+FnMec0sCw8cCwwBzfnRHMUF03AM8owM8lgM9uwLFeALGQwLGDIUCyGVNAshAAslLAskqAmSZAt3OeHVdeKp5IUvMAxifZv4CYfAZ75Ugewdejl63DQLPZwLPaCtHT87vD5sAwqkCz28BJeYDTg5+RwEC3CMC24YC0ksDUlgDU1sA/QNViICFO8cS6VxBghiCz4LKg4kC2sMC2dqEDIRFpzgDhqEAKwNkCoZtVfUAUQLfYQLetG9zAuIr7RAB8ywjAfSXAfLOgwLr7wLpbHUC6vUC6uAA9UMBtQLuhQLrmJamlv8C7jsDhdyYdXDccZ0C8v8AZQOOEpmPAvcPA5FqA5KDAveUAvnVAvhimhiap7czmxoDnX8C/vYBFwA1nxifrwMFiQOmZgOm1QDNwQMGZqGEogEFAwxFAQsBGwdpBl21YwEAtwRnuw2HHq8JABNxNQAfAy8SSQOFewFfIx0AjOsAHQDmnwObjQizBhufwQCnBRG76R09PhZ4BWg3PkArQiFCtF9xEV+8AJbFBTIAkEwZm7k7JmAyEbrPDi8YxhiJyfYFVwVYBVcFWAVjBVgFVwVYBVcFWAVXBVgFVwVYRhUI14VnAgICCmRe6SsEyQOxBi+7uwC7BKe7AOdAKRayBUY+aT5wQj9Ctl91N1/oAFgRM6sAjP7Ma8v8pudGej0mIwQrFic2NX5t32rB8RnCLGkBa9duMBcFXwVqycHJuAjPSVsAAAAKfF59i74AMz+BAAMW0QblrSMFAIzDCwMBDQDlZR09JB9KQrFCvEE4I18nYDYnOCMJwT0KRD9DPng+gT5wPnECiUK8SUI7X8tOT2pNCixrVC9qC24fX+AzOhsJZ5sKYiMrPB0mQqtCvCvMAcv8X8kOHy4JCAkifp3fajotShfJq8msCWXBy8wKYEFfD+UQoxEAk40dRUIlG6ltOc44CjM/Qz5wQj8cBwodTEdsWywtWuG8Egp97R0rQj8cXQhKCQ4zVENCNwQ7Q5wsCoEbLUI/G/UIUyIjGDAxAAWPYfBeCnFkyWALYC0jbkNgGTkCGx5gswYCaxBlTmBNEQFk52AVYJVgfWCzYEtgkWgWFwa1DtxVqbxaC0MWqwG7K83BAh8VABwDHgF5AmwvMJVSgAGKCrhHGgDkI3SOCsoNpk3qAZsCh5xPBUBfAPf3BwA0FlcMC6UMJB+6r0eAgQw0ABUTnyuCCHoC0gtLZREbANhOBnUECh5aADEAtritAJQnCxZvqyQ4nxkBWwGGCfwD2e0PBqoGSga5AB3LValaCbthE4kLLT8OuwG7ASICR1ooKCggHh8hLBImBiEMjQBUAm5XkEmVAW4fD3FHAdN1D85RIBmpsE3qBxEFTF8A9/cHAHoGJGwKKwulODAtx69WDQsAX7wLAGNAlQh6AOpN7yIbvwAxALa4rQCUJy07Ds4CkBh7ULtYyHRyjsOlmw/ZFUkb7AEpEFwSBh/lAccJOhCTBQ8rDDYLABEAs+AiAQIApADhAJiCCrJrOS8AFABbG8YubHYqDcEQAjskHNPhHB4LG30CewTBCqrxbAAnLQ6mLs6hHAe7CQAQOg+7GkcczaF3HgE9Kl8cLs4RGQB9q9ocAuugCAHCAULz5B9lAb4Jtwz6CDwKPgAFwAs9AksNuwi8DTwKvAk8DrsFmAEbawouzqEqD4sa4QHDAREWOwCgCzsLuxC7BBiqe9wAO2sMPAACpgm8BRvQ9QUBvgH6bsoGewG7D00RErwBAQDqAQAAdBVbBhbLFPxvF7sYOxjbL7ZtvgNIqLsAB7sALrsC6w5WAAq7BAAeuwJVICp/FTwVuwG+J+QAsloBvSjgo7vIAAFbAAG7AAJbAALjAAg7AA67AgAbu6VbDr/EAPQAaPuoOwMBu5UnSwDn3Rm7CBp7CKEFCv9wAN+7p7sau6OLeXIG+6mbgwASuwYbCwG8AACGAG27BgALu6c7ARo7ugihnMoBuwvtB8CpOwDhewG/AADlABW7AAb7AAm7AGmLABq7GLuOaRX7AA5rAC5LHgAGuwAXuwghAA1KAcIAt68mAcAAALQADpsAHBsBv/7hCqEABcYLFRXbAAebAEK7AQIAabsAC3sAHbsACLsJoQAFygBunxnVAJEIIQAFygABOwAH2wAdmwghAAaaAAl7ABsrAG0bAOa7gAAIWwAUuwkhAAbKAOOLAAk7C6EOxPtfAAc7AG6cQEgARwADOwAJrQM3AAcbABl7Abv/Aab7AAobAAo7AAn7p+sGuwAJGwADCwAQOwAIPAAUOwARawAPiwAN6wANuwAZCwYWGwAVOwBumxm7ALobLgATOwMAaSsKAOFLAAI7AARSABd7BRsABtAAGLsAC/sAX7sAa/sA5IsBuwAXdgG8AAFyC6EABUoAbXYAB/sA5XsAHGseAXsoUgA5RQD+Bw0McgAoKnABpAUIXgG8XiMMCQdvS2xfKokfPBRiLTYDoQq0AdgAFgLRA24BdnJHUhQhA08CFT4BLAYDc0a8e1J6QAApADEB+wBTCtsAe5AsASsAduUNETJGAUoAVwUAAVABB4rMAHg7BCClAFoA1hUAlWg3H4sAzWuxAM/UFgjCdXMbGFYdCdEBiJCrIlNTTUgSPMKJ+QB/HDdAKSvgEZdPAHIBKSwwKUIZDwMwVQT3xe4AS2XcAGoCcQI/EXo6x3guNdUGBQAQGx0KCAwqBB8dKU5TTgi5ugAKEs0AJgABGgCGAIkAjjUA7gC0AOAAnTwAuwCrAKYAoQDyAJ8A0wCcAOsBDAEHAMAAeQBaAMsAzQEHANcA6wCIAKIBNQDjANgA1QMBByoz1NTU1LbA3M3QzkMyFwFNAVcvRwFVAWQBYwFWAUdLQ0VoDQFOFQcIAzI2DAcAIg0kJiksODo6PT09Pj8OQB5RUVFRU1NSUylUVVdWVhxdYWFgYmEjZmhwb3JycnJycnR0dHR0dHR0dHR0dnZ3dnVbAEDsAEUAlgB0AC4AYvIAigBTAFMAMwJz6QCH//LyAGAAj+wAmwBLAF4AYPn5qgCBAIEAZQBSAK0AHgCyAH8CPAI/APgA4wD6APoA5AD7AOUA5QDkAOIAKQJ3AU0BPAE6AVABOgE6AToBNQE0ATQBNAEYAVQPACsIAABNFwoWAxUWDgCKAJIAogBLAGQYAi0AcABpAJEDEgMkKgMeQT5HKQCLAksAwwJTAqAAugKSApICkgKSApICkgKHApICkgKSApICkgKSApECkQKUApwCkwKSApICkAKQApACkAKOApECcQHQApMCmwKSApICkRZ5CwD6BQOnAl0CNhcBUBA1At4RCisTAUo3E02RAXekPAFlWQD/Az1HAQAAkykeGI9qAClgAGkALgCJA5TMi/CuhFoFuisOwhEBndV0KgsEIzFsATNabAGyAN5+gH9+gH6BgoJ+g4aEfoWIhoCHgoiCiX6Kfot+jIqNfo5+j4KQfpF+kn6TfpSDlYiWgpd+2gLabOEC2GwAgmwkbKAAg2xsBEkERgRIBEsESQRPBEwERwRNBE8ETgRKBEwETwCWZmwAowOIbAC0ZgEFbADJUWxsAM9sAgxsAPZabAD2ARkA9gD0APQA9QD0A31ebNSEI2XAAPYA9AD0APUA9BxsbACJWmwA9gCJARkA9gCJAL4A6AAIAPYAiQN9XmzUhCNlwBxsAPdabAEZAPYA9gD0APQA9QD0APcA9AD0APUA9AN9XmzUhCNlwBxsbACJWmwBGQD2AIkA9gCJAu0A9gCJAL4CNwD3AIkDfV5s1IQjZcAcbAJDATZsAkoBOWwCS8FsbAJXbGwDnwLtA58DnwOgA6ADoAOg1IQjZcAGA31ebBxsbACJWmwBGQOfAIkDnwCJAu0DnwCJAL4CNwOfAInUhCNlwAYDfV5sHGwEPmwAiQQ/AIkGjTFtIDFs1m4DKGwDrAJsbABVWv4VMgJsbACJAmwAVAEAul5sAmxebGwAiV5sAmxebD3YAEls1gJsbEbCxxP/x5BApA0KYFA89AsjTx97EHmJQPyocItC2JnNFRCEnFU6SFTDoI0PxeRNRoNRWkpzVnWW8pTagkNmgf+jGupqZ3eu50LAFnc+OzfJwdub1AdpOy76VnijWNR/CMEevikQkFyQuLuPajxWi9chqOoMJ7qpCN4sx3LJG4Myu8kD68wC6+iAwt+pU1JEeY13rpCVkXSZfinVKn4xZpxsI3Lp8bJLrJ9ujkrIalMRBAcv/GSKEtowzcEn5XmJw2BagB8V2UWJoJHZ14SXhM7p0XeGFOuw6mlvyq99WYp5XxrO6ru9nn4RHcOkJ7hx5UqWtman7yVMLzYXQefQRUdIY70RYQE8+aAzCNSGQkXiHfnHYRMi+xczKDdZLk3AV1gzxkkSHLjBwuq8shIJ+/RAbqjqQbugFhe0rqklu432EERkM5k9y1DXzds46oLqKAx6OhPT2WiqEfhaITn7OF9Y694AmKmUvbpWp0xJqDaf3jeNJXnK6NpnGcFOmbclbARC+5+5U52ufw5b0Hh+2LrrNimvZe4eYmApRsZnJE310SqB+1xB6rSJfnV1f2D0awB18Oc0sXAFqIlgHgWiaZGdvP5CJUSsCTCQUC335+iSkwPlLJJ5lwjTSn9Lw22NbK1Tu8w+bUpHtDRDPho7Gun8aw2Jzu9i+N0Ot/kPMbLAb/rUQ82kfpk85qLDkfxLl39QPDngo72GYh/Xigbpcm1pA23D2ywt3D8GgMOao040wDqkHxOEx0OhC+ZmHiIdjK7yRbfJD2ouZbAedhD3p7s8WDmCJfNforgDYPGAXSI08fTjPZ5B37lc5VXGzc1vJmibDwBNVzXuaUzg7N5H4BxqjhJ+kz9HLUJys7bpBDYAPvbut13AwJCWd059tS8YTYgC8HwrkewBfa1LSSpmMr9uR2EekTiAMH+Mx4AGzgbquccwBDlLmRhgXL/YiLPCEb6d2k5qJ6o800qddABkpqt7NG+sc2uvHZwZs57W1AHTFM1KkMShasADAh2FvzbzJOzVDMS3ZlT2BSFKdnkZFB6JyqJbhm6XANis9TrtzJdlPVp+rl8v3nIke6Jou7m2TKu53Vounupgkz2LzrQPhhatLIG7rfF/gUKWp15X3LKt+ZvuCDSqPUigF9yJntimC1HJR7Yj/dUrLAXWrT+1tnwPJJLGKAlQ5VeNDWRKCTt2vz3rJuo4+gIt75/Mkfl/gSZblZ9r/SEeeosZXneli/xNh1WVCvkRt2RnyyjtMkMqhzXh1PVOCbILqv0r7rGYm0CHIyKdhHL90cl9E1I6eEtQTCt6RXj8M0HHrHCHLVRpNM6WIbT5BCMGVnL0o5895qSRbCJz+5I8PGMhAN/Xrj4BgIdlKqlHtBHqTJwmK169toZ2IWxNzrAbIG7zh85Q/LG2A4yBcaBel52zdunokB0lv3A7kXnTI7M6ZnfZ7nwuj5lkGhqSpW+w5CI/FmRlplBEbnZy1ZxS3DL8rf1YWhO5XivWZBSRh1gFsjjyj3qRG1cm/6ors7WsEif6WRxns1MKDZa6KrbfMQ/swIb+2nb0tqxHeii6FcgVeAjE/Xwac1owx04dJKG8R5YQgHNnEfHf0qb8WOnU0eQSjazq+IK7cSuCqYzPEUB/x+QgGZqM3dBoYvNvZVOHDkbgdilWdagqO5bkybXfLpyMPuGq8mvAAEZGbR6RwXGlW9ErOWTfnjfx6dXFJqBj0OBSGFz4lWQasNOmVJeN4SFWSLfOGB/7ehV5YuoNNROHZEG9ElVuMnqbDMMuDleOt/cN/gsWxGw128mwU8/HxkOKqdTZnI7dHka67WCTf/FmBrxpNCaKJ1GxBTCSS7MNfhNj8S4Gtotg6Z3AM9cAeVROnppUMaiV5jjudLnNqoVrKO1/FijLlAc74kxydxKX1RQuMqHR63eecYr5o6MJ+B78VsLlCrpelWh6GOrCOBIoQmIcdpJL1pwE2zzZqBkecGTdK8KMOB6r1eNRURyrz6M899TZaoS/vNOxHf+5gORU+OyYIcIW6diP25GHF6u8TNjuL/GJzCnLLXd01KrsjRa51v4+O/VIAWXESJxfxWjv628J+cWUQpoD+Yytzs3jSMRJ23/XT+vUdtUMLDQq1vnIoeg/GjWh88MT6k9dRqDaQ+vodilFgvjuNw5pJpId9mfwyYeLCGb3BmHXdfQfhfPRQaupe/f8TG4Bk3eDKlYBaEK3kZYNN2Sdxz47m/vYBxvIOKtnqplB1pebzuXmAr/MuzQCknKe653dzaWQQ7MUhWYWvzIZwLe1v0rXxImLaz+AkAu+sYikhouNF3EW6w4crZ6MuUiDbIAx8XhAfegcvW6x9BPb3/sCxGWu9YyatqExB+TSm69qIkI9IwhjrcnzME+jWBx4mNQm5WwLzUjSyY4FZ0aMF5YFlXUD4hL4XfOeYv5rDe2s2D/Cn+28fZ9UCnOQvXFMnQqfc0G+ZqOWWD9l/liqUPaNQzZjxCHpUAD8Rcc90MniQ02ugHWsUupFUvhC9usY7zNPt5F2jO7qgzhafsQSd50jgLrC6Qx6bpHbXR3WNAu1BzGmwbz+ebGmwTjdy006Y6zipP7n/OJlvSmbq+SY+nefAVKK6EBMPbce5n3IdRI8+vbxCpN53rw3TvgNds1SuMiuLGxt89L71mxPDeanGhyHvOjmO56tnVpoHalQnL6TqNuqKsHjHCIKB4pCgj4WyYPvRvYvqi5EMr7lN3MotPR/KH7JUD1lZbU0QzfbrEBJnuQiVAyAC9vwXWp2TRU1/0aapyAH2cbglEHVAdl+1rb1u147uV0td1eNoQZsqHrIMIYVPXtLk2TIU3cJE08PjoYNDpfF/IcJnYQHl6nsplczX3Rgah4NbJJHl//5scUufqsSd//kbIS406ZWoMP//+jhGUswX/5nVNz/jAj9KmXPtAmMiK+khhbn1w/mELzZMT/WxcW//y/jsHaOM/61oAW/CjYhJtY622/TtMYuP7bilBvbiT3vB9n8IcFPnwM78H0KfhYDRdY5PhWJ4jWRQzB+HT5NVZV56LG82hcQms+jOTT/c9Y9sx5rPi1/wB7f/+c5UfUCKk3iwwCuywUc2MGnAwsXf1E5hoI55x1Q/Qby+sWH8NRjavZ8VaDsdi1NUVhH86BJHX1yaFt1w1OYeL5LVmdN+5Q+KuTvXEPDzUCg6xp0HhsUhTWSe7MZMM/6rsTUb0/nbUE3YQlGGt48kT1/6cnf6yHnvHtQx9EosOXN077yyEq/jE3YTiG/5SEJmXFeocJJ1EAd6vKeK6VEdJLOZ1km/EwOnZWCQpzCLKPHxrfh4yJhGq//2dos2E/3+MOcdW5EsgIdmTQUQetzRy5fQHhDBl37XbWzsqO/cASEDjyst1/8NEROqVAxWnddQV+umJ8IrKVgKvGaTc0GsQ4s8h0Osql5QKwlddPDjJhKInyWqYUKmmlIts+FIcXZ6yM6cljbsjUG2ksSOkuIw4sYHffRNgBOLApvD6XrR6Rt0rV2Uf8IpnIUVnb9Twt91QjAaD/dStSWDxg7aYY+VXIgnuowYdOkjywa2hlgrnI6PjaU3e3UjQ5Yk5mdIJGyHnv3/P+1EkMav1yFyF+FeJE/RXnWBw+Nh0aOo6TGlKX7d+dkP9+brvr79SdtXJtcD/aXBGiMNfG6/NQniQHYQlK78FEHDqOh+bDI0o+2Ub0h53EL/vlzjrBczVEZz2bOtvIL+DIzDkk9nCWt7tlqsq3l9JMtJk3r5HG2iJ9b/X11TG6wwMAjHLQ2oasaMEsydh88QPvI+hmqIHhvalpKoKOueJR0eZ9J8G2alNOIOy98jwvbc87Ewk9d+5G/tUijTmlbjFlDKXV05HalKxaRTrucc73On7yzAPS6f2v4ogiaWyWeV73dv/MsQT5HjRrsYV9dLAcI3T+zC2qEVINyNpEhoKV+xVSuWtT4AhBfpnZ7unIM+HX3msI0HiI+P+z2PFgkjGi5PqEbG/wNIWeRUjPtDEgbbubN+I4JaDLrW9borRBDob7ZFx+JdKeFVUKVeWqb/c88Ol7DhM0suLtuEd8tkDSMTD3DFx8UphPINHMHi51hAPttXL4Ektt/lKEUG/R4qZKohHjVpAcPIMiHyWr6xR8/EWnNJvBFET76yCdk5er7ADB/1bgoImhpSiZ/omZjPKPCEeZsOwvPmXL+1vlJNeGO3TzySmGA1X6e58gLrazDM71jywM1XL8zKHN6G3kB31Y8vLtP982N975SZXk2JwDvmv7AY/aDsFFk1v+nE7/hbvuOWhBH4kuemeYozPk2K22Vx/YGiDTLU7YilpOt29u3RZMBh4UJjlTP5ItxTzWv6ebL9b+GSU1Vsm2S8LMfVfJczaBSqE8J1A4YUjpsALL7++bwCPXFhaufdpDFtBlHb9makeYbqdg9ltvK/HwF/rNE6KrtWUkEcxmTB7Iyu5TiVaIgW/YxzQhpArliIMkOoK5L7ShVtF+DYqV01mk7fwop04hQRwg4KFmr5z9nYf05VVqkSe7gfnx5bxxlQ0qEV0jiwzf064qG11iEqjHcUgDWWsDs/LEGlzX31T5KVL+7D4EoKim7HBagiqRo5JI3WfDBgpKIruWz9j/J6Hp5Q/EJbMWB8NeSMuFarNw3AEYPBJtYQO/4oD/ZgPTSQ06di0EeumX5EbrdThO+fvYEVSxLtZ3AJkee0Xn0sDwNtiiZhJjJRDuG1YRKB1vOulfd9JjHeyu+UHTmrtra/pm+8Rixh4WKiLaLOCxIbZNoWRZSyyUGLPjAaAo+SQBpfO2uruWrzFxLlpvrXJNMCWtlJDKGAnlWK5xpU2tcxXbeD+sbdfwYXt/qTwDk6UqXR/aUt099DhSNl4Nk8mXwpw+b0nvjKOG6Mg1PRXjrMUMANvNgEArv8nMJs3vj1aHi8MHz/UfJWWzkcrSpZTNBhduXlGR7i+ip/THDp5R9KRNcDKECgtwgXg4EFN5HHfikP/XvsoCkHTg+NbsD8Gl6eknk4Arwn/BWGJ0hgW0/gUKrzuGZhub7igRP3abetpIm+24xEOlWl3YKpm2qTBFvX8ddDRvm1LcwnCJuEfZx12qPY9TrntMIQsv316zvpyWnyStX8VU4j6tQk+CWlLBUCJR6MdH9Cp7g2qdn2WM9qFbREmejH09dlWEPm8hPF0L7RxwRRdiCs0DP8ewk6ApoELkKU9hckSdbnXm8UHJmaNXjxv/q0fTTpu8rnl9lN0vQCpDRbCtcz12rGRFEA7Cfg7FhZn5QFkNmv1ZURKEsiZce1nS9K7HrwpC7yJV4Xt3eAVbLJfoXHrtwG60Z8gwaSnmxoL3s2ZlRqggZN/MHo1oUS4L+GwObFI596Ld4Mvi8l+cQmF1gJpkpnDio7TuO35npaMHiWzFqPSX3qNgkIPGuX0qGYnPIVsM901Yu8oZnOZOY1TbtIdFUNKNq2dP8SJ4F/VCEzIjF0/Rh+7UrZj80tC6rognVH3mqa8eCs/lcQU1Pjj98kBmAKDbZUTwosv02UunRR3n0X6c+f73mtwB7/WbQ16gO431EtwZbNG1SM4TZPBnsQSESlsfG2JLQXx5xWf4bmQ/xcVCPISAX5897JxHKLD/Xkgu57+ABR2+MMtEbX64+MNlBHpKC7sjlWVEShf5qA+dGc59LFVlZrX/Enq9z/v+wnZ1HErmxmjJjxOA+hAjVUWgtq6ygAi/8ewJDjUMFw3zhQFtbyTLDPFd21Ji5S5QPZo9nMSxdg1+DGFSN0wlWt7XeYPbHqLfliV0J1kOhQNp0VbUPy0MS2Ms66OxtSWvaULaWHnfAA+sieVVgtjDwN3nKonWapkSKRN8BKKJQpCfqo8RQI5udhfu5s5+7vwsppmAJDgz2GNA7d43VdbV2l/SrvEu4RYslmNJmfSOVbssxAhSYy6WxpIQdDB0FVBpZ6IM8yr81QN+XLZ3n/wed/R+s6LslkxKbzzst/GkRbe6rFmtvJCwr1T44ETM+IMgOnjUO0eG6a1n2w7lwM1oFBvzMUWRkNFOvKcx3oSb5XdenZ5dXsute6nkRypBiSdAtA2fxAd8UdLOZW/MB7fZoEuFheQXijdaF8kuaRZoSeWdKOkKsGYEGaXfaDKTu0WMTcLniQs7KRCz9iK3SP+Y2xIjkfVGqFLSQ6vh+A1u6FdfwXsv1VPMfi2cxmdM+/xTgMXEyo2ZGcQ2YmPsghnYdv2+z48JpGZA4tUK1p1q2VdVxyfypXEXcrxKKtmt8UdW7sHWmKMqDuBBM3J/JUQx8eUYN4pJ5oRqvdiPHU1o/WPjiKvnlCqOdyxlxF54L9PrtLD1NejZ9aZDivVr6ZfMFK1/psVygoPIAnphcJWWb9+5IKMKmgRQULsTPZi6Bw4wP32zVEoKcHpP73CkFAqS98nSaGoWDjDJiaACJn4p5o1jq9R4Q4VcibhXF//LHP0bdf63kRVZdRbbhGe7sDQcyWS5tpkfeYHnff25WK+4FpzLlAcbaKmHdIBqOw3fImx1uqQIADH0TyHzFlqTG6nMoY81svP0T6BIyELMS8tMe+E1p6TFP6sVpZa6VNaTumufD5aj9goRa9SAmdJT4HhI2r0egj8UrgFb8L59wGLnYlzkLAiUd3m/WWIIEU61kPoEjd3gIVy/fiBcgqQqHnoXpL0SqLGdGGgn7DQeVMSYWHfjno1FngIKP9cjYaTlcRP6bZunjHP13/lbVm4awti894pTf/ZNNqr4OR+tDVie/m+rC8QpVnRbsCMPukOH87B2jM4AG6pHuXl1x9SiKdhYJVOhfo/+SCaGjUW2CoogL1FFhFGN9o+acoVLl0SXs/3vrSccmZeAF3NewFuOg/P12QYKQF+SH+KYcNnsAhIAELPBUgre/KRUJEA+KPD0MHRjv+3J/j2Z23MuJmkfy7leWcMsti8wXLSHgXFJTaksx1Woi6oljwxFVIJG12SBSZLNJDbXMYPekmiXT4FclKI35BFgqnYpKfcsr+f8HUXQoHJ9UYZ4J5YMiHHyAxg6eidhodgqJ2Htf/xYEx+G0zXchuzlt8hcAl+AT8NCQ4orFc4DerabF1enA7NTLnvtZh3FUwqIOvY7Q4DYmoDHwXTSw5UNNh6r7j0B/ezMYJMDcw4+6gCTZX4YQ+7Xs8de72vsR3cmfpxIX64/6KR1p3VX4F6vfHEzxzarh8aDH4G1DFoBBM6npXFpK+Rh+WrcFclAeAxi0PoaR9CpOxxGLSdvxKVSw8oOOanG/soKImRopN38AdcUhhM2GT/PgQeSQrG12njuJJD5Z7vWfAZmFybYLdSA91kB4aoBhoj1Z//KNIVVujqaLLRwCkbyn4vh0739C9V9iSjybeOIeSOvNs7LW1a7EUtNoKAnOGML4U8KBXpfrw73WjAszJG4Qscq+Xr3kZWR4Omm0xT6qE9y6FNSpstV4onMZSqCEJ+3VX9qjvdx5QVrM0WXxmPZxejdfnihcFAjzv5PjlTl6ickDbHe6+Lch52pjOPqk+m3RZ+bh2JSMGtFBuODbMchrpRVlt16NTQ05Ps0IDtWlUmWfP2vX8M4YDynIuOZ4Ck91+591B98Gw9fw+yQogTR8CSg0zaJu+rlBo/mr3A+1NziF+kdubz+whc857AZt6DwIBIF5+5yiaaf3ByQp1Fm3sOkZDAzwsYSQTM/Kv6idkugF63FDobDdUY3huruU+sCaBuRR+HmOowvmZoBjZHNh77SXFtmY/oOUE7ifN7nBHAo83S/xvcS6H4Ci2u/9Id62Wv6Ui+zMNLAzhfkTkVcW2BwrnYvpur0ZDlzs+ZLsmGTWvd1892t78gx1YjEJusGcxphjLkV0UfAKlekfSBVWHE2ahk4AbbRmHyL7GYdtKfdlINwrcdJuf3Cee1nfUojDQn/YmItESOFhtLzrkEv4k2XpMU9oaJQ3VUC+1INh6BE68pkHameGJm4Gvdb24Q0fXWxd9Tp3A9mzFSe4qXDGGDIV4AAGV1jIDfveknH1TwWpUT6HiQxKP3AAHJNkJeRlj/mXBmS4S1j8FK6YmpK7jyyAiRbsMCCLoJcx01fvgpMvKQRxu9IOwymconQjD56g7ksOrcOeoTbius4JnGesAS1DtgdaophYsw1wGIsMS3P7K6doE3K5czznqPQLSRRF/Ylzb5NtSKsL33SgskFNCF4khn5LWaDxI23ZRi2hzqN8uW8UzZEBYy68+VtGLSymQrXGUlr2nO2BbBIT5Vh1RmGAyDXaW0FPrpx3wv2UYdFk9tSl+906bMxCuXQaKDQP/U19UEcVGK4gmksL8lAorxQSAOwpeYX9xrZsh6yoGaL/X5O3tgQC8OM+/GvxnW9XvAtu/JxAigydfSmZfqZfg1XOcHNOpLlN8j64OZ36l5qawDBJ62YaTvxeNmm5gowCdBosgcpHOgNgwA+sknN8XmsR2IYChcafl9bGNMZ/nB5guWuvEziv6QI2bP2DtyKWG/qUjZMaxy+wASkkVGtuwGtywkTYG6MYrZBo18vYcww48G/+f+eITA/qMwbLlJC0S3+/ai2pPvkOhRRVmGTuSupaxhIk0xoXLtixCxSAn4Z3OnUS3wBqVscLI4P3GP7i/6gxYsswsVmkvDXFLhO/OKcur8flegCSKiqmVpIRvCzgbjEA0mXPn+RExXY/2OE1f/BYuWpRQY8gCDpMOYBx9Gn4tL3hihSIR1ixh2PIIT7cr2gUJbfs76EKYG52Jk0UZF/PQkBxGuFCEWXnG6ue/hTIqjTRq1sotVrKrwIGHDrITyuanUzbIYdgdEeV88K1VD82TYB2B61Ft+tB1KqHPmT9+hWoaV+iF3SuvtJqvnoLaA8wxrD56AUMULEgzO9SvBcBAfqz/dzMYzwMt/YLszDbmGe1bcHHfFMcvGql9bf/tp+Hrj4q18aNnftGjmXTfws39emn7/5IBxog9MrmftAA5Oq4awenm8HimWO72dwVlHcHmutVMdrMHw+p2vzpzT+B0iIZ+IEpplwWhClcXlxhxAsF3CHRnnaUEqq3ByQ+cqhe5SvR4SFxh/LZoQwtj8QZQGT1BzY2EMpYnUcZWQEPlwFZw+7UryK9qV8KgruYsvyMoK16KI2sN4SOblrVwhyiL8+IBZ8cpUhsJQSU7TFHAi+L2F0sn0y+FtDODlnuif2Mba8QddPZYYxjTsIgkMe3M6+7kXxUfZvbCUlyq71J1eNczGk6Vqw6rSx2K3vM+DjLxDRGzWepTO2qTT/W8S7u0QXcyFUahcB4vq8xCYTpy8iswtnyz7Kx6lgTEQJ9RqkgEIN6DOUqB0uRdeYuDa7AP7Zy9z+ZlTsmVR5vtV71m3dmdtNeWghbr5PnPJtjXAzcvZjxyV96VEx/B1TA0IEQSI50ywGuIbmAYdQg/l/rxhQLX+6uOLyFsaUt6mtjpAJkLfehnB6MlOHnNOrWLvCBqVBS07jcM+4RzLEed3f3/0Xwp92U+nataNHyEgnnuYR6PXEjRLETz0xrt3UglfK7Bn4aNlXG7cZco4lMziLv5+Mh2JCww3mz69Z9ZMRR/xv5EKJ38IFxKd9dw5CgPIXja/gzAshMbF14/qBIgNkdUQeP8YE7SrICGtiTnAKTyA9cXa3OauDHxZOdTP7yuYBzD1UcHstIO16FxF1bRUAlSkszI83YufTchU8OPnnozDl9bS0y6CnnjGwgj9M61cXcZsljjhLeT/Vq+30ScN2PcT/dOoxUDqDS38+OpCCzLDdnwHQc3ECQVIkaxmdPaZTSdfp2jjGzSdNLM5yPQsgJDl+ZnhclDQi8ltUnkqWJ323IvTZPN8rn0+EshL1cx9PiaLTzUsryn9Zp2Nt/detUAh4N/2I3dlMQqjHFxSihv0uykzflq5clMy2ZBaxoEb0/QMp03IQQus3vnZd/NOmSsmgqXqKFP3ozyDgY7RQS+npabe/hNG+5sa5FtvL8v0uYuag2NewYkcol3TOTadpuncCnDgOGpmLnTQ1PEPUN2cNsrW8LYfIv+hzfb7vod+ipXHzmbgj5Fzc6RcT/5PD7VQ8nTJBNj1urkVUx9uJvTWmqY08OC80rGDLaWXv243VB16gjt4Xtwp5H2UDR0LiKW24Ed/sOO8jl1yEU/XAb3h7ScKnCFy/V3sICrkY1D0K9fSokHIL0s5/7DLShLAPXRbV7fbv4qj6OwHC9d5PlEOX3LRpQ3P7hcSAKlIKPDM83ypz56U5+rJeo0cyUtC7wltL8wqEiNSgZsDWzACc7RFoZqhlD0+sihIBQlkQTXmvUyIOZhkQX2zqME5VRC7ms1sa3CY+odMn3mMBiTvCMKnnCxg5ZPLq4GUDB4jF8Br2K4x4sxfWjGXQatJ25I1JyrIv2Z4bP1jKw5C+B2/s0v4dGUOsaS6IPIQV3ETQ+F2fSl2BPBXHzyYN8VmwWIrKeMX9pyGWuAOVXwkxJsRBaBVzLhZDP8ONGncknL5DpTxHN32GgFWMwsc0GmL0oRDmRT8u2lvjAKUIi0MmXhIHSlFeh3Qh5pP6ap4YUd6b569ZIaHgya2AyD12cPxY0In/PBjzDctTaKJCU+xc6m9RkNLDEE8guvxtJP8sl8N9bLqw0F/qejaBlcHYqw31zYpsutQp07hsP1vhGdl4hJ1wA7OCsAHnKj9879uSHILEmuZ6vI1lT4tvnWCVKZhhYrWHW9oPKPKpbOC6FTjf/OtUvwmiXr2ykvyLzHGQeyS7BenZpL3N/CaF5T7Gkml7JXN5cj0PKaDpZVImD61FuMgFHPqSHvt4Ej4KBdAfdcoO3AjQPLwwtKsgGM+ty4lNZMBEItJSRLunG5ckrM/BeoXWoPZVvEoIzLgFQYPupMwZCXis4W2SCJ2zsefZqCj+aTfSq1FYdUj2UeJALvVTf7vuuikOE1Hit3UIAGUi/sqgMum9vw218y1FlY/9XnOji9nqhGAcMYICc7BiqLZj5N+cKEuSAuiyWbMg81ZD1lHovy/we2eaCcCv4MzEW3O0mVA/t2xdA0cxTVbXmFhn+tARDpvDz5ftLr15OAAmvo2QiAky+feVO4bGibv2nlBmBzqx0lEDfEm4UnEs11pbnwZlJ/0Y73/wBPYfTNZiJKR73TzdCW1BffiJq9bLjQmaKnU0+gN8sfe25IKSUCooQwxePDrFn3a/zUgWxvPoTYVXfobY/GV2qqTkeVDV9D8657fhY0/wiaJ5NfLxhXbE/naxs34N0hd6vxNfdm1TCnozm/NKSCThchoYgMF7Z2tzXFovRfsNVkf86JjrM60r7UIuV3bsmfrMOqzjXjN6HPBG25zCJ3QLueySbj9oFvX/HxWBqh31PBPxduCVAxMqC9HK+YL3oBZqBruoh6LKvdMqoz0PYXUBrwbiioyE8Tj5ImjJmiOOWLbAZvIZ/l9rIPljx3T5glJ2ewlfuIT5GlodQsAf/IEtmYkML5SRQGxxwW+rlZkD8belJNu09Itwx9xDULTnemVDeojdbgcd2gKGM9aO00Jivtbs7ZyOSE8IPh98GfvatD8Ud5uHcZfAfMiPSlIxd4UqeSDzuNfbKDuFepkyC/s3j9fawmhY1b9NqDi0ZS5eP35l7rL2eK5QlWLlyCmxx8AFaFiTuD2pMUxZV5mBSJuJduOaq2ZrWpu28DE8jl/hisBz7bGWH6qLF0ayWNq1Sejtcs8KQrQqJk5P9QHDYHOIolgNsMDmEaWcTelghbfFCDqWrq6YLwDWy+m68ec5nShgq2fduUBpQUuKKKgnttaUX9PRfMmxqJyU7e0RLr1bev+ge1KK0bZyhHKKDE8gQX9Vf7rNHWOxBtZcxwwGusyMpH77qWZxXsQmbgIGhtiO+gSSRCyu/ek+OFsz1HMiQH0IHV7PjJi3dszYfFp8ue9h4+AfKte4MTiehPvxNcm/T1t9vsFZx8rHN5ie77r2jzZOq/Em4Q+H9sNcZakf9HnzCc1fJixppxP8FQABmVnqa6GbJhwaka7WH7Wdoz1WxOjSNV8N9sgW5S3Ppgkut+TTCkjA+AodUOk1KIR+8G8S3WrSZG4nyqfJ6FEjXl6a/LEoRMHZUqfPRWvwqrtXYy9IUsmUGzkqi76ib4NANCe5DnyOxnFRZ9d8FdBVBjra3iNuZhJuWW5Omi/hBigqDsg0mu2AhfJDXdwyMIJ33HHHPfS2JtjegRejX11m41TbNL+Qp7mR0g9CPKTj9PIjuSycGN/YPozXI4zarXuAeLv5CHKtKcJKRbd6R2oLNiEt0T8+QIVJH7zt9ncKMgd49vV2P1AyScZ9Qzbu3m3LBnuu6dw7aE0b6r4kzVkI/GUS88mA53L/rLtntkFlZXGtIoqNP2mD3eVv08AVVPT3wJn81zpbJV9SuqZ6Pd1ge0Zz2RFHeCdV5CLPftH9V5o9+VzFu4R0QeumqDwUhXn3IyYotdJnxr1l3BqWnQVAeDBEOtPyJQx1q5+mODiClXtYeBLTWtsJ42AMBcf/IFIhpfhYO08hsg0Ik+DpQFNOKReK3o3cudkxWX0soPtI5eSFOA6yNylS+IQjrQtYQ/5s4UcixJfokumBUjpH9ofSjUTwPCapGFndfqqG5IHeMMvfg+88SXm7bNyjk6pGKzL+WxDAdqKtQ72WWVbOk3I+ueGuammmB2pvFZvqIcU/lvW3n9+r2lycnQLE4OX9R1jIgW4cDjJ3v8dAa66mVcfC7ptCr5io6mCaA9qI9T9FFWqo1ZAaMxgxAu8aXqmaOYryMND2sTUfoHvxcYK7hEiJhCLYFDx3PBhE97c2a0ub1/ePJcyJOqr7UaTAPTJ+xvZtjb/40sloY1ltRnTkWILmIP2b7S3AdXCR+YiArMUHwdncpjpyDGfzqGOUoAuaamWzAMacQtb34/M32FEgR5lUEf8fRzFrZUhzQj0fR7/6gdzdnVVvcSneLmtqJ930VCCDORY8CVdQWdo/S3PNkX3pQsPVKWIYGAMrFZoq8bQ/OJBDSXP7KSBdL3QN0Zqd393p6VFc7DnlnFiN00SY5Nux7yadeIM0Upl2rVsu8/VAI", FENCED = /* @__PURE__ */ new Map([[8217, "apostrophe"], [8260, "fraction slash"], [12539, "middle dot"]]), NSM_MAX = 4;
function decode_arithmetic(bytes) {
  let pos = 0;
  function u16() {
    return bytes[pos++] << 8 | bytes[pos++];
  }
  let symbol_count = u16(), total = 1, acc = [0, 1];
  for (let i = 1; i < symbol_count; i++)
    acc.push(total += u16());
  let skip = u16(), pos_payload = pos;
  pos += skip;
  let read_width = 0, read_buffer = 0;
  function read_bit() {
    return read_width == 0 && (read_buffer = read_buffer << 8 | bytes[pos++], read_width = 8), read_buffer >> --read_width & 1;
  }
  let N = 31, FULL = 2 ** N, HALF = FULL >>> 1, QRTR = HALF >> 1, MASK = FULL - 1, register = 0;
  for (let i = 0; i < N; i++) register = register << 1 | read_bit();
  let symbols = [], low = 0, range = FULL;
  for (; ; ) {
    let value = Math.floor(((register - low + 1) * total - 1) / range), start = 0, end = symbol_count;
    for (; end - start > 1; ) {
      let mid = start + end >>> 1;
      value < acc[mid] ? end = mid : start = mid;
    }
    if (start == 0) break;
    symbols.push(start);
    let a = low + Math.floor(range * acc[start] / total), b = low + Math.floor(range * acc[start + 1] / total) - 1;
    for (; ((a ^ b) & HALF) == 0; )
      register = register << 1 & MASK | read_bit(), a = a << 1 & MASK, b = b << 1 & MASK | 1;
    for (; a & ~b & QRTR; )
      register = register & HALF | register << 1 & MASK >>> 1 | read_bit(), a = a << 1 ^ HALF, b = (b ^ HALF) << 1 | HALF | 1;
    low = a, range = 1 + b - a;
  }
  let offset = symbol_count - 4;
  return symbols.map((x) => {
    switch (x - offset) {
      case 3:
        return offset + 65792 + (bytes[pos_payload++] << 16 | bytes[pos_payload++] << 8 | bytes[pos_payload++]);
      case 2:
        return offset + 256 + (bytes[pos_payload++] << 8 | bytes[pos_payload++]);
      case 1:
        return offset + bytes[pos_payload++];
      default:
        return x - 1;
    }
  });
}
function read_payload(v) {
  let pos = 0;
  return () => v[pos++];
}
function read_compressed_payload(s) {
  return read_payload(decode_arithmetic(unsafe_atob(s)));
}
function unsafe_atob(s) {
  let lookup = [];
  [..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"].forEach((c, i) => lookup[c.charCodeAt(0)] = i);
  let n = s.length, ret = new Uint8Array(6 * n >> 3);
  for (let i = 0, pos = 0, width = 0, carry = 0; i < n; i++)
    carry = carry << 6 | lookup[s.charCodeAt(i)], width += 6, width >= 8 && (ret[pos++] = carry >> (width -= 8));
  return ret;
}
function signed(i) {
  return i & 1 ? ~i >> 1 : i >> 1;
}
function read_deltas(n, next) {
  let v = Array(n);
  for (let i = 0, x = 0; i < n; i++) v[i] = x += signed(next());
  return v;
}
function read_sorted(next, prev = 0) {
  let ret = [];
  for (; ; ) {
    let x = next(), n = next();
    if (!n) break;
    prev += x;
    for (let i = 0; i < n; i++)
      ret.push(prev + i);
    prev += n + 1;
  }
  return ret;
}
function read_sorted_arrays(next) {
  return read_array_while(() => {
    let v = read_sorted(next);
    if (v.length) return v;
  });
}
function read_mapped(next) {
  let ret = [];
  for (; ; ) {
    let w = next();
    if (w == 0) break;
    ret.push(read_linear_table(w, next));
  }
  for (; ; ) {
    let w = next() - 1;
    if (w < 0) break;
    ret.push(read_replacement_table(w, next));
  }
  return ret.flat();
}
function read_array_while(next) {
  let v = [];
  for (; ; ) {
    let x = next(v.length);
    if (!x) break;
    v.push(x);
  }
  return v;
}
function read_transposed(n, w, next) {
  let m = Array(n).fill().map(() => []);
  for (let i = 0; i < w; i++)
    read_deltas(n, next).forEach((x, j) => m[j].push(x));
  return m;
}
function read_linear_table(w, next) {
  let dx = 1 + next(), dy = next(), vN = read_array_while(next);
  return read_transposed(vN.length, 1 + w, next).flatMap((v, i) => {
    let [x, ...ys] = v;
    return Array(vN[i]).fill().map((_, j) => {
      let j_dy = j * dy;
      return [x + j * dx, ys.map((y) => y + j_dy)];
    });
  });
}
function read_replacement_table(w, next) {
  let n = 1 + next();
  return read_transposed(n, 1 + w, next).map((v) => [v[0], v.slice(1)]);
}
function read_trie(next) {
  let ret = [], sorted = read_sorted(next);
  return expand(decode2([]), []), ret;
  function decode2(Q) {
    let S = next(), B = read_array_while(() => {
      let cps = read_sorted(next).map((i) => sorted[i]);
      if (cps.length) return decode2(cps);
    });
    return { S, B, Q };
  }
  function expand({ S, B }, cps, saved) {
    if (!(S & 4 && saved === cps[cps.length - 1])) {
      S & 2 && (saved = cps[cps.length - 1]), S & 1 && ret.push(cps);
      for (let br of B)
        for (let cp of br.Q)
          expand(br, [...cps, cp], saved);
    }
  }
}
function hex_cp(cp) {
  return cp.toString(16).toUpperCase().padStart(2, "0");
}
function quote_cp(cp) {
  return `{${hex_cp(cp)}}`;
}
function explode_cp(s) {
  let cps = [];
  for (let pos = 0, len = s.length; pos < len; ) {
    let cp = s.codePointAt(pos);
    pos += cp < 65536 ? 1 : 2, cps.push(cp);
  }
  return cps;
}
function str_from_cps(cps) {
  let len = cps.length;
  if (len < 4096) return String.fromCodePoint(...cps);
  let buf = [];
  for (let i = 0; i < len; )
    buf.push(String.fromCodePoint(...cps.slice(i, i += 4096)));
  return buf.join("");
}
function compare_arrays(a, b) {
  let n = a.length, c = n - b.length;
  for (let i = 0; c == 0 && i < n; i++) c = a[i] - b[i];
  return c;
}
var COMPRESSED = "AEUDWAHSCGYATwDVADIAdgAiADQAFAAtABQAIQAPACcADQASAAsAGQAJABIACQARAAUACwAFAAwABQAQAAMABwAEAAoABQAJAAIACgABAAQAFAALAAIACwABAAIAAQAHAAMAAwAEAAsADAAMAAwACwANAA0AAwAKAAkABAAdAAYAZwDTAecDNACxCmIB8xhZAqfoC190UGcThgBurwf7PT09Pb09AjgJum8OjDllxHYUKXAPxzq6tABAxgK8ysUvWAgMPT09PT09PSs6LT2HcgWXWwFLoSMEEEl5RFVMKvO0XQ8ExDdJMnIgPi89uj00MsvBXxEPAGPCDwBnQKoEbwRwBHEEcgRzBHQEdQR2BHcEeAR6BHsEfAR+BIAEgfndBQoBYgULAWIFDAFiBNcE2ATZBRAFEQUvBdALFAsVDPcNBw13DYcOMA4xDjMB4BllHI0B2grbAMDpHLkQ7QHVAPRNQQFnGRUEg0yEB2uaJEMAJpIBpob5AERSMAKNoAXqaQLRBMCzEiC+AZ4EWRJJFbEu7QDQLARtEbgECxDwAb/RyAk1AV4nD2cEQQKTAzsAGpobPgAahAGPCrysdy0OAKwAfFIcBAQFUmoA/PtZADkBIadVj2UMUgx5Il4ANQC9vLIBDAHUGVsQ8wCzfQIbGVcCHBZHAZ8CBAgXOhG7AqMZ4M7+1M0UAPDNAWsC+mcJDe8AAQA99zkEXLICyQozAo6lAobcP5JvjQLFzwKD9gU/OD8FEQCtEQL6bW+nAKUEvzjDHsuRyUvOFHcacUz5AqIFRSE2kzsBEQCuaQL5DQTlcgO6twSpTiUgCwIFCAUXBHQEqQV6swAVxUlmTmsCwjqsP/wKJQmXb793UgZBEBsnpRD3DDMBtQE7De1L2ATxBjsEyR99GRkPzZWcCKUt3QztJuMuoYBaI/UqgwXtS/Q83QtNUWgPWQtlCeM6Y4FOAyEBDSKLCt0NOQhtEPMKyWsN5RFFBzkD1UmaAKUHAQsRHTUVtSYQYqwLCTl3Bvsa9guPJq8TKXr8BdMaIQZNASka/wDPLueFsFoxXBxPXwYDCyUjxxSoUCANJUC3eEgaGwcVJakCkUNwSodRNh6TIfY8PQ1mLhNRfAf1PAUZTwuBPJ5Gq0UOEdI+jT1IIklMLAQ1fywvJ4sJzw+FDLl8cgFZCSEJsQxxEzERFzfFCDkHGS2XJCcVCCFGlWCaBPefA/MT0QMLBT8JQQcTA7UcLRMuFSkFDYEk1wLzNtUuswKPVoABFwXLDyUf3xBQR+AO6QibAmUDgyXrAC0VIQAXIpsIQ2MAX4/YUwUuywjHamwjdANnFOdhEXMHkQ5XB6ccMxW/HOFwyF4Lhggoo68JWwF1CZkBXwTjCAk1W4ygIEFnU4tYGJsgYUE/XfwCMQxlFZ9EvYd4AosPaxIbATUBcwc5DQECdxHtEWsQlQjrhgQ1tTP4OiUETyGDIBEKJwNPbM4LJyb5DPhpAaMSYgMMND137merYLYkF/0HGTLFQWAh8QuST80MnBrBGEJULhnkB78D8xrzJ+pBVwX/A6MDEzpNM+4EvQtpCIsJPwBJDqMXB9cYagpxjNABMYsBt5kDV5GDAm+PBjcHCwBnC4cFeeUAHQKnCKMABQDPA1cAOQKtB50AGQCFQQE9AycvASHlAo8DkwgxywGVLwHzKQQbwwwVAPc3bkoCw7ECgGpmogXdWAKOAkk1AU0lBAVOR1EDr3HhANsASwYT30cBFatKyxrjQwHfbysAxwD7AAU1BwVBAc0B820AtwFfCzEJorO1AU3pKQCDABVrAdcCiQDdADUAf/EBUwBNBVn5BdMCT0kBETEYK1dhAbsDHwEzAQ0AeQbLjaXJBx8EbQfTAhAbFeEC7y4HtQEDIt8TzULFAr3eVaFgAmSBAmJCW02vWzcgAqH3AmiYAmYJAp+EOBsLAmY7AmYmBG4EfwN/EwN+kjkGOXcXOYI6IyMCbB0CMjY4CgJtxwJtru+KM2dFKwFnAN4A4QBKBQeYDI0A/gvCAA21AncvAnaiPwJ5S0MCeLodXNtFrkbXAnw/AnrIAn0JAnzwBVkFIEgASH1jJAKBbQKAAAKABQJ/rklYSlsVF0rMAtEBAtDMSycDiE8Dh+ZExZEyAvKhXQMDA65LzkwtJQPPTUxNrwKLPwKK2MEbBx1DZwW3Ao43Ao5cQJeBAo7ZAo5ceFG0UzUKUtRUhQKT+wKTDADpABxVHlWvVdAGLBsplYYy4XhmRTs5ApefAu+yWCGoAFklApaPApZ8nACpWaxaCYFNADsClrUClk5cRFzRApnLAplkXMpdBxkCnJs5wjqdApwWAp+bAp64igAdDzEqDwKd8QKekgC1PWE0Ye8CntMCoG4BqQKenx8Cnk6lY8hkJyUrAievAiZ+AqD7AqBMAqLdAqHEAqYvAqXOAqf/AH0Cp/JofGixAANJahxq0QKs4wKsrgKtZwKtAgJXHQJV3AKx4dcDH05slwKyvQ0CsugXbOBtY21IXwMlzQK2XDs/bpADKUUCuF4CuUcVArkqd3A2cOECvRkCu9pwlgMyEQK+iHICAzNxAr4acyJzTwLDywLDBHOCdEs1RXTgAzynAzyaAz2/AsV8AsZHAsYQiQLIaVECyEQCyU8CyS4CZJ0C3dJ4eWF4rnklS9ADGKNnAgJh9BnzlSR7C16SXrsRAs9rAs9sL0tT0vMTnwDGrQLPcwEp6gNOEn5LBQLcJwLbigLSTwNSXANTXwEBA1WMgIk/AMsW7WBFghyC04LOg40C2scC2d6EEIRJpzwDhqUALwNkDoZxWfkAVQLfZQLeuHN3AuIv7RQB8zAnAfSbAfLShwLr8wLpcHkC6vkC6uQA+UcBuQLuiQLrnJaqlwMC7j8DheCYeXDgcaEC8wMAaQOOFpmTAvcTA5FuA5KHAveYAvnZAvhmmhyaq7s3mx4DnYMC/voBGwA5nxyfswMFjQOmagOm2QDRxQMGaqGIogUJAwxJAtQAPwMA4UEXUwER8wNrB5dnBQCTLSu3r73bAYmZFH8RBDkB+ykFIQ6dCZ8Akv0TtRQrxQL3LScApQC3BbmOkRc/xqdtQS4UJo0uAUMBgPwBtSYAdQMOBG0ALAIWDKEAAAoCPQJqA90DfgSRASBFBSF8CgAFAEQAEwA2EgJ3AQAF1QNr7wrFAgD3Cp8nv7G35QGRIUFCAekUfxE0wIkABAAbAFoCRQKEiwAGOlM6lI1tALg6jzrQAI04wTrcAKUA6ADLATqBOjs5/Dn5O3aJOls7nok6bzkYAVYBMwFsBS81XTWeNa01ZjV1NbY1xTWCNZE10jXhNZ41rTXuNf01sjXBNgI2ETXGNdU2FjYnNd417TYuNj02LjUtITY6Nj02PDbJNwgEkDxXNjg23TcgNw82yiA3iTcwCgSwPGc2JDcZN2w6jTchQtRDB0LgQwscDw8JmyhtKFFVBgDpfwDpsAD+mxQ91wLpNSMArQC9BbeOkRdLxptzBL8MDAMMAQgDAAkKCwsLCQoGBAVVBI/DvwDz9b29kaUCb0QtsRTNLt4eGBcSHAMZFhYZEhYEARAEBUEcQRxBHEEcQRxBHEEaQRxBHEFCSTxBPElISUhBNkM2QTYbNklISVmBVIgELgEaJZkC7aMAoQCjBcGOmxdNxrsBvwGJAaQcEZ0ePCklMAAhMvAIMAL54gC7Bm8EescjzQMpARQpKgDUHqSvAj5Gqwr7YrMUACT9AN3rpF27H7fsd/twPt4l+UW1yQYKBt2Cgy7qJpGiLcdE2P1cQSImUbqJ6ICH27H4knQMIRMrFkHu3sx6tC35Y+eLIh4e4CMKJ4DfyV+8mfta499RCAJ0xfeZR8PsoYOApva9pjGn4PhvyZS7/h5JLuhaucfjuU+Z584wwqNO4hWYmaBCcjgQPale1bjoHzMUbut/zTgxHxBnAyrdKpF4IRMASLBtD/jviyLeCgj8twWjAd3HchN/uqaeRYeHJgl7JEY9/cTrvtfybx/r3Y/NtxJ9dp+MTVmiS9bwBH73s8Di56/Ma+mTPMHq4T1yEG1fWcqr0u+hrGnJEvU1JJAm/maQSrKrazIyvSkDFkj8UUlfBq8baniTGPng6YZRL661rDNw4w/1g2figG0IhXnL7wosd/sVNo5dYSmMBTP5c7rYLjRdCwg8quwljOMPf63D8ICAL0r71XRiyFHdgwHbwfgnPOf4Lzjf2v+j+IiDHG2isp5yUnzSDyDRb4i/Vs0qHSHq8PiEQ/JnBP7PxnjN0j6gT4AVAeRx/1o9VnEUlUwvFrzJqHk9jxAw4sYxCnrxaeBdCFFKbnE7z+x54F5W7ZZsU6kx8Qocul6FoAHHy01FGL/nne61mn4+uYXfQ1Uccn+HMLKE+cZzT8BB1E3FRskOgJrRsq25rauLm8+uamXpkS/bTy6y1wDbCrW4eD532kTWrtNUmVVZOIn/C+/JR9KVR5iG9TY8iaT67ubm/whL1xbKZoqtY+a6fNxMJrg211bGYJDUkYMNWA0BMB++9zOm6Eik4roqs9CCEFW0lyAK0PbvlzvoxrZuY/OEhNW/l/63U15Od/RSvmDvXpGLiVmeGi5PDSH2bYz5o2g6wFDQ2FbZgYgTF8rPlvA1ifjZD3NLtFdXdpSIJvgKR7GpjJWG7GZGawPomIH8B5tUmtHH9LpM+/KQKunEPa1GiQkCXv4Cnm9DLORo2joicHdPDZ64obQrPZ5bgqckkj0G6/NEiPYBY4bCkL7W8G5YzsUb6GakFjykSPkT7JGeLeB6uJOGMm+x7N381BCDfbJFx0dtLgV9Q477BfL1fvitX5anV/oYfxeYl+eF5x5bB8+Ep/L2nsmd56aKF4aAD4GbJWsdKyBW22xEmAD3XdbtsMyAFoR5mOla0gEd9U/YVB7zvHGpHbQonay9Sv0bQ8iZ8piaXVrKc5AG1AmqqgaEvzHSP2Wux7aZTWh6quVDVU01JtMIVRdCFwlSbbqqhoFlyzsotQzRexFvZ/MqUSFu3OhRIuNBbufvBpdVgb8XdGJ48/lJPCZ7dsOujTTbKPSEvGXkOnG2Xdi8/nM3EMRqITd5QeU7iOjKqC7URJY6TnLsHij22xAHKnVRD5MDtBYnoGFqZGMDmXCW6Oj+BAWw14hESY/xLF6bLku06AHkiXTHPCFZ0f9YSqqo27eAhhS67OrA2Het4M9JM3jm/yRX6bYxnfmzYl5qQdHxN08FsNuWDrWd4vMUY2QD3hr8vS73SCTkFoXZR3xNzOQt8d/6HfjBmXqvrE6EGkLzK6YK2U2/ksU/iUH+LvVIsJI+ri2AL/klo+ShdDyfs5A83i2prkMs51IKR7ZcqjZJi5X3+bd8GlyWvtddxKEoEqSgEO7A8jIgf2nH0h8FjM7oB6yte3X5mpL0i/E4Rx0CotKnILJj/vJqo4VkPQ93jRtRVfaitQPqldl5xRYPq8387Z0DcnZvOeION0Ht1+P27kFLGQIcLBX4FG3sffccNHh5cPfzp9INoRtqVtdViJfg8RjnXiIz/MNqEN6zvzX3hMzyWC7oSoXIT14ubc0abPX8Rp9GVa5NI/8iv+6ela1oTncbdimRKnrbRffDR/X4nH+bgqAuHWl7hOaeXPWVzIeRl7ga+JzD4Sx3mlj/q6Ra/E2HhDf21eEzTLNGfCZsY+/yxZzQzIAuijG65ii4O/waAJCrEJaWd/DRAKMQ5678Dw5AT7RCKzdadIwd8LsD+DgPBASmWsUlf8R0k1w/2k4lO2Wpb4zMI6EJVJs0xk/wn8/fRUPqrDKhbjHR41SqgFMx5RGMPuduFwlu5lK89tW11sTqiX/5EfGs5nO+y9FKvgXKPOEmgE05EKNL6Sjb3xS40H3BVPhm0ESOZgAjZoymc8be0inDVo4JdJVf+NKd3tN/CaB7GShhH27qf95NoFZVX/6ZkR2lX+CgWrQ2INgkh+bbMz68+uJ3Clsh8HSMPEQtAt+BBE6fXDab7KIlsKxU1lIXW/KWVstpdPanJ0pdXpQinDyUQjtY7ZVcfiecRxRDMAUhHFU2cEaciQ+htiPMPx1kdvtWG9T44w3r037ljHBFJdYR0r55qvMRixtAEFJAqA4T1ES87FAx7UozXasytg8MftZYt0rjYgLe6EJ5aWvy2qscBSBQ7yehoJIA3wIIZ9ukfkyBb6qnue5ko8W50rpV4kXqWjI5nbGRXrNW0tBZHXlY48nSgcUXBHWT4GcgLZJoLlKJnV96kCYpq9eWHh7xJzkCAyrQuQ5AJ0qq/uZ3toJglNterev+Qm0KXxPg/+YbFRJdfhbp1wOnVOEYdVHTya6CtO0afhEaBhx3oHwCb5Kq6RwHDzFMl2vfjL8GwzcCoTj7wZe+UFnYDV2yKpPU9dba29gYBdNqJg/KXozO+CJTlKmlKhnqTf5doeS35DZFV+cYJQVjd+oVY/Gtc/6XPzUxb1gMqf6cEjNNoRC8AObrp+fx0cVtGu4ffC2TgXRC8zPl8moUHCB5HZ25d87mlsiiK0aNwBtcEQjRNBT/QrXbw/8aVXdKMHn9EqYEKEyxSGTpYQOaes1G1Qq8pDgqkZtlO2HRyCXpmeM7TSrRPkAh004BfisVpF6zP44n2Jvxz/gOVocNCyy9V6lkod28QM4pbaMvVJigD/w3BrsjSJrXlqc4ulBYOCceiBN4b/gHajYyupbhEt63a619Ay4wsL6a6w6B+A7TnoyE7BliWHJfzVxxIKM/W3M/J8Bx99Op863Q8eNuIMGRx++VbYfjm+VGYBA3Ap/KEu/wxBNBpJJncwHPG45V8Gh98ZIrGCc20MwijGowZbcS7d1nEgcOW5cddZpHL2XPAIRbColiheZzXTvBxZOY3iMSDSKDrICyJ/iQs1vdplVdH/JrLJsQ2jtTnfCrITIghq3KFX3qAgLWAIp8IffNSdTYptnbGfc8s+qcr3zyzyHp1aJg+jxTF4kD1ry5Wauv5V3xnOGwTFecNzXSLHBW20/pCQjk4uorD0plIhMSTc79+/r4RKPClRYTBYex1Ob5crtfvRQBBv6re/6FhtCqtduag67glqRA77/3ulblh9YRtMdDxkCyJDeNnAuCLPQFmdRRWJtH20Z8DstfJf+5oj5SSB64d0iF5/Ya4KfTWxfivj9Ap2/zbYaTo/1gO3tM6RYsCZharMBFr7Fm61mLSrQnEI4OF1gbVS4k/JE9UotOrnLJZuswoWodCSV8zbybkJSVIP7n8UaE9xCR39rJZmf27HOAPVOGc9pdkQUcRrI0qyVF9Z3j1RHDbxIfwbWzmPVjwIdPJvtmBYwEQIUsIW1S939hcVikK00ozPRI02cqhzVUNzpOxVdrwRPvlh1aIOf0xFEqD3YkGnCnFah/cFN3J2gB7N+bZSGawwkKFu1tpQMrp1W+27YNkyT0TpcFpTqgOqqLabrgcCUPxh97mREOGy4xItzQ9xSl6rq+8BZsHcrQFReS+QeMxJ3P6CnL9EP/eOLDjumLhvrcQrpPiknsofbzBv9gTP0lU+TIVwE6E7CcKfT36q+ZiEOHJ9ayf0dyUJLezAb2M8aNHwd0+OJmsVgTzRWA", S0 = 44032, L0 = 4352, V0 = 4449, T0 = 4519, L_COUNT = 19, V_COUNT = 21, T_COUNT = 28, N_COUNT = V_COUNT * T_COUNT, S_COUNT = L_COUNT * N_COUNT, S1 = S0 + S_COUNT, L1 = L0 + L_COUNT, V1 = V0 + V_COUNT, T1 = T0 + T_COUNT;
function unpack_cc(packed) {
  return packed >> 24 & 255;
}
function unpack_cp(packed) {
  return packed & 16777215;
}
var SHIFTED_RANK, EXCLUSIONS, DECOMP, RECOMP;
function init$1() {
  let r = read_compressed_payload(COMPRESSED);
  SHIFTED_RANK = new Map(read_sorted_arrays(r).flatMap((v, i) => v.map((x) => [x, i + 1 << 24]))), EXCLUSIONS = new Set(read_sorted(r)), DECOMP = /* @__PURE__ */ new Map(), RECOMP = /* @__PURE__ */ new Map();
  for (let [cp, cps] of read_mapped(r)) {
    if (!EXCLUSIONS.has(cp) && cps.length == 2) {
      let [a, b] = cps, bucket = RECOMP.get(a);
      bucket || (bucket = /* @__PURE__ */ new Map(), RECOMP.set(a, bucket)), bucket.set(b, cp);
    }
    DECOMP.set(cp, cps.reverse());
  }
}
function is_hangul(cp) {
  return cp >= S0 && cp < S1;
}
function compose_pair(a, b) {
  if (a >= L0 && a < L1 && b >= V0 && b < V1)
    return S0 + (a - L0) * N_COUNT + (b - V0) * T_COUNT;
  if (is_hangul(a) && b > T0 && b < T1 && (a - S0) % T_COUNT == 0)
    return a + (b - T0);
  {
    let recomp = RECOMP.get(a);
    return recomp && (recomp = recomp.get(b), recomp) ? recomp : -1;
  }
}
function decomposed(cps) {
  SHIFTED_RANK || init$1();
  let ret = [], buf = [], check_order = !1;
  function add(cp) {
    let cc = SHIFTED_RANK.get(cp);
    cc && (check_order = !0, cp |= cc), ret.push(cp);
  }
  for (let cp of cps)
    for (; ; ) {
      if (cp < 128)
        ret.push(cp);
      else if (is_hangul(cp)) {
        let s_index = cp - S0, l_index = s_index / N_COUNT | 0, v_index = s_index % N_COUNT / T_COUNT | 0, t_index = s_index % T_COUNT;
        add(L0 + l_index), add(V0 + v_index), t_index > 0 && add(T0 + t_index);
      } else {
        let mapped = DECOMP.get(cp);
        mapped ? buf.push(...mapped) : add(cp);
      }
      if (!buf.length) break;
      cp = buf.pop();
    }
  if (check_order && ret.length > 1) {
    let prev_cc = unpack_cc(ret[0]);
    for (let i = 1; i < ret.length; i++) {
      let cc = unpack_cc(ret[i]);
      if (cc == 0 || prev_cc <= cc) {
        prev_cc = cc;
        continue;
      }
      let j = i - 1;
      for (; ; ) {
        let tmp = ret[j + 1];
        if (ret[j + 1] = ret[j], ret[j] = tmp, !j || (prev_cc = unpack_cc(ret[--j]), prev_cc <= cc)) break;
      }
      prev_cc = unpack_cc(ret[i]);
    }
  }
  return ret;
}
function composed_from_decomposed(v) {
  let ret = [], stack = [], prev_cp = -1, prev_cc = 0;
  for (let packed of v) {
    let cc = unpack_cc(packed), cp = unpack_cp(packed);
    if (prev_cp == -1)
      cc == 0 ? prev_cp = cp : ret.push(cp);
    else if (prev_cc > 0 && prev_cc >= cc)
      cc == 0 ? (ret.push(prev_cp, ...stack), stack.length = 0, prev_cp = cp) : stack.push(cp), prev_cc = cc;
    else {
      let composed = compose_pair(prev_cp, cp);
      composed >= 0 ? prev_cp = composed : prev_cc == 0 && cc == 0 ? (ret.push(prev_cp), prev_cp = cp) : (stack.push(cp), prev_cc = cc);
    }
  }
  return prev_cp >= 0 && ret.push(prev_cp, ...stack), ret;
}
function nfd(cps) {
  return decomposed(cps).map(unpack_cp);
}
function nfc(cps) {
  return composed_from_decomposed(decomposed(cps));
}
var HYPHEN = 45;
var STOP_CH = ".", FE0F = 65039, UNIQUE_PH = 1, Array_from = (x) => Array.from(x);
function group_has_cp(g, cp) {
  return g.P.has(cp) || g.Q.has(cp);
}
var Emoji = class extends Array {
  get is_emoji() {
    return !0;
  }
  // free tagging system
}, MAPPED, IGNORED, CM, NSM, ESCAPE, NFC_CHECK, GROUPS, WHOLE_VALID, WHOLE_MAP, VALID, EMOJI_LIST, EMOJI_ROOT;
function init() {
  if (MAPPED) return;
  let r = read_compressed_payload(COMPRESSED$1), read_sorted_array = () => read_sorted(r), read_sorted_set = () => new Set(read_sorted_array()), set_add_many = (set, v) => v.forEach((x) => set.add(x));
  MAPPED = new Map(read_mapped(r)), IGNORED = read_sorted_set(), CM = read_sorted_array(), NSM = new Set(read_sorted_array().map((i) => CM[i])), CM = new Set(CM), ESCAPE = read_sorted_set(), NFC_CHECK = read_sorted_set();
  let chunks = read_sorted_arrays(r), unrestricted = r(), read_chunked = () => {
    let set = /* @__PURE__ */ new Set();
    return read_sorted_array().forEach((i) => set_add_many(set, chunks[i])), set_add_many(set, read_sorted_array()), set;
  };
  GROUPS = read_array_while((i) => {
    let N = read_array_while(r).map((x) => x + 96);
    if (N.length) {
      let R = i >= unrestricted;
      N[0] -= 32, N = str_from_cps(N), R && (N = `Restricted[${N}]`);
      let P = read_chunked(), Q = read_chunked(), M = !r();
      return { N, P, Q, M, R };
    }
  }), WHOLE_VALID = read_sorted_set(), WHOLE_MAP = /* @__PURE__ */ new Map();
  let wholes = read_sorted_array().concat(Array_from(WHOLE_VALID)).sort((a, b) => a - b);
  wholes.forEach((cp, i) => {
    let d = r(), w = wholes[i] = d ? wholes[i - d] : { V: [], M: /* @__PURE__ */ new Map() };
    w.V.push(cp), WHOLE_VALID.has(cp) || WHOLE_MAP.set(cp, w);
  });
  for (let { V, M } of new Set(WHOLE_MAP.values())) {
    let recs = [];
    for (let cp of V) {
      let gs = GROUPS.filter((g) => group_has_cp(g, cp)), rec = recs.find(({ G }) => gs.some((g) => G.has(g)));
      rec || (rec = { G: /* @__PURE__ */ new Set(), V: [] }, recs.push(rec)), rec.V.push(cp), set_add_many(rec.G, gs);
    }
    let union = recs.flatMap((x) => Array_from(x.G));
    for (let { G, V: V2 } of recs) {
      let complement = new Set(union.filter((g) => !G.has(g)));
      for (let cp of V2)
        M.set(cp, complement);
    }
  }
  VALID = /* @__PURE__ */ new Set();
  let multi = /* @__PURE__ */ new Set(), add_to_union = (cp) => VALID.has(cp) ? multi.add(cp) : VALID.add(cp);
  for (let g of GROUPS) {
    for (let cp of g.P) add_to_union(cp);
    for (let cp of g.Q) add_to_union(cp);
  }
  for (let cp of VALID)
    !WHOLE_MAP.has(cp) && !multi.has(cp) && WHOLE_MAP.set(cp, UNIQUE_PH);
  set_add_many(VALID, nfd(VALID)), EMOJI_LIST = read_trie(r).map((v) => Emoji.from(v)).sort(compare_arrays), EMOJI_ROOT = /* @__PURE__ */ new Map();
  for (let cps of EMOJI_LIST) {
    let prev = [EMOJI_ROOT];
    for (let cp of cps) {
      let next = prev.map((node) => {
        let child = node.get(cp);
        return child || (child = /* @__PURE__ */ new Map(), node.set(cp, child)), child;
      });
      cp === FE0F ? prev.push(...next) : prev = next;
    }
    for (let x of prev)
      x.V = cps;
  }
}
function quoted_cp(cp) {
  return (should_escape(cp) ? "" : `${bidi_qq(safe_str_from_cps([cp]))} `) + quote_cp(cp);
}
function bidi_qq(s) {
  return `"${s}"\u200E`;
}
function check_label_extension(cps) {
  if (cps.length >= 4 && cps[2] == HYPHEN && cps[3] == HYPHEN)
    throw new Error(`invalid label extension: "${str_from_cps(cps.slice(0, 4))}"`);
}
function check_leading_underscore(cps) {
  for (let i = cps.lastIndexOf(95); i > 0; )
    if (cps[--i] !== 95)
      throw new Error("underscore allowed only at start");
}
function check_fenced(cps) {
  let cp = cps[0], prev = FENCED.get(cp);
  if (prev) throw error_placement(`leading ${prev}`);
  let n = cps.length, last = -1;
  for (let i = 1; i < n; i++) {
    cp = cps[i];
    let match = FENCED.get(cp);
    if (match) {
      if (last == i) throw error_placement(`${prev} + ${match}`);
      last = i + 1, prev = match;
    }
  }
  if (last == n) throw error_placement(`trailing ${prev}`);
}
function safe_str_from_cps(cps, max = 1 / 0, quoter = quote_cp) {
  let buf = [];
  is_combining_mark(cps[0]) && buf.push("\u25CC"), cps.length > max && (max >>= 1, cps = [...cps.slice(0, max), 8230, ...cps.slice(-max)]);
  let prev = 0, n = cps.length;
  for (let i = 0; i < n; i++) {
    let cp = cps[i];
    should_escape(cp) && (buf.push(str_from_cps(cps.slice(prev, i))), buf.push(quoter(cp)), prev = i + 1);
  }
  return buf.push(str_from_cps(cps.slice(prev, n))), buf.join("");
}
function is_combining_mark(cp, only_nsm) {
  return init(), only_nsm ? NSM.has(cp) : CM.has(cp);
}
function should_escape(cp) {
  return init(), ESCAPE.has(cp);
}
function ens_normalize(name) {
  return flatten(split2(name, nfc, filter_fe0f));
}
function split2(name, nf, ef) {
  if (!name) return [];
  init();
  let offset = 0;
  return name.split(STOP_CH).map((label) => {
    let input = explode_cp(label), info = {
      input,
      offset
      // codepoint, not substring!
    };
    offset += input.length + 1;
    try {
      let tokens = info.tokens = tokens_from_str(input, nf, ef), token_count = tokens.length, type;
      if (!token_count)
        throw new Error("empty label");
      let norm = info.output = tokens.flat();
      if (check_leading_underscore(norm), !(info.emoji = token_count > 1 || tokens[0].is_emoji) && norm.every((cp) => cp < 128))
        check_label_extension(norm), type = "ASCII";
      else {
        let chars = tokens.flatMap((x) => x.is_emoji ? [] : x);
        if (!chars.length)
          type = "Emoji";
        else {
          if (CM.has(norm[0])) throw error_placement("leading combining mark");
          for (let i = 1; i < token_count; i++) {
            let cps = tokens[i];
            if (!cps.is_emoji && CM.has(cps[0]))
              throw error_placement(`emoji + combining mark: "${str_from_cps(tokens[i - 1])} + ${safe_str_from_cps([cps[0]])}"`);
          }
          check_fenced(norm);
          let unique = Array_from(new Set(chars)), [g] = determine_group(unique);
          check_group(g, chars), check_whole(g, unique), type = g.N;
        }
      }
      info.type = type;
    } catch (err) {
      info.error = err;
    }
    return info;
  });
}
function check_whole(group, unique) {
  let maker, shared = [];
  for (let cp of unique) {
    let whole = WHOLE_MAP.get(cp);
    if (whole === UNIQUE_PH) return;
    if (whole) {
      let set = whole.M.get(cp);
      if (maker = maker ? maker.filter((g) => set.has(g)) : Array_from(set), !maker.length) return;
    } else
      shared.push(cp);
  }
  if (maker) {
    for (let g of maker)
      if (shared.every((cp) => group_has_cp(g, cp)))
        throw new Error(`whole-script confusable: ${group.N}/${g.N}`);
  }
}
function determine_group(unique) {
  let groups = GROUPS;
  for (let cp of unique) {
    let gs = groups.filter((g) => group_has_cp(g, cp));
    if (!gs.length)
      throw GROUPS.some((g) => group_has_cp(g, cp)) ? error_group_member(groups[0], cp) : error_disallowed(cp);
    if (groups = gs, gs.length == 1) break;
  }
  return groups;
}
function flatten(split3) {
  return split3.map(({ input, error, output }) => {
    if (error) {
      let msg = error.message;
      throw new Error(split3.length == 1 ? msg : `Invalid label ${bidi_qq(safe_str_from_cps(input, 63))}: ${msg}`);
    }
    return str_from_cps(output);
  }).join(STOP_CH);
}
function error_disallowed(cp) {
  return new Error(`disallowed character: ${quoted_cp(cp)}`);
}
function error_group_member(g, cp) {
  let quoted = quoted_cp(cp), gg = GROUPS.find((g2) => g2.P.has(cp));
  return gg && (quoted = `${gg.N} ${quoted}`), new Error(`illegal mixture: ${g.N} + ${quoted}`);
}
function error_placement(where) {
  return new Error(`illegal placement: ${where}`);
}
function check_group(g, cps) {
  for (let cp of cps)
    if (!group_has_cp(g, cp))
      throw error_group_member(g, cp);
  if (g.M) {
    let decomposed2 = nfd(cps);
    for (let i = 1, e = decomposed2.length; i < e; i++)
      if (NSM.has(decomposed2[i])) {
        let j = i + 1;
        for (let cp; j < e && NSM.has(cp = decomposed2[j]); j++)
          for (let k = i; k < j; k++)
            if (decomposed2[k] == cp)
              throw new Error(`duplicate non-spacing marks: ${quoted_cp(cp)}`);
        if (j - i > NSM_MAX)
          throw new Error(`excessive non-spacing marks: ${bidi_qq(safe_str_from_cps(decomposed2.slice(i - 1, j)))} (${j - i}/${NSM_MAX})`);
        i = j;
      }
  }
}
function tokens_from_str(input, nf, ef) {
  let ret = [], chars = [];
  for (input = input.slice().reverse(); input.length; ) {
    let emoji = consume_emoji_reversed(input);
    if (emoji)
      chars.length && (ret.push(nf(chars)), chars = []), ret.push(ef(emoji));
    else {
      let cp = input.pop();
      if (VALID.has(cp))
        chars.push(cp);
      else {
        let cps = MAPPED.get(cp);
        if (cps)
          chars.push(...cps);
        else if (!IGNORED.has(cp))
          throw error_disallowed(cp);
      }
    }
  }
  return chars.length && ret.push(nf(chars)), ret;
}
function filter_fe0f(cps) {
  return cps.filter((cp) => cp != FE0F);
}
function consume_emoji_reversed(cps, eaten) {
  let node = EMOJI_ROOT, emoji, pos = cps.length;
  for (; pos && (node = node.get(cps[--pos]), !!node); ) {
    let { V } = node;
    V && (emoji = V, eaten && eaten.push(...cps.slice(pos).reverse()), cps.length = pos);
  }
  return emoji;
}

// node_modules/ox/_esm/core/Ens.js
function normalize(name) {
  return ens_normalize(name);
}

// node_modules/viem/_esm/utils/ens/normalize.js
function normalize2(name) {
  return normalize(name);
}

// src/ens.ts
var ENS_REGISTRY_ADDRESS = "0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e", ENS_BASE_REGISTRAR_ADDRESS = "0x57f1887a8BF19b14fC0dF6Fd9B2acc9Af147eA85", ENS_NAME_WRAPPER_ADDRESS = "0xD4416b13d2b3a9aBae7AcD5D6C2BbDBE25686401", GRACE_PERIOD_SECONDS = 2160 * 60 * 60, SECONDS_PER_DAY = 86400, DEFAULT_RPC_URLS = [
  "https://ethereum-rpc.publicnode.com",
  "https://eth.drpc.org",
  "https://1rpc.io/eth"
], REGISTRY_ABI = parseAbi([
  "function owner(bytes32 node) view returns (address)"
]), BASE_REGISTRAR_ABI = parseAbi([
  "function nameExpires(uint256 id) view returns (uint256)",
  "function ownerOf(uint256 tokenId) view returns (address)"
]), NAME_WRAPPER_ABI = parseAbi([
  "function getData(uint256 id) view returns (address owner, uint32 fuses, uint64 expiry)"
]);
function createEnsClient(rpcUrl) {
  return rpcUrl ? {
    client: createPublicClient({
      chain: mainnet,
      transport: http(rpcUrl, { timeout: 15e3, retryCount: 2 })
    }),
    displayRpcUrl: rpcUrl
  } : {
    client: createPublicClient({
      chain: mainnet,
      transport: fallback(
        DEFAULT_RPC_URLS.map((url) => http(url, { timeout: 12e3, retryCount: 1 })),
        { rank: !1 }
      )
    }),
    displayRpcUrl: DEFAULT_RPC_URLS[0]
  };
}
function isEth2ldName(normalizedName) {
  let parts = normalizedName.split(".");
  return parts.length === 2 && parts[1] === "eth" && (parts[0]?.length ?? 0) > 0;
}
function roundDays(seconds) {
  return Math.round(seconds / SECONDS_PER_DAY * 10) / 10;
}
function classifyExpiry(params) {
  let { expiresTimestamp, nowSec, warnDays, isEth2ld, owner } = params;
  if (expiresTimestamp === null || expiresTimestamp === 0)
    return isEth2ld ? {
      status: "unregistered",
      expiresAt: null,
      daysRemaining: null,
      graceEndsAt: null,
      graceEndsTimestamp: null,
      graceDaysRemaining: null
    } : {
      status: owner ? "no-expiry" : "unregistered",
      expiresAt: null,
      daysRemaining: null,
      graceEndsAt: null,
      graceEndsTimestamp: null,
      graceDaysRemaining: null
    };
  let expiresAt = new Date(expiresTimestamp * 1e3).toISOString(), diffSec = expiresTimestamp - nowSec, daysRemaining = roundDays(diffSec), graceEndsTimestamp = isEth2ld ? expiresTimestamp + GRACE_PERIOD_SECONDS : null, graceEndsAt = graceEndsTimestamp !== null ? new Date(graceEndsTimestamp * 1e3).toISOString() : null;
  return diffSec <= 0 ? isEth2ld && graceEndsTimestamp !== null && nowSec < graceEndsTimestamp ? {
    status: "grace",
    expiresAt,
    daysRemaining,
    graceEndsAt,
    graceEndsTimestamp,
    graceDaysRemaining: roundDays(graceEndsTimestamp - nowSec)
  } : {
    status: "expired",
    expiresAt,
    daysRemaining,
    graceEndsAt,
    graceEndsTimestamp,
    graceDaysRemaining: isEth2ld ? 0 : null
  } : {
    status: diffSec <= warnDays * SECONDS_PER_DAY ? "expiring" : "ok",
    expiresAt,
    daysRemaining,
    graceEndsAt,
    graceEndsTimestamp,
    graceDaysRemaining: null
  };
}
function shouldAlert(status, failOn) {
  switch (failOn) {
    case "never":
      return !1;
    case "expired":
      return status === "expired";
    case "grace":
      return status === "expired" || status === "grace";
    case "expiring":
      return status === "expired" || status === "grace" || status === "expiring";
  }
}
var STATUS_PRIORITY = {
  expired: 0,
  grace: 1,
  expiring: 2,
  error: 3,
  unregistered: 4,
  ok: 5,
  "no-expiry": 6
};
function sortResults(results) {
  return [...results].sort((a, b) => {
    let pDiff = STATUS_PRIORITY[a.status] - STATUS_PRIORITY[b.status];
    if (pDiff !== 0) return pDiff;
    let ta = a.expiresTimestamp ?? Number.MAX_SAFE_INTEGER, tb = b.expiresTimestamp ?? Number.MAX_SAFE_INTEGER;
    return ta !== tb ? ta - tb : a.normalizedName.localeCompare(b.normalizedName);
  });
}
function cleanAddr(addr) {
  return typeof addr != "string" || addr.toLowerCase() === zeroAddress ? null : addr;
}
async function checkNames(inputs, options) {
  let { client, warnDays, batchSize = 40 } = options, nowSec = options.nowSec ?? Math.floor(Date.now() / 1e3), results = [], validItems = [], seen = /* @__PURE__ */ new Set();
  for (let input of inputs) {
    let trimmed = input.name.trim();
    if (trimmed)
      try {
        let normalized = normalize2(trimmed);
        if (seen.has(normalized)) continue;
        seen.add(normalized);
        let is2ld = isEth2ldName(normalized), label = is2ld ? normalized.slice(0, -4) : null;
        validItems.push({
          raw: trimmed,
          normalized,
          isEth2ld: is2ld,
          label,
          node: namehash(normalized),
          source: input.source
        });
      } catch (err) {
        results.push({
          name: trimmed,
          normalizedName: trimmed,
          status: "error",
          isEth2ld: !1,
          wrapped: !1,
          owner: null,
          registrant: null,
          expiresAt: null,
          expiresTimestamp: null,
          daysRemaining: null,
          graceEndsAt: null,
          graceEndsTimestamp: null,
          graceDaysRemaining: null,
          fuses: null,
          source: input.source,
          error: `Invalid ENS name: ${err instanceof Error ? err.message : String(err)}`
        });
      }
  }
  for (let i = 0; i < validItems.length; i += batchSize) {
    let chunk = validItems.slice(i, i + batchSize), contracts = [], offsets = [];
    for (let item of chunk)
      if (offsets.push(contracts.length), contracts.push({
        address: ENS_REGISTRY_ADDRESS,
        abi: REGISTRY_ABI,
        functionName: "owner",
        args: [item.node]
      }), contracts.push({
        address: ENS_NAME_WRAPPER_ADDRESS,
        abi: NAME_WRAPPER_ABI,
        functionName: "getData",
        args: [BigInt(item.node)]
      }), item.isEth2ld && item.label !== null) {
        let tokenId = BigInt(labelhash(item.label));
        contracts.push({
          address: ENS_BASE_REGISTRAR_ADDRESS,
          abi: BASE_REGISTRAR_ABI,
          functionName: "nameExpires",
          args: [tokenId]
        }), contracts.push({
          address: ENS_BASE_REGISTRAR_ADDRESS,
          abi: BASE_REGISTRAR_ABI,
          functionName: "ownerOf",
          args: [tokenId]
        });
      }
    let responses = await client.multicall({
      contracts,
      allowFailure: !0
    });
    for (let j = 0; j < chunk.length; j++) {
      let item = chunk[j], base = offsets[j], regRes = responses[base], wrapRes = responses[base + 1], expRes = item.isEth2ld ? responses[base + 2] : void 0, baseOwnerRes = item.isEth2ld ? responses[base + 3] : void 0;
      if (item.isEth2ld && expRes?.status === "failure") {
        results.push({
          name: item.raw,
          normalizedName: item.normalized,
          status: "error",
          isEth2ld: !0,
          wrapped: !1,
          owner: null,
          registrant: null,
          expiresAt: null,
          expiresTimestamp: null,
          daysRemaining: null,
          graceEndsAt: null,
          graceEndsTimestamp: null,
          graceDaysRemaining: null,
          fuses: null,
          source: item.source,
          error: `RPC call failed: ${expRes.error?.message ?? "nameExpires reverted"}`
        });
        continue;
      }
      let registryOwner = regRes?.status === "success" ? cleanAddr(regRes.result) : null, wrapperOwner = null, wrapperFuses = null, wrapperExpiry = 0;
      if (wrapRes?.status === "success" && Array.isArray(wrapRes.result)) {
        let [wOwner, wFuses, wExp] = wrapRes.result;
        wrapperOwner = cleanAddr(wOwner), wrapperFuses = Number(wFuses), wrapperExpiry = Number(wExp);
      }
      let baseRegistrarOwner = baseOwnerRes?.status === "success" ? cleanAddr(baseOwnerRes.result) : null, wrapped = registryOwner?.toLowerCase() === ENS_NAME_WRAPPER_ADDRESS.toLowerCase() || baseRegistrarOwner?.toLowerCase() === ENS_NAME_WRAPPER_ADDRESS.toLowerCase() || wrapperOwner !== null, owner = wrapped ? wrapperOwner : baseRegistrarOwner ?? registryOwner, registrant = item.isEth2ld ? wrapped ? wrapperOwner : baseRegistrarOwner : owner, expiresTimestamp = null;
      if (item.isEth2ld) {
        let rawExp = expRes?.status === "success" ? Number(expRes.result) : 0;
        expiresTimestamp = rawExp > 0 ? rawExp : null;
      } else wrapped && wrapperExpiry > 0 && (expiresTimestamp = wrapperExpiry);
      let classification = classifyExpiry({
        expiresTimestamp,
        nowSec,
        warnDays,
        isEth2ld: item.isEth2ld,
        owner
      });
      results.push({
        name: item.raw,
        normalizedName: item.normalized,
        status: classification.status,
        isEth2ld: item.isEth2ld,
        wrapped,
        owner,
        registrant,
        expiresAt: classification.expiresAt,
        expiresTimestamp,
        daysRemaining: classification.daysRemaining,
        graceEndsAt: classification.graceEndsAt,
        graceEndsTimestamp: classification.graceEndsTimestamp,
        graceDaysRemaining: classification.graceDaysRemaining,
        fuses: wrapped ? wrapperFuses : null,
        source: item.source
      });
    }
  }
  return sortResults(results);
}

// src/format.ts
function buildSummary(results, options) {
  let counts = {
    ok: 0,
    expiring: 0,
    grace: 0,
    expired: 0,
    unregistered: 0,
    "no-expiry": 0,
    error: 0
  };
  for (let r of results)
    counts[r.status]++;
  let alerting = results.filter((r) => shouldAlert(r.status, options.failOn));
  return {
    checkedAt: options.checkedAt ?? (/* @__PURE__ */ new Date()).toISOString(),
    warnDays: options.warnDays,
    failOn: options.failOn,
    rpcUrl: options.rpcUrl,
    total: results.length,
    counts,
    alerting,
    shouldFail: alerting.length > 0,
    results
  };
}
function shortDate(iso) {
  return iso ? iso.slice(0, 10) : "-";
}
function shortAddr(addr) {
  return addr ? addr.length <= 12 ? addr : `${addr.slice(0, 6)}...${addr.slice(-4)}` : "-";
}
function formatDays(r) {
  return r.status === "grace" && r.graceDaysRemaining !== null ? `${r.graceDaysRemaining.toFixed(1)}d grace` : r.daysRemaining === null ? "-" : r.daysRemaining < 0 ? `${Math.abs(r.daysRemaining).toFixed(1)}d ago` : `${r.daysRemaining.toFixed(1)}d`;
}
var ANSI = {
  reset: "\x1B[0m",
  bold: "\x1B[1m",
  dim: "\x1B[2m",
  red: "\x1B[31m",
  green: "\x1B[32m",
  yellow: "\x1B[33m",
  magenta: "\x1B[35m",
  cyan: "\x1B[36m"
};
function colorStatus(status, useColor) {
  let label = status.toUpperCase();
  if (!useColor) return label;
  switch (status) {
    case "ok":
      return `${ANSI.green}${label}${ANSI.reset}`;
    case "expiring":
      return `${ANSI.yellow}${label}${ANSI.reset}`;
    case "grace":
      return `${ANSI.magenta}${ANSI.bold}${label}${ANSI.reset}`;
    case "expired":
    case "error":
      return `${ANSI.red}${ANSI.bold}${label}${ANSI.reset}`;
    case "unregistered":
    case "no-expiry":
      return `${ANSI.dim}${label}${ANSI.reset}`;
  }
}
function formatTable(summary, options = {}) {
  let useColor = options.color ?? !1;
  if (summary.results.length === 0)
    return "No ENS names found to check.";
  let headers = [
    "NAME",
    "STATUS",
    "EXPIRES",
    "TIME LEFT",
    "GRACE ENDS",
    "OWNER",
    "WRAPPED"
  ], rawRows = summary.results.map((r) => [
    r.normalizedName,
    r.status.toUpperCase(),
    shortDate(r.expiresAt),
    formatDays(r),
    r.status === "grace" || r.status === "expiring" || r.status === "expired" ? shortDate(r.graceEndsAt) : "-",
    shortAddr(r.owner),
    r.wrapped ? "yes" : "no"
  ]), widths = headers.map(
    (h, i) => Math.max(h.length, ...rawRows.map((row) => row[i].length))
  ), pad4 = (val, width) => val + " ".repeat(Math.max(0, width - val.length)), lines = [], headerLine = headers.map((h, i) => pad4(h, widths[i])).join("  ");
  lines.push(useColor ? `${ANSI.bold}${headerLine}${ANSI.reset}` : headerLine), lines.push(widths.map((w) => "-".repeat(w)).join("  "));
  for (let idx = 0; idx < summary.results.length; idx++) {
    let r = summary.results[idx], cols = rawRows[idx].map((cell, i) => i === 1 ? pad4(cell, widths[i]).replace(cell, colorStatus(r.status, useColor)) : pad4(cell, widths[i]));
    lines.push(cols.join("  "));
  }
  lines.push("");
  let parts = [`Checked ${summary.total} name${summary.total === 1 ? "" : "s"}`];
  return summary.counts.expired > 0 && parts.push(`${summary.counts.expired} expired`), summary.counts.grace > 0 && parts.push(`${summary.counts.grace} in grace`), summary.counts.expiring > 0 && parts.push(`${summary.counts.expiring} expiring (<=${summary.warnDays}d)`), summary.counts.ok > 0 && parts.push(`${summary.counts.ok} ok`), summary.counts.unregistered > 0 && parts.push(`${summary.counts.unregistered} unregistered`), summary.counts["no-expiry"] > 0 && parts.push(`${summary.counts["no-expiry"]} no-expiry`), summary.counts.error > 0 && parts.push(`${summary.counts.error} error`), lines.push(parts.join(" \xB7 ")), lines.join(`
`);
}
function statusBadge(status) {
  switch (status) {
    case "ok":
      return "OK";
    case "expiring":
      return "EXPIRING";
    case "grace":
      return "GRACE PERIOD";
    case "expired":
      return "EXPIRED";
    case "unregistered":
      return "UNREGISTERED";
    case "no-expiry":
      return "NO EXPIRY";
    case "error":
      return "ERROR";
  }
}
function formatMarkdown(summary) {
  let lines = [], attentionCount = summary.counts.expired + summary.counts.grace + summary.counts.expiring;
  if (attentionCount > 0 ? lines.push(
    `## ENS Expiry Alert: ${attentionCount} ${attentionCount === 1 ? "name needs" : "names need"} attention`
  ) : lines.push(`## ENS Watch: All ${summary.total} names healthy`), lines.push(""), lines.push(
    `Checked at \`${summary.checkedAt}\` \xB7 warning threshold: **${summary.warnDays} days** \xB7 fail-on: \`${summary.failOn}\``
  ), lines.push(""), summary.results.length === 0)
    return lines.push("_No ENS names checked._"), lines.join(`
`);
  lines.push("| Name | Status | Expires | Time Left | Grace Ends | Owner | Renew |"), lines.push("| --- | --- | --- | --- | --- | --- | --- |");
  for (let r of summary.results) {
    let renewUrl = `https://app.ens.domains/${encodeURIComponent(r.normalizedName)}`, renewCell = r.isEth2ld ? `[Renew](${renewUrl})` : "-";
    lines.push(
      `| \`${r.normalizedName}\` | **${statusBadge(r.status)}** | ${shortDate(r.expiresAt)} | ${formatDays(r)} | ${shortDate(r.graceEndsAt)} | \`${shortAddr(r.owner)}\` | ${renewCell} |`
    );
  }
  return lines.join(`
`);
}
function formatJson(summary) {
  return JSON.stringify(summary, null, 2);
}

// src/alerts.ts
function detectProvider(url) {
  try {
    let parsed = new URL(url);
    if ((parsed.hostname.endsWith("discord.com") || parsed.hostname.endsWith("discordapp.com")) && parsed.pathname.includes("/api/webhooks/"))
      return "discord";
    if (parsed.hostname === "hooks.slack.com")
      return "slack";
  } catch {
  }
  return "generic";
}
function summarizeItemLine(r) {
  let exp = r.expiresAt ? r.expiresAt.slice(0, 10) : "n/a";
  return r.status === "grace" ? `${r.normalizedName} \u2014 GRACE PERIOD (${r.graceDaysRemaining?.toFixed(1) ?? "?"}d left in grace, expired ${exp})` : r.status === "expired" ? `${r.normalizedName} \u2014 EXPIRED (lapsed ${exp})` : r.status === "expiring" ? `${r.normalizedName} \u2014 EXPIRING in ${r.daysRemaining?.toFixed(1) ?? "?"}d (${exp})` : `${r.normalizedName} \u2014 ${r.status.toUpperCase()} (${exp})`;
}
function buildWebhookPayload(url, summary) {
  let provider = detectProvider(url), items = summary.alerting.length > 0 ? summary.alerting : summary.results, headline = summary.alerting.length > 0 ? `ENS Watch Alert: ${summary.alerting.length} name${summary.alerting.length === 1 ? "" : "s"} expiring or lapsed` : `ENS Watch: All ${summary.total} names healthy`;
  if (provider === "discord") {
    let hasCritical = summary.alerting.some(
      (r) => r.status === "expired" || r.status === "grace"
    ), color = summary.alerting.length === 0 ? 3066993 : hasCritical ? 15158332 : 15965202;
    return {
      provider,
      body: {
        embeds: [
          {
            title: headline,
            color,
            description: items.slice(0, 20).map((r) => `\u2022 ${summarizeItemLine(r)}`).join(`
`),
            footer: {
              text: `ens-watch \xB7 checked ${summary.total} names \xB7 warn <= ${summary.warnDays}d`
            },
            timestamp: summary.checkedAt
          }
        ]
      }
    };
  }
  if (provider === "slack") {
    let lines = items.slice(0, 20).map((r) => `\u2022 ${summarizeItemLine(r)}`);
    return {
      provider,
      body: {
        text: `${headline}
${lines.join(`
`)}`
      }
    };
  }
  return {
    provider,
    body: {
      event: summary.alerting.length > 0 ? "ens.expiry.alert" : "ens.expiry.ok",
      checkedAt: summary.checkedAt,
      warnDays: summary.warnDays,
      failOn: summary.failOn,
      total: summary.total,
      counts: summary.counts,
      alerting: summary.alerting,
      results: summary.results
    }
  };
}
async function sendWebhook(url, summary, options = {}) {
  let fetchFn = options.fetchFn ?? fetch, { provider, body } = buildWebhookPayload(url, summary), rawBody = JSON.stringify(body), headers = {
    "Content-Type": "application/json",
    "User-Agent": "ens-watch/0.1.0"
  };
  if (options.secret) {
    let sig = createHmac("sha256", options.secret).update(rawBody).digest("hex");
    headers["X-ENS-Watch-Signature"] = `sha256=${sig}`;
  }
  let res = await fetchFn(url, {
    method: "POST",
    headers,
    body: rawBody
  });
  if (!res.ok) {
    let text = await res.text().catch(() => "");
    throw new Error(`Webhook POST failed (HTTP ${res.status}): ${text.slice(0, 200)}`);
  }
  return { sent: !0, status: res.status, provider };
}
var ISSUE_TITLE_PREFIX = "[ens-watch]";
async function syncGitHubIssue(summary, options) {
  let {
    repo,
    token,
    label = "ens-watch",
    autoClose = !0,
    apiBaseUrl = process.env.GITHUB_API_URL || "https://api.github.com",
    fetchFn = fetch
  } = options;
  if (!repo.includes("/"))
    throw new Error(`Invalid GitHub repo "${repo}": expected "owner/repo"`);
  let base = apiBaseUrl.replace(/\/+$/, ""), headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "Content-Type": "application/json",
    "User-Agent": "ens-watch/0.1.0"
  }, listRes = await fetchFn(
    `${base}/repos/${repo}/issues?state=open&per_page=50`,
    { headers }
  );
  if (!listRes.ok) {
    let text = await listRes.text().catch(() => "");
    throw new Error(
      `GitHub API list issues failed (HTTP ${listRes.status}): ${text.slice(0, 200)}`
    );
  }
  let existing = (await listRes.json()).find(
    (i) => !i.pull_request && i.title.startsWith(ISSUE_TITLE_PREFIX) && !!i.body?.includes("<!-- ens-watch-managed -->")
  );
  if (summary.alerting.length === 0) {
    if (existing && autoClose && summary.total > 0 && summary.counts.error === 0) {
      await fetchFn(`${base}/repos/${repo}/issues/${existing.number}/comments`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          body: `All ${summary.total} watched ENS names are now healthy (checked at \`${summary.checkedAt}\`). Closing automatically.`
        })
      });
      let closeRes = await fetchFn(
        `${base}/repos/${repo}/issues/${existing.number}`,
        {
          method: "PATCH",
          headers,
          body: JSON.stringify({ state: "closed" })
        }
      );
      if (!closeRes.ok) {
        let text = await closeRes.text().catch(() => "");
        throw new Error(
          `GitHub API close issue failed (HTTP ${closeRes.status}): ${text.slice(0, 200)}`
        );
      }
      return {
        action: "closed",
        issueNumber: existing.number,
        issueUrl: existing.html_url
      };
    }
    return { action: "noop" };
  }
  let title = `${ISSUE_TITLE_PREFIX} ${summary.alerting.length} ENS name${summary.alerting.length === 1 ? "" : "s"} expiring or lapsed`, body = `${formatMarkdown(summary)}

<!-- ens-watch-managed -->`;
  if (existing) {
    let patchRes = await fetchFn(
      `${base}/repos/${repo}/issues/${existing.number}`,
      {
        method: "PATCH",
        headers,
        body: JSON.stringify({ title, body })
      }
    );
    if (!patchRes.ok) {
      let text = await patchRes.text().catch(() => "");
      throw new Error(
        `GitHub API update issue failed (HTTP ${patchRes.status}): ${text.slice(0, 200)}`
      );
    }
    return {
      action: "updated",
      issueNumber: existing.number,
      issueUrl: existing.html_url
    };
  }
  let createPayload = { title, body };
  label && (createPayload.labels = [label]);
  let createRes = await fetchFn(`${base}/repos/${repo}/issues`, {
    method: "POST",
    headers,
    body: JSON.stringify(createPayload)
  });
  if (createRes.status === 422 && label && (createRes = await fetchFn(`${base}/repos/${repo}/issues`, {
    method: "POST",
    headers,
    body: JSON.stringify({ title, body })
  })), !createRes.ok) {
    let text = await createRes.text().catch(() => "");
    throw new Error(
      `GitHub API create issue failed (HTTP ${createRes.status}): ${text.slice(0, 200)}`
    );
  }
  let created = await createRes.json();
  return {
    action: "created",
    issueNumber: created.number,
    issueUrl: created.html_url
  };
}

// src/wallet.ts
var DEFAULT_SUBGRAPH_URL = "https://api.thegraph.com/subgraphs/name/ensdomains/ens", UNREADABLE_LABEL_RE = /\[[0-9a-fA-F]{64}\]/, WALLET_QUERY_ACTIVE = (
  /* GraphQL */
  `
  query WalletEnsNamesActive(
    $addr: String!
    $minRegExpiry: BigInt!
    $minDomExpiry: BigInt!
    $first: Int!
    $skip: Int!
  ) {
    registrations(
      first: $first
      skip: $skip
      where: { registrant: $addr, expiryDate_gt: $minRegExpiry }
      orderBy: expiryDate
      orderDirection: asc
    ) {
      expiryDate
      domain {
        name
      }
    }
    wrapped: domains(
      first: $first
      skip: $skip
      where: { wrappedOwner: $addr, expiryDate_gt: $minDomExpiry }
    ) {
      name
      expiryDate
    }
    controlled: domains(
      first: $first
      skip: $skip
      where: { owner: $addr, expiryDate_gt: $minDomExpiry }
    ) {
      name
      expiryDate
    }
  }
`
), WALLET_QUERY_ALL = (
  /* GraphQL */
  `
  query WalletEnsNamesAll($addr: String!, $first: Int!, $skip: Int!) {
    registrations(
      first: $first
      skip: $skip
      where: { registrant: $addr }
      orderBy: expiryDate
      orderDirection: desc
    ) {
      expiryDate
      domain {
        name
      }
    }
    wrapped: domains(
      first: $first
      skip: $skip
      where: { wrappedOwner: $addr }
    ) {
      name
      expiryDate
    }
    controlled: domains(
      first: $first
      skip: $skip
      where: { owner: $addr }
    ) {
      name
      expiryDate
    }
  }
`
);
async function resolveWalletAddress(input, client) {
  let trimmed = input.trim();
  if (isAddress(trimmed))
    return trimmed.toLowerCase();
  if (trimmed.includes(".")) {
    let normalized = normalize2(trimmed), resolved = await client.getEnsAddress({ name: normalized });
    if (!resolved)
      throw new Error(`Could not resolve ENS name "${trimmed}" to an address`);
    return resolved.toLowerCase();
  }
  throw new Error(
    `Invalid wallet "${trimmed}": expected an 0x Ethereum address or ENS name`
  );
}
function classifyCandidateName(name, includeSubnames) {
  if (!name) return { verdict: "skip" };
  if (name.endsWith(".addr.reverse")) return { verdict: "skip" };
  if (UNREADABLE_LABEL_RE.test(name)) return { verdict: "unreadable" };
  if (!name.includes(".")) return { verdict: "skip" };
  if (!includeSubnames) {
    let parts = name.split(".");
    if (parts.length !== 2 || parts[1] !== "eth") return { verdict: "skip" };
  }
  try {
    return { verdict: "ok", normalized: normalize2(name) };
  } catch {
    return { verdict: "invalid" };
  }
}
async function postSubgraphWithRetry(url, headers, payload, fetchFn) {
  let lastStatus = 0, lastBody = "";
  for (let attempt = 0; attempt < 2; attempt++) {
    let res = await fetchFn(url, {
      method: "POST",
      headers,
      body: payload
    });
    if (res.ok)
      return await res.json();
    if (lastStatus = res.status, lastBody = await res.text().catch(() => ""), res.status === 429 && attempt === 0) {
      await new Promise((r) => setTimeout(r, 1500));
      continue;
    }
    break;
  }
  throw lastStatus === 429 ? new Error(
    "ENS subgraph rate-limited (HTTP 429). Retry shortly or pass --subgraph <url> / --subgraph-api-key <key> (THEGRAPH_API_KEY)."
  ) : new Error(
    `ENS subgraph request failed (HTTP ${lastStatus}): ${lastBody.slice(0, 200)}`
  );
}
async function discoverWalletNames(address, options = {}) {
  let {
    subgraphUrl = DEFAULT_SUBGRAPH_URL,
    subgraphApiKey,
    includeExpired = !1,
    includeSubnames = !1,
    maxNames = 500,
    nowSec = Math.floor(Date.now() / 1e3),
    fetchFn = fetch
  } = options, addr = address.toLowerCase(), found = /* @__PURE__ */ new Set(), skippedUnreadableLabels = 0, skippedInvalidNames = 0, pageSize = 100, skip = 0, headers = {
    "Content-Type": "application/json"
  };
  subgraphApiKey && (headers.Authorization = `Bearer ${subgraphApiKey}`);
  let query = includeExpired ? WALLET_QUERY_ALL : WALLET_QUERY_ACTIVE, minRegExpiry = String(Math.max(0, nowSec - GRACE_PERIOD_SECONDS)), minDomExpiry = String(nowSec);
  for (; found.size < maxNames; ) {
    let json = await postSubgraphWithRetry(
      subgraphUrl,
      headers,
      JSON.stringify({ query, variables: includeExpired ? { addr, first: pageSize, skip } : { addr, minRegExpiry, minDomExpiry, first: pageSize, skip } }),
      fetchFn
    );
    if (json.errors?.length)
      throw new Error(
        `ENS subgraph GraphQL error: ${json.errors.map((e) => e.message).join("; ")}`
      );
    let regs = json.data?.registrations ?? [], wrapped = json.data?.wrapped ?? [], controlled = json.data?.controlled ?? [], consider = (rawName) => {
      let res = classifyCandidateName(rawName, includeSubnames);
      res.verdict === "unreadable" ? skippedUnreadableLabels++ : res.verdict === "invalid" ? skippedInvalidNames++ : res.verdict === "ok" && found.add(res.normalized);
    };
    for (let reg of regs)
      consider(reg.domain?.name);
    for (let dom of wrapped)
      consider(dom.name);
    for (let dom of controlled)
      consider(dom.name);
    if (regs.length < pageSize && wrapped.length < pageSize && controlled.length < pageSize)
      break;
    skip += pageSize;
  }
  return {
    address: addr,
    names: Array.from(found).slice(0, maxNames),
    skippedUnreadableLabels,
    skippedInvalidNames
  };
}

// src/cli.ts
var VERSION = "0.1.0", HELP_TEXT = `ens-watch v${VERSION} \u2014 Monitor ENS domain expirations and grace periods

Usage:
  ens-watch [options] [name1.eth name2.eth ...]

Inputs:
  name.eth                 One or more ENS names to check
  -w, --wallet <addr|ens>  Discover and check every ENS name owned by a wallet (repeatable)
  -f, --file <path>        Read names or wallets (one per line; # comments ignored)

Options:
  --warn-days <n>          Warn when expiry is within N days (default: 30, env: ENS_WARN_DAYS)
  --fail-on <level>        Exit 1 on: expiring | grace | expired | never (default: expiring)
  --format <fmt>           Output format: table | markdown | json (default: table)
  --rpc <url>              Ethereum mainnet JSON-RPC URL (env: ENS_RPC_URL)
  --subgraph <url>         ENS subgraph URL for --wallet (env: ENS_SUBGRAPH_URL)
  --subgraph-api-key <key> Bearer API key for --subgraph (env: THEGRAPH_API_KEY)
  --include-expired        Include lapsed names in --wallet discovery
  --include-subnames       Include 3LD+ subnames in --wallet discovery
  --webhook <url>          POST alert payload to webhook (Discord, Slack, or generic JSON; env: ENS_WEBHOOK_URL)
  --webhook-secret <sec>   HMAC-SHA256 signing secret for webhook (env: ENS_WEBHOOK_SECRET)
  --webhook-always         Send webhook even when all names are healthy
  --github-issue           Open/update/auto-close a GitHub issue on alerts
  --github-repo <o/r>      GitHub repo for --github-issue (env: GITHUB_REPOSITORY)
  --github-token <tok>     GitHub token for --github-issue (env: GITHUB_TOKEN)
  --no-auto-close          Do not auto-close the GitHub issue when healthy
  --no-color               Disable ANSI colors in table output
  -v, --version            Show version
  -h, --help               Show this help

Exit codes:
  0  All checked names are healthy (or --fail-on never)
  1  One or more names matched the --fail-on alert threshold
  2  Configuration, usage, or runtime error
`, VALID_FAIL_ON = ["never", "expired", "grace", "expiring"], VALID_FORMATS = ["table", "markdown", "json"];
function parseArgs(argv, env = process.env) {
  let warnDaysEnv = env.ENS_WARN_DAYS ? Number(env.ENS_WARN_DAYS) : 30, parsed = {
    names: [],
    wallets: [],
    files: [],
    warnDays: Number.isFinite(warnDaysEnv) ? warnDaysEnv : 30,
    failOn: "expiring",
    format: "table",
    rpcUrl: env.ENS_RPC_URL || void 0,
    subgraphUrl: env.ENS_SUBGRAPH_URL || DEFAULT_SUBGRAPH_URL,
    subgraphApiKey: env.THEGRAPH_API_KEY || void 0,
    includeExpired: !1,
    includeSubnames: !1,
    webhookUrl: env.ENS_WEBHOOK_URL || void 0,
    webhookSecret: env.ENS_WEBHOOK_SECRET || void 0,
    webhookAlways: !1,
    githubIssue: !1,
    githubRepo: env.GITHUB_REPOSITORY || void 0,
    githubToken: env.GITHUB_TOKEN || void 0,
    autoCloseIssue: !0,
    noColor: !!env.NO_COLOR,
    help: !1,
    version: !1
  }, nextValue = (idx, flag) => {
    let val = argv[idx + 1];
    if (val === void 0 || val.startsWith("-"))
      throw new Error(`Missing value for ${flag}`);
    return val;
  };
  for (let i = 0; i < argv.length; i++) {
    let arg = argv[i];
    if (arg === "-h" || arg === "--help")
      parsed.help = !0;
    else if (arg === "-v" || arg === "--version")
      parsed.version = !0;
    else if (arg === "-w" || arg === "--wallet")
      parsed.wallets.push(nextValue(i, arg)), i++;
    else if (arg.startsWith("--wallet="))
      parsed.wallets.push(arg.slice(9));
    else if (arg === "-f" || arg === "--file")
      parsed.files.push(nextValue(i, arg)), i++;
    else if (arg.startsWith("--file="))
      parsed.files.push(arg.slice(7));
    else if (arg === "--warn-days") {
      let val = Number(nextValue(i, arg));
      if (!Number.isFinite(val) || val < 0)
        throw new Error(`Invalid --warn-days value: ${argv[i + 1]}`);
      parsed.warnDays = val, i++;
    } else if (arg.startsWith("--warn-days=")) {
      let val = Number(arg.slice(12));
      if (!Number.isFinite(val) || val < 0)
        throw new Error(`Invalid --warn-days value: ${arg}`);
      parsed.warnDays = val;
    } else if (arg === "--fail-on") {
      let val = nextValue(i, arg);
      if (!VALID_FAIL_ON.includes(val))
        throw new Error(
          `Invalid --fail-on "${val}": expected one of ${VALID_FAIL_ON.join(", ")}`
        );
      parsed.failOn = val, i++;
    } else if (arg.startsWith("--fail-on=")) {
      let val = arg.slice(10);
      if (!VALID_FAIL_ON.includes(val))
        throw new Error(
          `Invalid --fail-on "${val}": expected one of ${VALID_FAIL_ON.join(", ")}`
        );
      parsed.failOn = val;
    } else if (arg === "--format") {
      let val = nextValue(i, arg);
      if (!VALID_FORMATS.includes(val))
        throw new Error(
          `Invalid --format "${val}": expected one of ${VALID_FORMATS.join(", ")}`
        );
      parsed.format = val, i++;
    } else if (arg.startsWith("--format=")) {
      let val = arg.slice(9);
      if (!VALID_FORMATS.includes(val))
        throw new Error(
          `Invalid --format "${val}": expected one of ${VALID_FORMATS.join(", ")}`
        );
      parsed.format = val;
    } else if (arg === "--rpc")
      parsed.rpcUrl = nextValue(i, arg), i++;
    else if (arg.startsWith("--rpc="))
      parsed.rpcUrl = arg.slice(6);
    else if (arg === "--subgraph")
      parsed.subgraphUrl = nextValue(i, arg), i++;
    else if (arg.startsWith("--subgraph="))
      parsed.subgraphUrl = arg.slice(11);
    else if (arg === "--subgraph-api-key")
      parsed.subgraphApiKey = nextValue(i, arg), i++;
    else if (arg.startsWith("--subgraph-api-key="))
      parsed.subgraphApiKey = arg.slice(19);
    else if (arg === "--include-expired")
      parsed.includeExpired = !0;
    else if (arg === "--include-subnames")
      parsed.includeSubnames = !0;
    else if (arg === "--webhook")
      parsed.webhookUrl = nextValue(i, arg), i++;
    else if (arg.startsWith("--webhook="))
      parsed.webhookUrl = arg.slice(10);
    else if (arg === "--webhook-secret")
      parsed.webhookSecret = nextValue(i, arg), i++;
    else if (arg.startsWith("--webhook-secret="))
      parsed.webhookSecret = arg.slice(17);
    else if (arg === "--webhook-always")
      parsed.webhookAlways = !0;
    else if (arg === "--github-issue")
      parsed.githubIssue = !0;
    else if (arg === "--github-repo")
      parsed.githubRepo = nextValue(i, arg), i++;
    else if (arg.startsWith("--github-repo="))
      parsed.githubRepo = arg.slice(14);
    else if (arg === "--github-token")
      parsed.githubToken = nextValue(i, arg), i++;
    else if (arg.startsWith("--github-token="))
      parsed.githubToken = arg.slice(15);
    else if (arg === "--no-auto-close")
      parsed.autoCloseIssue = !1;
    else if (arg === "--no-color")
      parsed.noColor = !0;
    else {
      if (arg.startsWith("-"))
        throw new Error(`Unknown option: ${arg}`);
      parsed.names.push(arg);
    }
  }
  return parsed;
}
function loadEntriesFromFile(filePath) {
  let content = readFileSync(filePath, "utf8"), names = [], wallets = [];
  for (let rawLine of content.split(/\r?\n/)) {
    let line = rawLine.replace(/#.*$/, "").trim();
    line && (line.toLowerCase().startsWith("wallet:") ? wallets.push(line.slice(7).trim()) : isAddress(line) ? wallets.push(line) : names.push(line));
  }
  return { names, wallets };
}
async function main() {
  let args;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (err) {
    return console.error(`Error: ${err instanceof Error ? err.message : String(err)}`), console.error("Run `ens-watch --help` for usage."), 2;
  }
  if (args.help)
    return console.log(HELP_TEXT), 0;
  if (args.version)
    return console.log(`ens-watch ${VERSION}`), 0;
  for (let filePath of args.files)
    try {
      let loaded = loadEntriesFromFile(filePath);
      args.names.push(...loaded.names), args.wallets.push(...loaded.wallets);
    } catch (err) {
      return console.error(
        `Error reading file "${filePath}": ${err instanceof Error ? err.message : String(err)}`
      ), 2;
    }
  if (args.names.length === 0 && args.wallets.length === 0)
    return console.error(
      "Error: Provide at least one ENS name, --wallet <address|ens>, or --file <path>."
    ), console.error("Run `ens-watch --help` for usage."), 2;
  let { client, displayRpcUrl } = createEnsClient(args.rpcUrl), inputs = args.names.map((name) => ({
    name,
    source: "cli"
  }));
  for (let walletInput of args.wallets)
    try {
      let addr = await resolveWalletAddress(walletInput, client), discovery = await discoverWalletNames(addr, {
        subgraphUrl: args.subgraphUrl,
        subgraphApiKey: args.subgraphApiKey,
        includeExpired: args.includeExpired,
        includeSubnames: args.includeSubnames
      });
      for (let name of discovery.names)
        inputs.push({ name, source: `wallet:${addr}` });
      discovery.skippedUnreadableLabels > 0 && console.error(
        `Note: skipped ${discovery.skippedUnreadableLabels} unindexed labelhash name(s) for ${addr}`
      );
    } catch (err) {
      return console.error(
        `Error discovering names for wallet "${walletInput}": ${err instanceof Error ? err.message : String(err)}`
      ), 2;
    }
  let results;
  try {
    results = await checkNames(inputs, {
      client,
      warnDays: args.warnDays
    });
  } catch (err) {
    return console.error(
      `Error checking ENS names: ${err instanceof Error ? err.message : String(err)}`
    ), 2;
  }
  let summary = buildSummary(results, {
    warnDays: args.warnDays,
    failOn: args.failOn,
    rpcUrl: displayRpcUrl
  });
  if (args.format === "json" ? console.log(formatJson(summary)) : args.format === "markdown" ? console.log(formatMarkdown(summary)) : console.log(
    formatTable(summary, {
      color: !args.noColor && !!process.stdout.isTTY
    })
  ), args.webhookUrl && (summary.alerting.length > 0 || args.webhookAlways))
    try {
      let res = await sendWebhook(args.webhookUrl, summary, {
        secret: args.webhookSecret
      });
      console.error(`Webhook alert sent (${res.provider}, HTTP ${res.status}).`);
    } catch (err) {
      return console.error(
        `Error sending webhook: ${err instanceof Error ? err.message : String(err)}`
      ), 2;
    }
  if (args.githubIssue) {
    if (!args.githubRepo || !args.githubToken)
      return console.error(
        "Error: --github-issue requires --github-repo (or GITHUB_REPOSITORY) and --github-token (or GITHUB_TOKEN)."
      ), 2;
    try {
      let res = await syncGitHubIssue(summary, {
        repo: args.githubRepo,
        token: args.githubToken,
        autoClose: args.autoCloseIssue
      });
      res.action !== "noop" && console.error(
        `GitHub issue ${res.action}: #${res.issueNumber} (${res.issueUrl})`
      );
    } catch (err) {
      return console.error(
        `Error syncing GitHub issue: ${err instanceof Error ? err.message : String(err)}`
      ), 2;
    }
  }
  return summary.shouldFail ? 1 : 0;
}
var isDirectRun = process.argv[1] && (process.argv[1].endsWith("/cli.js") || process.argv[1].endsWith("/ens-watch") || process.argv[1].endsWith("\\cli.js") || process.argv[1].endsWith("\\ens-watch"));
isDirectRun && main().then(
  (code) => {
    process.exitCode = code;
  },
  (err) => {
    console.error(err), process.exitCode = 2;
  }
);
export {
  parseArgs
};
/*! Bundled license information:

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/abstract/utils.js:
@noble/curves/esm/abstract/modular.js:
@noble/curves/esm/abstract/curve.js:
@noble/curves/esm/abstract/weierstrass.js:
@noble/curves/esm/_shortw_utils.js:
@noble/curves/esm/secp256k1.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
