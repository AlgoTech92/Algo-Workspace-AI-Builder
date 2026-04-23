const APPEARANCE_CONFIG_PATH = "~/conf/appearance.yaml";

export async function loadAppearanceSettings() {
  try {
    const result = await globalThis.space.api.fileRead(APPEARANCE_CONFIG_PATH);
    const content = String(result?.content || "");
    return content ? globalThis.space.utils.yaml.parse(content) : {};
  } catch (error) {
    return {};
  }
}

export async function saveAppearanceSettings(settings = {}) {
  try {
    const content = globalThis.space.utils.yaml.stringify(settings);
    await globalThis.space.api.fileWrite({
      files: [
        { path: "~/conf/" },
        {
          path: APPEARANCE_CONFIG_PATH,
          content: content
        }
      ]
    });
  } catch (error) {
    console.error("[appearance] Failed to save appearance settings:", error);
  }
}

export async function loadThemeManifest() {
  try {
    const result = await globalThis.space.api.fileRead("/app/L0/_all/mod/_core/agent_themes/skins.yaml");
    const content = String(result?.content || "");
    return content ? globalThis.space.utils.yaml.parse(content) : { skins: [] };
  } catch (error) {
    console.error("[appearance] Failed to load theme manifest:", error);
    return { skins: [] };
  }
}
