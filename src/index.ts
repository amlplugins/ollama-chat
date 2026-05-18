/**
 * @amlplugins/ollama-chat
 *
 * Thin namespaced re-export of the native ollama SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Ollama Chat — local-first chat completions across Llama, Mistral, Phi, Qwen, DeepSeek with streaming and tool calls.
 */

import * as _sdk from "ollama";
export * from "ollama";
export { _sdk as sdk };
export default _sdk;
