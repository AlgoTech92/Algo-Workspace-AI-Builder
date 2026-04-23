# ALGO Templates

This `.templates` directory contains reusable resources, meta-prompts, and blueprints for extending the ALGO workspace.

## Available Templates

### `llm_module_generator_prompt.md`
A meta-prompt designed to be fed directly into an LLM (such as ChatGPT, Claude, Gemini, etc.) or provided as context to an AI coding assistant. 

**How to use it:**
If you want an AI to build a new ALGO Dashboard plugin for you, simply instruct the AI to:
> *"Read `.templates/llm_module_generator_prompt.md` and use it as your system instructions for my next request."*

Once the AI reads it, it will understand ALGO's `L0/L1/L2` layer architecture, the `ext/panels` dashboard injection mechanism, and the Alpine.js state management rules. 

It will ask you what you want to build and the behavior you expect. Based on your description, **the AI will intelligently determine whether your module is a core system feature (L0), a group override (L1), or a downloadable third-party plugin (L2)**, and it will generate the exact code blocks with the perfect file paths corresponding to that layer!
